"use client";

import { useCanteen } from "@/providers/CanteenProvider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import type { Order } from "@/lib/data";

export function OrderViewer() {
  const { orders, completeOrder, adminRole } = useCanteen();

  const getFilteredOrders = () => {
    if (adminRole === 'ultimate') {
      return orders;
    }
    if (adminRole === 'north' || adminRole === 'south') {
      return orders.filter(order => order.canteen === adminRole);
    }
    return [];
  };

  const filteredOrders = getFilteredOrders();

  const groupOrdersByUser = (orders: Order[]) => {
    return orders.reduce((acc, order) => {
      const userKey = order.userId;
      if (!acc[userKey]) {
        acc[userKey] = {
          userName: order.userName,
          pending: [],
          completed: [],
        };
      }
      if (order.status === 'pending') {
        acc[userKey].pending.push(order);
      } else {
        acc[userKey].completed.push(order);
      }
      return acc;
    }, {} as Record<string, { userName: string; pending: Order[]; completed: Order[] }>);
  };

  const userGroupedOrders = groupOrdersByUser(filteredOrders);

  if (adminRole === 'user' || !adminRole) {
    return (
       <div className="text-center text-muted-foreground py-10">
        You do not have permission to view orders.
      </div>
    )
  }

  if (filteredOrders.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10">
        No orders have been placed yet for this canteen.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {Object.entries(userGroupedOrders).map(([userId, { userName, pending, completed }]) => (
        <div key={userId}>
          <h3 className="text-2xl font-semibold mb-4 border-b pb-2">
            User: {userName}
          </h3>
          
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Pending Orders ({pending.length})
            </h4>
            {pending.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {pending.map((order) => (
                  <AccordionItem value={order.id} key={order.id}>
                    <AccordionTrigger>
                      <div className="flex justify-between w-full pr-4 items-center">
                        <span>
                          Order #{order.id.slice(-5)} -{" "}
                          <span className="font-mono">${order.total.toFixed(2)}</span>
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {order.date.toLocaleTimeString()}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 mb-4">
                        {order.items.map((item) => (
                          <li key={item.id} className="flex justify-between">
                            <span>
                              {item.name}{" "}
                              <span className="text-muted-foreground">
                                x {item.quantity}
                              </span>
                            </span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                      <Button onClick={() => completeOrder(order.id)}>
                        Mark as Completed
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <p className="text-muted-foreground">No pending orders for this user.</p>
            )}
          </div>

          <div className="mt-8">
            <h4 className="text-xl font-semibold mb-4">
              Completed Orders ({completed.length})
            </h4>
            {completed.length > 0 ? (
              <div className="space-y-2">
                {completed.map((order) => (
                  <div
                    key={order.id}
                    className="flex justify-between items-center p-3 border rounded-md bg-muted/50"
                  >
                    <span>
                      Order #{order.id.slice(-5)} -{" "}
                      <span className="font-mono">${order.total.toFixed(2)}</span>
                    </span>
                    <Badge variant="secondary">Completed</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No completed orders for this user.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

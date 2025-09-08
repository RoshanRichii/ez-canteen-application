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

export function OrderViewer() {
  const { orders, completeOrder, adminRole } = useCanteen();

  const getFilteredOrders = () => {
    if (adminRole === 'ultimate') {
      return orders;
    }
    if (adminRole === 'north' || adminRole === 'south') {
      return orders.filter(order => order.items.every(item => item.canteen === adminRole));
    }
    return [];
  }

  const filteredOrders = getFilteredOrders();
  const pendingOrders = filteredOrders.filter((o) => o.status === "pending");
  const completedOrders = filteredOrders.filter((o) => o.status === "completed");
  
  if (adminRole === 'user' || !adminRole) {
    return (
       <div className="text-center text-muted-foreground py-10">
        You do not have permission to view orders.
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10">
        No orders have been placed yet.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Pending Orders ({pendingOrders.length})
        </h3>
        {pendingOrders.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {pendingOrders.map((order) => (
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
          <p className="text-muted-foreground">No pending orders.</p>
        )}
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Completed Orders ({completedOrders.length})
        </h3>
        {completedOrders.length > 0 ? (
          <div className="space-y-2">
            {completedOrders.map((order) => (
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
          <p className="text-muted-foreground">No completed orders yet.</p>
        )}
      </div>
    </div>
  );
}

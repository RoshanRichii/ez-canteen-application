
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
import type { Order, OrderStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Separator } from "../ui/separator";

export function OrderViewer() {
  const { orders, updateOrderStatus, adminRole } = useCanteen();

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
          active: [],
          completed: [],
        };
      }
      if (order.status === 'completed') {
        acc[userKey].completed.push(order);
      } else {
        acc[userKey].active.push(order);
      }
      return acc;
    }, {} as Record<string, { userName: string; active: Order[]; completed: Order[] }>);
  };
  
  const userGroupedOrders = groupOrdersByUser(filteredOrders.sort((a,b) => b.date.getTime() - a.date.getTime()));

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
  
  const getStatusVariant = (status: OrderStatus): "default" | "secondary" | "outline" => {
    switch (status) {
      case "completed":
        return "default";
      case "in-progress":
        return "secondary";
      case "pending":
      default:
        return "outline";
    }
  };

  const getStatusText = (status: OrderStatus) => {
     switch (status) {
      case "completed":
        return "Completed";
      case "in-progress":
        return "In Progress";
      case "pending":
        return "Pending";
    }
  }

  return (
    <div className="space-y-8">
      {Object.entries(userGroupedOrders).map(([userId, { userName, active, completed }]) => (
        <div key={userId}>
          <h3 className="text-2xl font-semibold mb-4 border-b pb-2">
            User: <span className="font-normal">{userName}</span>
          </h3>
          
          <div>
            <h4 className="text-xl font-semibold mb-2">
              Active Orders ({active.length})
            </h4>
            {active.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {active.map((order) => (
                  <AccordionItem value={order.id} key={order.id}>
                    <AccordionTrigger>
                      <div className="flex justify-between w-full pr-4 items-center">
                        <div className="flex flex-col text-left">
                           <span className="font-semibold">
                            Order #{order.id.slice(-6)} -{" "}
                            <span className="font-mono">${order.total.toFixed(2)}</span>
                           </span>
                           <span className="text-sm text-muted-foreground">
                            {order.date.toLocaleTimeString()}
                          </span>
                        </div>
                        <Badge variant={getStatusVariant(order.status)}>{getStatusText(order.status)}</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 mb-4">
                        {order.items.map((item) => (
                          <li key={item.id} className="flex justify-between">
                            <span>
                              {item.name}{" "}
                              <span className="text-muted-foreground">
                                &times; {item.quantity}
                              </span>
                            </span>
                            <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                       <Separator className="my-4" />
                       <div className="flex justify-end gap-2">
                        {order.status === 'pending' && (
                          <Button variant="outline" onClick={() => updateOrderStatus(order.id, 'in-progress')}>
                            Mark as In Progress
                          </Button>
                        )}
                        {order.status === 'in-progress' && (
                          <Button onClick={() => updateOrderStatus(order.id, 'completed')}>
                            Mark as Completed
                          </Button>
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <p className="text-muted-foreground">No active orders for this user.</p>
            )}
          </div>

          <div className="mt-8">
            <h4 className="text-xl font-semibold mb-2">
              Completed Orders ({completed.length})
            </h4>
            {completed.length > 0 ? (
              <div className="space-y-2">
                {completed.map((order) => (
                  <div
                    key={order.id}
                    className="flex justify-between items-center p-3 border rounded-md bg-muted/50"
                  >
                     <div className="flex flex-col">
                       <span className="font-semibold">
                        Order #{order.id.slice(-6)} -{" "}
                        <span className="font-mono">${order.total.toFixed(2)}</span>
                       </span>
                       <span className="text-sm text-muted-foreground">
                        {order.date.toLocaleTimeString()}
                      </span>
                    </div>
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

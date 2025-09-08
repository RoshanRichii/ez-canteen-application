
"use client";

import { AppHeader } from "@/components/AppHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCanteen } from "@/providers/CanteenProvider";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/data";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const { orders } = useCanteen();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // For now, we assume a single user 'user123'. In a real app, you'd get this from auth.
  const userOrders = orders.filter((order) => order.userId === "user123");

  const getStatusVariant = (
    status: OrderStatus
  ): "default" | "secondary" | "outline" => {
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
    <>
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">
            Your Orders
          </h1>
          <p className="text-lg text-muted-foreground">
            Check the status of your past and current orders.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Order History</CardTitle>
          </CardHeader>
          <CardContent>
            {userOrders.length > 0 ? (
              <Accordion type="multiple" className="w-full space-y-4">
                {userOrders.map((order) => (
                  <AccordionItem value={order.id} key={order.id} className="border rounded-lg px-4">
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex justify-between w-full items-center">
                        <div className="flex flex-col text-left">
                           <span className="font-semibold">
                            Order #{order.id.slice(-6)}
                          </span>
                           <span className="text-sm text-muted-foreground">
                            {isClient ? `${order.date.toLocaleDateString()} - ${order.date.toLocaleTimeString()}` : '...'}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 pr-4">
                          <span className="font-mono text-lg">${order.total.toFixed(2)}</span>
                          <Badge variant={getStatusVariant(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 pt-4">
                        {order.items.map((item) => (
                          <li
                            key={item.id}
                            className="flex justify-between items-center"
                          >
                            <span>
                              {item.name}{" "}
                              <span className="text-muted-foreground text-sm">
                                &times; {item.quantity}
                              </span>
                            </span>
                            <span className="font-mono">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                You haven't placed any orders yet.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </>
  );
}

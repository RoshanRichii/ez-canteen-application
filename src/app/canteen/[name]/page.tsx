
"use client";

import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { useCanteen } from "@/providers/CanteenProvider";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import type { MenuItem } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useParams } from 'next/navigation';

export default function CanteenMenuPage() {
  const params = useParams();
  const { menuItems, addToCart, cart } = useCanteen();
  const { toast } = useToast();

  const canteenName = (Array.isArray(params.name) ? params.name[0] : params.name) as "north" | "south";
  const canteenMenu = menuItems.filter((item) => item.canteen === canteenName);

  if (!["north", "south"].includes(canteenName)) {
    return (
      <div className="flex-1 flex items-center justify-center">
        Canteen not found.
      </div>
    );
  }

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    toast({
      title: `${item.name} added to cart!`,
    });
  };

  const isOtherCanteenInCart = cart.length > 0 && cart[0].canteen !== canteenName;

  const capitalizedCanteenName =
    canteenName.charAt(0).toUpperCase() + canteenName.slice(1);

  return (
    <>
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">
            {capitalizedCanteenName} Canteen Menu
          </h1>
          <p className="text-lg text-muted-foreground">
            Delicious meals waiting for you.
          </p>
           {isOtherCanteenInCart && (
            <p className="text-destructive mt-2">
              You have items from another canteen in your cart. You can only order from one canteen at a time.
            </p>
          )}
        </div>
        {canteenMenu.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {canteenMenu.map((item) => (
              <Card key={String(item.id)} className={cn("flex flex-col", isOtherCanteenInCart && "opacity-50 pointer-events-none")}>
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-t-lg"
                      data-ai-hint="food item"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </CardContent>
                <CardFooter className="p-4 flex justify-between items-center">
                  <span className="font-bold text-lg">
                    ${item.price.toFixed(2)}
                  </span>
                  <Button onClick={() => handleAddToCart(item)} disabled={isOtherCanteenInCart}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            The menu for this canteen is currently empty.
          </div>
        )}
      </main>
    </>
  );
}



"use client";

import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCanteen } from "@/providers/CanteenProvider";
import { useToast } from "@/hooks/use-toast";
import type { MenuItem } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useParams } from 'next/navigation';
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

export default function CanteenMenuPage() {
  const params = useParams();
  const { menuItems, addToCart, cart } = useCanteen();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  const canteenName = (Array.isArray(params.name) ? params.name[0] : params.name) as "north" | "south";
  
  useEffect(() => {
    // This effect now correctly waits for menuItems to be loaded client-side
    // to avoid hydration mismatch.
    if (menuItems.length > 0) {
      setIsLoading(false);
    } else {
      // If there's no saved menu, it might be the initial load or an empty menu.
      // We check localStorage directly to be sure. If it's not there, we assume not loading.
      const savedMenu = localStorage.getItem("menuItems");
      if (savedMenu === null) {
        setIsLoading(false);
      }
    }
  }, [menuItems]);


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
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
               <Card key={i} className="flex flex-col">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Skeleton className="h-full w-full" />
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-1">
                   <Skeleton className="h-5 w-3/4 mb-2" />
                   <Skeleton className="h-4 w-full" />
                </CardContent>
                <CardFooter className="p-4 flex justify-between items-center">
                   <Skeleton className="h-6 w-1/4" />
                   <Skeleton className="h-10 w-24" />
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : canteenMenu.length > 0 ? (
          <div className="grid grid-cols-1 smबिनgrid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                   <CardTitle>{item.name}</CardTitle>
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

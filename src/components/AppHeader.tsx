
"use client";

import Link from "next/link";
import { Coffee, ShoppingCart, LogOut, Package } from "lucide-react";
import { Button } from "./ui/button";
import { useCanteen } from "@/providers/CanteenProvider";
import { CartSheet } from "./CartSheet";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function AppHeader() {
  const { cartCount, logout } = useCanteen();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const router = useRouter();
  
  const handleLogout = () => {
    logout();
    router.push('/');
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between">
          <Link href="/canteens" className="flex items-center gap-2">
            <Coffee className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold font-headline">
              Canteen Connect
            </span>
          </Link>
          <div className="flex items-center gap-2">
             <Button
              variant="ghost"
              size="icon"
              asChild
            >
              <Link href="/orders">
                <Package className="h-5 w-5" />
                <span className="sr-only">Your Orders</span>
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCartOpen(true)}
              className="relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {cartCount}
                </span>
              )}
              <span className="sr-only">Open Cart</span>
            </Button>
             <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5" />
              <span className="sr-only">Logout</span>
            </Button>
          </div>
        </div>
      </header>
      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}

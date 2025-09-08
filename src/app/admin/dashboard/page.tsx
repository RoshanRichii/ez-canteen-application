"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuManager } from "@/components/admin/MenuManager";
import { OrderViewer } from "@/components/admin/OrderViewer";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogOut } from "lucide-react";
import { useCanteen } from "@/providers/CanteenProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboardPage() {
  const { adminRole, logout } = useCanteen();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (adminRole !== undefined) {
      setIsLoading(false);
      if (adminRole === 'user' || !adminRole) {
        router.push('/admin/login');
      }
    }
  }, [adminRole, router]);

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  const getTabs = () => {
    if (adminRole === 'ultimate' || adminRole === 'north' || adminRole === 'south') {
      return (
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="orders">Live Orders</TabsTrigger>
          <TabsTrigger value="menu">Menu Management</TabsTrigger>
        </TabsList>
      );
    }
    return null;
  };
  
  const getDefaultTab = () => {
     if (adminRole === 'north' || adminRole === 'south') {
      return 'orders';
    }
    return 'orders';
  }

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="space-y-4 w-full max-w-4xl p-4">
          <Skeleton className="h-16 w-1/3" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (adminRole === 'user' || !adminRole) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Redirecting to login...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold font-headline">Admin Dashboard</h1>
        </div>
        <Button variant="outline" className="ml-auto" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </header>
      <main className="p-4 sm:px-6">
        <Tabs defaultValue={getDefaultTab()}>
          {getTabs()}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Live Orders</CardTitle>
                <CardDescription>
                  View and manage incoming user orders.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <OrderViewer />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="menu">
            <Card>
              <CardHeader>
                <CardTitle>Menu Management</CardTitle>
                <CardDescription>
                  Add, edit, or remove items from the canteen menus.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MenuManager />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}


"use client";

import type { ReactNode } from "react";
import React, { createContext, useContext, useState, useEffect } from "react";
import type { MenuItem, CartItem, Order, UserRole, AdminRole, OrderStatus } from "@/lib/data";
import { menuItems as initialMenuItems } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

interface CanteenContextType {
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  adminRole: UserRole | null | undefined;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  placeOrder: () => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  addMenuItem: (item: Omit<MenuItem, "id" | 'image'>) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (itemId: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  login: (role: UserRole) => void;
  logout: () => void;
}

const CanteenContext = createContext<CanteenContextType | undefined>(undefined);

export const CanteenProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [adminRole, setAdminRole] = useState<UserRole | null | undefined>(undefined);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

   useEffect(() => {
    
    try {
      const savedMenu = localStorage.getItem("menuItems");
      if (savedMenu) {
        const parsedMenu = JSON.parse(savedMenu);
        if (Array.isArray(parsedMenu)) {
          setMenuItems(parsedMenu);
        } else {
           setMenuItems(initialMenuItems);
        }
      } else {
        setMenuItems(initialMenuItems);
      }

      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }

      const savedOrders = localStorage.getItem("orders");
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders).map((o: Order) => ({
          ...o,
          date: new Date(o.date),
        })));
      }
      
      setAdminRole(localStorage.getItem("userRole") as UserRole | null);
    } catch (e) {
      console.error("Failed to load from local storage", e);
      setMenuItems(initialMenuItems);
      setCart([]);
      setOrders([]);
      setAdminRole(null);
    } finally {
      setIsInitialLoad(false);
    }
    
  }, []);

  useEffect(() => {
    if (!isInitialLoad) {
      localStorage.setItem("menuItems", JSON.stringify(menuItems));
    }
  }, [menuItems, isInitialLoad]);

  useEffect(() => {
     if (!isInitialLoad) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, isInitialLoad]);

  useEffect(() => {
     if (!isInitialLoad) {
      localStorage.setItem("orders", JSON.stringify(orders));
    }
  }, [orders, isInitialLoad]);
  
  useEffect(() => {
    if (adminRole !== undefined) {
      if(adminRole) {
        localStorage.setItem("userRole", adminRole);
      } else if (adminRole === null) {
        localStorage.removeItem("userRole");
      }
    }
  }, [adminRole]);

  const addToCart = (itemToAdd: MenuItem) => {
    setCart((prevCart) => {
      if (prevCart.length > 0 && prevCart[0].canteen !== itemToAdd.canteen) {
        toast({
          variant: "destructive",
          title: "Cannot mix canteens",
          description: "You can only order from one canteen at a time. Please clear your cart first.",
        });
        return prevCart;
      }
      const existingItem = prevCart.find((item) => item.id === itemToAdd.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === itemToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item.id !== itemId);
      }
      return prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      );
    });
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newOrder: Order = {
      id: new Date().getTime().toString(),
      userId: 'user123', // Static for now, would be dynamic in a real app
      userName: 'Test User', // Static for now
      canteen: cart[0].canteen,
      items: cart,
      total: cartTotal,
      date: new Date(),
      status: "pending",
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setCart([]);
  };

  const clearCart = () => setCart([]);

  const addMenuItem = (item: Omit<MenuItem, "id" | 'image'>) => {
    const newItem: MenuItem = { 
      ...item, 
      id: new Date().getTime(),
      image: `https://picsum.photos/seed/${item.name.replace(/\s/g, '-')}/600/400`
    };
    setMenuItems((prev) => [...prev, newItem]);
  };

  const updateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  };

  const deleteMenuItem = (itemId: number) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
    if(status === 'completed') {
      toast({
        title: "Order Completed!",
        description: `Order #${orderId.slice(-6)} is now complete.`,
      })
    }
  };
  
  const login = (role: UserRole) => {
    setAdminRole(role);
  };

  const logout = () => {
    setAdminRole(null);
    setCart([]);
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CanteenContext.Provider
      value={{
        menuItems,
        cart,
        orders,
        adminRole,
        addToCart,
        removeFromCart,
        updateQuantity,
        placeOrder,
        clearCart,
        cartCount,
        cartTotal,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        updateOrderStatus,
        login,
        logout
      }}
    >
      {children}
    </CanteenContext.Provider>
  );
};

export const useCanteen = () => {
  const context = useContext(CanteenContext);
  if (context === undefined) {
    throw new Error("useCanteen must be used within a CanteenProvider");
  }
  return context;
};

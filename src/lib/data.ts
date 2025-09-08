
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  canteen: "north" | "south";
}

export const menuItems: MenuItem[] = [
  // North Canteen
  {
    id: 1,
    name: "Classic Burger",
    description:
      "A juicy beef patty with fresh lettuce, tomato, and our special sauce.",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1998&auto=format&fit=crop",
    canteen: "north",
  },
  {
    id: 2,
    name: "Chicken Wrap",
    description:
      "Grilled chicken, mixed greens, and ranch dressing in a warm tortilla.",
    price: 6.5,
    image: "https://images.unsplash.com/photo-1592415486699-51ecb9b4e345?q=80&w=2888&auto=format&fit=crop",
    canteen: "north",
  },
  {
    id: 3,
    name: "Veggie Pizza",
    description:
      "A delicious pizza topped with bell peppers, onions, olives, and mushrooms.",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2940&auto=format&fit=crop",
    canteen: "north",
  },
  {
    id: 4,
    name: "French Fries",
    description: "Crispy golden french fries, lightly salted.",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=2940&auto=format&fit=crop",
    canteen: "north",
  },

  // South Canteen
  {
    id: 5,
    name: "Spicy Noodle Bowl",
    description:
      "Stir-fried noodles with vegetables and a spicy szechuan sauce.",
    price: 7.5,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=2792&auto=format&fit=crop",
    canteen: "south",
  },
  {
    id: 6,
    name: "Fruit Smoothie",
    description: "A refreshing blend of strawberries, bananas, and yogurt.",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1610970881699-44a5c8a0f493?q=80&w=2787&auto=format&fit=crop",
    canteen: "south",
  },
  {
    id: 7,
    name: "Avocado Toast",
    description:
      "Smashed avocado on toasted sourdough, topped with chili flakes.",
    price: 5.0,
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=2806&auto=format&fit=crop",
    canteen: "south",
  },
  {
    id: 8,
    name: "Iced Coffee",
    description: "Chilled coffee served over ice, with a splash of milk.",
    price: 3.5,
    image: "https://images.unsplash.com/photo-1517701550927-30cf2ba2dba5?q=80&w=2787&auto=format&fit=crop",
    canteen: "south",
  },
];

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = "pending" | "in-progress" | "completed";

export interface Order {
  id: string;
  userId: string;
  userName: string;
  canteen: "north" | "south";
  items: CartItem[];
  total: number;
  date: Date;
  status: OrderStatus;
}

export type AdminRole = 'north' | 'south' | 'ultimate';
export type UserRole = 'user' | AdminRole;

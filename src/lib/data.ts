
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  canteen: "north" | "south";
  image: string;
}

export const menuItems: MenuItem[] = [
  // North Canteen
  {
    id: 1,
    name: "Classic Burger",
    description:
      "A juicy beef patty with fresh lettuce, tomato, and our special sauce.",
    price: 5.99,
    canteen: "north",
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Chicken Wrap",
    description:
      "Grilled chicken, mixed greens, and ranch dressing in a warm tortilla.",
    price: 6.5,
    canteen: "north",
    image:
      "https://images.unsplash.com/photo-1629503539829-57e076985a97?q=80&w=2934&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Veggie Pizza",
    description:
      "A delicious pizza topped with bell peppers, onions, olives, and mushrooms.",
    price: 8.99,
    canteen: "north",
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=2828&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "French Fries",
    description: "Crispy golden french fries, lightly salted.",
    price: 2.99,
    canteen: "north",
    image:
      "https://images.unsplash.com/photo-1576107232684-897f39c8b8d2?q=80&w=2848&auto=format&fit=crop",
  },

  // South Canteen
  {
    id: 5,
    name: "Spicy Noodle Bowl",
    description:
      "Stir-fried noodles with vegetables and a spicy szechuan sauce.",
    price: 7.5,
    canteen: "south",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=2792&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Fruit Smoothie",
    description: "A refreshing blend of strawberries, bananas, and yogurt.",
    price: 4.5,
    canteen: "south",
    image:
      "https://images.unsplash.com/photo-1610970881699-44a5c8a01490?q=80&w=2787&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Avocado Toast",
    description:
      "Smashed avocado on toasted sourdough, topped with chili flakes.",
    price: 5.0,
    canteen: "south",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2930&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Iced Coffee",
    description: "Chilled coffee served over ice, with a splash of milk.",
    price: 3.5,
    canteen: "south",
    image:
      "https://images.unsplash.com/photo-1517701550927-4e4B36196536?q=80&w=2787&auto=format&fit=crop",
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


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
    image: "https://picsum.photos/seed/classic-burger/600/400",
    canteen: "north",
  },
  {
    id: 2,
    name: "Chicken Wrap",
    description:
      "Grilled chicken, mixed greens, and ranch dressing in a warm tortilla.",
    price: 6.5,
    image: "https://picsum.photos/seed/chicken-wrap/600/400",
    canteen: "north",
  },
  {
    id: 3,
    name: "Veggie Pizza",
    description:
      "A delicious pizza topped with bell peppers, onions, olives, and mushrooms.",
    price: 8.99,
    image: "https://picsum.photos/seed/veggie-pizza/600/400",
    canteen: "north",
  },
  {
    id: 4,
    name: "French Fries",
    description: "Crispy golden french fries, lightly salted.",
    price: 2.99,
    image: "https://picsum.photos/seed/french-fries/600/400",
    canteen: "north",
  },

  // South Canteen
  {
    id: 5,
    name: "Spicy Noodle Bowl",
    description:
      "Stir-fried noodles with vegetables and a spicy szechuan sauce.",
    price: 7.5,
    image: "https://picsum.photos/seed/spicy-noodles/600/400",
    canteen: "south",
  },
  {
    id: 6,
    name: "Fruit Smoothie",
    description: "A refreshing blend of strawberries, bananas, and yogurt.",
    price: 4.5,
    image: "https://picsum.photos/seed/fruit-smoothie/600/400",
    canteen: "south",
  },
  {
    id: 7,
    name: "Avocado Toast",
    description:
      "Smashed avocado on toasted sourdough, topped with chili flakes.",
    price: 5.0,
    image: "https://picsum.photos/seed/avocado-toast/600/400",
    canteen: "south",
  },
  {
    id: 8,
    name: "Iced Coffee",
    description: "Chilled coffee served over ice, with a splash of milk.",
    price: 3.5,
    image: "https://picsum.photos/seed/iced-coffee/600/400",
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

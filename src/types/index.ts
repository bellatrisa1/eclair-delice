// Типы продуктов и категорий
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'eclair' | 'cake' | 'pastry' | 'cookie';
  image: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered';
  createdAt: string;
  deliveryAddress: string;
  contactPhone: string;
  notes?: string;
}

export type OrderStatus = Order['status'];

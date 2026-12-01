export interface Product {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  image: string;
  categoryId: string;
  isBestSeller: boolean;
  isAvailable: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  order: number;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}

export type OrderStatus = 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface Favorite {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  createdAt: string;
}

export interface PointsTransaction {
  id: string;
  userId: string;
  type: 'earned' | 'redeemed';
  amount: number;
  description: string;
  orderId?: string;
  rewardId?: string;
  createdAt: string;
}

export interface Reward {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  pointsCost: number;
  icon: string;
  isActive: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatarUrl?: string;
  pointsBalance: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
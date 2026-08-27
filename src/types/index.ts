export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  addresses: Address[];
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  house: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  enabled: boolean;
  order: number;
}

export interface Size {
  id: string;
  name: string;
  enabled: boolean;
  order: number;
}

export interface Crust {
  id: string;
  name: string;
  additionalPrice: number;
  description?: string;
  enabled: boolean;
}

export interface Topping {
  id: string;
  name: string;
  additionalPrice: number;
  category: 'veg' | 'non-veg';
  enabled: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  image?: string;
  enabled: boolean;
}

export interface ProductSizePrice {
  sizeId: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  foodType: 'veg' | 'non-veg';
  image: string;
  basePrice: number;
  preparationTime: number; // in minutes
  enabled: boolean;
  isBestseller: boolean;
  isRecommended: boolean;
  isNew: boolean;
  discountPercentage?: number;
  
  // Customization mappings
  sizes: ProductSizePrice[];
  crustIds: string[];
  toppingIds: string[];
  addOnIds: string[];
}

export interface Combo {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  discountPercentage?: number;
  enabled: boolean;
  items: string[]; // text descriptions or product IDs
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  expiryDate: string;
  enabled: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  image: string;
  enabled: boolean;
}

export type OrderStatus = 'Order Placed' | 'Order Confirmed' | 'Preparing' | 'Ready for Pickup' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Rejected';

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selectedSize?: Size;
  selectedCrust?: Crust;
  selectedToppings: Topping[];
  selectedAddOns: AddOn[];
  itemTotal: number;
}

export interface Order {
  id: string; // TPP-2026-XXXX
  customerId: string;
  customerName: string;
  customerPhone: string;
  address: Address;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  total: number;
  paymentMethod: 'Cash on Delivery' | 'Online Payment - Demo';
  status: OrderStatus;
  deliveryDistance: number;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  orderId: string;
  customerId: string;
  customerName: string;
  rating: number; // 1-5
  comment: string;
  status: 'pending' | 'approved' | 'hidden';
  createdAt: string;
}

export interface DeliverySettings {
  maxRadius: number; // 10
  freeRadius: number; // 4
  perKmCharge: number; // 10
  minOrder: number; // 249
}

export interface RestaurantSettings {
  name: string;
  phone: string;
  openTime: string; // '09:00'
  closeTime: string; // '23:00'
  address: string;
  mapsLink: string;
  logo: string;
  banner: string;
  about: string;
  isManuallyClosed: boolean;
  deliverySettings: DeliverySettings;
}

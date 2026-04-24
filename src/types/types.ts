import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type CategoryId =
  | 'tshirt'
  | 'pant'
  | 'dress'
  | 'jacket'
  | 'shoes'
  | 'bag';
export type Gender = 'men' | 'women' | 'unisex' | 'kids';
export type SizeLabel = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  gender: Gender;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  sizes: SizeLabel[];
  colors: ColorOption[];
  description: string;
  styleLabel: string;
  isNew: boolean;
  isFavorite: boolean;
  inStock: boolean;
}

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
}
export interface BannerSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
}
export interface FilterTag {
  id: string;
  label: string;
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2: string;
}
export interface ShippingType {
  id: string;
  name: string;
  eta: string;
  price: number;
}
export interface CartEntry {
  product: Product;
  qty: number;
  size: string;
}
export interface SavedCard {
  id: string;
  holderName: string;
  number: string;
  expiry: string;
  cvv: string;
  network: 'visa' | 'mastercard' | 'amex';
}

export type OrderStatus = 'active' | 'completed' | 'cancelled';
export interface Order {
  id: string;
  productId: string;
  name: string;
  image: string;
  size: string;
  qty: number;
  price: number;
  status: OrderStatus;
  placedAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  gender?: string;
}
export interface AppNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  time: string;
  date: string;
  read: boolean;
}

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED' | 'JPY';
export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  label: string;
  flag: string;
}

export interface Coupon {
  id: string;
  code: string;
  subtitle: string;
  description: string;
  minCartValue: number;
}

export type CheckoutStackParamList = {
  Checkout: undefined;
  ShippingAddress: undefined;
  ChooseShipping: undefined;
  PaymentMethods: undefined;
  AddCard: undefined;
  PaymentSuccess: undefined;
};

export type CheckoutNavProp<T extends keyof CheckoutStackParamList> =
  NativeStackNavigationProp<CheckoutStackParamList, T>;

export type CheckoutRouteProp<T extends keyof CheckoutStackParamList> =
  RouteProp<CheckoutStackParamList, T>;

// ── Shared state ─────────────────────────────────────────────────────────────
export interface CheckoutState {
  selectedAddressId: string;
  selectedShippingId: string;
  selectedPaymentMethod: 'card' | 'paypal' | 'apple' | 'google';
  savedCardId: string | null;
}

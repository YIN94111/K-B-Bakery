export type RouteId =
  | 'home'
  | 'promo-catalog'
  | 'bread-catalog'
  | 'cake-catalog'
  | 'cookie-catalog'
  | 'cart'
  | 'checkout'
  | 'order-complete'
  | 'liked'
  | 'member'
  | 'points'
  | 'vouchers'
  | 'booking'
  | 'booking-complete'
  | 'booking-records'
  | 'about'
  | 'member-benefits'
  | 'faq';

export interface ProductItem {
  id: string;
  name: string;
  displayName?: string;
  searchKeywords?: string;
  meta: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  category: 'bread' | 'cake' | 'cookie' | 'promo';
  subCategory: string;
  img: string;
  order: number;
}

export interface CartItem {
  name: string;
  meta: string;
  price: number;
  img: string;
  qty: number;
}

export interface LikedItem {
  name: string;
  meta: string;
  price: number;
  img: string;
}

export interface OrderLineItem {
  name: string;
  meta: string;
  price: number;
  img: string;
  qty: number;
}

export interface OrderRecord {
  id: string;
  pickupDate: string;
  pickupTime: string;
  shipMode: 'pickup' | 'delivery';
  shipLabel: string;
  address: string;
  payMethod: string;
  status: '備貨中' | '製作中' | '已完成';
  total: number;
  pointsEarned: number;
  recipientName: string;
  recipientPhone: string;
  note?: string;
  items: OrderLineItem[];
}

export interface PointHistoryItem {
  id: string;
  type: 'earn' | 'redeem';
  title: string;
  subtitle: string;
  delta: number;
}

export interface VoucherItem {
  id: string;
  title: string;
  amount: number;
  description: string;
  code: string;
  expiry: string;
  status: 'active' | 'used' | 'expired';
  statusNote?: string;
}

export interface BookingRecord {
  id: string;
  date: string;
  dayLabel: string;
  time: string;
  party: string;
  seat: string;
  name: string;
  phone: string;
  note?: string;
  status: 'confirmed' | 'completed' | 'cancelled';
}

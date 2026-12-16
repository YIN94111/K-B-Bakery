import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_ORDERS,
  INITIAL_POINTS_HISTORY,
  INITIAL_VOUCHERS,
  KOBO_IMAGES,
  resolveKoboImage,
} from '../data/koboData';
import {
  BookingRecord,
  CartItem,
  LikedItem,
  OrderRecord,
  PointHistoryItem,
  RouteId,
  VoucherItem,
} from '../types/kobo';

interface KoboContextValue {
  route: RouteId;
  navigate: (to: RouteId, options?: { scrollToOrders?: boolean }) => void;
  scrollToOrdersFlag: boolean;
  clearScrollToOrdersFlag: () => void;

  cart: CartItem[];
  cartCount: number;
  addToCart: (item: Omit<CartItem, 'qty'>) => void;
  updateCartQty: (name: string, delta: number) => void;
  removeFromCart: (name: string) => void;

  liked: LikedItem[];
  likedCount: number;
  isLiked: (name: string) => boolean;
  toggleLiked: (item: LikedItem) => void;
  removeLiked: (name: string) => void;

  orders: OrderRecord[];
  latestOrder: OrderRecord;
  placeOrder: (params: {
    shipMode: 'pickup' | 'delivery';
    pickupDate: string;
    pickupTime: string;
    address: string;
    recipientName: string;
    recipientPhone: string;
    note: string;
    payMethod: string;
    discount: number;
    usedVoucherId?: string;
  }) => OrderRecord;
  selectOrderForDetail: (orderId: string) => void;

  pointsBalance: number;
  pointsHistory: PointHistoryItem[];
  redeemReward: (reward: {
    title: string;
    cost: number;
    amount: number;
    code: string;
    description: string;
  }) => { ok: boolean; message: string };

  vouchers: VoucherItem[];
  activeVouchersCount: number;

  bookings: BookingRecord[];
  latestBooking: BookingRecord;
  createBooking: (params: {
    date: string;
    time: string;
    party: string;
    seat: string;
    name: string;
    phone: string;
    note: string;
  }) => BookingRecord;
  cancelBooking: (bookingId: string) => void;
}

const KoboContext = createContext<KoboContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function safeWriteStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function getChineseWeekdayLabel(dateStr: string): string {
  const days = ['（日）', '（一）', '（二）', '（三）', '（四）', '（五）', '（六）'];
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return '';
  return days[parsed.getDay()] ?? '';
}

export const KoboProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteId>('home');
  const [scrollToOrdersFlag, setScrollToOrdersFlag] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>('kobo_cart', []).map((item) => ({
      ...item,
      img: resolveKoboImage(item.img, item.name),
    })),
  );
  const [liked, setLiked] = useState<LikedItem[]>(() =>
    safeReadStorage<LikedItem[]>('kobo_liked', []).map((item) => ({
      ...item,
      img: resolveKoboImage(item.img, item.name),
    })),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    safeReadStorage<OrderRecord[]>('kobo_orders', INITIAL_ORDERS).map((order) => ({
      ...order,
      items: order.items.map((item) => ({
        ...item,
        img: resolveKoboImage(item.img, item.name),
      })),
    })),
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    () => INITIAL_ORDERS[0].id,
  );
  const [pointsBalance, setPointsBalance] = useState<number>(() =>
    safeReadStorage<number>('kobo_points_balance', 320),
  );
  const [pointsHistory, setPointsHistory] = useState<PointHistoryItem[]>(() =>
    safeReadStorage<PointHistoryItem[]>('kobo_points_history', INITIAL_POINTS_HISTORY),
  );
  const [vouchers, setVouchers] = useState<VoucherItem[]>(() =>
    safeReadStorage<VoucherItem[]>('kobo_vouchers', INITIAL_VOUCHERS),
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    safeReadStorage<BookingRecord[]>('kobo_bookings', INITIAL_BOOKINGS),
  );
  const [selectedBookingId, setSelectedBookingId] = useState<string>(
    () => INITIAL_BOOKINGS[0].id,
  );

  useEffect(() => {
    safeWriteStorage('kobo_cart', cart);
  }, [cart]);

  useEffect(() => {
    safeWriteStorage('kobo_liked', liked);
  }, [liked]);

  useEffect(() => {
    safeWriteStorage('kobo_orders', orders);
  }, [orders]);

  useEffect(() => {
    safeWriteStorage('kobo_points_balance', pointsBalance);
  }, [pointsBalance]);

  useEffect(() => {
    safeWriteStorage('kobo_points_history', pointsHistory);
  }, [pointsHistory]);

  useEffect(() => {
    safeWriteStorage('kobo_vouchers', vouchers);
  }, [vouchers]);

  useEffect(() => {
    safeWriteStorage('kobo_bookings', bookings);
  }, [bookings]);

  const navigate = (to: RouteId, options?: { scrollToOrders?: boolean }) => {
    setRoute(to);
    if (options?.scrollToOrders) {
      setScrollToOrdersFlag(true);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const clearScrollToOrdersFlag = () => setScrollToOrdersFlag(false);

  const addToCart = (item: Omit<CartItem, 'qty'>) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.name === item.name);
      if (existing) {
        return prev.map((c) => (c.name === item.name ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          name: item.name,
          meta: item.meta || '當日新鮮烘焙',
          price: item.price || 0,
          img: item.img || KOBO_IMAGES.cakeFigEarlgrey,
          qty: 1,
        },
      ];
    });
  };

  const updateCartQty = (name: string, delta: number) => {
    setCart((prev) =>
      prev.map((c) => (c.name === name ? { ...c, qty: Math.max(1, c.qty + delta) } : c)),
    );
  };

  const removeFromCart = (name: string) => {
    setCart((prev) => prev.filter((c) => c.name !== name));
  };

  const isLiked = (name: string) => liked.some((it) => it.name === name);

  const toggleLiked = (item: LikedItem) => {
    setLiked((prev) => {
      const exists = prev.some((it) => it.name === item.name);
      if (exists) {
        return prev.filter((it) => it.name !== item.name);
      }
      return [...prev, item];
    });
  };

  const removeLiked = (name: string) => {
    setLiked((prev) => prev.filter((it) => it.name !== name));
  };

  const placeOrder: KoboContextValue['placeOrder'] = (params) => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shipFee = params.shipMode === 'delivery' ? 180 : 0;
    const total = subtotal > 0 ? Math.max(0, subtotal + shipFee - params.discount) : 0;
    const earned = Math.floor(total / 100);
    const now = new Date();
    const orderNum = `#KB${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate(),
    ).padStart(2, '0')}${String(Math.floor(10 + Math.random() * 89))}`;

    const newOrder: OrderRecord = {
      id: orderNum,
      pickupDate: params.pickupDate,
      pickupTime: params.pickupTime,
      shipMode: params.shipMode,
      shipLabel: params.shipMode === 'delivery' ? '黑貓低溫宅配' : '青田街門市自取',
      address:
        params.shipMode === 'delivery'
          ? params.address || '台北市大安區'
          : '台北市大安區青田街 8 巷 12 號',
      payMethod: params.payMethod,
      status: '備貨中',
      total,
      pointsEarned: earned,
      recipientName: params.recipientName || '林語彤',
      recipientPhone: params.recipientPhone || '0912-345-678',
      note: params.note,
      items: cart.map((c) => ({
        name: c.name,
        meta: c.meta,
        price: c.price,
        img: c.img,
        qty: c.qty,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newOrder.id);
    setCart([]);

    if (earned > 0) {
      setPointsBalance((prev) => prev + earned);
      setPointsHistory((prev) => [
        {
          id: `pt-${Date.now()}`,
          type: 'earn',
          title: `訂單 ${newOrder.id} 消費累點`,
          subtitle: `${params.pickupDate} · ${newOrder.items[0]?.name ?? '線上訂購'}`,
          delta: earned,
        },
        ...prev,
      ]);
    }

    if (params.usedVoucherId) {
      setVouchers((prev) =>
        prev.map((v) =>
          v.id === params.usedVoucherId
            ? {
                ...v,
                status: 'used',
                statusNote: '已使用',
                expiry: `${params.pickupDate} 使用於線上結帳`,
              }
            : v,
        ),
      );
    }

    return newOrder;
  };

  const selectOrderForDetail = (orderId: string) => {
    setSelectedOrderId(orderId);
  };

  const redeemReward: KoboContextValue['redeemReward'] = (reward) => {
    if (pointsBalance < reward.cost) {
      return {
        ok: false,
        message: `點數不足，尚缺 ${reward.cost - pointsBalance} pt`,
      };
    }

    setPointsBalance((prev) => prev - reward.cost);
    setPointsHistory((prev) => [
      {
        id: `pt-${Date.now()}`,
        type: 'redeem',
        title: `兌換「${reward.title}」`,
        subtitle: '剛剛 · 已存入我的票券',
        delta: -reward.cost,
      },
      ...prev,
    ]);
    setVouchers((prev) => [
      {
        id: `v-${Date.now()}`,
        title: reward.title,
        amount: reward.amount,
        description: reward.description,
        code: reward.code,
        expiry: '有效期限至 2026-12-31',
        status: 'active',
      },
      ...prev,
    ]);

    return {
      ok: true,
      message: `已兌換「${reward.title}」`,
    };
  };

  const createBooking: KoboContextValue['createBooking'] = (params) => {
    const newBooking: BookingRecord = {
      id: `#KB-R${params.date.replace(/-/g, '')}`,
      date: params.date,
      dayLabel: getChineseWeekdayLabel(params.date),
      time: params.time,
      party: params.party,
      seat: params.seat,
      name: params.name,
      phone: params.phone,
      note: params.note,
      status: 'confirmed',
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSelectedBookingId(newBooking.id);
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)),
    );
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, it) => acc + (it.qty || 1), 0),
    [cart],
  );

  const likedCount = liked.length;
  const activeVouchersCount = useMemo(
    () => vouchers.filter((v) => v.status === 'active').length,
    [vouchers],
  );

  const latestOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) ?? orders[0] ?? INITIAL_ORDERS[0],
    [orders, selectedOrderId],
  );

  const latestBooking = useMemo(
    () => bookings.find((b) => b.id === selectedBookingId) ?? bookings[0] ?? INITIAL_BOOKINGS[0],
    [bookings, selectedBookingId],
  );

  const value: KoboContextValue = {
    route,
    navigate,
    scrollToOrdersFlag,
    clearScrollToOrdersFlag,
    cart,
    cartCount,
    addToCart,
    updateCartQty,
    removeFromCart,
    liked,
    likedCount,
    isLiked,
    toggleLiked,
    removeLiked,
    orders,
    latestOrder,
    placeOrder,
    selectOrderForDetail,
    pointsBalance,
    pointsHistory,
    redeemReward,
    vouchers,
    activeVouchersCount,
    bookings,
    latestBooking,
    createBooking,
    cancelBooking,
  };

  return <KoboContext.Provider value={value}>{children}</KoboContext.Provider>;
};

export function useKobo(): KoboContextValue {
  const ctx = useContext(KoboContext);
  if (!ctx) throw new Error('useKobo must be used inside KoboProvider');
  return ctx;
}

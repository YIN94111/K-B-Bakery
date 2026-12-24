import {
  BookingRecord,
  OrderRecord,
  PointHistoryItem,
  ProductItem,
  VoucherItem,
} from '../types/kobo';

import LOCAL_IMG_ATELIER from '../assets/images/kobo_atelier_table_1797409341921.jpg';
import LOCAL_IMG_FIG_CAKE from '../assets/images/kobo_fig_cake_1797409343107.jpg';
import LOCAL_IMG_MATCHA_ROLL from '../assets/images/kobo_matcha_roll_1797409342848.jpg';
import LOCAL_IMG_BASQUE_CAKE from '../assets/images/kobo_basque_cake_1797409342855.jpg';
import LOCAL_IMG_BREADS from '../assets/images/kobo_artisan_breads_1797409342736.jpg';
import LOCAL_IMG_COOKIES from '../assets/images/kobo_artisan_cookies_1797409344366.jpg';
import LOCAL_IMG_STRAWBERRY_CAKE from '../assets/images/kobo_strawberry_cake_1797409862939.jpg';
import LOCAL_IMG_CHOCOLATE_MILLE from '../assets/images/kobo_chocolate_mille_1797409863403.jpg';
import LOCAL_IMG_SALTED_BRIOCHE from '../assets/images/kobo_salted_brioche_1797409865242.jpg';
import LOCAL_IMG_FIG_WALNUT_BOULE from '../assets/images/kobo_fig_walnut_boule_1797409864094.jpg';
import LOCAL_IMG_MATCHA_SHOKUPAN from '../assets/images/kobo_matcha_shokupan_1797409865727.jpg';
import LOCAL_IMG_HOJICHA_PALMIER from '../assets/images/kobo_hojicha_palmier_1797409866254.jpg';
import LOCAL_IMG_MATCHA_SABLE from '../assets/images/kobo_matcha_sable_1797410088928.jpg';
import LOCAL_IMG_EARLGREY_COOKIE from '../assets/images/kobo_earlgrey_cookie_1797410088309.jpg';
import LOCAL_IMG_CHOCOLATE_FINANCIER from '../assets/images/kobo_chocolate_financier_1797410088369.jpg';

const LEGACY_LOCAL_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/kobo_atelier_table_1797409341921.jpg': LOCAL_IMG_ATELIER,
  '/src/assets/images/kobo_fig_cake_1797409343107.jpg': LOCAL_IMG_FIG_CAKE,
  '/src/assets/images/kobo_matcha_roll_1797409342848.jpg': LOCAL_IMG_MATCHA_ROLL,
  '/src/assets/images/kobo_basque_cake_1797409342855.jpg': LOCAL_IMG_BASQUE_CAKE,
  '/src/assets/images/kobo_artisan_breads_1797409342736.jpg': LOCAL_IMG_BREADS,
  '/src/assets/images/kobo_artisan_cookies_1797409344366.jpg': LOCAL_IMG_COOKIES,
  '/src/assets/images/kobo_strawberry_cake_1797409862939.jpg': LOCAL_IMG_STRAWBERRY_CAKE,
  '/src/assets/images/kobo_chocolate_mille_1797409863403.jpg': LOCAL_IMG_CHOCOLATE_MILLE,
  '/src/assets/images/kobo_salted_brioche_1797409865242.jpg': LOCAL_IMG_SALTED_BRIOCHE,
  '/src/assets/images/kobo_fig_walnut_boule_1797409864094.jpg': LOCAL_IMG_FIG_WALNUT_BOULE,
  '/src/assets/images/kobo_matcha_shokupan_1797409865727.jpg': LOCAL_IMG_MATCHA_SHOKUPAN,
  '/src/assets/images/kobo_hojicha_palmier_1797409866254.jpg': LOCAL_IMG_HOJICHA_PALMIER,
  '/src/assets/images/kobo_matcha_sable_1797410088928.jpg': LOCAL_IMG_MATCHA_SABLE,
  '/src/assets/images/kobo_earlgrey_cookie_1797410088309.jpg': LOCAL_IMG_EARLGREY_COOKIE,
  '/src/assets/images/kobo_chocolate_financier_1797410088369.jpg': LOCAL_IMG_CHOCOLATE_FINANCIER,
};

export const KOBO_IMAGES = {
  cakeFigEarlgrey: LOCAL_IMG_FIG_CAKE,
  cakeMatchaRoll: LOCAL_IMG_MATCHA_ROLL,
  atelierTable: LOCAL_IMG_ATELIER,
  categoryBreads: LOCAL_IMG_BREADS,
  cakeStrawberryShortcake: LOCAL_IMG_STRAWBERRY_CAKE,
  categoryCookies: LOCAL_IMG_COOKIES,
  cakeHojichaBasque: LOCAL_IMG_BASQUE_CAKE,
  breadCroissant: LOCAL_IMG_BREADS,
  cookieFrenchSable: LOCAL_IMG_MATCHA_SABLE,
  breadBrioche: LOCAL_IMG_SALTED_BRIOCHE,
  cookieEarlgreyButter: LOCAL_IMG_EARLGREY_COOKIE,
  cookieHojichaPalmier: LOCAL_IMG_HOJICHA_PALMIER,
  breadFigWalnut: LOCAL_IMG_FIG_WALNUT_BOULE,
  breadMatchaShokupan: LOCAL_IMG_MATCHA_SHOKUPAN,
  cakeChocolateMille: LOCAL_IMG_CHOCOLATE_MILLE,
  cakePeachOolongRoll: LOCAL_IMG_ATELIER,
  cookieChocolateFinancier: LOCAL_IMG_CHOCOLATE_FINANCIER,
};

export function resolveKoboImage(src: string, hint = ''): string {
  if (src && LEGACY_LOCAL_IMAGE_MAP[src]) {
    return LEGACY_LOCAL_IMAGE_MAP[src];
  }
  const isLegacyUrl =
    !src ||
    src.includes('lh3.googleusercontent.com/aida/') ||
    src.startsWith('/src/assets/images/');
  if (!isLegacyUrl) {
    return src;
  }
  const text = hint.toLowerCase();
  if (text.includes('無花果') && text.includes('伯爵')) return LOCAL_IMG_FIG_CAKE;
  if (text.includes('抹茶') && text.includes('生乳捲')) return LOCAL_IMG_MATCHA_ROLL;
  if (text.includes('抹茶') && text.includes('焙茶')) return LOCAL_IMG_MATCHA_ROLL;
  if (text.includes('鐵觀音') || text.includes('白桃')) return LOCAL_IMG_ATELIER;
  if (text.includes('巴斯克')) return LOCAL_IMG_BASQUE_CAKE;
  if (text.includes('千層')) return LOCAL_IMG_CHOCOLATE_MILLE;
  if (text.includes('費南雪')) return LOCAL_IMG_CHOCOLATE_FINANCIER;
  if (text.includes('草莓')) return LOCAL_IMG_STRAWBERRY_CAKE;
  if (text.includes('可頌')) return LOCAL_IMG_BREADS;
  if (text.includes('布里歐')) return LOCAL_IMG_SALTED_BRIOCHE;
  if (text.includes('歐包')) return LOCAL_IMG_FIG_WALNUT_BOULE;
  if (text.includes('吐司')) return LOCAL_IMG_MATCHA_SHOKUPAN;
  if (text.includes('沙布列') && text.includes('蝴蝶酥')) return LOCAL_IMG_COOKIES;
  if (text.includes('蝴蝶酥')) return LOCAL_IMG_HOJICHA_PALMIER;
  if (text.includes('沙布列')) return LOCAL_IMG_MATCHA_SABLE;
  if (text.includes('曲奇')) return LOCAL_IMG_EARLGREY_COOKIE;
  if (text.includes('餅乾')) return LOCAL_IMG_COOKIES;
  if (text.includes('麵包')) return LOCAL_IMG_BREADS;
  if (text.includes('茶室') || text.includes('門市') || text.includes('切片')) {
    return LOCAL_IMG_ATELIER;
  }
  return LOCAL_IMG_FIG_CAKE;
}

export const PROMO_SLIDES = [
  {
    id: 'slide-1',
    titleLine1: 'Today’s',
    titleLine2: 'Special',
    subtitle: '無花果伯爵茶戚風',
    badge: '季節限定 85 折',
    img: KOBO_IMAGES.cakeFigEarlgrey,
  },
  {
    id: 'slide-2',
    titleLine1: 'Autumn',
    titleLine2: 'Tea Box',
    subtitle: '抹茶＋焙茶雙入組',
    badge: '預訂享 NT$100 折抵',
    img: KOBO_IMAGES.cakeMatchaRoll,
  },
  {
    id: 'slide-3',
    titleLine1: 'Atelier',
    titleLine2: 'Pairing',
    subtitle: '門市午後切片＋茶飲',
    badge: '內用預約開放中',
    img: KOBO_IMAGES.atelierTable,
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 'top-1',
    name: '焙茶焦糖巴斯克',
    displayName: '焙茶焦糖巴斯克',
    meta: '蛋糕 · 6 吋',
    price: 1180,
    category: 'cake',
    subCategory: 'basque',
    img: KOBO_IMAGES.cakeHojichaBasque,
    badge: 'TOP 1',
    order: 1,
  },
  {
    id: 'top-2',
    name: '宇治抹茶栗子生乳捲',
    displayName: '宇治抹茶生乳捲',
    meta: '蛋糕 · 整條',
    price: 780,
    category: 'cake',
    subCategory: 'roll',
    img: KOBO_IMAGES.cakeMatchaRoll,
    badge: 'TOP 2',
    order: 2,
  },
  {
    id: 'top-3',
    name: '法國發酵奶油可頌',
    displayName: '發酵奶油可頌',
    meta: '麵包 · 當日現烤',
    price: 110,
    category: 'bread',
    subCategory: 'danish',
    img: KOBO_IMAGES.breadCroissant,
    badge: 'TOP 3',
    order: 3,
  },
  {
    id: 'top-4',
    name: '宇治抹茶法式沙布列',
    displayName: '法式沙布列餅乾',
    meta: '餅乾 · 8 入盒裝',
    price: 380,
    category: 'cookie',
    subCategory: 'sable',
    img: KOBO_IMAGES.cookieFrenchSable,
    badge: 'TOP 4',
    order: 4,
  },
  {
    id: 'top-5',
    name: '無花果伯爵茶戚風',
    displayName: '無花果伯爵戚風',
    meta: '蛋糕 · 6 吋',
    price: 1380,
    category: 'cake',
    subCategory: 'chiffon',
    img: KOBO_IMAGES.cakeFigEarlgrey,
    badge: 'TOP 5',
    order: 5,
  },
  {
    id: 'top-6',
    name: '鹽之花布里歐',
    displayName: '鹽之花布里歐',
    meta: '麵包 · 當日現烤',
    price: 135,
    category: 'bread',
    subCategory: 'artisan',
    img: KOBO_IMAGES.breadBrioche,
    badge: 'TOP 6',
    order: 6,
  },
  {
    id: 'top-7',
    name: '伯爵紅茶曲奇',
    displayName: '伯爵紅茶曲奇',
    meta: '餅乾 · 鐵盒 16 入',
    price: 450,
    category: 'cookie',
    subCategory: 'sable',
    img: KOBO_IMAGES.cookieEarlgreyButter,
    badge: 'TOP 7',
    order: 7,
  },
  {
    id: 'top-8',
    name: '草莓香緹鮮奶油蛋糕',
    displayName: '草莓香緹蛋糕',
    meta: '蛋糕 · 6 吋',
    price: 1480,
    category: 'cake',
    subCategory: 'chiffon',
    img: KOBO_IMAGES.cakeStrawberryShortcake,
    badge: 'TOP 8',
    order: 8,
  },
  {
    id: 'top-9',
    name: '焙茶焦糖蝴蝶酥',
    displayName: '焙茶焦糖蝴蝶酥',
    meta: '餅乾 · 10 入盒裝',
    price: 420,
    category: 'cookie',
    subCategory: 'puff',
    img: KOBO_IMAGES.cookieHojichaPalmier,
    badge: 'TOP 9',
    order: 9,
  },
  {
    id: 'top-10',
    name: '核桃無花果歐包',
    displayName: '核桃無花果歐包',
    meta: '麵包 · 天然酵母',
    price: 180,
    category: 'bread',
    subCategory: 'artisan',
    img: KOBO_IMAGES.breadFigWalnut,
    badge: 'TOP 10',
    order: 10,
  },
];

export const PROMO_PRODUCTS: ProductItem[] = [
  {
    id: 'promo-1',
    name: '無花果伯爵茶戚風',
    displayName: '無花果伯爵戚風',
    meta: 'Today’s Special',
    price: 1173,
    originalPrice: 1380,
    badge: '85 折',
    category: 'promo',
    subCategory: 'discount',
    img: KOBO_IMAGES.cakeFigEarlgrey,
    order: 1,
  },
  {
    id: 'promo-2',
    name: '抹茶焙茶雙入組',
    displayName: '抹茶＋焙茶雙入組',
    meta: 'Autumn Tea Box',
    price: 1460,
    originalPrice: 1560,
    badge: '折 $100',
    category: 'promo',
    subCategory: 'bundle',
    img: KOBO_IMAGES.cakeMatchaRoll,
    order: 2,
  },
  {
    id: 'promo-3',
    name: '門市午後切片茶飲',
    displayName: '午後切片＋茶飲',
    meta: 'Atelier Pairing',
    price: 420,
    originalPrice: 480,
    badge: '門市限定',
    category: 'promo',
    subCategory: 'atelier',
    img: KOBO_IMAGES.atelierTable,
    order: 3,
  },
  {
    id: 'promo-4',
    name: '發酵奶油可頌三入組',
    displayName: '發酵可頌 3 入組',
    meta: '晨間現烤優惠',
    price: 295,
    originalPrice: 330,
    badge: '9 折',
    category: 'promo',
    subCategory: 'discount',
    img: KOBO_IMAGES.breadCroissant,
    order: 4,
  },
  {
    id: 'promo-5',
    name: '沙布列蝴蝶酥禮盒',
    displayName: '沙布列蝴蝶酥組',
    meta: '常溫伴手禮盒',
    price: 720,
    originalPrice: 800,
    badge: '折 $80',
    category: 'promo',
    subCategory: 'bundle',
    img: KOBO_IMAGES.categoryCookies,
    order: 5,
  },
  {
    id: 'promo-6',
    name: '核桃無花果歐包',
    displayName: '核桃無花果歐包',
    meta: '週末烘焙特惠',
    price: 158,
    originalPrice: 180,
    badge: '88 折',
    category: 'promo',
    subCategory: 'discount',
    img: KOBO_IMAGES.breadFigWalnut,
    order: 6,
  },
];

export const BREAD_PRODUCTS: ProductItem[] = [
  {
    id: 'bread-1',
    name: '發酵奶油可頌',
    meta: '當日現烤 / 單顆',
    price: 110,
    category: 'bread',
    subCategory: 'danish',
    img: KOBO_IMAGES.breadCroissant,
    order: 1,
  },
  {
    id: 'bread-2',
    name: '鹽之花布里歐',
    meta: '當日現烤 / 單顆',
    price: 135,
    category: 'bread',
    subCategory: 'artisan',
    img: KOBO_IMAGES.breadBrioche,
    order: 2,
  },
  {
    id: 'bread-3',
    name: '核桃無花果歐包',
    meta: '天然酵母 / 整顆',
    price: 180,
    category: 'bread',
    subCategory: 'artisan',
    img: KOBO_IMAGES.breadFigWalnut,
    order: 3,
  },
  {
    id: 'bread-4',
    name: '抹茶紅豆生吐司',
    meta: '每日限量 / 半條',
    price: 240,
    category: 'bread',
    subCategory: 'toast',
    img: KOBO_IMAGES.breadMatchaShokupan,
    order: 4,
  },
];

export const CAKE_PRODUCTS: ProductItem[] = [
  {
    id: 'cake-1',
    name: '無花果伯爵茶戚風',
    displayName: '無花果伯爵戚風',
    meta: '6 吋 / 切片',
    price: 1380,
    category: 'cake',
    subCategory: 'chiffon',
    img: KOBO_IMAGES.cakeFigEarlgrey,
    order: 1,
  },
  {
    id: 'cake-2',
    name: '宇治抹茶栗子生乳捲',
    displayName: '宇治抹茶生乳捲',
    meta: '整條 / 切片',
    price: 780,
    category: 'cake',
    subCategory: 'roll',
    img: KOBO_IMAGES.cakeMatchaRoll,
    order: 2,
  },
  {
    id: 'cake-3',
    name: '焙茶焦糖巴斯克',
    displayName: '焙茶焦糖巴斯克',
    meta: '6 吋 / 切片',
    price: 1180,
    category: 'cake',
    subCategory: 'basque',
    img: KOBO_IMAGES.cakeHojichaBasque,
    order: 3,
  },
  {
    id: 'cake-4',
    name: '草莓香緹鮮奶油蛋糕',
    displayName: '草莓香緹蛋糕',
    meta: '6 吋 / 切片',
    price: 1480,
    category: 'cake',
    subCategory: 'chiffon',
    img: KOBO_IMAGES.cakeStrawberryShortcake,
    order: 4,
  },
  {
    id: 'cake-5',
    name: '法芙娜黑巧榛果千層',
    displayName: '法芙娜黑巧千層',
    meta: '6 吋 / 切片',
    price: 1520,
    category: 'cake',
    subCategory: 'basque',
    img: KOBO_IMAGES.cakeChocolateMille,
    order: 5,
  },
  {
    id: 'cake-6',
    name: '鐵觀音白桃生乳捲',
    displayName: '鐵觀音白桃捲',
    meta: '整條 / 切片',
    price: 820,
    category: 'cake',
    subCategory: 'roll',
    img: KOBO_IMAGES.cakePeachOolongRoll,
    order: 6,
  },
];

export const COOKIE_PRODUCTS: ProductItem[] = [
  {
    id: 'cookie-1',
    name: '法式沙布列餅乾',
    meta: '8 入盒裝',
    price: 380,
    category: 'cookie',
    subCategory: 'sable',
    img: KOBO_IMAGES.cookieFrenchSable,
    order: 1,
  },
  {
    id: 'cookie-2',
    name: '焙茶焦糖蝴蝶酥',
    meta: '10 入盒裝',
    price: 420,
    category: 'cookie',
    subCategory: 'puff',
    img: KOBO_IMAGES.cookieHojichaPalmier,
    order: 2,
  },
  {
    id: 'cookie-3',
    name: '伯爵紅茶曲奇',
    meta: '鐵盒裝 / 16 入',
    price: 450,
    category: 'cookie',
    subCategory: 'sable',
    img: KOBO_IMAGES.cookieEarlgreyButter,
    order: 3,
  },
  {
    id: 'cookie-4',
    name: '海鹽黑巧費南雪',
    meta: '6 入盒裝',
    price: 360,
    category: 'cookie',
    subCategory: 'financier',
    img: KOBO_IMAGES.cookieChocolateFinancier,
    order: 4,
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: '#KB20261209',
    pickupDate: '2026-12-13',
    pickupTime: '12:00 – 14:00',
    shipMode: 'pickup',
    shipLabel: '青田街門市自取',
    address: '台北市大安區青田街 8 巷 12 號',
    payMethod: 'Apple Pay',
    status: '備貨中',
    total: 2160,
    pointsEarned: 21,
    recipientName: '林語彤',
    recipientPhone: '0912-345-678',
    items: [
      {
        name: '無花果伯爵茶戚風（6 吋）',
        meta: '附蜂蠟細燭',
        price: 1380,
        img: KOBO_IMAGES.cakeFigEarlgrey,
        qty: 1,
      },
      {
        name: '宇治抹茶栗子生乳捲',
        meta: '整條裝 · 冷藏保鮮袋',
        price: 780,
        img: KOBO_IMAGES.cakeMatchaRoll,
        qty: 1,
      },
    ],
  },
  {
    id: '#KB20261201',
    pickupDate: '2026-12-06',
    pickupTime: '14:00 – 17:00',
    shipMode: 'pickup',
    shipLabel: '青田街門市自取',
    address: '台北市大安區青田街 8 巷 12 號',
    payMethod: 'Apple Pay',
    status: '製作中',
    total: 1380,
    pointsEarned: 138,
    recipientName: '林語彤',
    recipientPhone: '0912-345-678',
    items: [
      {
        name: '無花果伯爵茶戚風（6 吋）',
        meta: '附蜂蠟細燭 · 門市自取免運',
        price: 1380,
        img: KOBO_IMAGES.cakeFigEarlgrey,
        qty: 1,
      },
    ],
  },
  {
    id: '#KB20261115',
    pickupDate: '2026-11-18',
    pickupTime: '14:00 – 17:00',
    shipMode: 'pickup',
    shipLabel: '青田街門市自取',
    address: '台北市大安區青田街 8 巷 12 號',
    payMethod: '信用卡線上付款',
    status: '已完成',
    total: 780,
    pointsEarned: 78,
    recipientName: '林語彤',
    recipientPhone: '0912-345-678',
    items: [
      {
        name: '宇治抹茶栗子生乳捲',
        meta: '整條裝 · 附冷藏保鮮袋',
        price: 780,
        img: KOBO_IMAGES.cakeMatchaRoll,
        qty: 1,
      },
    ],
  },
];

export const INITIAL_POINTS_HISTORY: PointHistoryItem[] = [
  {
    id: 'pt-1',
    type: 'earn',
    title: '訂單 #KB20261201 消費累點',
    subtitle: '2026-12-01 · 無花果伯爵茶戚風',
    delta: 138,
  },
  {
    id: 'pt-2',
    type: 'earn',
    title: '訂單 #KB20261115 消費累點',
    subtitle: '2026-11-15 · 宇治抹茶栗子生乳捲',
    delta: 78,
  },
  {
    id: 'pt-3',
    type: 'redeem',
    title: '兌換「NT$ 100 蛋糕折抵券」',
    subtitle: '2026-10-28 · 已存入我的票券',
    delta: -100,
  },
  {
    id: 'pt-4',
    type: 'earn',
    title: 'KŌBŌ 之友入會暨生日贈點',
    subtitle: '2026-10-12 · 會員專屬禮遇',
    delta: 150,
  },
  {
    id: 'pt-5',
    type: 'earn',
    title: '青田街門市內用消費累點',
    subtitle: '2026-09-20 · 午後茶席',
    delta: 54,
  },
];

export const INITIAL_VOUCHERS: VoucherItem[] = [
  {
    id: 'v-1',
    title: 'KŌBŌ 之友專屬禮券',
    amount: 100,
    description: '全品項整模蛋糕與生乳捲皆可折抵，門市自取與低溫宅配均適用。',
    code: 'KOBO100',
    expiry: '有效期限至 2026-12-31',
    status: 'active',
  },
  {
    id: 'v-2',
    title: '青田街門市內用招待飲品券',
    amount: 0,
    description: '門市內用兌換指定手沖飲品一杯',
    code: 'KOBOTEA',
    expiry: '2026-10-15 使用於青田街門市',
    status: 'used',
    statusNote: '已使用',
  },
  {
    id: 'v-3',
    title: '中秋禮盒早鳥 9 折券',
    amount: 0,
    description: '中秋限定禮盒預購折抵使用',
    code: 'AUTUMN90',
    expiry: '2026-09-30 到期',
    status: 'expired',
    statusNote: '已過期',
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: '#KB-R20261208',
    date: '2026-12-14',
    dayLabel: '（一）',
    time: '14:00',
    party: '2 位',
    seat: '窗邊自然光座席',
    name: '林語彤',
    phone: '0912-345-678',
    status: 'confirmed',
  },
  {
    id: '#KB-R20261120',
    date: '2026-11-22',
    dayLabel: '（日）',
    time: '15:30',
    party: '2 位',
    seat: '吧台手沖咖啡區',
    name: '林語彤',
    phone: '0912-345-678',
    status: 'completed',
  },
  {
    id: '#KB-R20261018',
    date: '2026-10-18',
    dayLabel: '（日）',
    time: '12:30',
    party: '4 位',
    seat: '窗邊自然光座席',
    name: '林語彤',
    phone: '0912-345-678',
    status: 'completed',
  },
];

export const REDEEMABLE_REWARDS = [
  {
    id: 'rw-1',
    title: 'NT$ 100 蛋糕折抵券',
    subtitle: '需 100 pt · 結帳時可折抵',
    cost: 100,
    amount: 100,
    code: 'KOBO100',
    description: '點數兌換折抵券，全品項結帳皆可折抵 NT$ 100。',
  },
  {
    id: 'rw-2',
    title: '門市手沖茶飲兌換券',
    subtitle: '需 150 pt · 青田街內用限定',
    cost: 150,
    amount: 150,
    code: 'KOBOTEA150',
    description: '青田街茶室內用消費可免費兌換單品手沖咖啡或台灣高山茶一杯。',
  },
  {
    id: 'rw-3',
    title: '法式沙布列餅乾 4 入組',
    subtitle: '需 220 pt · 門市自取兌換',
    cost: 220,
    amount: 200,
    code: 'KOBOSABLE',
    description: '門市自取可免費兌換法式沙布列餅乾 4 入體驗盒一份。',
  },
];

const CATEGORY_KEYWORDS: Record<ProductItem['category'], string> = {
  bread: '麵包 bread 現烤 手工麵包 歐包 吐司',
  cake: '蛋糕 cake 切片 整模 鮮奶油 甜點',
  cookie: '餅乾 cookie 手工餅乾 禮盒 伴手禮 常溫',
  promo: '優惠 活動 特惠 折扣 禮盒 組合 promo',
};

const EXTRA_KEYWORDS: Record<string, string> = {
  'bread-1': '法國發酵奶油可頌 croissant danish',
  'bread-2': '布里歐修 brioche 鹽之花',
  'bread-3': '無花果 核桃 天然酵母 sourdough',
  'bread-4': '宇治抹茶 紅豆 生吐司 shokupan',
  'cake-1': '無花果 伯爵紅茶 戚風 chiffon',
  'cake-2': '宇治抹茶 栗子 生乳捲 matcha roll',
  'cake-3': '焙茶 焦糖 巴斯克乳酪起司蛋糕 basque hojicha',
  'cake-4': '草莓 香緹 鮮奶油蛋糕 shortcake',
  'cake-5': '法芙娜 黑巧克力 榛果 千層蛋糕 mille crepes',
  'cake-6': '鐵觀音 白桃 烏龍 生乳捲 oolong peach',
  'cookie-1': '宇治抹茶 法式沙布列 sable',
  'cookie-2': '焙茶 焦糖 蝴蝶酥 palmier',
  'cookie-3': '伯爵紅茶 曲奇 鐵盒餅乾',
  'cookie-4': '海鹽 黑巧克力 費南雪 financier',
  'promo-1': '無花果 伯爵茶 戚風 85折 季節限定',
  'promo-2': '宇治抹茶 焙茶 生乳捲 雙入組 折100',
  'promo-3': '門市 內用 午後 切片蛋糕 茶飲 下午茶',
  'promo-4': '法國發酵奶油 可頌 三入組 9折',
  'promo-5': '沙布列 蝴蝶酥 常溫禮盒 伴手禮 折80',
  'promo-6': '核桃 無花果 歐包 88折',
};

export const ALL_STORE_PRODUCTS: ProductItem[] = [
  ...CAKE_PRODUCTS,
  ...BREAD_PRODUCTS,
  ...COOKIE_PRODUCTS,
  ...PROMO_PRODUCTS,
].map((item) => ({
  ...item,
  searchKeywords: `${CATEGORY_KEYWORDS[item.category]} ${item.subCategory} ${item.badge ?? ''} ${EXTRA_KEYWORDS[item.id] ?? ''}`.trim(),
}));


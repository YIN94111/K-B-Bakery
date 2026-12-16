import React from 'react';
import { KoboProvider, useKobo } from './context/KoboContext';
import { AboutScreen } from './screens/AboutScreen';
import { BookingCompleteScreen } from './screens/BookingCompleteScreen';
import { BookingRecordsScreen } from './screens/BookingRecordsScreen';
import { BookingScreen } from './screens/BookingScreen';
import { CartScreen } from './screens/CartScreen';
import { CatalogScreen } from './screens/CatalogScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { FaqScreen } from './screens/FaqScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LikedScreen } from './screens/LikedScreen';
import { MemberBenefitsScreen } from './screens/MemberBenefitsScreen';
import { MemberScreen } from './screens/MemberScreen';
import { OrderCompleteScreen } from './screens/OrderCompleteScreen';
import { PointsScreen } from './screens/PointsScreen';
import { VouchersScreen } from './screens/VouchersScreen';

const KoboRouter: React.FC = () => {
  const { route } = useKobo();

  switch (route) {
    case 'home':
      return <HomeScreen />;
    case 'promo-catalog':
      return <CatalogScreen variant="promo" />;
    case 'bread-catalog':
      return <CatalogScreen variant="bread" />;
    case 'cake-catalog':
      return <CatalogScreen variant="cake" />;
    case 'cookie-catalog':
      return <CatalogScreen variant="cookie" />;
    case 'cart':
      return <CartScreen />;
    case 'checkout':
      return <CheckoutScreen />;
    case 'order-complete':
      return <OrderCompleteScreen />;
    case 'liked':
      return <LikedScreen />;
    case 'member':
      return <MemberScreen />;
    case 'points':
      return <PointsScreen />;
    case 'vouchers':
      return <VouchersScreen />;
    case 'booking':
      return <BookingScreen />;
    case 'booking-complete':
      return <BookingCompleteScreen />;
    case 'booking-records':
      return <BookingRecordsScreen />;
    case 'about':
      return <AboutScreen />;
    case 'member-benefits':
      return <MemberBenefitsScreen />;
    case 'faq':
      return <FaqScreen />;
    default:
      return <HomeScreen />;
  }
};

export default function App() {
  return (
    <KoboProvider>
      <KoboRouter />
    </KoboProvider>
  );
}

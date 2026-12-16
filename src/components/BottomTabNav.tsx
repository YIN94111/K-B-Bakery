import React from 'react';
import { useKobo } from '../context/KoboContext';
import { RouteId } from '../types/kobo';

interface BottomTabNavProps {
  activeTab: 'home' | 'cart' | 'liked' | 'member' | 'none';
}

export const BottomTabNav: React.FC<BottomTabNavProps> = ({ activeTab }) => {
  const { navigate, cartCount, likedCount } = useKobo();

  const tabs: Array<{
    key: 'home' | 'cart' | 'liked' | 'member';
    route: RouteId;
    label: string;
    icon: string;
    badge?: number;
  }> = [
    { key: 'home', route: 'home', label: '首頁', icon: 'home' },
    { key: 'cart', route: 'cart', label: '購物車', icon: 'shopping_cart', badge: cartCount },
    { key: 'liked', route: 'liked', label: '收藏', icon: 'favorite', badge: likedCount },
    { key: 'member', route: 'member', label: '會員', icon: 'person' },
  ];

  return (
    <nav
      aria-label="應用程式導覽"
      className="fixed bottom-0 inset-x-0 z-30 bg-light-primary text-light-on-primary border-t border-light-primary-container"
    >
      <div className="max-w-3xl mx-auto grid grid-cols-4 py-2 px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => navigate(tab.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center gap-1 py-1 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary/60 rounded-DEFAULT ${
                isActive
                  ? 'text-light-on-primary'
                  : 'text-light-on-primary/85 hover:text-light-on-primary'
              }`}
            >
              <span
                className={`px-4 py-1 inline-flex items-center justify-center relative ${
                  isActive ? 'rounded-full bg-light-on-primary/20' : ''
                }`}
              >
                <span
                  className="material-symbols-outlined text-body-lg"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -top-0.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-light-surface text-light-primary font-label text-label-sm flex items-center justify-center tabular-nums">
                    {tab.badge}
                  </span>
                )}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap shrink-0">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

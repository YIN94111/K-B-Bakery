import React, { useMemo, useState } from 'react';
import { BottomTabNav } from '../components/BottomTabNav';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';
import {
  BREAD_PRODUCTS,
  CAKE_PRODUCTS,
  COOKIE_PRODUCTS,
  PROMO_PRODUCTS,
} from '../data/koboData';
import { ProductItem } from '../types/kobo';

export type CatalogVariant = 'promo' | 'bread' | 'cake' | 'cookie';

interface CatalogConfig {
  title: string;
  searchLabel: string;
  searchPlaceholder: string;
  tabListLabel: string;
  tabs: Array<{ key: string; label: string }>;
  items: ProductItem[];
  isPromo?: boolean;
}

const CATALOG_CONFIGS: Record<CatalogVariant, CatalogConfig> = {
  promo: {
    title: '優惠活動',
    searchLabel: '搜尋優惠商品',
    searchPlaceholder: '搜尋優惠品項、禮盒、組合...',
    tabListLabel: '活動優惠分類',
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'discount', label: '限時折扣' },
      { key: 'bundle', label: '禮盒優惠' },
      { key: 'atelier', label: '門市限定' },
    ],
    items: PROMO_PRODUCTS,
    isPromo: true,
  },
  bread: {
    title: '麵包',
    searchLabel: '搜尋麵包品項',
    searchPlaceholder: '搜尋可頌、布里歐、歐包...',
    tabListLabel: '麵包子分類',
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'danish', label: '丹麥可頌' },
      { key: 'artisan', label: '歐式麵包' },
      { key: 'toast', label: '生吐司' },
    ],
    items: BREAD_PRODUCTS,
  },
  cake: {
    title: '蛋糕',
    searchLabel: '搜尋蛋糕品項',
    searchPlaceholder: '搜尋戚風、生乳捲、巴斯克...',
    tabListLabel: '蛋糕子分類',
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'chiffon', label: '戚風蛋糕' },
      { key: 'roll', label: '生乳捲' },
      { key: 'basque', label: '巴斯克與千層' },
    ],
    items: CAKE_PRODUCTS,
  },
  cookie: {
    title: '餅乾',
    searchLabel: '搜尋餅乾品項',
    searchPlaceholder: '搜尋沙布列、蝴蝶酥、曲奇...',
    tabListLabel: '餅乾子分類',
    tabs: [
      { key: 'all', label: '全部' },
      { key: 'sable', label: '沙布列・曲奇' },
      { key: 'puff', label: '蝴蝶酥' },
      { key: 'financier', label: '費南雪' },
    ],
    items: COOKIE_PRODUCTS,
  },
};

export const CatalogScreen: React.FC<{ variant: CatalogVariant }> = ({ variant }) => {
  const { navigate, addToCart, isLiked, toggleLiked } = useKobo();
  const config = CATALOG_CONFIGS[variant];

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = config.items.filter((item) => {
      const catOk = activeFilter === 'all' || item.subCategory === activeFilter;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.displayName && item.displayName.toLowerCase().includes(q));
      return catOk && qOk;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'price-asc') return a.price - b.price;
      if (sortMode === 'price-desc') return b.price - a.price;
      return a.order - b.order;
    });
  }, [config.items, activeFilter, searchQuery, sortMode]);

  const countLabel = `${visibleItems.length < 10 ? `0${visibleItems.length}` : visibleItems.length} ITEMS`;

  const handleAdd = (item: ProductItem) => {
    addToCart({
      name: item.name,
      meta: item.meta,
      price: item.price,
      img: item.img,
    });
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 700);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-24">
      {/* Top Header & Search */}
      <header className="px-4 pt-5 pb-3 bg-light-surface-container sticky top-0 z-20">
        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('home')}
                aria-label="返回首頁"
                className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center shrink-0 hover:bg-light-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
                {config.title}
              </h1>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
              {countLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-4 py-2">
            <span className="material-symbols-outlined text-body-lg text-light-primary" aria-hidden="true">
              search
            </span>
            <label htmlFor="catalog-search" className="sr-only">
              {config.searchLabel}
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={config.searchPlaceholder}
              className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
            />
          </div>

          {/* Category Chips */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
            role="tablist"
            aria-label={config.tabListLabel}
          >
            {config.tabs.map((tab) => {
              const selected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full font-body text-label-lg transition-colors duration-state-change ease-state-change ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Product Grid */}
      <main className="flex-1 px-4 pt-2 flex flex-col gap-3 max-w-3xl mx-auto w-full">
        {/* Sort Order Bar */}
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm text-light-on-surface-variant">排列方式</span>
          <div className="inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-3 py-1">
            <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
              swap_vert
            </span>
            <label htmlFor="catalog-sort" className="sr-only">
              商品排列順序
            </label>
            <select
              id="catalog-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as 'default' | 'price-asc' | 'price-desc')}
              className="bg-transparent border-0 p-0 pr-2 font-body text-label-lg text-light-on-surface focus:outline-none focus:ring-0"
            >
              <option value="default">預設推薦</option>
              <option value="price-asc">價格：低到高</option>
              <option value="price-desc">價格：高到低</option>
            </select>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-headline-md text-light-on-surface-variant" aria-hidden="true">
              search_off
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              目前沒有符合條件的商品，試著調整搜尋或分類。
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 items-stretch">
            {visibleItems.map((item) => {
              const liked = isLiked(item.name);
              const added = justAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-28 md:h-36 bg-light-surface-container">
                      <KoboImage
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {item.badge && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums">
                          {item.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={`收藏${item.name}`}
                        aria-pressed={liked}
                        onClick={() =>
                          toggleLiked({
                            name: item.name,
                            meta: item.meta,
                            price: item.price,
                            img: item.img,
                          })
                        }
                        className={`absolute top-2 right-2 w-7 h-7 rounded-full bg-light-surface-container-lowest/90 inline-flex items-center justify-center transition-colors ${
                          liked ? 'text-light-primary' : 'text-light-on-surface-variant'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          style={{
                            fontVariationSettings: liked ? "'FILL' 1" : "'FILL' 0",
                          }}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                    <div className="p-3">
                      <h2 className="font-body text-title-sm text-light-on-surface">
                        {item.displayName ?? item.name}
                      </h2>
                      <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                  <div className="px-3 pb-3 flex items-center justify-between gap-1">
                    {config.isPromo && item.originalPrice ? (
                      <div className="flex flex-col">
                        <span className="font-label text-label-sm text-light-on-surface-variant line-through tabular-nums">
                          NT${item.originalPrice.toLocaleString('en-US')}
                        </span>
                        <span className="font-label text-body-md text-light-primary font-bold tabular-nums">
                          NT${item.price.toLocaleString('en-US')}
                        </span>
                      </div>
                    ) : (
                      <span className="font-label text-body-md text-light-on-surface tabular-nums">
                        NT${item.price.toLocaleString('en-US')}
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label={`加入${item.displayName ?? item.name}到購物車`}
                      onClick={() => handleAdd(item)}
                      className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0 hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        {added ? 'check' : 'add'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <BottomTabNav activeTab="none" />
    </div>
  );
};

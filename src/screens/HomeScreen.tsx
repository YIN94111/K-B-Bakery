import React, { useMemo, useRef, useState } from 'react';
import { BottomTabNav } from '../components/BottomTabNav';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';
import { ALL_STORE_PRODUCTS, FEATURED_PRODUCTS, KOBO_IMAGES, PROMO_SLIDES } from '../data/koboData';
import { ProductItem } from '../types/kobo';

const CATEGORY_BADGES: Record<ProductItem['category'], string> = {
  bread: '麵包',
  cake: '蛋糕',
  cookie: '餅乾',
  promo: '優惠活動',
};

export const HomeScreen: React.FC = () => {
  const { navigate, addToCart, isLiked, toggleLiked } = useKobo();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const prodGridRef = useRef<HTMLDivElement | null>(null);

  const trimmedQuery = searchQuery.trim();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    const tokens = trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return ALL_STORE_PRODUCTS.filter((p) => {
      const haystack = `${p.name} ${p.displayName ?? ''} ${p.meta} ${p.searchKeywords ?? ''}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [trimmedQuery]);

  const goToSlide = (idx: number) => {
    const el = carouselRef.current;
    const total = PROMO_SLIDES.length;
    const targetIdx = (idx + total) % total;
    setCurrentSlide(targetIdx);
    if (el) {
      const slideEl = el.children[targetIdx] as HTMLElement | undefined;
      if (slideEl) {
        el.scrollTo({ left: slideEl.offsetLeft - 16, behavior: 'smooth' });
      }
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(1, el.clientWidth - 32);
    const idx = Math.round(el.scrollLeft / step);
    setCurrentSlide(Math.max(0, Math.min(PROMO_SLIDES.length - 1, idx)));
  };

  const handleAdd = (product: (typeof FEATURED_PRODUCTS)[number]) => {
    addToCart({
      name: product.name,
      meta: product.meta,
      price: product.price,
      img: product.img,
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 700);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-24">
      {/* Inverse Surface Top Bar with Shop Name */}
      <header className="px-4 pt-5 pb-4 bg-light-inverse-surface sticky top-0 z-20">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-headline-md text-light-inverse-on-surface tracking-widest">
              KŌBŌ
            </span>
            <span className="font-label text-label-sm text-light-inverse-on-surface/80">
              蛋糕室
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('about')}
            aria-label="關於我們"
            title="關於我們"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-inverse-on-surface/90 hover:text-light-inverse-on-surface hover:bg-light-inverse-on-surface/10 transition-colors duration-state-change ease-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              info
            </span>
          </button>
        </div>
      </header>

      <main className="flex-1 pt-4 flex flex-col gap-6 max-w-3xl mx-auto w-full">
        {/* Search Bar */}
        <div className="px-4">
          <div className="flex items-center gap-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-full px-4 py-2.5">
            <span className="material-symbols-outlined text-body-lg text-light-primary" aria-hidden="true">
              search
            </span>
            <label htmlFor="app-search" className="sr-only">
              搜尋商品
            </label>
            <input
              id="app-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋 巴斯克"
              className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
            />
            {trimmedQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="清除搜尋關鍵字"
                className="text-light-on-surface-variant hover:text-light-on-surface inline-flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  close
                </span>
              </button>
            )}
          </div>
        </div>

        {trimmedQuery ? (
          <section aria-label="搜尋結果" className="px-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2 min-w-0">
                <h2 className="font-headline text-title-lg text-light-on-surface truncate">
                  搜尋「{trimmedQuery}」
                </h2>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                  {searchResults.length} 項商品
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                清除搜尋
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-headline-md text-light-on-surface-variant" aria-hidden="true">
                  search_off
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  找不到符合「{trimmedQuery}」的商品，可試試以下熱門關鍵字
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {['抹茶', '可頌', '巴斯克', '餅乾', '優惠'].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSearchQuery(kw)}
                      className="px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low transition-colors"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-stretch">
                {searchResults.map((product) => {
                  const liked = isLiked(product.name);
                  const added = justAddedId === product.id;
                  const badgeLabel = product.badge ?? CATEGORY_BADGES[product.category];
                  return (
                    <article
                      key={product.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative w-full h-28 md:h-36 bg-light-surface-container overflow-hidden">
                          <KoboImage
                            src={product.img}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                          <span
                            className={`absolute top-2 left-2 px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                              product.category === 'promo'
                                ? 'bg-light-primary text-light-on-primary'
                                : 'bg-light-surface-container-lowest/90 text-light-primary'
                            }`}
                          >
                            {badgeLabel}
                          </span>
                          <button
                            type="button"
                            aria-label={`收藏${product.name}`}
                            aria-pressed={liked}
                            onClick={() =>
                              toggleLiked({
                                name: product.name,
                                meta: product.meta,
                                price: product.price,
                                img: product.img,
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
                          <h3 className="font-body text-title-sm text-light-on-surface">
                            {product.displayName ?? product.name}
                          </h3>
                          <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
                            {product.meta}
                          </p>
                        </div>
                      </div>
                      <div className="px-3 pb-3 flex items-center justify-between gap-1">
                        {product.originalPrice ? (
                          <div className="flex flex-col">
                            <span className="font-label text-label-sm text-light-on-surface-variant line-through tabular-nums">
                              NT$ {product.originalPrice.toLocaleString('en-US')}
                            </span>
                            <span className="font-label text-body-md text-light-primary tabular-nums">
                              NT$ {product.price.toLocaleString('en-US')}
                            </span>
                          </div>
                        ) : (
                          <span className="font-label text-body-md text-light-on-surface tabular-nums">
                            NT$ {product.price.toLocaleString('en-US')}
                          </span>
                        )}
                        <button
                          type="button"
                          aria-label={`加入${product.displayName ?? product.name}到購物車`}
                          onClick={() => handleAdd(product)}
                          className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            {added ? 'check' : 'add'}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>

        {/* Scrollable Special Events Carousel */}
        <section aria-label="特別活動視窗" className="flex flex-col gap-2.5">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="px-4 flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
          >
            {PROMO_SLIDES.map((slide) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => navigate('promo-catalog')}
                className="promo-slide shrink-0 w-full md:w-[calc(66%-6px)] snap-center grid grid-cols-12 items-center gap-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 text-left hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change select-none"
              >
                <div className="col-span-6 h-32 md:h-40 rounded-md overflow-hidden bg-light-surface-container">
                  <KoboImage
                    src={slide.img}
                    alt={slide.subtitle}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div>
                <div className="col-span-6 flex flex-col items-start gap-2">
                  <span className="font-headline text-headline-lg-mobile text-light-primary leading-tight">
                    {slide.titleLine1}
                    <br />
                    {slide.titleLine2}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {slide.subtitle}
                  </p>
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums whitespace-nowrap shrink-0">
                    {slide.badge}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Carousel Controls */}
          <div className="px-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goToSlide(currentSlide - 1)}
              aria-label="上一則特別活動"
              className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <div className="flex items-center justify-center gap-2">
              {PROMO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`切換至第 ${idx + 1} 則活動`}
                  className={`h-1.5 rounded-full transition-all duration-state-change ease-state-change ${
                    idx === currentSlide
                      ? 'w-5 bg-light-primary'
                      : 'w-1.5 bg-light-outline-variant'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goToSlide(currentSlide + 1)}
              aria-label="下一則特別活動"
              className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </section>

        {/* Shop By Categories: 麵包、蛋糕、餅乾 */}
        <section aria-label="商品分類" className="px-4 flex flex-col gap-3">
          <h2 className="font-headline text-title-lg text-light-on-surface">商品分類</h2>

          <div className="grid grid-cols-3 gap-2.5 md:gap-4 items-stretch">
            <button
              type="button"
              onClick={() => navigate('bread-catalog')}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2 md:p-3 flex flex-col items-center gap-2 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <div className="w-full h-20 md:h-32 rounded-DEFAULT overflow-hidden bg-light-surface-container">
                <KoboImage
                  src={KOBO_IMAGES.categoryBreads}
                  alt="手工麵包"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-body text-label-lg text-light-on-surface">麵包</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('cake-catalog')}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2 md:p-3 flex flex-col items-center gap-2 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <div className="w-full h-20 md:h-32 rounded-DEFAULT overflow-hidden bg-light-surface-container">
                <KoboImage
                  src={KOBO_IMAGES.cakeStrawberryShortcake}
                  alt="季節蛋糕"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-body text-label-lg text-light-on-surface">蛋糕</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('cookie-catalog')}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-2 md:p-3 flex flex-col items-center gap-2 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <div className="w-full h-20 md:h-32 rounded-DEFAULT overflow-hidden bg-light-surface-container">
                <KoboImage
                  src={KOBO_IMAGES.categoryCookies}
                  alt="手工餅乾"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-body text-label-lg text-light-on-surface">餅乾</span>
            </button>
          </div>
        </section>

        {/* Featured Popular Products */}
        <section aria-label="精選人氣商品" className="flex flex-col gap-3">
          <div className="px-4 flex items-center justify-between gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface">精選人氣商品</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => prodGridRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
                aria-label="向左瀏覽精選商品"
                className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => prodGridRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
                aria-label="向右瀏覽精選商品"
                className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="px-4">
            <div
              ref={prodGridRef}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
            >
              {FEATURED_PRODUCTS.map((product) => {
                  const liked = isLiked(product.name);
                  const added = justAddedId === product.id;
                  return (
                    <article
                      key={product.id}
                      className="shrink-0 w-[calc(50%-6px)] sm:w-[calc(33.333%-8px)] md:w-[calc(25%-9px)] snap-start bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative w-full h-24 md:h-32 bg-light-surface-container overflow-hidden">
                          <KoboImage
                            src={product.img}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                          {product.badge && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-light-surface-container-lowest/90 text-light-primary font-label text-label-sm tabular-nums">
                              {product.badge}
                            </span>
                          )}
                          <button
                            type="button"
                            aria-label={`收藏${product.name}`}
                            aria-pressed={liked}
                            onClick={() =>
                              toggleLiked({
                                name: product.name,
                                meta: product.meta,
                                price: product.price,
                                img: product.img,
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
                        <div className="p-2.5">
                          <h3 className="font-body text-title-sm text-light-on-surface">
                            {product.displayName ?? product.name}
                          </h3>
                          <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
                            {product.meta}
                          </p>
                        </div>
                      </div>
                      <div className="px-2.5 pb-2.5 flex items-center justify-between">
                        <span className="font-label text-body-md text-light-on-surface tabular-nums">
                          NT$ {product.price.toLocaleString('en-US')}
                        </span>
                        <button
                          type="button"
                          aria-label={`加入${product.displayName ?? product.name}到購物車`}
                          onClick={() => handleAdd(product)}
                          className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            {added ? 'check' : 'add'}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
          </div>
        </section>
          </>
        )}
      </main>

      <BottomTabNav activeTab="home" />
    </div>
  );
};

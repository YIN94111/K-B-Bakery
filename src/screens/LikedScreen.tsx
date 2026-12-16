import React, { useEffect, useRef, useState } from 'react';
import { BottomTabNav } from '../components/BottomTabNav';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';

export const LikedScreen: React.FC = () => {
  const { liked, likedCount, removeLiked, addToCart, navigate } = useKobo();
  const [justAddedName, setJustAddedName] = useState<string | null>(null);
  const [toastItemName, setToastItemName] = useState<string | null>(null);
  const btnTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (btnTimerRef.current !== null) window.clearTimeout(btnTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleAddFromLiked = (item: (typeof liked)[number]) => {
    addToCart({
      name: item.name,
      meta: item.meta,
      price: item.price,
      img: item.img,
    });

    if (btnTimerRef.current !== null) window.clearTimeout(btnTimerRef.current);
    setJustAddedName(item.name);
    btnTimerRef.current = window.setTimeout(() => {
      setJustAddedName(null);
    }, 1000);

    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    setToastItemName(item.name);
    toastTimerRef.current = window.setTimeout(() => {
      setToastItemName(null);
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-24">
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            我的收藏
          </h1>
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {likedCount} ITEMS
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-3 max-w-3xl mx-auto w-full">
        {liked.length === 0 ? (
          <section className="flex-1 py-16 px-4 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-light-surface-container-lowest border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface-variant">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                favorite
              </span>
            </div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              目前還沒有收藏的品項
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
              在商品列表中點擊愛心圖示，即可將喜愛的麵包、蛋糕或餅乾加入收藏。
            </p>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="mt-2 px-6 py-3 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg inline-flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
            >
              前往首頁逛逛
            </button>
          </section>
        ) : (
          <section aria-label="收藏商品" className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {liked.map((item) => {
              const isAdded = justAddedName === item.name;
              return (
                <article
                  key={item.name}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3 flex gap-3 items-center"
                >
                  <div className="w-20 h-20 rounded-DEFAULT bg-light-surface-container overflow-hidden shrink-0">
                    <KoboImage
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-body text-title-sm text-light-on-surface">
                        {item.name}
                      </h2>
                      <button
                        type="button"
                        onClick={() => removeLiked(item.name)}
                        aria-label={`取消收藏 ${item.name}`}
                        className="text-light-primary p-1"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {item.meta || '人氣推薦'}
                    </span>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-label text-body-md text-light-on-surface tabular-nums">
                        NT$ {item.price.toLocaleString('en-US')}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddFromLiked(item)}
                        className="px-3 py-1.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                      >
                        {isAdded ? '已加入購物車' : '加入購物車'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      {toastItemName && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 inset-x-4 z-40 pointer-events-none"
        >
          <div className="max-w-3xl mx-auto bg-light-inverse-surface text-light-inverse-on-surface rounded-md px-4 py-3 shadow-md flex items-center justify-between gap-3 pointer-events-auto">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="material-symbols-outlined text-body-lg text-light-inverse-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-md truncate">
                已將「{toastItemName}」加入購物車
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="font-label text-label-sm text-light-inverse-primary whitespace-nowrap shrink-0 hover:underline"
            >
              查看購物車
            </button>
          </div>
        </div>
      )}

      <BottomTabNav activeTab="liked" />
    </div>
  );
};

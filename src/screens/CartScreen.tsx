import React, { useMemo, useState } from 'react';
import { BottomTabNav } from '../components/BottomTabNav';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';

export const CartScreen: React.FC = () => {
  const { cart, cartCount, updateCartQty, removeFromCart, navigate } = useKobo();
  const [pendingRemoveName, setPendingRemoveName] = useState<string | null>(null);

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.qty, 0),
    [cart],
  );

  const formattedTotal = `NT$ ${subtotal.toLocaleString('en-US')}`;

  const handleDecreaseQty = (name: string, qty: number) => {
    if (qty <= 1) {
      setPendingRemoveName(name);
    } else {
      updateCartQty(name, -1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-24">
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            我的購物車
          </h1>
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {cartCount} ITEMS
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {cart.length === 0 ? (
          <section className="flex-1 py-16 px-4 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-light-surface-container-lowest border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface-variant">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                shopping_bag
              </span>
            </div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              購物車目前是空的
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
              尚未加入任何品項，先去挑選喜歡的麵包、季節蛋糕或手工餅乾吧。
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
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-7 flex flex-col gap-3">
              <section aria-label="購物車商品" className="flex flex-col gap-3">
                {cart.map((item) => (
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
                          onClick={() => removeFromCart(item.name)}
                          aria-label={`移除 ${item.name}`}
                          className="text-light-on-surface-variant hover:text-light-on-surface p-1"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            close
                          </span>
                        </button>
                      </div>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {item.meta || '當日新鮮烘焙'}
                      </span>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-label text-body-md text-light-on-surface tabular-nums">
                          NT$ {item.price.toLocaleString('en-US')}
                        </span>
                        <div className="inline-flex items-center gap-2 border border-light-outline-variant rounded-full px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => handleDecreaseQty(item.name, item.qty)}
                            aria-label="減少數量"
                            className="text-light-on-surface px-1.5 py-0.5"
                          >
                            −
                          </button>
                          <span className="font-label text-label-sm tabular-nums min-w-[1ch] text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.name, 1)}
                            aria-label="增加數量"
                            className="text-light-on-surface px-1.5 py-0.5"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </section>

              <section
                aria-label="取貨與配送說明"
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-body-lg text-light-primary shrink-0" aria-hidden="true">
                  inventory_2
                </span>
                <div className="flex flex-col gap-1.5">
                  <span className="font-body text-label-lg text-light-on-surface">
                    取貨與配送說明
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    青田街門市自取免運費（整模蛋糕請於取貨日前 3 天下單）；另提供黑貓低溫宅配（運費 NT$ 180，適用生乳捲與餅乾），可於結帳頁選擇。
                  </p>
                </div>
              </section>
            </div>

            <section className="md:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  商品小計
                </span>
                <span className="font-label text-body-md text-light-on-surface tabular-nums">
                  {formattedTotal}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  取貨／宅配運費
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  結帳時選擇
                </span>
              </div>
              <div className="border-t border-light-outline-variant pt-3 flex items-center justify-between">
                <span className="font-body text-label-lg text-light-on-surface">
                  預估總金額
                </span>
                <span className="font-label text-title-lg text-light-on-surface tabular-nums">
                  {formattedTotal}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
              >
                前往訂購與結帳
              </button>
            </section>
          </div>
        )}
      </main>

      {pendingRemoveName && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-cart-item-title"
          className="fixed inset-0 z-50 bg-light-on-surface/45 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setPendingRemoveName(null)}
        >
          <div
            className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-lg flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1.5">
              <h2
                id="remove-cart-item-title"
                className="font-headline text-title-lg text-light-on-surface"
              >
                移除商品確認
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                確定要將「{pendingRemoveName}」從購物車移除嗎？
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPendingRemoveName(null)}
                className="py-2.5 px-4 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low transition-colors"
              >
                否
              </button>
              <button
                type="button"
                onClick={() => {
                  removeFromCart(pendingRemoveName);
                  setPendingRemoveName(null);
                }}
                className="py-2.5 px-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
              >
                是
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomTabNav activeTab="cart" />
    </div>
  );
};

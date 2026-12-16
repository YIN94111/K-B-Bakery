import React from 'react';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';

export const OrderCompleteScreen: React.FC = () => {
  const { latestOrder, navigate } = useKobo();

  const totalQty = latestOrder.items.reduce((acc, it) => acc + (it.qty || 1), 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-8">
      {/* Minimal Brand Header */}
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('home')}
            aria-label="返回首頁"
            className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
          <span className="font-headline text-title-lg tracking-widest text-light-on-surface">
            KŌBŌ
          </span>
          <span className="w-9 h-9" aria-hidden="true" />
        </div>
      </header>

      <main className="flex-1 px-4 pt-6 flex flex-col gap-5 max-w-3xl mx-auto w-full">
        {/* Confirmation Hero */}
        <section className="flex flex-col items-center text-center gap-3 py-3">
          <div className="w-16 h-16 rounded-full bg-light-secondary-container text-light-primary inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg-mobile" aria-hidden="true">
              check_circle
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm tracking-widest uppercase text-light-primary">
              ORDER CONFIRMED
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
              訂單已成立
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              感謝您的預訂，烘焙室已收到您的訂單。
            </p>
          </div>

          <div className="mt-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              訂單編號
            </span>
            <span className="font-label text-label-lg text-light-on-surface tabular-nums">
              {latestOrder.id}
            </span>
          </div>
        </section>

        {/* Points Earned Banner */}
        <section className="bg-light-secondary-container/70 border border-light-outline-variant rounded-md px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-body-lg text-light-primary shrink-0" aria-hidden="true">
              stars
            </span>
            <span className="font-body text-body-md text-light-on-surface">
              本次消費可累積會員點數
            </span>
          </div>
          <span className="font-label text-title-sm text-light-primary tabular-nums shrink-0">
            +{latestOrder.pointsEarned} pt
          </span>
        </section>

        {/* Pickup / Delivery Info Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
          <h2 className="font-body text-label-lg text-light-on-surface">取貨與付款資訊</h2>
          <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                取貨方式
              </span>
              <span className="font-body text-body-md text-light-on-surface text-right">
                {latestOrder.shipLabel}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                {latestOrder.shipMode === 'delivery' ? '預計到貨' : '取貨時間'}
              </span>
              <span className="font-label text-body-md text-light-on-surface text-right tabular-nums">
                {latestOrder.pickupDate} {latestOrder.pickupTime}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                {latestOrder.shipMode === 'delivery' ? '收件地址' : '門市地址'}
              </span>
              <span className="font-body text-body-md text-light-on-surface text-right">
                {latestOrder.address}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                付款方式
              </span>
              <span className="font-body text-body-md text-light-on-surface text-right">
                {latestOrder.payMethod}
              </span>
            </div>
          </div>
        </section>

        {/* Order Summary Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface">
              訂購明細（{totalQty} 件）
            </h2>
            <span className="font-label text-label-sm text-light-primary">
              {latestOrder.status}
            </span>
          </div>

          <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-3">
            {latestOrder.items.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-DEFAULT overflow-hidden shrink-0 bg-light-surface-container">
                  <KoboImage
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-0.5 min-w-0">
                  <p className="font-body text-body-md text-light-on-surface">
                    {item.name} × {item.qty}
                  </p>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {item.meta}
                  </span>
                </div>
                <span className="font-label text-body-md text-light-on-surface tabular-nums shrink-0">
                  NT$ {(item.price * item.qty).toLocaleString('en-US')}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-light-outline-variant pt-3 flex items-center justify-between">
            <span className="font-body text-label-lg text-light-on-surface">實付金額</span>
            <span className="font-label text-title-lg text-light-on-surface tabular-nums">
              NT$ {latestOrder.total.toLocaleString('en-US')}
            </span>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full py-3 px-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg text-center inline-flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            返回首頁
          </button>
          <button
            type="button"
            onClick={() => navigate('member', { scrollToOrders: true })}
            className="w-full py-3 px-4 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg text-center inline-flex items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
          >
            查看訂單紀錄
          </button>
        </div>
      </main>
    </div>
  );
};

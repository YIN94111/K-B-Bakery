import React, { useState } from 'react';
import { useKobo } from '../context/KoboContext';

export const VouchersScreen: React.FC = () => {
  const { vouchers, navigate } = useKobo();
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeVouchers = vouchers.filter((v) => v.status === 'active');
  const historyVouchers = vouchers.filter((v) => v.status !== 'active');

  const handleCopy = (id: string, code: string) => {
    try {
      void navigator.clipboard?.writeText(code);
    } catch {
      // ignore clipboard errors in restricted frames
    }
    setCopiedId(id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-10">
      {/* Task Flow Header with Back Link */}
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('member')}
            aria-label="返回會員中心"
            className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface shrink-0 hover:bg-light-surface-container-low transition-colors"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              west
            </span>
          </button>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            我的票券
          </h1>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Voucher Status Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="票券狀態篩選">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'active'}
            onClick={() => setActiveTab('active')}
            className={`px-4 py-1.5 rounded-full font-body text-label-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'active'
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
            }`}
          >
            可使用 ({activeVouchers.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={`px-4 py-1.5 rounded-full font-body text-label-lg whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'history'
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
            }`}
          >
            已使用 / 過期
          </button>
        </div>

        {/* Active Vouchers Panel */}
        {activeTab === 'active' && (
          <section className="flex flex-col gap-3">
            {activeVouchers.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-md text-light-on-surface-variant" aria-hidden="true">
                  confirmation_number
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  目前沒有可使用的票券，可前往點數中心兌換好禮
                </p>
              </div>
            ) : (
              activeVouchers.map((voucher) => (
                <article
                  key={voucher.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden"
                >
                  <div className="bg-light-primary text-light-on-primary px-4 py-3 flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase tracking-widest">
                      KŌBŌ PATISSERIE
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-light-on-primary/15 font-label text-label-sm whitespace-nowrap shrink-0">
                      可使用
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-headline text-title-lg text-light-on-surface">
                        {voucher.title}
                      </h2>
                      <span className="font-headline text-headline-md text-light-primary tabular-nums shrink-0">
                        NT$ {voucher.amount}
                      </span>
                    </div>

                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {voucher.description}
                    </p>

                    <div className="bg-light-surface-container-low rounded-DEFAULT px-3 py-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          優惠代碼
                        </span>
                        <span className="font-label text-body-md text-light-on-surface tabular-nums">
                          {voucher.code}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(voucher.id, voucher.code)}
                        className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0"
                      >
                        {copiedId === voucher.id ? `已複製 ${voucher.code}` : '複製代碼'}
                      </button>
                    </div>

                    <div className="border-t border-light-outline-variant pt-3 flex items-center justify-between gap-3">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {voucher.expiry}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('checkout')}
                        className="px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                      >
                        前往結帳使用
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>
        )}

        {/* History Vouchers Panel */}
        {activeTab === 'history' && (
          <section className="flex flex-col gap-3">
            {historyVouchers.map((voucher) => (
              <article
                key={voucher.id}
                className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex items-center justify-between gap-3 ${
                  voucher.status === 'used' ? 'opacity-80' : 'opacity-75'
                }`}
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="font-body text-title-sm text-light-on-surface">
                    {voucher.title}
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {voucher.expiry}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0 whitespace-nowrap">
                  {voucher.statusNote ?? (voucher.status === 'used' ? '已使用' : '已過期')}
                </span>
              </article>
            ))}
          </section>
        )}

        {/* Link to Points Redemption */}
        <button
          type="button"
          onClick={() => navigate('points')}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors"
        >
          <span className="flex items-center gap-3 font-body text-body-md text-light-on-surface">
            <span className="material-symbols-outlined text-body-lg text-light-primary shrink-0" aria-hidden="true">
              loyalty
            </span>
            <span>使用會員點數兌換更多票券</span>
          </span>
          <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant shrink-0" aria-hidden="true">
            chevron_right
          </span>
        </button>
      </main>
    </div>
  );
};

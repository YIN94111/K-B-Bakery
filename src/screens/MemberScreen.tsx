import React, { useEffect, useState } from 'react';
import { BottomTabNav } from '../components/BottomTabNav';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';

export const MemberScreen: React.FC = () => {
  const {
    pointsBalance,
    activeVouchersCount,
    orders,
    selectOrderForDetail,
    scrollToOrdersFlag,
    clearScrollToOrdersFlag,
    navigate,
  } = useKobo();

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (scrollToOrdersFlag) {
      const el = document.getElementById('recent-orders');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      clearScrollToOrdersFlag();
    }
  }, [scrollToOrdersFlag, clearScrollToOrdersFlag]);

  const toggleOrder = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-24">
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            會員中心
          </h1>
          <span className="font-label text-label-sm text-light-primary">KŌBŌ 之友</span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Member Profile Card */}
        <section className="bg-light-primary text-light-on-primary rounded-lg p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-light-on-primary/20 flex items-center justify-center font-headline text-title-lg shrink-0">
                林
              </div>
              <div>
                <h2 className="font-headline text-title-lg">林語彤</h2>
                <span className="font-label text-label-sm opacity-90 tabular-nums">
                  0912-345-678
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-on-primary/15 font-label text-label-sm shrink-0">
              MEMBER
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-light-on-primary/20">
            <button
              type="button"
              onClick={() => navigate('points')}
              className="text-left block hover:opacity-90 transition-opacity"
            >
              <span className="font-label text-label-sm opacity-85 flex items-center gap-1">
                <span>累積點數</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </span>
              <span className="font-headline text-headline-md tabular-nums">
                {pointsBalance} pt
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('vouchers')}
              className="text-left block hover:opacity-90 transition-opacity"
            >
              <span className="font-label text-label-sm opacity-85 flex items-center gap-1">
                <span>我的票券</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </span>
              <span className="font-headline text-headline-md tabular-nums">
                {activeVouchersCount} 張
              </span>
            </button>
          </div>
        </section>

        {/* Recent Orders */}
        <section
          id="recent-orders"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-body text-label-lg text-light-on-surface">近期訂購紀錄</h2>
            <button
              type="button"
              onClick={() => navigate('promo-catalog')}
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              再次訂購
            </button>
          </div>

          {orders.map((order) => {
            const isExpanded = Boolean(expandedIds[order.id]);
            const badgeClass =
              order.status === '備貨中'
                ? 'px-2 py-0.5 rounded-full bg-light-secondary-container text-light-primary font-label text-label-sm whitespace-nowrap shrink-0'
                : order.status === '製作中'
                  ? 'px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0'
                  : 'font-label text-label-sm text-light-on-surface-variant whitespace-nowrap shrink-0';

            return (
              <div
                key={order.id}
                className="border-t border-light-outline-variant pt-3 flex flex-col gap-2"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleOrder(order.id)}
                  className="w-full text-left flex items-center justify-between gap-2"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {order.id} · {order.pickupDate} 取貨
                      </span>
                      <span className={badgeClass}>{order.status}</span>
                    </div>
                    <span className="font-label text-body-md text-light-on-surface tabular-nums">
                      NT$ {order.total.toLocaleString('en-US')} · {order.shipLabel}
                    </span>
                  </div>
                  <span
                    className={`material-symbols-outlined text-body-lg text-light-on-surface-variant shrink-0 transition-transform duration-state-change ease-state-change ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                {isExpanded && (
                  <div className="bg-light-surface-container-low rounded-DEFAULT p-3 flex flex-col gap-2.5">
                    {order.items.map((item) => (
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
                      </div>
                    ))}
                    <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        實付 NT$ {order.total.toLocaleString('en-US')} · {order.payMethod}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          selectOrderForDetail(order.id);
                          navigate('order-complete');
                        }}
                        className="font-label text-label-sm text-light-primary inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 hover:underline"
                      >
                        <span>查看訂單詳情</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          chevron_right
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Account Settings Links */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
          <button
            type="button"
            onClick={() => navigate('booking')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors"
          >
            <span className="flex items-center gap-3 font-body text-body-md text-light-on-surface">
              <span className="material-symbols-outlined text-body-lg text-light-primary" aria-hidden="true">
                event_seat
              </span>
              <span>預約門市內用</span>
            </span>
            <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('booking-records')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors"
          >
            <span className="flex items-center gap-3 font-body text-body-md text-light-on-surface">
              <span className="material-symbols-outlined text-body-lg text-light-primary" aria-hidden="true">
                event_note
              </span>
              <span>門市內用訂位紀錄</span>
            </span>
            <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('member-benefits')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors"
          >
            <span className="flex items-center gap-3 font-body text-body-md text-light-on-surface">
              <span className="material-symbols-outlined text-body-lg text-light-primary" aria-hidden="true">
                card_membership
              </span>
              <span>會員權益</span>
            </span>
            <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('faq')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-light-surface-container-low transition-colors"
          >
            <span className="flex items-center gap-3 font-body text-body-md text-light-on-surface">
              <span className="material-symbols-outlined text-body-lg text-light-primary" aria-hidden="true">
                help
              </span>
              <span>常見問題</span>
            </span>
            <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </section>
      </main>

      <BottomTabNav activeTab="member" />
    </div>
  );
};

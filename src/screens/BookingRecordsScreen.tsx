import React, { useState } from 'react';
import { useKobo } from '../context/KoboContext';

type BookingFilter = 'all' | 'confirmed' | 'completed' | 'cancelled';

export const BookingRecordsScreen: React.FC = () => {
  const { bookings, cancelBooking, navigate } = useKobo();
  const [activeFilter, setActiveFilter] = useState<BookingFilter>('all');

  const visibleBookings = bookings.filter(
    (b) => activeFilter === 'all' || b.status === activeFilter,
  );

  const getStatusMeta = (status: 'confirmed' | 'completed' | 'cancelled') => {
    if (status === 'confirmed') {
      return {
        label: '已確認',
        className:
          'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-primary font-label text-label-sm whitespace-nowrap shrink-0',
      };
    }
    if (status === 'completed') {
      return {
        label: '已完成',
        className:
          'px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm whitespace-nowrap shrink-0',
      };
    }
    return {
      label: '已取消',
      className:
        'px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm whitespace-nowrap shrink-0',
    };
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-10">
      {/* Header */}
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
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
              門市內用訂位紀錄
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate('booking')}
            className="font-label text-label-sm text-light-primary shrink-0 hover:underline"
          >
            新增訂位
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { key: 'all', label: '全部' },
              { key: 'confirmed', label: '已確認' },
              { key: 'completed', label: '已完成' },
              { key: 'cancelled', label: '已取消' },
            ] as const
          ).map((chip) => {
            const active = activeFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setActiveFilter(chip.key)}
                className={`px-3.5 py-1.5 rounded-full border font-label text-label-sm shrink-0 whitespace-nowrap transition-colors ${
                  active
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Reservation Cards */}
        {visibleBookings.length > 0 ? (
          <div className="flex flex-col gap-3">
            {visibleBookings.map((booking) => {
              const badge = getStatusMeta(booking.status);
              return (
                <article
                  key={booking.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {booking.id}
                    </span>
                    <span className={badge.className}>{badge.label}</span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h2 className="font-body text-title-sm text-light-on-surface tabular-nums">
                      {booking.date}
                      {booking.dayLabel} {booking.time} · {booking.party}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      KŌBŌ 青田街茶室 · {booking.seat}
                    </p>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      台北市大安區青田街 8 巷 12 號
                      {booking.status === 'confirmed' ? ' · 保留 10 分鐘' : ''}
                    </span>
                  </div>

                  <div
                    className={`border-t border-light-outline-variant pt-3 flex items-center ${
                      booking.status === 'confirmed' ? 'justify-between' : 'justify-end'
                    } gap-2`}
                  >
                    {booking.status === 'confirmed' && (
                      <button
                        type="button"
                        onClick={() => cancelBooking(booking.id)}
                        className="px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface-variant font-label text-label-sm hover:border-light-error hover:text-light-error transition-colors"
                      >
                        取消訂位
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('booking')}
                      className="font-label text-label-sm text-light-primary inline-flex items-center gap-0.5 hover:underline"
                    >
                      <span>再次預約</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 text-center flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-headline-md text-light-on-surface-variant" aria-hidden="true">
              event_busy
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              目前沒有符合此狀態的訂位紀錄
            </p>
          </div>
        )}

        {/* Primary CTA */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => navigate('booking')}
            className="w-full py-3.5 px-4 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg text-center inline-flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            預約門市內用
          </button>
        </div>
      </main>
    </div>
  );
};

import React from 'react';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';
import { KOBO_IMAGES } from '../data/koboData';

export const BookingCompleteScreen: React.FC = () => {
  const { latestBooking, navigate } = useKobo();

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
              BOOKING CONFIRMED
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
              訂位已確認
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              期待您在青田街茶室與我們度過午後時光。
            </p>
          </div>

          <div className="mt-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              訂位編號
            </span>
            <span className="font-label text-label-lg text-light-on-surface tabular-nums">
              {latestBooking.id}
            </span>
          </div>
        </section>

        {/* Booking Details Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface">訂位資訊</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-primary font-label text-label-sm whitespace-nowrap shrink-0">
              已確認
            </span>
          </div>

          <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                用餐日期
              </span>
              <span className="font-label text-body-md text-light-on-surface text-right tabular-nums">
                {latestBooking.date}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                入座時段
              </span>
              <span className="font-label text-body-md text-light-on-surface text-right tabular-nums">
                {latestBooking.time}（用餐 90 分鐘）
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                訂位人數
              </span>
              <span className="font-body text-body-md text-light-on-surface text-right">
                {latestBooking.party}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                座位偏好
              </span>
              <span className="font-body text-body-md text-light-on-surface text-right">
                {latestBooking.seat}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                訂位人
              </span>
              <span className="font-body text-body-md text-light-on-surface text-right">
                {latestBooking.name}
              </span>
            </div>
            {latestBooking.note && latestBooking.note.trim() && (
              <div className="flex items-start justify-between gap-3">
                <span className="font-body text-body-md text-light-on-surface-variant shrink-0">
                  備註
                </span>
                <span className="font-body text-body-md text-light-on-surface text-right">
                  {latestBooking.note}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Store Info & Notice Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-DEFAULT overflow-hidden shrink-0 bg-light-surface-container">
              <KoboImage
                src={KOBO_IMAGES.atelierTable}
                alt="KŌBŌ 青田街茶室"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <h2 className="font-body text-label-lg text-light-on-surface">KŌBŌ 青田街茶室</h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                台北市大安區青田街 8 巷 12 號
              </span>
            </div>
          </div>
          <div className="border-t border-light-outline-variant pt-2.5 flex items-start gap-2">
            <span className="material-symbols-outlined text-body-lg text-light-primary shrink-0" aria-hidden="true">
              schedule
            </span>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              座位將為您保留 10 分鐘，如需改期或取消，請於用餐前 2 小時至訂位紀錄調整。
            </p>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full py-3 px-4 rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg text-center inline-flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            返回首頁
          </button>
          <button
            type="button"
            onClick={() => navigate('booking-records')}
            className="w-full py-3 px-4 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg text-center inline-flex items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
          >
            查看訂位紀錄
          </button>
        </div>
      </main>
    </div>
  );
};

import React from 'react';
import { BottomTabNav } from '../components/BottomTabNav';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';
import { KOBO_IMAGES } from '../data/koboData';

export const AboutScreen: React.FC = () => {
  const { navigate } = useKobo();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-24">
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="返回首頁"
              className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface shrink-0 hover:bg-light-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                west
              </span>
            </button>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
              關於我們
            </h1>
          </div>
          <span className="font-display text-title-lg text-light-on-surface tracking-widest">
            KŌBŌ
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Store Photo & Brand Intro */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <div className="w-full h-44 sm:h-56 bg-light-surface-container overflow-hidden">
            <KoboImage
              src={KOBO_IMAGES.atelierTable}
              alt="KŌBŌ 蛋糕室青田街門市"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
              KŌBŌ PATISSERIE TAIPEI
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              KŌBŌ 蛋糕室 · 青田街本店
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              嚴選北海道十勝生乳與台灣小農季節果實，每日清晨於青田街老屋工作室現烤出爐，提供整模蛋糕預訂與門市內用切片。
            </p>
          </div>
        </section>

        {/* Structured Merchant Info */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
          <h2 className="font-body text-label-lg text-light-on-surface">商家資訊</h2>
          <dl className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
            <div className="py-3 grid grid-cols-3 gap-2">
              <dt className="font-label text-label-sm text-light-on-surface-variant">門市地址</dt>
              <dd className="col-span-2 font-body text-body-md text-light-on-surface">
                台北市大安區青田街 12 巷 8 號 1 樓
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-2">
              <dt className="font-label text-label-sm text-light-on-surface-variant">營業時間</dt>
              <dd className="col-span-2 font-label text-label-sm text-light-on-surface tabular-nums">
                週三至週日 12:00 – 19:00（週一、二公休）
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-2">
              <dt className="font-label text-label-sm text-light-on-surface-variant">聯絡電話</dt>
              <dd className="col-span-2 font-label text-label-sm text-light-on-surface tabular-nums">
                (02) 2391-8842
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-2">
              <dt className="font-label text-label-sm text-light-on-surface-variant">官方帳號</dt>
              <dd className="col-span-2 font-body text-body-md text-light-on-surface">
                Line @kobo.taipei · IG @kobo_patisserie
              </dd>
            </div>
            <div className="py-3 grid grid-cols-3 gap-2">
              <dt className="font-label text-label-sm text-light-on-surface-variant">消費須知</dt>
              <dd className="col-span-2 font-body text-body-md text-light-on-surface-variant text-pretty">
                內用低消為每人一杯飲品或一份切片蛋糕；整模蛋糕請於取貨前 3 日預約。
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <BottomTabNav activeTab="none" />
    </div>
  );
};

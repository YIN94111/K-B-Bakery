import React from 'react';
import { useKobo } from '../context/KoboContext';

const MEMBER_PERKS = [
  {
    id: 'perk-points',
    icon: 'stars',
    title: '消費累點回饋',
    badge: '10 pt / NT$ 100',
    description:
      '凡於線上訂購或青田街門市內用消費，每滿 NT$ 100 即可累積點數，點數可於會員點數中心兌換蛋糕折抵券、門市手沖茶飲券與手工餅乾禮盒。',
  },
  {
    id: 'perk-birthday',
    icon: 'cake',
    title: '生日月專屬禮遇',
    badge: '生日贈 150 pt',
    description:
      'KŌBŌ 之友於入會及生日當月可享專屬 150 pt 贈點與不定期季節限定蛋糕優先預訂禮券。',
  },
  {
    id: 'perk-booking',
    icon: 'event_seat',
    title: '門市茶席優先預約',
    badge: '青田街茶室',
    description:
      '會員可線上預約青田街茶室 90 分鐘午後茶席並管理訂位紀錄，優先選擇窗邊自然光座席或吧台手沖咖啡區。',
  },
  {
    id: 'perk-vouchers',
    icon: 'confirmation_number',
    title: '專屬優惠與票券折抵',
    badge: '結帳即時折抵',
    description:
      '帳戶內可使用之會員票券與活動優惠代碼，皆可於結帳頁面直接選取折抵，全品項整模蛋糕、生乳捲與餅乾禮盒皆適用。',
  },
];

export const MemberBenefitsScreen: React.FC = () => {
  const { pointsBalance, activeVouchersCount, navigate } = useKobo();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-10">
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
              會員權益
            </h1>
          </div>
          <span className="font-label text-label-sm text-light-primary shrink-0">
            KŌBŌ 之友
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Current Membership Tier Banner */}
        <section className="bg-light-primary text-light-on-primary rounded-lg p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm opacity-85">目前會員等級</span>
              <h2 className="font-headline text-title-lg">KŌBŌ 之友 · MEMBER</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-on-primary/15 font-label text-label-sm shrink-0">
              永久有效
            </span>
          </div>

          <div className="pt-3 border-t border-light-on-primary/20 grid grid-cols-2 gap-3">
            <div>
              <span className="font-label text-label-sm opacity-85 block">可用點數</span>
              <span className="font-headline text-title-lg tabular-nums">
                {pointsBalance} pt
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm opacity-85 block">可使用票券</span>
              <span className="font-headline text-title-lg tabular-nums">
                {activeVouchersCount} 張
              </span>
            </div>
          </div>
        </section>

        {/* Perks List */}
        <section className="flex flex-col gap-3" aria-label="會員專屬權益明細">
          {MEMBER_PERKS.map((perk) => (
            <article
              key={perk.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-body-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    {perk.icon}
                  </span>
                  <h2 className="font-body text-label-lg text-light-on-surface">
                    {perk.title}
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-primary font-label text-label-sm whitespace-nowrap shrink-0 tabular-nums">
                  {perk.badge}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {perk.description}
              </p>
            </article>
          ))}
        </section>

        {/* Notes & Quick Actions */}
        <section className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-2">
          <h2 className="font-body text-label-lg text-light-on-surface">會員權益注意事項</h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            會員點數限本人帳戶使用，年度累積點數將於每年 12 月 31 日結算到期；若需查詢點數明細或兌換好禮，可隨時前往點數與票券頁面。
          </p>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => navigate('points')}
            className="w-full py-3 px-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg text-center inline-flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            前往點數兌換
          </button>
          <button
            type="button"
            onClick={() => navigate('vouchers')}
            className="w-full py-3 px-4 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg text-center inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
          >
            查看我的票券
          </button>
        </div>
      </main>
    </div>
  );
};

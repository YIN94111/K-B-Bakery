import React, { useState } from 'react';
import { useKobo } from '../context/KoboContext';
import { REDEEMABLE_REWARDS } from '../data/koboData';

type PointFilter = 'all' | 'earn' | 'redeem';

export const PointsScreen: React.FC = () => {
  const { pointsBalance, pointsHistory, redeemReward, navigate } = useKobo();
  const [activeFilter, setActiveFilter] = useState<PointFilter>('all');
  const [toastMsg, setToastMsg] = useState<string>('');
  const [toastError, setToastError] = useState<boolean>(false);

  const filteredHistory = pointsHistory.filter(
    (item) => activeFilter === 'all' || item.type === activeFilter,
  );

  const handleRedeem = (reward: (typeof REDEEMABLE_REWARDS)[number]) => {
    const res = redeemReward(reward);
    setToastMsg(res.message);
    setToastError(!res.ok);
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
            點數與兌換紀錄
          </h1>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Points Balance Summary Card */}
        <section className="bg-light-primary text-light-on-primary rounded-lg p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <div>
              <span className="font-label text-label-sm opacity-85 block">目前可用點數</span>
              <span className="font-headline text-display-lg-mobile tabular-nums">
                {pointsBalance} pt
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-on-primary/15 font-label text-label-sm shrink-0">
              KŌBŌ 之友
            </span>
          </div>

          <div className="pt-3 border-t border-light-on-primary/20 flex items-center justify-between gap-2 flex-wrap">
            <span className="font-label text-label-sm opacity-90">每消費 NT$ 100 累積 10 pt</span>
            <span className="font-label text-label-sm opacity-85 tabular-nums">
              年底到期 80 pt
            </span>
          </div>
        </section>

        {/* Redeemable Rewards */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface">點數兌換好禮</h2>
            {toastMsg && (
              <span
                role="status"
                className={`font-label text-label-sm ${
                  toastError ? 'text-light-error' : 'text-light-primary'
                }`}
              >
                {toastMsg}
              </span>
            )}
          </div>

          <div className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
            {REDEEMABLE_REWARDS.map((reward, idx) => (
              <div
                key={reward.id}
                className={`${
                  idx === REDEEMABLE_REWARDS.length - 1 ? 'pt-3' : 'py-3'
                } flex items-center justify-between gap-3`}
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-body text-body-md text-light-on-surface">
                    {reward.title}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {reward.subtitle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRedeem(reward)}
                  className="shrink-0 px-3.5 py-1.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  立即兌換
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Points History with Filter Tabs */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-body text-label-lg text-light-on-surface">點數累積與兌換明細</h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist" aria-label="點數紀錄篩選">
            {(
              [
                { key: 'all', label: '全部' },
                { key: 'earn', label: '累積紀錄' },
                { key: 'redeem', label: '兌換紀錄' },
              ] as const
            ).map((tab) => {
              const selected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-full font-body text-label-lg whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
            {filteredHistory.map((item, idx) => (
              <div
                key={item.id}
                className={`${
                  idx === filteredHistory.length - 1 ? 'pt-3' : 'py-3'
                } flex items-center justify-between gap-3`}
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-body text-body-md text-light-on-surface">
                    {item.title}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {item.subtitle}
                  </span>
                </div>
                <span
                  className={`font-label text-body-md tabular-nums shrink-0 ${
                    item.delta > 0 ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {item.delta > 0 ? `+${item.delta} pt` : `${item.delta} pt`}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

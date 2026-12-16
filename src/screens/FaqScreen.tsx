import React, { useState } from 'react';
import { useKobo } from '../context/KoboContext';

type FaqCategory = 'all' | 'order' | 'dining' | 'points';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'order',
    categoryLabel: '訂購與取貨',
    question: '整模蛋糕需要提前幾天預訂？',
    answer:
      '整模蛋糕皆於青田街老屋工作室當日現烤手工製作，請於希望取貨日前至少 3 天完成線上預訂，以利主廚備料與製作。',
  },
  {
    id: 'faq-2',
    category: 'order',
    categoryLabel: '訂購與取貨',
    question: '可以選擇門市自取或低溫宅配嗎？',
    answer:
      '所有品項皆可免費選擇「青田街門市自取」；生乳捲與常溫餅乾禮盒另提供黑貓低溫宅配服務（運費 NT$ 180），鮮奶油戚風蛋糕為維持最佳口感僅限門市自取。',
  },
  {
    id: 'faq-3',
    category: 'order',
    categoryLabel: '訂購與取貨',
    question: '結帳時如何使用優惠券或折扣碼？',
    answer:
      '於結帳頁面「3. 使用優惠券」欄位中，可直接選取帳戶內可使用之會員票券，或輸入專屬優惠代碼（例如 KOBO100）即時折抵訂單金額。',
  },
  {
    id: 'faq-4',
    category: 'dining',
    categoryLabel: '門市內用',
    question: '青田街門市營業時間與內用低消為何？',
    answer:
      '門市營業時間為週三至週日 12:00 – 19:00（週一、週二公休）。內用低消為每人一杯飲品或一份切片蛋糕，每場次用餐時間為 90 分鐘。',
  },
  {
    id: 'faq-5',
    category: 'dining',
    categoryLabel: '門市內用',
    question: '完成訂位後如何取消或更改時間？',
    answer:
      '訂位座位將為您保留 10 分鐘；如需取消預約，請於用餐前 2 小時至「會員中心 > 門市內用訂位紀錄」點擊取消訂位，並重新預約合適時段。',
  },
  {
    id: 'faq-6',
    category: 'points',
    categoryLabel: '會員點數',
    question: '會員點數如何累積、兌換與計算期限？',
    answer:
      '每消費 NT$ 100 可累積會員點數，點數可至「點數與兌換紀錄」兌換蛋糕折抵券、手沖茶飲券或沙布列餅乾體驗盒；年度點數將於每年 12 月 31 日到期。',
  },
];

export const FaqScreen: React.FC = () => {
  const { navigate } = useKobo();
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'faq-1': true });

  const visibleItems = FAQ_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory,
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
              常見問題
            </h1>
          </div>
          <span className="font-label text-label-sm text-light-primary shrink-0">FAQ</span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="常見問題分類">
          {(
            [
              { key: 'all', label: '全部' },
              { key: 'order', label: '訂購與取貨' },
              { key: 'dining', label: '門市內用' },
              { key: 'points', label: '會員點數' },
            ] as const
          ).map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-3.5 py-1.5 rounded-full border font-label text-label-sm shrink-0 whitespace-nowrap transition-colors ${
                  active
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion List */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
          {visibleItems.map((item) => {
            const expanded = Boolean(openIds[item.id]);
            return (
              <div key={item.id} className="p-4 flex flex-col gap-2">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left flex items-start justify-between gap-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-label text-label-sm text-light-primary">
                      {item.categoryLabel}
                    </span>
                    <span className="font-body text-title-sm text-light-on-surface">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`material-symbols-outlined text-body-lg text-light-on-surface-variant shrink-0 mt-1 transition-transform duration-state-change ease-state-change ${
                      expanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                {expanded && (
                  <p className="font-body text-body-md text-light-on-surface-variant bg-light-surface-container-low rounded-DEFAULT p-3 text-pretty">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </section>

        {/* Contact Info Footer Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-label-lg text-light-on-surface">仍有其他疑問？</span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              請於營業時間來電 (02) 2391-8842 或查看門市資訊
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="px-3.5 py-1.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0 hover:bg-light-surface-container-low transition-colors"
          >
            關於我們
          </button>
        </section>
      </main>
    </div>
  );
};

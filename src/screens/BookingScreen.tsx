import React, { useState } from 'react';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';
import { KOBO_IMAGES } from '../data/koboData';

const PARTY_OPTIONS = ['1 位', '2 位', '3 位', '4 位', '5–6 位'];
const TIME_SLOTS = ['12:30', '14:00', '15:30', '17:00'];
const SEAT_OPTIONS = [
  { label: '窗邊自然光座席', tag: '熱門' },
  { label: '吧台手沖咖啡區', tag: null },
  { label: '無特別偏好', tag: null },
];

export const BookingScreen: React.FC = () => {
  const { createBooking, navigate } = useKobo();

  const [party, setParty] = useState('2 位');
  const [date, setDate] = useState('2026-12-14');
  const [time, setTime] = useState('14:00');
  const [seat, setSeat] = useState('窗邊自然光座席');
  const [name, setName] = useState('林語彤');
  const [phone, setPhone] = useState('0912-345-678');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      date,
      time,
      party,
      seat,
      name: name.trim() || '林語彤',
      phone: phone.trim() || '0912-345-678',
      note: note.trim(),
    });
    navigate('booking-complete');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-10">
      {/* Task Flow Header with Back Link */}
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
              門市內用訂位
            </h1>
          </div>
          <span className="font-label text-label-sm text-light-primary shrink-0">
            青田街門市
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 flex flex-col gap-4 max-w-3xl mx-auto w-full">
        {/* Store Info Banner */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <div className="w-full h-36 sm:h-48 overflow-hidden bg-light-surface-container">
            <KoboImage
              src={KOBO_IMAGES.atelierTable}
              alt="KŌBŌ 青田街門市內用空間"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-3.5 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="font-body text-label-lg text-light-on-surface">KŌBŌ 青田街茶室</p>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                台北市大安區青田街 8 巷 12 號
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-light-surface-container font-label text-label-sm text-light-on-surface-variant shrink-0 tabular-nums">
              12:00 – 19:00
            </span>
          </div>
        </section>

        {/* Reservation Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* 1. Party Size */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">1. 訂位人數</h2>
            <div className="grid grid-cols-5 gap-2">
              {PARTY_OPTIONS.map((opt) => {
                const active = party === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setParty(opt)}
                    className={`py-2 rounded-DEFAULT border font-label text-label-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Date & Time */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">2. 日期與入座時段</h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                用餐日期（週二公休）
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-label text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
              />
            </label>
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                可預約時段（用餐時間 90 分鐘）
              </span>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const active = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 rounded-DEFAULT border font-label text-label-sm tabular-nums transition-colors ${
                        active
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Seating Preference */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">3. 座位偏好</h2>
            <div className="flex flex-col gap-2">
              {SEAT_OPTIONS.map((opt) => {
                const active = seat === opt.label;
                return (
                  <label
                    key={opt.label}
                    className={`flex items-center justify-between p-3 rounded-DEFAULT border bg-light-surface cursor-pointer transition-colors ${
                      active ? 'border-light-primary' : 'border-light-outline-variant'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
                      <input
                        type="radio"
                        name="bk-seat"
                        value={opt.label}
                        checked={active}
                        onChange={() => setSeat(opt.label)}
                        className="accent-light-primary focus:ring-0"
                      />
                      <span>{opt.label}</span>
                    </span>
                    {opt.tag && (
                      <span className="font-label text-label-sm text-light-primary">{opt.tag}</span>
                    )}
                  </label>
                );
              })}
            </div>
          </section>

          {/* 4. Guest Info */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">4. 訂位人資訊</h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">姓名</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                聯絡電話
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-label text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                備註（選填，如慶生或過敏食材）
              </span>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="例：希望靠窗安靜座位"
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
          </section>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center px-6 py-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change tabular-nums"
          >
            確認預約 · {party}（{time}）
          </button>
        </form>
      </main>
    </div>
  );
};

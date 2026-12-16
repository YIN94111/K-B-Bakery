import React, { useMemo, useState } from 'react';
import { KoboImage } from '../components/KoboImage';
import { useKobo } from '../context/KoboContext';

export const CheckoutScreen: React.FC = () => {
  const { cart, cartCount, vouchers, placeOrder, navigate } = useKobo();

  const [itemsExpanded, setItemsExpanded] = useState(false);
  const [shipMode, setShipMode] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('2026-12-13');
  const [pickupTime, setPickupTime] = useState('12:00 – 14:00');
  const [recipientName, setRecipientName] = useState('林語彤');
  const [recipientPhone, setRecipientPhone] = useState('0912-345-678');
  const [note, setNote] = useState('');

  const activeVouchers = useMemo(
    () => vouchers.filter((v) => v.status === 'active'),
    [vouchers],
  );

  const [selectedVoucherId, setSelectedVoucherId] = useState<string>('');
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [payMethod, setPayMethod] = useState('Apple Pay');
  const [formError, setFormError] = useState('');

  const baseSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.qty, 0),
    [cart],
  );

  const shipFee = shipMode === 'delivery' ? 180 : 0;

  const selectedVoucherDiscount = useMemo(() => {
    if (!selectedVoucherId) return 0;
    const found = activeVouchers.find((v) => v.id === selectedVoucherId);
    return found ? found.amount : 0;
  }, [selectedVoucherId, activeVouchers]);

  const discount = selectedVoucherId ? selectedVoucherDiscount : promoDiscount;
  const total = baseSubtotal > 0 ? Math.max(0, baseSubtotal + shipFee - discount) : 0;
  const formattedTotal = `NT$ ${total.toLocaleString('en-US')}`;

  const handleVoucherChange = (voucherId: string) => {
    setSelectedVoucherId(voucherId);
    setPromoDiscount(0);
    if (voucherId) {
      const found = activeVouchers.find((v) => v.id === voucherId);
      setCouponMsg(`已套用優惠券，折抵 NT$ ${found?.amount ?? 0}`);
    } else {
      setCouponMsg('');
    }
  };

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) return;
    if (code === 'KOBO100' || code === 'KOBO') {
      setSelectedVoucherId('');
      setPromoDiscount(100);
      setCouponMsg(`優惠碼 ${code} 已套用，折抵 NT$ 100`);
    } else {
      setPromoDiscount(0);
      setCouponMsg('查無此優惠代碼，請確認後重試（可輸入 KOBO100）');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (cart.length === 0) {
      setFormError('購物車目前沒有品項，請先選購商品。');
      return;
    }
    if (shipMode === 'delivery' && !address.trim()) {
      setFormError('請填寫宅配收件地址。');
      return;
    }
    if (!recipientName.trim() || !recipientPhone.trim()) {
      setFormError('請填寫取貨／收件人姓名與聯絡手機。');
      return;
    }

    placeOrder({
      shipMode,
      pickupDate,
      pickupTime,
      address: address.trim(),
      recipientName: recipientName.trim(),
      recipientPhone: recipientPhone.trim(),
      note: note.trim(),
      payMethod,
      discount,
      usedVoucherId: selectedVoucherId || undefined,
    });
    navigate('order-complete');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface pb-10">
      <header className="px-4 pt-5 pb-4 bg-light-surface-container border-b border-light-outline-variant">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('cart')}
            aria-label="返回購物車"
            className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              west
            </span>
          </button>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            訂購與結帳
          </h1>
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 max-w-3xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Order Summary Accordion Card */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setItemsExpanded((prev) => !prev)}
              aria-expanded={itemsExpanded}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <span className="font-body text-label-lg text-light-on-surface">
                訂購品項（{cartCount} 件）
              </span>
              <span className="flex items-center gap-1.5">
                <span className="font-label text-title-lg text-light-on-surface tabular-nums">
                  {formattedTotal}
                </span>
                <span
                  className={`material-symbols-outlined text-body-lg text-light-on-surface-variant transition-transform duration-state-change ease-state-change ${
                    itemsExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </span>
            </button>

            {itemsExpanded && (
              <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2.5">
                {cart.length === 0 ? (
                  <div className="py-2 flex items-center justify-between gap-2">
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      購物車目前沒有品項
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('home')}
                      className="font-label text-label-sm text-light-primary underline"
                    >
                      前往選購
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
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
                          {item.meta || '當日新鮮烘焙'}
                        </span>
                      </div>
                      <span className="font-label text-body-md text-light-on-surface tabular-nums shrink-0">
                        NT$ {(item.price * item.qty).toLocaleString('en-US')}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>

          {/* 1. Delivery / Pickup Method & Schedule */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">
              1. 取貨與配送方式
            </h2>
            <div className="flex flex-col gap-2">
              <label
                className={`flex items-center justify-between p-3 rounded-DEFAULT border bg-light-surface cursor-pointer ${
                  shipMode === 'pickup' ? 'border-light-primary' : 'border-light-outline-variant'
                }`}
              >
                <span className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
                  <input
                    type="radio"
                    name="co-ship"
                    value="pickup"
                    checked={shipMode === 'pickup'}
                    onChange={() => setShipMode('pickup')}
                    className="text-light-primary focus:ring-0"
                  />
                  <span>青田街門市自取</span>
                </span>
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  NT$ 0
                </span>
              </label>

              <label
                className={`flex items-center justify-between p-3 rounded-DEFAULT border bg-light-surface cursor-pointer ${
                  shipMode === 'delivery' ? 'border-light-primary' : 'border-light-outline-variant'
                }`}
              >
                <span className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
                  <input
                    type="radio"
                    name="co-ship"
                    value="delivery"
                    checked={shipMode === 'delivery'}
                    onChange={() => setShipMode('delivery')}
                    className="text-light-primary focus:ring-0"
                  />
                  <span>黑貓低溫宅配</span>
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  +NT$ 180
                </span>
              </label>
            </div>

            {shipMode === 'delivery' && (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="co-address"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  宅配收件地址
                </label>
                <input
                  id="co-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="請輸入縣市、區域與完整地址"
                  className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="co-date"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  {shipMode === 'delivery' ? '希望到貨日期' : '取貨日期'}
                </label>
                <input
                  id="co-date"
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="co-time"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  {shipMode === 'delivery' ? '希望配送時段' : '取貨時段'}
                </label>
                <select
                  id="co-time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                >
                  <option value="12:00 – 14:00">12:00 – 14:00</option>
                  <option value="14:00 – 17:00">14:00 – 17:00</option>
                  <option value="17:00 – 19:00">17:00 – 19:00</option>
                </select>
              </div>
            </div>
          </section>

          {/* 2. Recipient Contact */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">
              2. 取貨／收件人資訊與小卡
            </h2>
            <input
              id="co-name"
              type="text"
              required
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="取貨／收件人姓名（例如：林語彤）"
              className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
            />
            <input
              id="co-phone"
              type="tel"
              required
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
              placeholder="聯絡手機（0912-345-678）"
              className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
            />
            <input
              id="co-note"
              type="text"
              maxLength={30}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="免費代寫祝福小卡（選填，30 字內）"
              className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
            />
          </section>

          {/* 3. Coupon / Promo Code */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-body text-label-lg text-light-on-surface">
                3. 使用優惠券
              </h2>
              {discount > 0 && baseSubtotal > 0 && (
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  -NT$ {discount.toLocaleString('en-US')}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="co-coupon"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                選擇帳戶優惠券（可用 {activeVouchers.length} 張）
              </label>
              <select
                id="co-coupon"
                value={selectedVoucherId}
                onChange={(e) => handleVoucherChange(e.target.value)}
                className="w-full px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              >
                <option value="">不使用優惠券</option>
                {activeVouchers.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title}（折抵 NT$ {v.amount}）
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="co-promo" className="sr-only">
                輸入優惠代碼
              </label>
              <input
                id="co-promo"
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="或輸入優惠代碼（例：KOBO100）"
                className="flex-1 px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="shrink-0 px-4 py-2 rounded-DEFAULT border border-light-primary text-light-primary font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              >
                套用
              </button>
            </div>
            {couponMsg && (
              <p className="font-label text-label-sm text-light-primary">{couponMsg}</p>
            )}
          </section>

          {/* 4. Payment Method */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-col gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface">
              4. 付款方式
            </h2>
            <div className="flex flex-col gap-2">
              {[
                { val: 'Apple Pay', tag: '快速結帳' },
                { val: '信用卡線上付款', tag: '' },
                { val: '門市取貨付款', tag: '' },
              ].map((opt) => (
                <label
                  key={opt.val}
                  className={`flex items-center justify-between p-3 rounded-DEFAULT border bg-light-surface cursor-pointer ${
                    payMethod === opt.val
                      ? 'border-light-primary'
                      : 'border-light-outline-variant'
                  }`}
                >
                  <span className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
                    <input
                      type="radio"
                      name="pay"
                      value={opt.val}
                      checked={payMethod === opt.val}
                      onChange={() => setPayMethod(opt.val)}
                      className="text-light-primary focus:ring-0"
                    />
                    <span>{opt.val}</span>
                  </span>
                  {opt.tag && (
                    <span className="font-label text-label-sm text-light-primary">
                      {opt.tag}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </section>

          {formError && (
            <p className="font-label text-label-sm text-light-error px-1">{formError}</p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center px-6 py-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            確認付款 · {formattedTotal}
          </button>
        </form>
      </main>
    </div>
  );
};

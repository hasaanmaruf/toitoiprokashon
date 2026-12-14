"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  BKASH_MERCHANT_NUMBER,
  CONTACT,
  ORDER_WHATSAPP,
  ORDER_WHATSAPP_LINK,
  deliveryCharge,
  taka,
} from "@/lib/config";
import { DISTRICTS } from "@/lib/districts";
import {
  clearCart,
  getAllBooks,
  getCart,
  makeOrderCode,
  saveOrder,
  useStore,
  Order,
} from "@/lib/store";

export default function CheckoutPage() {
  const cart = useStore(getCart, []);
  const books = useStore(getAllBooks, []);
  const items = cart
    .map((i) => ({ ...i, book: books.find((b) => b.slug === i.slug) }))
    .filter((i) => i.book && i.book.price !== null);
  const subtotal = items.reduce((s, i) => s + (i.book!.price || 0) * i.qty, 0);
  const savings = items.reduce(
    (s, i) =>
      s + (i.book!.oldPrice ? (i.book!.oldPrice - (i.book!.price || 0)) * i.qty : 0),
    0
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    district: "ঢাকা",
    address: "",
    note: "",
    bkashNumber: "",
    bkashTrx: "",
  });
  const [payment, setPayment] = useState<"cod" | "bkash">("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappLink = (order: Order) => {
    const lines = [
      "নতুন অর্ডার - টইটই প্রকাশন",
      `অর্ডার কোড: ${order.code}`,
      `নাম: ${order.name}`,
      `মোবাইল: ${order.phone}`,
      `জেলা: ${order.district}`,
      `ঠিকানা: ${order.address}`,
    ];
    if (order.note) lines.push(`নোট: ${order.note}`);
    lines.push("", "বই:");
    order.items.forEach((i) =>
      lines.push(`- ${i.title} x ${i.qty} = ${taka(i.price * i.qty)}`)
    );
    lines.push(
      "",
      `সাবটোটাল: ${taka(order.subtotal)}`,
      `ডেলিভারি চার্জ: ${taka(order.delivery)}`,
      `সর্বমোট: ${taka(order.total)}`,
      `পেমেন্ট: ${order.payment === "cod" ? "ক্যাশ অন ডেলিভারি" : "বিকাশ"}`
    );
    if (order.payment === "bkash") {
      lines.push(
        `বিকাশ নম্বর: ${order.bkashNumber}`,
        `ট্রান্সাকশন আইডি: ${order.bkashTrx}`
      );
    }
    return `${ORDER_WHATSAPP_LINK}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const delivery = deliveryCharge(form.district);
  const total = subtotal + delivery;

  const set = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "আপনার নাম লিখুন";
    if (!/^01[3-9]\d{8}$/.test(form.phone.trim()))
      errs.phone = "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন";
    if (!form.address.trim()) errs.address = "সম্পূর্ণ ঠিকানা লিখুন";
    if (payment === "bkash" && BKASH_MERCHANT_NUMBER) {
      if (!/^01[3-9]\d{8}$/.test(form.bkashNumber.trim()))
        errs.bkashNumber = "যে নম্বর থেকে পেমেন্ট করেছেন সেটি লিখুন";
      if (!form.bkashTrx.trim())
        errs.bkashTrx = "বিকাশ ট্রান্সাকশন আইডি লিখুন";
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const order: Order = {
      code: makeOrderCode(),
      createdAt: new Date().toISOString(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      district: form.district,
      address: form.address.trim(),
      note: form.note.trim(),
      payment,
      bkashNumber: form.bkashNumber.trim(),
      bkashTrx: form.bkashTrx.trim(),
      items: items.map((i) => ({
        slug: i.slug,
        title: i.book!.title,
        price: i.book!.price || 0,
        qty: i.qty,
      })),
      subtotal,
      delivery,
      total,
      status: "pending",
    };
    saveOrder(order);
    clearCart();
    setPlaced(order);
    window.open(whatsappLink(order), "_blank");
    window.scrollTo({ top: 0 });
  };

  if (placed) {
    return (
      <div className="container page">
        <div className="panel success-box">
          <div className="tick">✅</div>
          <h1>অর্ডার সফল হয়েছে</h1>
          <p>
            ধন্যবাদ {placed.name}। আপনার অর্ডারটি পেয়েছি। শীঘ্রই ফোনে
            যোগাযোগ করে অর্ডার নিশ্চিত করা হবে।
          </p>
          <p>আপনার অর্ডার ট্র্যাকিং কোড:</p>
          <div className="track-code">{placed.code}</div>
          <p style={{ color: "var(--muted)" }}>
            মোট: {taka(placed.total)} (
            {placed.payment === "cod"
              ? "ক্যাশ অন ডেলিভারি, বই হাতে পেয়ে টাকা দিন"
              : "বিকাশ পেমেন্ট"}
            )
          </p>
          <p style={{ color: "var(--muted)", marginTop: 10 }}>
            অর্ডারটি WhatsApp নম্বর {ORDER_WHATSAPP} এ পাঠানো হচ্ছে। WhatsApp
            খুললে Send বাটনে চাপ দিন। না খুললে নিচের বাটনে চাপ দিন।
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={whatsappLink(placed)} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ background: "#25d366", borderColor: "#25d366" }}>
              WhatsApp এ অর্ডার পাঠান
            </a>
            <Link href="/order-track/" className="btn btn-outline">
              অর্ডার ট্র্যাক করুন
            </Link>
            <Link href="/shop/" className="btn btn-outline">
              আরও বই দেখুন
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container page">
        <h1>চেকআউট</h1>
        <div className="empty-box" style={{ marginTop: 24 }}>
          <p style={{ marginBottom: 18 }}>কার্টে কোনো বই নেই। আগে বই কার্টে যোগ করুন।</p>
          <Link href="/shop/" className="btn btn-primary">
            বই দেখুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / কার্ট / চেকআউট</p>
      <h1>চেকআউট</h1>
      <p className="lead">লগইন ছাড়াই অর্ডার করা যাবে। নিচের তথ্যগুলো দিয়ে অর্ডার নিশ্চিত করুন।</p>
      <form onSubmit={submit} noValidate>
        <div className="two-col">
          <div>
            <div className="panel" style={{ marginBottom: 22 }}>
              <h2>আপনার তথ্য</h2>
              <div className="form-grid">
                <div className="field">
                  <label>নাম <span className="req">*</span></label>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="আপনার পুরো নাম" />
                  {errors.name && <span className="error">{errors.name}</span>}
                </div>
                <div className="field">
                  <label>মোবাইল নম্বর <span className="req">*</span></label>
                  <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" />
                  {errors.phone && <span className="error">{errors.phone}</span>}
                </div>
                <div className="field">
                  <label>জেলা <span className="req">*</span></label>
                  <select value={form.district} onChange={(e) => set("district", e.target.value)}>
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>ইমেইল (ঐচ্ছিক)</label>
                  <input value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="example@mail.com" inputMode="email" />
                </div>
                <div className="field full">
                  <label>সম্পূর্ণ ঠিকানা <span className="req">*</span></label>
                  <textarea value={form.address} onChange={(e) => set("address", e.target.value)} rows={3} placeholder="বাসা/হোল্ডিং, রোড, এলাকা, থানা" />
                  {errors.address && <span className="error">{errors.address}</span>}
                </div>
                <div className="field full">
                  <label>অতিরিক্ত নোট (ঐচ্ছিক)</label>
                  <textarea value={form.note} onChange={(e) => set("note", e.target.value)} rows={2} placeholder="কিছু বলতে চাইলে লিখুন" />
                </div>
              </div>
            </div>

            <div className="panel">
              <h2>পেমেন্ট পদ্ধতি</h2>
              <label className={"payment-option" + (payment === "cod" ? " selected" : "")}>
                <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} />
                <span>
                  <strong>ক্যাশ অন ডেলিভারি</strong>
                  <small>বই হাতে পেয়ে ডেলিভারি ম্যানকে টাকা দিন।</small>
                </span>
              </label>
              <label className={"payment-option" + (payment === "bkash" ? " selected" : "")}>
                <input type="radio" name="payment" checked={payment === "bkash"} onChange={() => setPayment("bkash")} />
                <span>
                  <strong>বিকাশ পেমেন্ট</strong>
                  <small>বিকাশ মার্চেন্ট নম্বরে পেমেন্ট করে ট্রান্সাকশন আইডি দিন।</small>
                </span>
              </label>
              {payment === "bkash" && (
                <div className="bkash-box">
                  <div className="bkash-head">
                    <span className="bkash-logo">bKash</span>
                    <span>মার্চেন্ট পেমেন্ট</span>
                  </div>
                  <p>নিচের বিকাশ মার্চেন্ট নম্বরে <strong>{taka(total)}</strong> পেমেন্ট করুন:</p>
                  <div className="bkash-number-row">
                    <p className="bkash-number">{BKASH_MERCHANT_NUMBER}</p>
                    <button
                      type="button"
                      className="btn btn-outline bkash-copy"
                      onClick={() => {
                        navigator.clipboard?.writeText(BKASH_MERCHANT_NUMBER);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1600);
                      }}
                    >
                      {copied ? "কপি হয়েছে ✓" : "নম্বর কপি করুন"}
                    </button>
                  </div>
                  <ol className="bkash-steps">
                    <li>bKash অ্যাপ খুলে Payment অপশনে যান</li>
                    <li>মার্চেন্ট নম্বর দিন: {BKASH_MERCHANT_NUMBER}</li>
                    <li>টাকার পরিমাণ দিন: {taka(total)}</li>
                    <li>রেফারেন্সে লিখুন: order</li>
                    <li>bKash PIN দিয়ে পেমেন্ট শেষ করুন</li>
                    <li>তারপর নিচে আপনার বিকাশ নম্বর আর ট্রান্সাকশন আইডি দিন</li>
                  </ol>
                  <div className="form-grid" style={{ marginTop: 14 }}>
                    <div className="field">
                      <label>আপনার বিকাশ নম্বর <span className="req">*</span></label>
                      <input value={form.bkashNumber} onChange={(e) => set("bkashNumber", e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" />
                      {errors.bkashNumber && <span className="error">{errors.bkashNumber}</span>}
                    </div>
                    <div className="field">
                      <label>ট্রান্সাকশন আইডি <span className="req">*</span></label>
                      <input value={form.bkashTrx} onChange={(e) => set("bkashTrx", e.target.value)} placeholder="যেমন: 9HX7K2LMNP" />
                      {errors.bkashTrx && <span className="error">{errors.bkashTrx}</span>}
                    </div>
                  </div>
                </div>
              )}
              <p style={{ color: "var(--muted)", fontSize: 14 }}>
                সাহায্য লাগলে ফোন করুন: {CONTACT.phone1} · {CONTACT.phone2}
              </p>
            </div>
          </div>

          <div className="panel">
            <h2>অর্ডারের হিসাব</h2>
            {items.map(({ slug, qty, book }) => (
              <div className="summary-row" key={slug}>
                <span>
                  {book!.title} × {qty}
                </span>
                <span>{taka((book!.price || 0) * qty)}</span>
              </div>
            ))}
            <div className="summary-row" style={{ borderTop: "1px solid var(--border)", marginTop: 10, paddingTop: 12 }}>
              <span>সাবটোটাল</span>
              <span>{taka(subtotal)}</span>
            </div>
            {savings > 0 && (
              <div className="summary-row">
                <span>ছাড়ে সাশ্রয়</span>
                <span className="discount">− {taka(savings)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>ডেলিভারি চার্জ ({form.district})</span>
              <span>{taka(delivery)}</span>
            </div>
            <div className="summary-row total">
              <span>সর্বমোট</span>
              <span>{taka(total)}</span>
            </div>
            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 18 }}>
              অর্ডার নিশ্চিত করুন
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

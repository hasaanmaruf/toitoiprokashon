"use client";

import Link from "next/link";
import { taka } from "@/lib/config";
import { getAllBooks, getCart, setCartQty, useStore } from "@/lib/store";

export default function CartPage() {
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

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / কার্ট</p>
      <h1>আপনার কার্ট</h1>
      <p className="lead">কার্টের বইগুলো দেখে অর্ডার করুন।</p>
      {items.length === 0 ? (
        <div className="empty-box">
          <p style={{ marginBottom: 18 }}>কার্টে এখনো কোনো বই নেই।</p>
          <Link href="/shop/" className="btn btn-primary">
            বই দেখুন
          </Link>
        </div>
      ) : (
        <div className="two-col">
          <div className="panel">
            <h2>কার্টের বই ({items.length})</h2>
            {items.map(({ slug, qty, book }) => (
              <div className="cart-item" key={slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={book!.cover} alt={book!.title} width={64} height={96} />
                <div className="cart-item-main">
                  <Link href={`/book/${slug}/`} className="book-title">
                    {book!.title}
                  </Link>
                  <p className="book-author">{book!.author}</p>
                  <p className="price">{taka(book!.price || 0)}</p>
                  <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 8 }}>
                    <div className="qty-box">
                      <button onClick={() => setCartQty(slug, qty - 1)} aria-label="কমান">−</button>
                      <span>{qty}</span>
                      <button onClick={() => setCartQty(slug, qty + 1)} aria-label="বাড়ান">+</button>
                    </div>
                    <button className="remove-btn" onClick={() => setCartQty(slug, 0)}>
                      মুছে ফেলুন
                    </button>
                  </div>
                </div>
                <strong>{taka((book!.price || 0) * qty)}</strong>
              </div>
            ))}
          </div>
          <div className="panel">
            <h2>অর্ডারের হিসাব</h2>
            <div className="summary-row">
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
              <span>ডেলিভারি চার্জ</span>
              <span>চেকআউটে যোগ হবে</span>
            </div>
            <div className="summary-row total">
              <span>মোট</span>
              <span>{taka(subtotal)}</span>
            </div>
            <Link
              href="/checkout/"
              className="btn btn-primary btn-block"
              style={{ marginTop: 18 }}
            >
              অর্ডার করুন
            </Link>
            <Link
              href="/shop/"
              className="btn btn-outline btn-block"
              style={{ marginTop: 10 }}
            >
              আরও বই দেখুন
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Book } from "@/lib/books";
import { CONTACT, taka } from "@/lib/config";
import { addToCart, getWishlist, toggleWishlist, useStore } from "@/lib/store";

export function PriceLine({ book }: { book: Book }) {
  if (book.price === null) {
    return <p className="price-soon">দাম শীঘ্রই জানানো হবে</p>;
  }
  const off =
    book.oldPrice && book.oldPrice > book.price
      ? Math.round((1 - book.price / book.oldPrice) * 100)
      : 0;
  return (
    <p className="price-line">
      <span className="price">{taka(book.price)}</span>
      {book.oldPrice && book.oldPrice > book.price && (
        <>
          <span className="old-price">{taka(book.oldPrice)}</span>
          <span className="off-badge">{off}% ছাড়</span>
        </>
      )}
    </p>
  );
}

export default function BookCard({ book }: { book: Book }) {
  const wishlist = useStore(getWishlist, [] as string[]);
  const [added, setAdded] = useState(false);
  const wished = wishlist.includes(book.slug);

  const onAdd = () => {
    addToCart(book.slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="book-card">
      <Link href={`/book/${book.slug}/`} className="cover-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={book.cover}
          alt={book.title}
          loading="lazy"
          width={300}
          height={450}
        />
        {!book.inStock && <span className="stock-badge">স্টক শেষ</span>}
      </Link>
      <button
        className={"wish-btn" + (wished ? " wished" : "")}
        aria-label="পছন্দের তালিকায় রাখুন"
        onClick={() => toggleWishlist(book.slug)}
      >
        {wished ? "♥" : "♡"}
      </button>
      <div className="book-info">
        <Link href={`/book/${book.slug}/`} className="book-title">
          {book.title}
        </Link>
        <p className="book-author">{book.author}</p>
        <PriceLine book={book} />
        {book.price !== null && book.inStock ? (
          <button className="btn btn-primary btn-block" onClick={onAdd}>
            {added ? "কার্টে যোগ হয়েছে ✓" : "কার্টে যোগ করুন"}
          </button>
        ) : book.price === null ? (
          <a
            className="btn btn-outline btn-block"
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            ফোনে জানুন
          </a>
        ) : (
          <button className="btn btn-disabled btn-block" disabled>
            স্টক শেষ
          </button>
        )}
      </div>
    </article>
  );
}

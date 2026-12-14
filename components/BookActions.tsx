"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Book } from "@/lib/books";
import { CONTACT } from "@/lib/config";
import {
  addToCart,
  getEffectiveBook,
  getWishlist,
  toggleWishlist,
  useStore,
} from "@/lib/store";
import { PriceLine } from "./BookCard";

// Shows the effective price (admin edits applied) and buy actions.
export default function BookActions({ book: initial }: { book: Book }) {
  const router = useRouter();
  const book = useStore(() => getEffectiveBook(initial.slug), initial) || initial;
  const wishlist = useStore(getWishlist, [] as string[]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const wished = wishlist.includes(book.slug);

  return (
    <div>
      <div className="details-price">
        <PriceLine book={book} />
      </div>
      <p style={{ color: book.inStock ? "#1c8a3c" : "var(--brand-dark)", fontWeight: 700 }}>
        {book.inStock ? "✓ স্টকে আছে" : "স্টক শেষ"}
      </p>
      {book.price !== null && book.inStock ? (
        <div className="qty-row">
          <div className="qty-box">
            <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="কমান">−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)} aria-label="বাড়ান">+</button>
          </div>
          <button
            className="btn btn-outline"
            onClick={() => {
              addToCart(book.slug, qty);
              setAdded(true);
              setTimeout(() => setAdded(false), 1400);
            }}
          >
            {added ? "কার্টে যোগ হয়েছে ✓" : "কার্টে যোগ করুন"}
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              addToCart(book.slug, qty);
              router.push("/checkout/");
            }}
          >
            এখনই অর্ডার করুন
          </button>
          <button
            className="btn btn-outline"
            onClick={() => toggleWishlist(book.slug)}
          >
            {wished ? "♥ পছন্দের তালিকায় আছে" : "♡ পছন্দের তালিকা"}
          </button>
        </div>
      ) : (
        <div className="qty-row">
          <a className="btn btn-primary" href={`tel:${CONTACT.whatsapp}`}>
            📞 ফোনে অর্ডার করুন: {CONTACT.phone2}
          </a>
          <a
            className="btn btn-outline"
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            হোয়াটসঅ্যাপে জানুন
          </a>
          <button
            className="btn btn-outline"
            onClick={() => toggleWishlist(book.slug)}
          >
            {wished ? "♥ পছন্দের তালিকায় আছে" : "♡ পছন্দের তালিকা"}
          </button>
        </div>
      )}
      <p style={{ color: "var(--muted)", fontSize: 14 }}>
        সারাদেশে ক্যাশ অন ডেলিভারি ও বিকাশে পেমেন্ট করা যাবে। ঢাকায় ডেলিভারি
        চার্জ ৬০ টাকা, ঢাকার বাইরে ১২০ টাকা।
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import BookCard from "@/components/BookCard";
import { getAllBooks, getWishlist, useStore } from "@/lib/store";

export default function WishlistPage() {
  const wishlist = useStore(getWishlist, [] as string[]);
  const books = useStore(getAllBooks, []);
  const items = books.filter((b) => wishlist.includes(b.slug));

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / পছন্দের তালিকা</p>
      <h1>পছন্দের তালিকা</h1>
      <p className="lead">আপনার পছন্দ করে রাখা বইগুলো এখানে আছে।</p>
      {items.length === 0 ? (
        <div className="empty-box">
          <p style={{ marginBottom: 18 }}>পছন্দের তালিকায় এখনো কোনো বই নেই।</p>
          <Link href="/shop/" className="btn btn-primary">
            বই দেখুন
          </Link>
        </div>
      ) : (
        <div className="book-grid cols-4">
          {items.map((b) => (
            <BookCard key={b.slug} book={b} />
          ))}
        </div>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import BookCard from "@/components/BookCard";
import { getBook } from "@/lib/books";
import { CONTACT } from "@/lib/config";

export const metadata: Metadata = { title: "প্যাকেজ" };

export default function PackagePage() {
  const bundleBooks = [
    getBook("shopno-dekhun-sofolota-asbei"),
    getBook("shopno-dekhun-sofol-hoben"),
  ].filter(Boolean);

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / প্যাকেজ</p>
      <h1>বইয়ের প্যাকেজ</h1>
      <p className="lead">
        একসঙ্গে কয়েকটি বই কম দামে নেওয়ার প্যাকেজ অফার।
      </p>

      <div className="panel" style={{ marginBottom: 30 }}>
        <h2>প্রেরণামূলক ৩ বইয়ের প্যাকেজ, মাত্র ৪৫০ টাকা</h2>
        <p style={{ color: "var(--muted)", marginBottom: 16 }}>
          সাহেদ বিপ্লবের ৩টি প্রেরণামূলক বই একসঙ্গে ৪৫০ টাকায়, সারাদেশে
          ডেলিভারি ফ্রি। প্যাকেজটি নিতে ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করুন।
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a className="btn btn-primary" href={`tel:${CONTACT.whatsapp}`}>
            📞 ফোন করুন: {CONTACT.phone2}
          </a>
          <a
            className="btn btn-outline"
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            হোয়াটসঅ্যাপে অর্ডার করুন
          </a>
        </div>
      </div>

      <div className="section-head">
        <h2>প্যাকেজের বই</h2>
      </div>
      <div className="book-grid cols-4">
        {bundleBooks.map((b) => (
          <BookCard key={b!.slug} book={b!} />
        ))}
      </div>

      <p style={{ marginTop: 34 }}>
        আরও বই দেখতে{" "}
        <Link href="/shop/" style={{ color: "var(--brand)", fontWeight: 700 }}>
          সকল বইয়ের পেজে যান
        </Link>
        ।
      </p>
    </div>
  );
}

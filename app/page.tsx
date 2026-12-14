import Link from "next/link";
import BookCard from "@/components/BookCard";
import { BOOKS, CATEGORIES, booksByCategory } from "@/lib/books";
import { categorySlug } from "@/lib/categories";
import { CONTACT, SITE_TAGLINE } from "@/lib/config";

export default function HomePage() {
  const heroBooks = BOOKS.slice(0, 8);
  const latest = BOOKS.slice(0, 10);
  const bestSelling = BOOKS.filter((b) => b.bestseller);
  const kobita = booksByCategory("কবিতা").slice(0, 5);
  const authorCount = new Set(BOOKS.map((b) => b.author)).size;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>
              টইটই প্রকাশনের <span>নতুন বই</span> এখন অনলাইনে
            </h1>
            <p>
              {SITE_TAGLINE} কাব্যগ্রন্থ, কবিতা, উপন্যাস, ছড়া, নাটকসহ{" "}
              {BOOKS.length}টি বই থেকে পছন্দের বইটি অর্ডার করুন। ক্যাশ অন
              ডেলিভারি ও বিকাশে পেমেন্টের সুবিধা আছে।
            </p>
            <Link href="/shop/" className="btn btn-primary btn-lg">
              সকল বই দেখুন
            </Link>
          </div>
          <div className="hero-books">
            {heroBooks.map((b) => (
              <Link key={b.slug} href={`/book/${b.slug}/`} aria-label={b.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.cover} alt={b.title} width={300} height={450} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>সর্বশেষ প্রকাশিত</h2>
            <Link href="/shop/">সব দেখুন →</Link>
          </div>
          <div className="book-grid">
            {latest.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>বেস্ট সেলিং বই</h2>
            <Link href="/shop/">সব দেখুন →</Link>
          </div>
          <div className="book-grid cols-4">
            {bestSelling.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>
          <div className="all-books-cta">
            <Link href="/shop/" className="btn btn-primary btn-lg">
              সকল বই দেখতে ক্লিক করুন
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>কবিতার বই</h2>
            <Link href={`/category/${categorySlug("কবিতা")}/`}>সব দেখুন →</Link>
          </div>
          <div className="book-grid">
            {kobita.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>ক্যাটাগরি অনুযায়ী বই</h2>
          </div>
          <div className="cat-chips">
            {CATEGORIES.map((c) => (
              <Link key={c} href={`/category/${categorySlug(c)}/`}>
                {c} ({booksByCategory(c).length})
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <div className="stat-card">
            <strong>{BOOKS.length}+</strong>
            <span>প্রকাশিত বই</span>
          </div>
          <div className="stat-card">
            <strong>{authorCount}+</strong>
            <span>লেখক ও সম্পাদক</span>
          </div>
          <div className="stat-card">
            <strong>{CATEGORIES.length}</strong>
            <span>বইয়ের ক্যাটাগরি</span>
          </div>
          <div className="stat-card">
            <strong>সারাদেশে</strong>
            <span>ক্যাশ অন ডেলিভারি</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 10 }}>
        <div className="container">
          <div className="panel" style={{ textAlign: "center" }}>
            <h2>বই অর্ডার বা তথ্যের জন্য যোগাযোগ করুন</h2>
            <p style={{ color: "var(--muted)", marginBottom: 18 }}>
              {CONTACT.address}
              <br />
              ফোন: {CONTACT.phone1} · {CONTACT.phone2}
            </p>
            <a
              className="btn btn-primary"
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              হোয়াটসঅ্যাপে মেসেজ করুন
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

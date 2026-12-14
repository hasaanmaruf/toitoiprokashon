"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import BookCard from "@/components/BookCard";
import { CATEGORIES } from "@/lib/books";
import { getAllBooks, useStore } from "@/lib/store";

const PER_PAGE = 12;

type SortKey = "newest" | "price-low" | "price-high" | "title";

function ShopInner() {
  const params = useSearchParams();
  const books = useStore(getAllBooks, []);
  const [query, setQuery] = useState(params.get("q") || "");
  const [cats, setCats] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState("all");
  const [stock, setStock] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = [...books];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      );
    }
    if (cats.length) list = list.filter((b) => cats.includes(b.category));
    if (priceRange === "under-250")
      list = list.filter((b) => b.price !== null && b.price < 250);
    if (priceRange === "250-400")
      list = list.filter((b) => b.price !== null && b.price >= 250 && b.price <= 400);
    if (priceRange === "above-400")
      list = list.filter((b) => b.price !== null && b.price > 400);
    if (priceRange === "no-price") list = list.filter((b) => b.price === null);
    if (stock === "in") list = list.filter((b) => b.inStock);
    if (stock === "out") list = list.filter((b) => !b.inStock);
    if (sort === "price-low")
      list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-high")
      list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title, "bn"));
    return list;
  }, [books, query, cats, priceRange, stock, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, pageCount);
  const pageBooks = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const toggleCat = (c: string) => {
    setCats(cats.includes(c) ? cats.filter((x) => x !== c) : [...cats, c]);
    setPage(1);
  };

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / সকল বই</p>
      <h1>সকল বই</h1>
      <p className="lead">পছন্দের বইটি খুঁজে কার্টে যোগ করে অর্ডার করুন। লগইন ছাড়াই অর্ডার করা যাবে।</p>
      <div className="shop-layout">
        <aside className="filters">
          <div className="filter-group">
            <h3>খুঁজুন</h3>
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="বই বা লেখকের নাম"
            />
          </div>
          <div className="filter-group">
            <h3>ক্যাটাগরি</h3>
            {CATEGORIES.map((c) => (
              <label key={c}>
                <input
                  type="checkbox"
                  checked={cats.includes(c)}
                  onChange={() => toggleCat(c)}
                />
                {c}
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h3>দাম</h3>
            <select
              value={priceRange}
              onChange={(e) => {
                setPriceRange(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">সব দাম</option>
              <option value="under-250">২৫০ টাকার নিচে</option>
              <option value="250-400">২৫০ থেকে ৪০০ টাকা</option>
              <option value="above-400">৪০০ টাকার উপরে</option>
              <option value="no-price">দাম জানানো হয়নি</option>
            </select>
          </div>
          <div className="filter-group">
            <h3>স্টক</h3>
            <label>
              <input type="radio" name="stock" checked={stock === "all"} onChange={() => setStock("all")} />
              সব বই
            </label>
            <label>
              <input type="radio" name="stock" checked={stock === "in"} onChange={() => setStock("in")} />
              স্টকে আছে
            </label>
            <label>
              <input type="radio" name="stock" checked={stock === "out"} onChange={() => setStock("out")} />
              স্টক শেষ
            </label>
          </div>
        </aside>
        <div>
          <div className="shop-toolbar">
            <span className="result-count">{filtered.length}টি বই পাওয়া গেছে</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="সাজান">
              <option value="newest">নতুন আগে</option>
              <option value="price-low">দাম কম থেকে বেশি</option>
              <option value="price-high">দাম বেশি থেকে কম</option>
              <option value="title">নাম অনুযায়ী</option>
            </select>
          </div>
          {pageBooks.length === 0 ? (
            <div className="empty-box">
              <p>কোনো বই পাওয়া যায়নি। ফিল্টার বদলে আবার দেখুন।</p>
            </div>
          ) : (
            <div className="book-grid cols-4">
              {pageBooks.map((b) => (
                <BookCard key={b.slug} book={b} />
              ))}
            </div>
          )}
          {pageCount > 1 && (
            <div className="pagination">
              <button disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>
                ← আগের
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={p === safePage ? "current" : ""}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              ))}
              <button disabled={safePage >= pageCount} onClick={() => setPage(safePage + 1)}>
                পরের →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container page">লোড হচ্ছে...</div>}>
      <ShopInner />
    </Suspense>
  );
}

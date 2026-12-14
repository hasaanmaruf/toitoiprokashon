"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { CATEGORIES } from "@/lib/books";
import { categorySlug } from "@/lib/categories";
import { CONTACT, SITE_NAME } from "@/lib/config";
import { cartCount, getWishlist, useStore } from "@/lib/store";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const count = useStore(cartCount, 0);
  const wishCount = useStore(() => getWishlist().length, 0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [query, setQuery] = useState("");

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    router.push("/shop/?q=" + encodeURIComponent(query.trim()));
  };

  const linkCls = (href: string) =>
    "nav-link" + (pathname === href ? " active" : "");

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-left">
            📞 {CONTACT.phone1} · {CONTACT.phone2}
          </span>
          <span className="topbar-right">
            <Link href="/porichiti/">পরিচিতি</Link>
            <Link href="/order-track/">অর্ডার ট্র্যাক করুন</Link>
            <Link href="/login/">লগইন / রেজিস্টার</Link>
          </span>
        </div>
      </div>
      <div className="container header-main">
        <Link href="/" className="brand" aria-label={SITE_NAME}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt={SITE_NAME} width={54} height={76} />
          <span className="brand-text">
            <strong>{SITE_NAME}</strong>
            <small>নতুন পাঠক সৃষ্টির অবিরাম প্রয়াসে</small>
          </span>
        </Link>
        <form className="header-search" onSubmit={onSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="বই বা লেখকের নাম খুঁজুন"
            aria-label="বই খুঁজুন"
          />
          <button type="submit" aria-label="খুঁজুন">
            🔍
          </button>
        </form>
        <div className="header-actions">
          <Link href="/wishlist/" className="icon-link" aria-label="পছন্দের তালিকা">
            ♡{wishCount > 0 && <span className="count-badge">{wishCount}</span>}
          </Link>
          <Link href="/cart/" className="icon-link" aria-label="কার্ট">
            🛒{count > 0 && <span className="count-badge">{count}</span>}
          </Link>
          <button
            className="menu-btn"
            aria-label="মেনু"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
      <nav className={"main-nav" + (menuOpen ? " open" : "")}>
        <div className="container nav-inner">
          <Link href="/" className={linkCls("/")} onClick={() => setMenuOpen(false)}>
            হোম
          </Link>
          <Link href="/shop/" className={linkCls("/shop/")} onClick={() => setMenuOpen(false)}>
            বই
          </Link>
          <div className="nav-dropdown">
            <button
              className="nav-link dropdown-btn"
              onClick={() => setCatOpen(!catOpen)}
              aria-expanded={catOpen}
            >
              ক্যাটাগরি ▾
            </button>
            {catOpen && (
              <div className="dropdown-menu">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c}
                    href={`/category/${categorySlug(c)}/`}
                    onClick={() => {
                      setCatOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    {c}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/blog/" className={linkCls("/blog/")} onClick={() => setMenuOpen(false)}>
            ব্লগ
          </Link>
          <Link href="/package/" className={linkCls("/package/")} onClick={() => setMenuOpen(false)}>
            প্যাকেজ
          </Link>
          <Link href="/porichiti/" className={linkCls("/porichiti/")} onClick={() => setMenuOpen(false)}>
            পরিচিতি
          </Link>
          <Link href="/order-track/" className={linkCls("/order-track/")} onClick={() => setMenuOpen(false)}>
            অর্ডার ট্র্যাক
          </Link>
          <form className="nav-search" onSubmit={onSearch}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="বই খুঁজুন"
              aria-label="বই খুঁজুন"
            />
            <button type="submit">খুঁজুন</button>
          </form>
        </div>
      </nav>
    </header>
  );
}

"use client";

// Admin panel. Books and orders are stored in the browser localStorage
// for now (see lib/store.ts). When a database is connected later, only
// lib/store.ts needs to change.

import { FormEvent, useState } from "react";
import { Book, CATEGORIES } from "@/lib/books";
import ThemeEditor from "@/components/ThemeEditor";
import { taka } from "@/lib/config";
import {
  deleteAddedBook,
  getAddedBooks,
  getAllBooks,
  getOrders,
  saveAddedBook,
  saveOverride,
  updateOrderStatus,
  useStore,
  OrderStatus,
} from "@/lib/store";

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "অপেক্ষমাণ",
  confirmed: "নিশ্চিত",
  shipped: "পাঠানো হয়েছে",
  delivered: "ডেলিভারি হয়েছে",
  cancelled: "বাতিল",
};

export default function AdminPage() {
  const books = useStore(getAllBooks, []);
  const orders = useStore(getOrders, []);
  const added = useStore(getAddedBooks, []);
  const [tab, setTab] = useState<"books" | "orders" | "add" | "theme">("books");
  const [search, setSearch] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const noPrice = books.filter((b) => b.price === null).length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const addedSlugs = new Set(added.map((b) => b.slug));

  const visibleBooks = books.filter(
    (b) =>
      !search.trim() ||
      b.title.includes(search.trim()) ||
      b.author.includes(search.trim())
  );

  const flash = (msg: string) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(""), 2000);
  };

  const editField = (book: Book, field: string, value: string) => {
    if (addedSlugs.has(book.slug)) {
      const updated = { ...book } as Book;
      if (field === "price" || field === "oldPrice")
        (updated as unknown as Record<string, unknown>)[field] =
          value === "" ? null : Number(value);
      else if (field === "inStock") updated.inStock = value === "in";
      else (updated as unknown as Record<string, unknown>)[field] = value;
      saveAddedBook(updated);
    } else {
      if (field === "price" || field === "oldPrice")
        saveOverride(book.slug, { [field]: value === "" ? null : Number(value) });
      else if (field === "inStock")
        saveOverride(book.slug, { inStock: value === "in" });
      else saveOverride(book.slug, { [field]: value });
    }
    flash("সেভ হয়েছে ✓");
  };

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / অ্যাডমিন</p>
      <h1>অ্যাডমিন প্যানেল</h1>
      <p className="lead">
        এখান থেকে বইয়ের দাম বসানো, বই যোগ করা, অর্ডার দেখা আর সাইটের রঙ ও থিম সাজানো যাবে। দাম
        বসালে সেই বই সরাসরি কার্টে যোগ করে অর্ডার করা যাবে।
      </p>

      <div className="admin-stats">
        <div className="stat-card">
          <strong>{books.length}</strong>
          <span>মোট বই</span>
        </div>
        <div className="stat-card">
          <strong>{noPrice}</strong>
          <span>দাম জানানো হয়নি</span>
        </div>
        <div className="stat-card">
          <strong>{orders.length}</strong>
          <span>মোট অর্ডার</span>
        </div>
        <div className="stat-card">
          <strong>{pendingOrders}</strong>
          <span>নতুন অর্ডার</span>
        </div>
      </div>

      <div className="admin-tabs">
        <button className={tab === "books" ? "current" : ""} onClick={() => setTab("books")}>
          বইসমূহ
        </button>
        <button className={tab === "orders" ? "current" : ""} onClick={() => setTab("orders")}>
          অর্ডার ({orders.length})
        </button>
        <button className={tab === "add" ? "current" : ""} onClick={() => setTab("add")}>
          নতুন বই যোগ করুন
        </button>
        <button className={tab === "theme" ? "current" : ""} onClick={() => setTab("theme")}>
          থিম সাজান 🎨
        </button>
        {savedMsg && <span className="badge green" style={{ alignSelf: "center" }}>{savedMsg}</span>}
      </div>

      {tab === "books" && (
        <>
          <div className="field" style={{ maxWidth: 380, marginBottom: 16 }}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="বই বা লেখকের নাম দিয়ে খুঁজুন"
            />
          </div>
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>কভার</th>
                  <th>বইয়ের নাম</th>
                  <th>লেখক</th>
                  <th>ক্যাটাগরি</th>
                  <th>দাম (৳)</th>
                  <th>আগের দাম (৳)</th>
                  <th>স্টক</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {visibleBooks.map((b) => (
                  <tr key={b.slug}>
                    <td>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={b.cover} alt={b.title} width={40} height={60} loading="lazy" />
                    </td>
                    <td>
                      <input
                        className="wide-input"
                        defaultValue={b.title}
                        onBlur={(e) => editField(b, "title", e.target.value)}
                      />
                      {b.price === null && (
                        <div>
                          <span className="badge">দাম জানানো হয়নি</span>
                        </div>
                      )}
                    </td>
                    <td>
                      <input
                        className="wide-input"
                        defaultValue={b.author}
                        onBlur={(e) => editField(b, "author", e.target.value)}
                      />
                    </td>
                    <td>
                      <select
                        value={b.category}
                        onChange={(e) => editField(b, "category", e.target.value)}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        defaultValue={b.price ?? ""}
                        placeholder="দাম বসান"
                        onBlur={(e) => editField(b, "price", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        defaultValue={b.oldPrice ?? ""}
                        placeholder="ছাড়ের আগের দাম"
                        onBlur={(e) => editField(b, "oldPrice", e.target.value)}
                      />
                    </td>
                    <td>
                      <select
                        value={b.inStock ? "in" : "out"}
                        onChange={(e) => editField(b, "inStock", e.target.value)}
                      >
                        <option value="in">স্টকে আছে</option>
                        <option value="out">স্টক শেষ</option>
                      </select>
                    </td>
                    <td>
                      {addedSlugs.has(b.slug) && (
                        <button
                          className="remove-btn"
                          onClick={() => {
                            deleteAddedBook(b.slug);
                            flash("বই মুছে ফেলা হয়েছে");
                          }}
                        >
                          মুছুন
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 12 }}>
            ঘরে লিখে বাইরে ক্লিক করলেই সেভ হয়ে যাবে। দামের ঘর খালি রাখলে
            বইটিতে আবার "দাম শীঘ্রই জানানো হবে" দেখাবে।
          </p>
        </>
      )}

      {tab === "orders" && (
        <>
          {orders.length === 0 ? (
            <div className="empty-box">এখনো কোনো অর্ডার আসেনি।</div>
          ) : (
            <div className="table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>কোড</th>
                    <th>ক্রেতা</th>
                    <th>বই</th>
                    <th>পেমেন্ট</th>
                    <th>মোট</th>
                    <th>অবস্থা</th>
                    <th>কাজ</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.code}>
                      <td>
                        <strong>{o.code}</strong>
                        <div style={{ color: "var(--muted)", fontSize: 13 }}>
                          {new Date(o.createdAt).toLocaleString("bn-BD")}
                        </div>
                      </td>
                      <td>
                        {o.name}
                        <div style={{ color: "var(--muted)", fontSize: 13 }}>
                          {o.phone} · {o.district}
                          <br />
                          {o.address}
                          {o.note ? <><br />নোট: {o.note}</> : null}
                        </div>
                      </td>
                      <td>
                        {o.items.map((i) => (
                          <div key={i.slug}>
                            {i.title} × {i.qty}
                          </div>
                        ))}
                      </td>
                      <td>
                        {o.payment === "cod" ? (
                          "ক্যাশ অন ডেলিভারি"
                        ) : (
                          <>
                            বিকাশ
                            <div style={{ color: "var(--muted)", fontSize: 13 }}>
                              {o.bkashNumber}
                              {o.bkashTrx ? <><br />Trx: {o.bkashTrx}</> : null}
                            </div>
                          </>
                        )}
                      </td>
                      <td>
                        <strong>{taka(o.total)}</strong>
                        <div style={{ color: "var(--muted)", fontSize: 13 }}>
                          ডেলিভারি {taka(o.delivery)}
                        </div>
                      </td>
                      <td>
                        <span className={"badge" + (o.status === "delivered" ? " green" : o.status === "cancelled" ? " grey" : "")}>
                          {STATUS_LABELS[o.status]}
                        </span>
                      </td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) =>
                            updateOrderStatus(o.code, e.target.value as OrderStatus)
                          }
                          style={{ width: 150 }}
                        >
                          {(Object.keys(STATUS_LABELS) as OrderStatus[]).map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABELS[s]}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {tab === "theme" && <ThemeEditor />}

      {tab === "add" && <AddBookForm onDone={() => { setTab("books"); flash("নতুন বই যোগ হয়েছে ✓"); }} />}
    </div>
  );
}

function AddBookForm({ onDone }: { onDone: () => void }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: CATEGORIES[0],
    price: "",
    oldPrice: "",
    cover: "",
    description: "",
  });
  const [error, setError] = useState("");
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) {
      setError("বইয়ের নাম ও লেখকের নাম লিখুন");
      return;
    }
    const slug =
      "book-" + Date.now().toString(36);
    saveAddedBook({
      slug,
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category,
      price: form.price === "" ? null : Number(form.price),
      oldPrice: form.oldPrice === "" ? null : Number(form.oldPrice),
      cover: form.cover.trim() || "/logo.webp",
      description: form.description.trim() || null,
      pages: null,
      note: null,
      inStock: true,
      bestseller: false,
    });
    onDone();
  };

  return (
    <form onSubmit={submit} className="panel" style={{ maxWidth: 720 }}>
      <h2>নতুন বই যোগ করুন</h2>
      <div className="form-grid">
        <div className="field">
          <label>বইয়ের নাম <span className="req">*</span></label>
          <input value={form.title} onChange={(e) => set("title", e.target.value)} />
        </div>
        <div className="field">
          <label>লেখক <span className="req">*</span></label>
          <input value={form.author} onChange={(e) => set("author", e.target.value)} />
        </div>
        <div className="field">
          <label>ক্যাটাগরি</label>
          <select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>দাম (টাকা)</label>
          <input type="number" min={0} value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="খালি রাখলে দাম পরে জানানো হবে" />
        </div>
        <div className="field">
          <label>ছাড়ের আগের দাম (টাকা)</label>
          <input type="number" min={0} value={form.oldPrice} onChange={(e) => set("oldPrice", e.target.value)} />
        </div>
        <div className="field">
          <label>কভার ছবির লিংক</label>
          <input value={form.cover} onChange={(e) => set("cover", e.target.value)} placeholder="https://... (খালি রাখলে লোগো দেখাবে)" />
        </div>
        <div className="field full">
          <label>বই সম্পর্কে</label>
          <textarea rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} />
        </div>
      </div>
      {error && <p style={{ color: "var(--brand-dark)", marginTop: 12 }}>{error}</p>}
      <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }}>
        বই যোগ করুন
      </button>
    </form>
  );
}

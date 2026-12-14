"use client";

import { FormEvent, useState } from "react";
import { CONTACT, taka } from "@/lib/config";
import { findOrder, Order, OrderStatus } from "@/lib/store";

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: "pending", label: "অর্ডার পেয়েছি" },
  { key: "confirmed", label: "নিশ্চিত হয়েছে" },
  { key: "shipped", label: "পাঠানো হয়েছে" },
  { key: "delivered", label: "ডেলিভারি হয়েছে" },
];

export default function OrderTrackPage() {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const search = (e: FormEvent) => {
    e.preventDefault();
    setOrder(findOrder(code) || null);
    setSearched(true);
  };

  const stepIndex = order ? STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / অর্ডার ট্র্যাক</p>
      <h1>অর্ডার ট্র্যাক করুন</h1>
      <p className="lead">
        অর্ডারের পর পাওয়া ট্র্যাকিং কোডটি দিয়ে অর্ডারের অবস্থা দেখুন।
      </p>
      <div className="panel" style={{ maxWidth: 640 }}>
        <form onSubmit={search} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="যেমন: TT-ABC123"
            aria-label="ট্র্যাকিং কোড"
            style={{
              flex: 1,
              minWidth: 200,
              padding: "12px 16px",
              border: "1.5px solid var(--border)",
              borderRadius: 999,
              font: "inherit",
              outline: "none",
              textTransform: "uppercase",
            }}
          />
          <button type="submit" className="btn btn-primary">
            খুঁজুন
          </button>
        </form>

        {searched && !order && (
          <p style={{ marginTop: 20, color: "var(--brand-dark)" }}>
            এই কোডে কোনো অর্ডার পাওয়া যায়নি। কোডটি ঠিক আছে কিনা দেখুন,
            অথবা ফোন করুন: {CONTACT.phone1}
          </p>
        )}

        {order && (
          <div style={{ marginTop: 26 }}>
            <p>
              অর্ডার কোড: <strong>{order.code}</strong> · {order.name} ·{" "}
              {order.district}
            </p>
            {order.status === "cancelled" ? (
              <p className="status-cancelled">এই অর্ডারটি বাতিল করা হয়েছে।</p>
            ) : (
              <div className="status-steps">
                {STEPS.map((s, i) => (
                  <div key={s.key} className={"status-step" + (i <= stepIndex ? " done" : "")}>
                    <div className="dot">{i <= stepIndex ? "✓" : i + 1}</div>
                    {s.label}
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 18 }}>
              {order.items.map((i) => (
                <div className="summary-row" key={i.slug}>
                  <span>
                    {i.title} × {i.qty}
                  </span>
                  <span>{taka(i.price * i.qty)}</span>
                </div>
              ))}
              <div className="summary-row">
                <span>ডেলিভারি চার্জ</span>
                <span>{taka(order.delivery)}</span>
              </div>
              <div className="summary-row total">
                <span>সর্বমোট</span>
                <span>{taka(order.total)}</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 10 }}>
                পেমেন্ট:{" "}
                {order.payment === "cod" ? "ক্যাশ অন ডেলিভারি" : "বিকাশ"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

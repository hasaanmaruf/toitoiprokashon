"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { getUser, saveUser, useStore } from "@/lib/store";

export default function LoginPage() {
  const user = useStore(getUser, null);
  const [tab, setTab] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^01[3-9]\d{8}$/.test(phone.trim())) {
      setError("সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন");
      return;
    }
    if (tab === "register" && !name.trim()) {
      setError("আপনার নাম লিখুন");
      return;
    }
    saveUser({
      name: name.trim() || "পাঠক",
      phone: phone.trim(),
      email: email.trim(),
    });
    setError("");
  };

  return (
    <div className="container page">
      <p className="breadcrumb">হোম / লগইন</p>
      <h1>লগইন / রেজিস্টার</h1>
      <p className="lead">
        বই কিনতে লগইন লাগবে না, অতিথি হিসেবেই অর্ডার করা যাবে। চাইলে এখানে
        নিজের তথ্য সেভ করে রাখতে পারেন।
      </p>
      <div className="panel" style={{ maxWidth: 520 }}>
        {user ? (
          <div>
            <h2>স্বাগতম, {user.name}</h2>
            <p style={{ color: "var(--muted)", marginBottom: 18 }}>
              মোবাইল: {user.phone}
              {user.email ? ` · ইমেইল: ${user.email}` : ""}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/shop/" className="btn btn-primary">
                বই দেখুন
              </Link>
              <button className="btn btn-outline" onClick={() => saveUser(null)}>
                লগআউট
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="admin-tabs">
              <button
                className={tab === "login" ? "current" : ""}
                onClick={() => setTab("login")}
              >
                লগইন
              </button>
              <button
                className={tab === "register" ? "current" : ""}
                onClick={() => setTab("register")}
              >
                রেজিস্টার
              </button>
            </div>
            <form onSubmit={submit}>
              <div className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
                {tab === "register" && (
                  <div className="field">
                    <label>নাম <span className="req">*</span></label>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার পুরো নাম" />
                  </div>
                )}
                <div className="field">
                  <label>মোবাইল নম্বর <span className="req">*</span></label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" />
                </div>
                <div className="field">
                  <label>ইমেইল (ঐচ্ছিক)</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@mail.com" inputMode="email" />
                </div>
              </div>
              {error && (
                <p style={{ color: "var(--brand-dark)", marginTop: 12 }}>{error}</p>
              )}
              <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 18 }}>
                {tab === "login" ? "লগইন করুন" : "রেজিস্টার করুন"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

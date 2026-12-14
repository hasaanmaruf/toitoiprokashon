import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "ব্লগ" };

const POSTS = [
  {
    title: "অমর একুশে বইমেলায় টইটই প্রকাশনের নতুন বই",
    body: "প্রতি বছর অমর একুশে বইমেলা উপলক্ষ্যে টইটই প্রকাশন থেকে নতুন নতুন বই প্রকাশিত হয়। কাব্যগ্রন্থ, কবিতা, উপন্যাসসহ নানা ধরনের বই পাওয়া যায় আমাদের স্টলে। নতুন বইয়ের খবর জানতে ফেসবুক পেজে চোখ রাখুন।",
  },
  {
    title: "টইটই সাহিত্যের ছোটকাগজ",
    body: "টইটই প্রকাশনের সাহিত্যের ছোটকাগজে থাকে প্রবন্ধ, ছোটগল্প, ছড়া ও কবিতা। প্রতিটি সংখ্যায় থাকে একজন কবিকে নিয়ে বিশেষ আয়োজন। বার্ষিক গ্রাহক হতে যোগাযোগ করুন আমাদের ফোন নম্বরে।",
  },
  {
    title: "নতুন পাঠক সৃষ্টির অবিরাম প্রয়াসে",
    body: "টইটই প্রকাশনের লক্ষ্য নতুন পাঠক তৈরি করা। সারা দেশের লেখকদের বই যত্ন করে প্রকাশ করে পাঠকের হাতে পৌঁছে দেওয়াই আমাদের কাজ। এখন এই ওয়েবসাইট থেকেই ঘরে বসে বই অর্ডার করা যাবে।",
  },
];

export default function BlogPage() {
  return (
    <div className="container page">
      <p className="breadcrumb">হোম / ব্লগ</p>
      <h1>ব্লগ</h1>
      <p className="lead">টইটই প্রকাশনের খবর ও লেখালেখি নিয়ে কথা।</p>
      <div className="blog-grid">
        {POSTS.map((p) => (
          <article className="blog-card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
      <p style={{ marginTop: 30 }}>
        আরও খবর পেতে{" "}
        <Link href="/shop/" style={{ color: "var(--brand)", fontWeight: 700 }}>
          আমাদের বইগুলো দেখুন
        </Link>
        ।
      </p>
    </div>
  );
}

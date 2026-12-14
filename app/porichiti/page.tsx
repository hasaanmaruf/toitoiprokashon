import type { Metadata } from "next";
import Link from "next/link";
import { BOOKS, CATEGORIES } from "@/lib/books";
import { CONTACT, SITE_BIO, SITE_NAME, SITE_TAGLINE } from "@/lib/config";

export const metadata: Metadata = { title: "পরিচিতি" };

export default function PorichitiPage() {
  return (
    <div className="container page">
      <p className="breadcrumb">হোম / পরিচিতি</p>
      <h1>{SITE_NAME}</h1>
      <p className="lead">
        {SITE_BIO}। {SITE_TAGLINE}
      </p>
      <div className="prose">
        <p>
          {SITE_NAME} একটি বই প্রকাশনা প্রতিষ্ঠান। কাব্যগ্রন্থ, কবিতা,
          উপন্যাস, ছড়া, নাটক, গবেষণা, ইসলামিক বইসহ নানা ধরনের বই প্রকাশ
          করে আসছে এই প্রতিষ্ঠান। পাশাপাশি নিয়মিত প্রকাশিত হয় সাহিত্যের
          ছোটকাগজ টইটই ও উৎসব পত্রিকা।
        </p>
        <p>
          এখন পর্যন্ত আমাদের {BOOKS.length}টি বই ও পত্রিকা এই ওয়েবসাইটে
          পাওয়া যাচ্ছে, {CATEGORIES.length}টি ক্যাটাগরিতে। অমর একুশে
          বইমেলায় আমাদের স্টলে নতুন বই পাওয়া যায়। এখন ঘরে বসেই এই
          ওয়েবসাইট থেকে বই অর্ডার করা যাবে, ক্যাশ অন ডেলিভারি ও বিকাশে
          পেমেন্টের সুবিধাসহ।
        </p>
        <h2>যোগাযোগ</h2>
        <p>
          ঠিকানা: {CONTACT.address}
          <br />
          ফোন: {CONTACT.phone1} · {CONTACT.phone2}
          <br />
          ইমেইল: {CONTACT.email}
        </p>
        <p>
          <a
            href={CONTACT.facebook}
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--brand)", fontWeight: 700 }}
          >
            আমাদের ফেসবুক পেজ
          </a>{" "}
          ·{" "}
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--brand)", fontWeight: 700 }}
          >
            হোয়াটসঅ্যাপ
          </a>
        </p>
        <p style={{ marginTop: 24 }}>
          <Link href="/shop/" className="btn btn-primary">
            সকল বই দেখুন
          </Link>
        </p>
      </div>
    </div>
  );
}

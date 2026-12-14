import Link from "next/link";
import { CATEGORIES } from "@/lib/books";
import { categorySlug } from "@/lib/categories";
import { CONTACT, SITE_BIO, SITE_NAME, SITE_TAGLINE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt={SITE_NAME} width={54} height={76} loading="lazy" />
            <strong>{SITE_NAME}</strong>
          </div>
          <p>{SITE_BIO}</p>
          <p>{SITE_TAGLINE}</p>
        </div>
        <div>
          <h3>ক্যাটাগরি</h3>
          <ul className="footer-links">
            {CATEGORIES.slice(0, 8).map((c) => (
              <li key={c}>
                <Link href={`/category/${categorySlug(c)}/`}>{c}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>দরকারি লিংক</h3>
          <ul className="footer-links">
            <li><Link href="/shop/">সকল বই</Link></li>
            <li><Link href="/package/">প্যাকেজ</Link></li>
            <li><Link href="/blog/">ব্লগ</Link></li>
            <li><Link href="/porichiti/">পরিচিতি</Link></li>
            <li><Link href="/order-track/">অর্ডার ট্র্যাক করুন</Link></li>
            <li><Link href="/login/">লগইন / রেজিস্টার</Link></li>
          </ul>
        </div>
        <div>
          <h3>যোগাযোগ</h3>
          <p>📍 {CONTACT.address}</p>
          <p>
            📞 <a href={`tel:${CONTACT.phone1}`}>{CONTACT.phone1}</a>
            <br />
            📞 <a href={`tel:${CONTACT.whatsapp}`}>{CONTACT.phone2}</a>
          </p>
          <p>
            ✉️ <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
          <p>
            <a href={CONTACT.facebook} target="_blank" rel="noreferrer">
              ফেসবুক পেজ
            </a>{" "}
            ·{" "}
            <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">
              হোয়াটসঅ্যাপ
            </a>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} {SITE_NAME}। সর্বস্বত্ব সংরক্ষিত।
        </div>
      </div>
    </footer>
  );
}

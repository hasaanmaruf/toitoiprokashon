import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { SITE_BIO, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/config";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | বই কিনুন অনলাইনে`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_BIO}। ${SITE_TAGLINE} কবিতা, উপন্যাস, ছড়া, নাটকসহ নানা বই কিনুন ক্যাশ অন ডেলিভারি ও বিকাশে।`,
  keywords: ["টইটই প্রকাশন", "বই", "বাংলা বই", "কবিতা", "উপন্যাস", "বইমেলা"],
  openGraph: {
    title: SITE_NAME,
    description: `${SITE_BIO}। ${SITE_TAGLINE}`,
    type: "website",
    locale: "bn_BD",
    images: ["/og.jpg"],
  },
  icons: { icon: "/logo.webp" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        {/* Apply saved admin theme before first paint, no colour flash */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={hindSiliguri.className}>
        <ThemeProvider />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

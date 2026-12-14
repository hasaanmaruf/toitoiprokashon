// Site configuration for টইটই প্রকাশন.
// Edit values here. This is the only file that needs changing for
// the bKash number, delivery charges and contact details.

// Public site URL. Update this when the real domain is connected.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://toitoiprokashon.vercel.app";

export const SITE_NAME = "টইটই প্রকাশন";
export const SITE_TAGLINE = "নতুন পাঠক সৃষ্টির অবিরাম প্রয়াসে...";
export const SITE_BIO = "এটি একটি বিশ্বস্ত বই বিক্রয় প্রতিষ্ঠান";

// bKash merchant number for checkout payment.
export const BKASH_MERCHANT_NUMBER = "01540752845";

// Orders go to this WhatsApp number.
export const ORDER_WHATSAPP = "01581611421";
export const ORDER_WHATSAPP_LINK = "https://wa.me/8801581611421";

export const DELIVERY_CHARGE_DHAKA = 60;
export const DELIVERY_CHARGE_OUTSIDE = 120;

export const CONTACT = {
  address: "Razzak Bhavan 53/1 (5th floor), Karatitola, Sayedabad, Dhaka-1236",
  phone1: "01581611421",
  phone2: "01934-091577",
  whatsapp: "+8801934091577",
  whatsappLink: "https://wa.me/8801934091577",
  email: "toitoiprokashon@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61578613048890",
};

export function deliveryCharge(district: string): number {
  return district === "ঢাকা" ? DELIVERY_CHARGE_DHAKA : DELIVERY_CHARGE_OUTSIDE;
}

export function taka(n: number): string {
  return "৳" + n.toLocaleString("en-IN");
}

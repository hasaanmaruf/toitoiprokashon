# টইটই প্রকাশন - Original Website

Next.js (App Router) + TypeScript e-commerce site for টইটই প্রকাশন.
Static export, ready to deploy on Vercel. Mobile friendly and fast:
all pages are pre-rendered HTML, covers are optimized WebP.

## Run locally
npm install
npm run dev

## Build
npm run build
Static output goes to out/.

## Deploy on Vercel
Import this folder as a Vercel project (framework preset: Next.js),
or run: npx vercel --prod
No environment variables are required. Optionally set
NEXT_PUBLIC_SITE_URL to the real domain for correct social share links.

## Important settings (lib/config.ts)
- BKASH_MERCHANT_NUMBER: put the bKash merchant number here when Maruf
  gives it, like "01XXXXXXXXX". Checkout will then show the number and
  ask for the customer bKash number and transaction id. Until then it
  shows a coming soon message.
- DELIVERY_CHARGE_DHAKA (60) and DELIVERY_CHARGE_OUTSIDE (120).
- CONTACT: address, phones, WhatsApp, email, Facebook.

## Books
Book data lives in lib/books.ts (42 books from the Facebook page).
price: null means the price was not shown on the page. Those books show
"দাম শীঘ্রই জানানো হবে" with phone and WhatsApp buttons and cannot be
added to cart. Set the price in /admin or edit lib/books.ts.
Covers are in public/covers as WebP.

## Admin
/admin : edit book title, author, category, price, old price and stock,
add new books, see orders, confirm or cancel, change order status.

## Current limitation
Cart, wishlist, orders, login and admin edits are stored in the
browser localStorage (lib/store.ts). That means an order placed on a
customer phone is not yet visible in the admin on another device.
Next step for real order receiving: connect a database (for example
Supabase) and replace the localStorage functions in lib/store.ts with
API calls. The pages do not need to change.

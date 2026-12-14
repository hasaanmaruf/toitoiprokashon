"use client";

// Client side store backed by localStorage.
// Cart, wishlist, orders and admin book edits live here for now.
// The functions are shaped so a real database API can replace the
// localStorage reads and writes later without changing the pages.

import { useEffect, useState } from "react";
import { BOOKS, Book } from "./books";

export interface CartItem {
  slug: string;
  qty: number;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  slug: string;
  title: string;
  price: number;
  qty: number;
}

export interface Order {
  code: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  note: string;
  payment: "cod" | "bkash";
  bkashNumber: string;
  bkashTrx: string;
  items: OrderItem[];
  subtotal: number;
  delivery: number;
  total: number;
  status: OrderStatus;
}

const KEYS = {
  cart: "toitoi_cart",
  wishlist: "toitoi_wishlist",
  orders: "toitoi_orders",
  overrides: "toitoi_book_overrides",
  added: "toitoi_added_books",
  user: "toitoi_user",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("toitoi-store"));
}

// Re-render hook: runs the reader now and whenever the store changes.
export function useStore<T>(reader: () => T, fallback: T): T {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    const update = () => setValue(reader());
    update();
    window.addEventListener("toitoi-store", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("toitoi-store", update);
      window.removeEventListener("storage", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}

// ---- Books with admin edits applied ----

export type BookOverride = Partial<
  Pick<Book, "title" | "author" | "category" | "price" | "oldPrice" | "inStock">
>;

export function getOverrides(): Record<string, BookOverride> {
  return read(KEYS.overrides, {});
}

export function getAddedBooks(): Book[] {
  return read(KEYS.added, []);
}

export function getAllBooks(): Book[] {
  const overrides = getOverrides();
  const merged = BOOKS.map((b) =>
    overrides[b.slug] ? { ...b, ...overrides[b.slug] } : b
  );
  return [...getAddedBooks(), ...merged];
}

export function getEffectiveBook(slug: string): Book | undefined {
  return getAllBooks().find((b) => b.slug === slug);
}

export function saveOverride(slug: string, patch: BookOverride) {
  const all = getOverrides();
  all[slug] = { ...all[slug], ...patch };
  write(KEYS.overrides, all);
}

export function saveAddedBook(book: Book) {
  const added = getAddedBooks();
  const idx = added.findIndex((b) => b.slug === book.slug);
  if (idx >= 0) added[idx] = book;
  else added.unshift(book);
  write(KEYS.added, added);
}

export function deleteAddedBook(slug: string) {
  write(
    KEYS.added,
    getAddedBooks().filter((b) => b.slug !== slug)
  );
}

// ---- Cart ----

export function getCart(): CartItem[] {
  return read(KEYS.cart, []);
}

export function addToCart(slug: string, qty = 1) {
  const cart = getCart();
  const item = cart.find((i) => i.slug === slug);
  if (item) item.qty += qty;
  else cart.push({ slug, qty });
  write(KEYS.cart, cart);
}

export function setCartQty(slug: string, qty: number) {
  let cart = getCart();
  if (qty <= 0) cart = cart.filter((i) => i.slug !== slug);
  else {
    const item = cart.find((i) => i.slug === slug);
    if (item) item.qty = qty;
  }
  write(KEYS.cart, cart);
}

export function clearCart() {
  write(KEYS.cart, []);
}

export function cartCount(): number {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

// ---- Wishlist ----

export function getWishlist(): string[] {
  return read(KEYS.wishlist, []);
}

export function toggleWishlist(slug: string) {
  const list = getWishlist();
  write(
    KEYS.wishlist,
    list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]
  );
}

// ---- Orders ----

export function getOrders(): Order[] {
  return read(KEYS.orders, []);
}

export function saveOrder(order: Order) {
  const orders = getOrders();
  orders.unshift(order);
  write(KEYS.orders, orders);
}

export function updateOrderStatus(code: string, status: OrderStatus) {
  const orders = getOrders().map((o) =>
    o.code === code ? { ...o, status } : o
  );
  write(KEYS.orders, orders);
}

export function findOrder(code: string): Order | undefined {
  return getOrders().find(
    (o) => o.code.toUpperCase() === code.trim().toUpperCase()
  );
}

export function makeOrderCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++)
    s += chars[Math.floor(Math.random() * chars.length)];
  return "TT-" + s;
}

// ---- User (optional login, never required to buy) ----

export interface LocalUser {
  name: string;
  phone: string;
  email: string;
}

export function getUser(): LocalUser | null {
  return read<LocalUser | null>(KEYS.user, null);
}

export function saveUser(user: LocalUser | null) {
  write(KEYS.user, user);
}

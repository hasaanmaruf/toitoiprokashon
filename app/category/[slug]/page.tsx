import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCard from "@/components/BookCard";
import { CATEGORIES, booksByCategory } from "@/lib/books";
import { categoryFromSlug, categorySlug } from "@/lib/categories";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: categorySlug(c) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryFromSlug(slug);
  return { title: category ? `${category} বই` : "ক্যাটাগরি" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categoryFromSlug(slug);
  if (!category) notFound();
  const books = booksByCategory(category);

  return (
    <div className="container page">
      <p className="breadcrumb">
        <Link href="/">হোম</Link> / <Link href="/shop/">বই</Link> / {category}
      </p>
      <h1>{category}</h1>
      <p className="lead">এই ক্যাটাগরিতে {books.length}টি বই আছে।</p>
      <div className="book-grid cols-4">
        {books.map((b) => (
          <BookCard key={b.slug} book={b} />
        ))}
      </div>
    </div>
  );
}

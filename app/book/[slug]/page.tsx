import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookActions from "@/components/BookActions";
import BookCard from "@/components/BookCard";
import { BOOKS, booksByCategory, getBook } from "@/lib/books";
import { categorySlug } from "@/lib/categories";

export function generateStaticParams() {
  return BOOKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return { title: "বই" };
  return {
    title: `${book.title} - ${book.author}`,
    description:
      book.description ||
      `${book.title}, লেখক ${book.author}। টইটই প্রকাশন থেকে প্রকাশিত ${book.category} বই।`,
    openGraph: { images: [book.cover] },
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();
  const related = booksByCategory(book.category)
    .filter((b) => b.slug !== book.slug)
    .slice(0, 5);

  return (
    <div className="container page">
      <p className="breadcrumb">
        <Link href="/">হোম</Link> / <Link href="/shop/">বই</Link> /{" "}
        <Link href={`/category/${categorySlug(book.category)}/`}>
          {book.category}
        </Link>{" "}
        / {book.title}
      </p>
      <div className="details-grid">
        <div className="details-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={book.cover} alt={book.title} width={600} height={900} />
        </div>
        <div>
          <h1>{book.title}</h1>
          <p className="details-meta">
            লেখক: <strong>{book.author}</strong> · ক্যাটাগরি:{" "}
            <Link href={`/category/${categorySlug(book.category)}/`}>
              {book.category}
            </Link>
          </p>
          {book.description && <p style={{ marginBottom: 14 }}>{book.description}</p>}
          {book.note && (
            <p style={{ marginBottom: 14 }}>
              <span className="badge">{book.note}</span>
            </p>
          )}
          <BookActions book={book} />
          <table className="info-table">
            <tbody>
              <tr>
                <td>বইয়ের নাম</td>
                <td>{book.title}</td>
              </tr>
              <tr>
                <td>লেখক</td>
                <td>{book.author}</td>
              </tr>
              <tr>
                <td>ক্যাটাগরি</td>
                <td>{book.category}</td>
              </tr>
              {book.pages && (
                <tr>
                  <td>পৃষ্ঠা সংখ্যা</td>
                  <td>{book.pages}</td>
                </tr>
              )}
              <tr>
                <td>প্রকাশনী</td>
                <td>টইটই প্রকাশন</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>একই ক্যাটাগরির আরও বই</h2>
          </div>
          <div className="book-grid">
            {related.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

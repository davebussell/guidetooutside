import Image from "next/image";
import { WILLIAMSON_BOOKS, type WilliamsonBook } from "@/data/williamson-books";

/**
 * Dr Graham Williamson's books as a shelf of cards: on the home page (the two in print) and at the foot of
 * /about/graham-williamson (all four). Shop links leave the site and carry no affiliate ID.
 */
function BookCard({ book, priority }: { book: WilliamsonBook; priority?: boolean }) {
  return (
    <li className="card overflow-hidden flex flex-col">
      <div className="relative aspect-[4/5] bg-paper-2 border-b border-line/70">
        {book.cover ? (
          <Image src={book.cover} alt={`Cover of ${book.title}${book.subtitle ? `: ${book.subtitle}` : ""}`} fill priority={priority} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px" className="object-contain p-5" />
        ) : (
          // Out-of-print books have no cover to show: the title, set as a plain jacket.
          <div aria-hidden="true" className="absolute inset-5 flex flex-col justify-between rounded-tile bg-night p-6 text-on-night">
            <p className="font-display text-2xl leading-tight">{book.title}</p>
            <p className="text-sm opacity-80">{book.authors}</p>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="eyebrow text-moss">
          {book.year} · {book.inPrint ? "In print" : "Out of print"}
        </p>
        <h3 className="font-display mt-1 text-xl font-semibold leading-tight">
          {book.title}
          {book.subtitle && <span className="block text-base font-normal text-ink-2">{book.subtitle}</span>}
        </h3>
        <p className="mt-1 text-sm text-ink-2">
          {book.authors} · {book.publisher} · {book.pages} pages
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{book.blurb}</p>
        <a href={book.shop.url} target="_blank" rel="noopener" className="mt-4 text-sm font-medium text-moss hover:underline">
          {book.shop.label} →
        </a>
      </div>
    </li>
  );
}

export function WilliamsonBooks({ inPrintOnly = false, priority = false }: { inPrintOnly?: boolean; priority?: boolean }) {
  const books = inPrintOnly ? WILLIAMSON_BOOKS.filter((b) => b.inPrint) : WILLIAMSON_BOOKS;
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${inPrintOnly ? "" : "lg:grid-cols-4"}`}>
      {books.map((b, i) => (
        <BookCard key={b.slug} book={b} priority={priority && i < 2} />
      ))}
    </ul>
  );
}

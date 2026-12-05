import { shelfFor, type ShelfItem, type ShelfTopic } from "@/data/independent-shelf";

/**
 * "From independent presses": books from independent publishers and self-publishing authors, and the free reading
 * those authors put online, as one shelf of cards in the style of the Williamson shelf. On a hub it shows everything
 * for the topic; on a species or crop page (`slug`) only what is especially relevant there, and nothing if there is none.
 * Every link leaves the site and carries no affiliate ID. Data and sources: src/data/independent-shelf.ts.
 */
function Jacket({ item }: { item: ShelfItem }) {
  const free = item.kind === "free";
  return (
    <div aria-hidden="true" className={`rounded-tile p-5 flex flex-col justify-between min-h-36 ${free ? "bg-paper-2 border border-line text-ink" : "bg-night text-on-night"}`}>
      <p className="font-display text-xl leading-tight">{item.title}</p>
      <p className="mt-3 text-sm opacity-80">{free ? item.by : item.authors}</p>
    </div>
  );
}

function Card({ item }: { item: ShelfItem }) {
  const links =
    item.kind === "book"
      ? [
          { label: "NHBS", url: item.nhbs },
          ...(item.direct ? [item.direct] : []),
          ...(item.bookshop ? [{ label: "Bookshop.org (US indie shops)", url: item.bookshop }] : []),
        ]
      : [{ label: "Read it free", url: item.url }];
  return (
    <li className="card overflow-hidden flex flex-col p-4">
      <Jacket item={item} />
      <div className="pt-4 flex flex-col flex-1">
        <p className="eyebrow text-moss">{item.kind === "book" ? `${item.year} · ${item.publisher}` : item.format}</p>
        <h3 className="font-display mt-1 text-lg font-semibold leading-tight">
          {item.title}
          {item.kind === "book" && item.subtitle && <span className="block text-sm font-normal text-ink-2">{item.subtitle}</span>}
        </h3>
        <p className="mt-1 text-sm text-ink-2">
          {item.kind === "book" ? (
            <>
              {item.authors}
              {item.pages ? ` · ${item.pages} pages` : ""}
            </>
          ) : (
            <>By {item.by}</>
          )}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{item.blurb}</p>
        {item.kind === "book" && <p className="mt-2 text-xs text-ink-2">{item.publisher}: {item.independentNote}.</p>}
        <ul className="mt-3 flex flex-wrap gap-x-4 text-sm font-medium">
          {links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener" className="inline-block py-1.5 text-moss hover:underline">
                {l.label} →
              </a>
            </li>
          ))}
        </ul>
        {item.authorSite && (
          <p className="mt-2 text-xs text-ink-2">
            {item.kind === "book" ? "Their own site" : "More from the author"}:{" "}
            <a href={item.authorSite.url} target="_blank" rel="noopener" className="inline-block py-1.5 underline decoration-line underline-offset-2 hover:text-ink">
              {item.authorSite.label}
            </a>
          </p>
        )}
      </div>
    </li>
  );
}

export function IndependentShelf({ topic, slug, className = "" }: { topic: ShelfTopic; slug?: string; className?: string }) {
  const items = shelfFor(topic, slug);
  if (!items.length) return null;
  return (
    <section id="independent-shelf" className={className} aria-labelledby="independent-shelf-heading">
      <p className="eyebrow">Further reading</p>
      <h2 id="independent-shelf-heading" className="font-display mt-1 text-2xl sm:text-3xl font-semibold">
        {slug ? "Worth reading on this one" : "From independent presses and authors"}
      </h2>
      <p className="mt-2 max-w-3xl text-sm text-ink-2">
        Books from small and author-owned publishers, and free reading their authors put online. NHBS is an independent natural-history bookseller; Bookshop.org
        passes its profit to independent bookshops. No links here earn this site anything.
      </p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <Card key={i.slug} item={i} />
        ))}
      </ul>
    </section>
  );
}

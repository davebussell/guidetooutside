import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE, shareCard } from "@/lib/site";
import { breadcrumbLd, jsonLd } from "@/lib/learn/ld";
import { WILLIAMSON_BOOKS } from "@/data/williamson-books";
import { WilliamsonBooks } from "@/components/WilliamsonBooks";

/**
 * An essay by the site's creator on Dr Graham Williamson (1932–2017), dentist and botanist of southern and central
 * Africa, and his books. Facts are from the sources listed at the foot of the page, checked 4 December 2026.
 */
const PATH = "/about/graham-williamson";
const TITLE = "Graham Williamson: the botanist who inspires this guide";
const DESCRIPTION =
  "Dr Graham Williamson spent a dentist's career and a lifetime finding, drawing and naming the plants of southern Africa. His books, his deserts, and why he inspires this guide.";
const PUBLISHED = "2026-12-04";

const share = shareCard(TITLE, DESCRIPTION, PATH);
const COVER = { url: "/books/9781919766478.webp", alt: "Cover of Richtersveld: The Enchanted Wilderness by Graham Williamson" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...share,
  openGraph: { ...share.openGraph, type: "article", images: [COVER] },
  twitter: { ...share.twitter, card: "summary", images: [COVER.url] },
};

const SOURCES: { name: string; url: string }[] = [
  {
    name: "Plant Conservation Unit, University of Cape Town: farewell to Dr Graham Williamson (November 2017)",
    url: "https://web.archive.org/web/20171108014532/http://www.pcu.uct.ac.za/news/pcu-says-farewell-botanist-dr-graham-williamson-who-passed-away-earlier-month",
  },
  { name: "Bolus Herbarium, University of Cape Town: books and chapters", url: "https://science.uct.ac.za/bolus-herbarium/research-publications/books-and-chapters" },
  { name: "Williamson, G. (1982). Notes on orchids from South Central Africa. Journal of South African Botany 48(1)", url: "https://zenodo.org/records/16065093" },
  { name: "NHBS: Richtersveld, The Enchanted Wilderness", url: "https://www.nhbs.com/richtersveld-the-enchanted-wilderness-book" },
  { name: "NHBS: The Sperrgebiet, Nature's Parched Masterpiece", url: "https://www.nhbs.com/the-sperrgebiet-book" },
];

const LD = jsonLd([
  breadcrumbLd([
    ["Home", "/"],
    ["About", "/about"],
    ["Graham Williamson", PATH],
  ]),
  {
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    mainEntityOfPage: `${SITE.url}${PATH}`,
    image: `${SITE.url}/books/9781919766478.webp`,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    publisher: { "@id": `${SITE.url}/#organization` },
    isAccessibleForFree: true,
    about: {
      "@type": "Person",
      name: "Graham Williamson",
      honorificPrefix: "Dr",
      birthDate: "1932",
      birthPlace: "Harare, Zimbabwe",
      deathDate: "2017-10-12",
      deathPlace: "Cape Town, South Africa",
      jobTitle: "Dentist and botanist",
      award: ["Bolus Award, Botanical Society of South Africa", "Allen Dyer Award, Succulent Society of South Africa"],
    },
    mentions: WILLIAMSON_BOOKS.map((b) => ({
      "@type": "Book",
      name: b.subtitle ? `${b.title}: ${b.subtitle}` : b.title,
      author: b.authors,
      publisher: b.publisher,
      numberOfPages: b.pages,
      ...(b.isbn ? { isbn: b.isbn } : {}),
      url: b.shop.url,
    })),
    citation: SOURCES.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })),
  },
]);

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <>
      <h2 className="font-display text-2xl font-semibold text-ink pt-4">{heading}</h2>
      {children}
    </>
  );
}

export default function GrahamWilliamsonPage() {
  return (
    <div className="py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LD }} />
      <article className="mx-auto max-w-2xl px-4 sm:px-6">
        <nav className="text-sm text-ink-2">
          <Link href="/about" className="hover:text-ink">
            About
          </Link>
        </nav>
        <p className="eyebrow text-moss mt-6">The botanist behind this guide</p>
        <h1 className="font-display mt-2 text-4xl sm:text-5xl font-semibold tracking-tight">Graham Williamson</h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-2">
          A dentist by trade and a botanist by nature, Dr Graham Williamson spent his life finding, drawing, photographing and naming the plants of southern and
          central Africa. He is my inspiration.
        </p>

        <figure className="mt-8 grid grid-cols-2 gap-4">
          {WILLIAMSON_BOOKS.filter((b) => b.cover).map((b, i) => (
            <div key={b.slug} className="card relative aspect-[4/5] overflow-hidden bg-paper-2">
              <Image src={b.cover!} alt={`Cover of ${b.title}${b.subtitle ? `: ${b.subtitle}` : ""}`} fill priority={i === 0} sizes="(max-width: 640px) 50vw, 330px" className="object-contain p-4" />
            </div>
          ))}
          <figcaption className="col-span-2 text-sm text-ink-2">His two great desert books: the Richtersveld (2000) and the Sperrgebiet (2016).</figcaption>
        </figure>

        <div className="mt-8 space-y-4 text-ink-2 leading-relaxed">
          <Section heading="Why his name is here">
            <p>
              This site is a guide to what grows, bites, ripens and lies underfoot where you live. When I think about why I care about any of that, I come back to
              one person. Graham Williamson&apos;s love of plants and of wild places is a huge part of me, and a lot of what I have tried to put into this guide is a
              small share of what he showed the world.
            </p>
          </Section>

          <Section heading="A succulent at six">
            <p>
              Graham was born in Harare, Zimbabwe, in 1932, and collected his first succulent when he was six. By high school he wanted a life in botany or
              zoology. There were few jobs for natural scientists then, so he trained as a dentist at the University of the Witwatersrand in Johannesburg and
              practised for more than thirty years.
            </p>
            <p>
              He never let the day job end the other one. The plants came with him everywhere he worked, and by the end of his life the &ldquo;hobby&rdquo; had
              become a lifetime of scientific work.
            </p>
          </Section>

          <Section heading="Zambia: orchids and euphorbias">
            <p>
              Soon after qualifying he set up a dental practice in Zambia, and spent his free years there collecting orchids and succulent euphorbias. His euphorbia
              collections helped describe new species and sort out more than half of Zambia&apos;s euphorbias. The orchids became a master&apos;s degree in botany
              and his first book, <em>The Orchids of South Central Africa</em>.
            </p>
          </Section>

          <Section heading="The desert years">
            <p>
              A post as senior dental officer for Anglo American in Namibia took him to the edge of the Sperrgebiet, the diamond country of the Namib that has been
              closed to the public since 1908, and to the Richtersveld across the Orange River. The job gave him a way into country few people could visit, and he
              spent decades there, learning two deserts one plant at a time.
            </p>
            <p>
              The Richtersveld became his best-known book, <em>Richtersveld: The Enchanted Wilderness</em>, and the knowledge behind it had him working alongside
              Sir David Attenborough on the Richtersveld part of the BBC series <em>The Private Life of Plants</em>. In retirement in Cape Town, as a research
              associate of the Bolus Herbarium and still painting, he and his wife Françoise, who shared every one of his expeditions, finished{" "}
              <em>The Sperrgebiet: Nature&apos;s Parched Masterpiece</em> in 2016. He died at home in Cape Town on 12 October 2017.
            </p>
          </Section>

          <Section heading="What he left">
            <p>
              Over his life Graham collected and illustrated more than 450 plant species and described more than 60 new species and subspecies in 23 genera. He
              received the Bolus Award of the Botanical Society of South Africa and the Allen Dyer Award of the Succulent Society of South Africa, and the Cactus and
              Succulent Society of America honoured him as an &ldquo;intrepid explorer, conservationist, author, artist&rdquo;. Succulents and several native orchids
              carry his name and Françoise&apos;s.
            </p>
          </Section>

          <Section heading="What I carry from him">
            <p>
              Graham looked closely, for a long time, at real places. He didn&apos;t write about deserts in general; he wrote about the Richtersveld and the
              Sperrgebiet, and named what actually grew there. That is what I want this guide to do for your town: start from the ground you stand on, name what is
              really there this week, and say plainly what not to touch.
            </p>
            <p>
              His love of plants and nature is a huge part of who I am. If this site sends you outside to look a little more closely at what grows around you, some
              of that is his.
            </p>
          </Section>
        </div>
      </article>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-16" aria-labelledby="books">
        <p className="eyebrow text-moss">His books</p>
        <h2 id="books" className="font-display mt-1 text-3xl sm:text-4xl font-semibold tracking-tight">
          Read Graham Williamson
        </h2>
        <p className="mt-2 max-w-2xl text-ink-2">
          The two desert books are in print and sold new by NHBS, the natural history bookshop. The earlier two are out of print and turn up second-hand. Shop links
          earn this site nothing.
        </p>
        <div className="mt-6">
          <WilliamsonBooks />
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 sm:px-6 mt-14 text-sm text-ink-2">
        <h2 className="eyebrow">Sources</h2>
        <ul className="mt-3 grid gap-2">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener" className="underline decoration-line hover:text-ink">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

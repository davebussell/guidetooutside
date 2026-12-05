/**
 * Dr Graham Williamson's books (1932–2017), featured on the home page and in /about/graham-williamson.
 * Facts are from the University of Cape Town Plant Conservation Unit's obituary (November 2017), the Bolus
 * Herbarium's list of books, and the publishers' and NHBS's listings. Checked 4 December 2026.
 *
 * Shops: NHBS (Exeter, UK) stocks the two large books new; the older two are out of print and found second-hand.
 * The family's own shop, succulentsafrica.co.za, was unavailable on 4 December 2026: link it here once it is back.
 * No prices are given on the site: they change, and differ by country.
 */
export type WilliamsonBook = {
  slug: string;
  title: string;
  subtitle?: string;
  authors: string;
  year: string;
  publisher: string;
  isbn?: string;
  /** In public/books/, named by ISBN like the other covers. */
  cover?: string;
  pages: number;
  blurb: string;
  shop: { label: string; url: string };
  inPrint: boolean;
};

const used = (title: string) => `https://www.abebooks.com/servlet/SearchResults?an=${encodeURIComponent("Graham Williamson")}&tn=${encodeURIComponent(title)}`;

export const WILLIAMSON_BOOKS: WilliamsonBook[] = [
  {
    slug: "richtersveld",
    title: "Richtersveld",
    subtitle: "The Enchanted Wilderness",
    authors: "Graham Williamson",
    year: "2000, revised 2010",
    publisher: "Umdaus Press",
    isbn: "9781919766478",
    cover: "/books/9781919766478.webp",
    pages: 260,
    blurb:
      "His best-known book: South Africa's only true desert, in the far north-west corner of the Northern Cape, with more than 500 plant species described, over 600 colour photographs and a checklist of some 1,700 plants. Foreword by Sir David Attenborough.",
    shop: { label: "Buy new at NHBS", url: "https://www.nhbs.com/richtersveld-the-enchanted-wilderness-book" },
    inPrint: true,
  },
  {
    slug: "sperrgebiet",
    title: "The Sperrgebiet",
    subtitle: "Nature's Parched Masterpiece",
    authors: "Graham and Françoise Williamson",
    year: "2016",
    publisher: "Oshana Publishing",
    isbn: "9780620600651",
    cover: "/books/9780620600651.webp",
    pages: 350,
    blurb:
      "Written with his wife Françoise: the first complete natural history of Namibia's \"forbidden area\", a desert of some 26,000 km² on the Atlantic coast that has been closed to the public since 1908. More than a thousand colour photographs from decades of fieldwork.",
    shop: { label: "Buy new at NHBS", url: "https://www.nhbs.com/the-sperrgebiet-book" },
    inPrint: true,
  },
  {
    slug: "orchids",
    title: "The Orchids of South Central Africa",
    authors: "Graham Williamson",
    year: "1977",
    publisher: "David McKay",
    pages: 237,
    blurb:
      "Where it began: the orchids he found and studied in Zambia while running a dental practice there, which also became his master's degree in botany. Out of print, and worth hunting for.",
    shop: { label: "Find a second-hand copy", url: used("Orchids of South Central Africa") },
    inPrint: false,
  },
  {
    slug: "richtersveld-field-guide",
    title: "Richtersveld",
    subtitle: "A Field Guide",
    authors: "Graham Williamson",
    year: "2008",
    publisher: "Bergvliet Publishers",
    pages: 72,
    blurb: "The pocket companion to the big book, for taking into the Richtersveld itself.",
    shop: { label: "Find a second-hand copy", url: used("Richtersveld Field Guide") },
    inPrint: false,
  },
];

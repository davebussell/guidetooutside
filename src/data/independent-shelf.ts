/**
 * The independent shelf: books from independent presses and self-publishing authors, and free reading those authors
 * put online, shown in the section each one belongs to. Every link was opened and checked on 4–5 December 2026:
 * NHBS (Exeter, UK, the specialist natural-history bookseller) stocks every book listed here; Bookshop.org (whose profit
 * goes to independent bookshops) is linked only where it had the ISBN; the publisher's or author's own shop is linked
 * where they sell direct. No prices (they change and differ by country) and no affiliate IDs.
 *
 * Who is featured is recorded in docs/featured-outreach.md with the date each one was told and anything they asked
 * for. If someone asks to be removed, delete their entries here and mark them "removed on request" in that file.
 *
 * Covers are not shown: we have no licence for the jacket art, so each card is set as a plain title jacket.
 */

export type ShelfTopic = "foraging" | "gardening" | "fishing" | "wildlife" | "ground" | "homesteading";

export type ShelfLink = { label: string; url: string };

export type ShelfBook = {
  kind: "book";
  slug: string;
  title: string;
  subtitle?: string;
  authors: string;
  /** The press, with a word on why it counts as independent. */
  publisher: string;
  independentNote: string;
  year: string;
  isbn: string;
  pages?: number;
  blurb: string;
  topics: ShelfTopic[];
  /** Page slugs within a topic where the book is especially relevant (shown there as well as on the hub). */
  alsoOn?: string[];
  nhbs: string;
  direct?: ShelfLink;
  bookshop?: string;
  /** The author's (or illustrator's) own website, when they have one. */
  authorSite?: ShelfLink;
};

export type FreeReading = {
  kind: "free";
  slug: string;
  title: string;
  by: string;
  /** What it is: an article, a free eBook, fact sheets, a reference website. */
  format: string;
  blurb: string;
  url: string;
  topics: ShelfTopic[];
  alsoOn?: string[];
  authorSite?: ShelfLink;
};

export type ShelfItem = ShelfBook | FreeReading;

const bookshop = (isbn: string) => `https://bookshop.org/book/${isbn}`;

export const SHELF: ShelfItem[] = [
  // Foraging
  {
    kind: "book",
    slug: "thayer-field-guide",
    title: "Sam Thayer's Field Guide to Edible Wild Plants",
    subtitle: "of Eastern & Central North America",
    authors: "Samuel Thayer",
    publisher: "Forager's Harvest Press",
    independentNote: "the author's own press, in Weyerhaeuser, Wisconsin",
    year: "2023",
    isbn: "9780976626640",
    pages: 720,
    blurb:
      "Twenty-plus years of eating what he writes about, in one field guide: colour photographs of each plant at every stage worth picking, range maps, and plain notes on which part to eat and when. The book most serious foragers in the East end up carrying.",
    topics: ["foraging"],
    alsoOn: ["ramps", "fiddleheads", "nettle", "wild-asparagus", "serviceberry", "pawpaw", "hickory-nut", "black-walnut", "acorn", "elderberry"],
    nhbs: "https://www.nhbs.com/sam-thayers-field-guide-to-edible-wild-plants-of-eastern-central-north-america-book",
    direct: { label: "Buy from the author", url: "https://www.foragersharvest.com/sams-books.html" },
    bookshop: bookshop("9780976626640"),
    authorSite: { label: "foragersharvest.com", url: "https://www.foragersharvest.com/" },
  },
  {
    kind: "free",
    slug: "thayer-ramp-research",
    title: "Ramp Research Summary, 2007 to the present",
    by: "Samuel Thayer",
    format: "Free article",
    blurb:
      "Thayer's own long-running harvest trials on ramps, and why he thinks the study most often quoted against picking them got the population maths wrong. Read it before deciding how many to take.",
    url: "https://www.foragersharvest.com/rampresearch.html",
    topics: ["foraging"],
    alsoOn: ["ramps"],
    authorSite: { label: "foragersharvest.com", url: "https://www.foragersharvest.com/" },
  },
  {
    kind: "book",
    slug: "barron-mushrooms-ontario",
    title: "Mushrooms of Ontario and Eastern Canada",
    authors: "George Barron",
    publisher: "Lone Pine Publishing",
    independentNote: "a Canadian nature publisher founded in Edmonton in 1980",
    year: "1999, reissued 2022",
    isbn: "9781772130010",
    pages: 336,
    blurb:
      "The late Prof. George Barron of the University of Guelph photographed more than 600 mushrooms and other fungi for this guide, from Ontario and Quebec to Atlantic Canada and the north-eastern states. Still the regional standard, with edibility notes on each.",
    topics: ["foraging"],
    alsoOn: ["morel", "chanterelle", "chicken-of-the-woods", "hen-of-the-woods", "giant-puffball", "king-bolete", "lobster-mushroom", "oyster-mushroom", "lions-mane", "chaga"],
    nhbs: "https://www.nhbs.com/mushrooms-of-ontario-and-eastern-canada-book",
  },
  {
    kind: "book",
    slug: "marrone-mushrooms-upper-midwest",
    title: "Mushrooms of the Upper Midwest",
    subtitle: "A Simple Guide to Common Mushrooms",
    authors: "Teresa Marrone and Kathy Yerich",
    publisher: "Adventure Publications",
    independentNote: "an imprint of AdventureKEEN, an independent nature publisher in Cambridge, Minnesota",
    year: "2020 (2nd edition)",
    isbn: "9781591939603",
    pages: 304,
    blurb:
      "A pocket guide to some 400 common mushrooms of Minnesota, Wisconsin, Michigan and the states around them, sorted by shape and then colour so a beginner can get to the right page, with the top edibles and the top toxic species set apart.",
    topics: ["foraging"],
    alsoOn: ["morel", "chanterelle", "chicken-of-the-woods", "hen-of-the-woods", "giant-puffball", "oyster-mushroom"],
    nhbs: "https://www.nhbs.com/mushrooms-of-the-upper-midwest-book",
    bookshop: bookshop("9781591939603"),
  },
  {
    kind: "free",
    slug: "mushroomexpert",
    title: "MushroomExpert.Com",
    by: "Michael Kuo",
    format: "Free reference website",
    blurb:
      "Kuo's own site, built up over many years: identification keys and species pages for a great many North American mushrooms, with the reasoning behind each identification. Free to read.",
    url: "https://www.mushroomexpert.com/",
    topics: ["foraging"],
    alsoOn: ["morel", "chanterelle", "chicken-of-the-woods", "hen-of-the-woods", "giant-puffball", "king-bolete", "lobster-mushroom", "matsutake", "oyster-mushroom", "lions-mane", "chaga"],
  },

  // Gardening and the ground
  {
    kind: "book",
    slug: "pavlis-soil-science",
    title: "Soil Science for Gardeners",
    subtitle: "Working with Nature to Build Soil Health",
    authors: "Robert Pavlis",
    publisher: "New Society Publishers",
    independentNote: "an independent press on Gabriola Island, British Columbia",
    year: "2020",
    isbn: "9780865719309",
    pages: 224,
    blurb:
      "A Guelph, Ontario gardener and chemist explains what is actually happening around a root, which common soil advice the evidence does not support, and how to test and improve the soil you have rather than buying products for it.",
    topics: ["gardening", "ground"],
    nhbs: "https://www.nhbs.com/soil-science-for-gardeners-book",
    direct: { label: "Buy from the publisher", url: "https://www.newsociety.com/products/9780865719309" },
    bookshop: bookshop("9780865719309"),
    authorSite: { label: "gardenmyths.com", url: "https://www.gardenmyths.com/" },
  },
  {
    kind: "book",
    slug: "pavlis-plant-science",
    title: "Plant Science for Gardeners",
    subtitle: "Essentials for Growing Better Plants",
    authors: "Robert Pavlis",
    publisher: "New Society Publishers",
    independentNote: "an independent press on Gabriola Island, British Columbia",
    year: "2022",
    isbn: "9780865719736",
    blurb:
      "The companion to his soil book: how plants take up water and food, why they flower when they do, and what that means for watering, feeding and pruning in a home garden.",
    topics: ["gardening"],
    nhbs: "https://www.nhbs.com/plant-science-for-gardeners-book",
    bookshop: bookshop("9780865719736"),
    authorSite: { label: "gardenmyths.com", url: "https://www.gardenmyths.com/" },
  },
  {
    kind: "free",
    slug: "pavlis-growing-great-tomatoes",
    title: "Growing Great Tomatoes",
    by: "Robert Pavlis",
    format: "Free eBook",
    blurb: "Pavlis's free eBook on tomatoes, from seed to harvest, in the same evidence-first style as his books.",
    url: "https://www.gardenmyths.com/free-ebook-growing-great-tomatoes/",
    topics: ["gardening"],
    alsoOn: ["tomato"],
    authorSite: { label: "gardenmyths.com", url: "https://www.gardenmyths.com/" },
  },
  {
    kind: "free",
    slug: "pavlis-garden-myths",
    title: "Garden Myths",
    by: "Robert Pavlis",
    format: "Free articles",
    blurb: "Hundreds of short articles testing common gardening advice against the research, plus free soil and fertiliser calculators.",
    url: "https://www.gardenmyths.com/",
    topics: ["gardening"],
  },
  {
    kind: "book",
    slug: "phillips-mycorrhizal-planet",
    title: "Mycorrhizal Planet",
    subtitle: "How Symbiotic Fungi Work with Roots to Support Plant Health and Build Soil Fertility",
    authors: "Michael Phillips",
    publisher: "Chelsea Green Publishing",
    independentNote: "an independent press in Vermont when this book came out, part of Rizzoli International Publications since May 2024",
    year: "2017",
    isbn: "9781603586580",
    blurb:
      "The late Michael Phillips, a New Hampshire orchardist, on the fungi that link roots to the soil around them, and how to garden, plant and mulch so they thrive instead of being dug up every spring.",
    topics: ["gardening", "ground", "homesteading"],
    nhbs: "https://www.nhbs.com/mycorrhizal-planet-book",
    direct: { label: "Buy from the publisher", url: "https://www.chelseagreen.com/product/mycorrhizal-planet/" },
    bookshop: bookshop("9781603586580"),
  },
  {
    kind: "book",
    slug: "roadside-geology-montana",
    title: "Roadside Geology of Montana",
    authors: "Donald W. Hyndman and Robert C. Thomas",
    publisher: "Mountain Press Publishing",
    independentNote: "an independent publisher in Missoula, Montana",
    year: "2020 (2nd edition)",
    isbn: "9780878426966",
    pages: 480,
    blurb:
      "The rocks you can see from the car, mile by mile, explained by two geologists. Montana is the flagship; the series covers most US states, so look for yours.",
    topics: ["ground"],
    alsoOn: ["rocks"],
    nhbs: "https://www.nhbs.com/roadside-geology-of-montana-book",
    direct: { label: "The series at the publisher", url: "https://mountain-press.com/" },
    bookshop: bookshop("9780878426966"),
  },

  // Wildlife
  {
    kind: "book",
    slug: "holm-wasps",
    title: "Wasps",
    subtitle: "Their Biology, Diversity, and Role as Beneficial Insects and Pollinators of Native Plants",
    authors: "Heather Holm",
    publisher: "Pollination Press",
    independentNote: "the author's own press, in Minnesota",
    year: "2021",
    isbn: "9780991356317",
    pages: 415,
    blurb:
      "The wasps of eastern North America as gardeners rarely see them: pollinators and pest controllers, with more than a thousand photographs and the native plants each one visits.",
    topics: ["wildlife", "gardening"],
    nhbs: "https://www.nhbs.com/wasps-a-guide-for-eastern-north-america-book",
    direct: { label: "Buy from the publisher", url: "https://www.pollinationpress.com/books.html" },
    authorSite: { label: "pollinatorsnativeplants.com", url: "https://www.pollinatorsnativeplants.com/" },
  },
  {
    kind: "free",
    slug: "holm-fact-sheets",
    title: "Plant lists, fact sheets and posters",
    by: "Heather Holm",
    format: "Free downloads",
    blurb: "Holm's free fact sheets on flower-visiting wasps and her native-plant lists for pollinators, free for educational use.",
    url: "https://www.pollinatorsnativeplants.com/resources.html",
    topics: ["wildlife", "gardening"],
    authorSite: { label: "pollinatorsnativeplants.com", url: "https://www.pollinatorsnativeplants.com/" },
  },
  {
    kind: "book",
    slug: "ollerton-pollinators",
    title: "Pollinators & Pollination",
    subtitle: "Nature and Society",
    authors: "Jeff Ollerton",
    publisher: "Pelagic Publishing",
    independentNote: "an independent natural-history press in the UK",
    year: "2021",
    isbn: "9781784272289",
    pages: 286,
    blurb:
      "One of the field's leading researchers on everything that carries pollen, from bees to bats, and what their decline means for the food we grow. Written for readers, not only for scientists.",
    topics: ["wildlife"],
    nhbs: "https://www.nhbs.com/pollinators-pollination-book",
    direct: { label: "Buy from the publisher", url: "https://pelagicpublishing.com/" },
    bookshop: bookshop("9781784272289"),
    authorSite: { label: "jeffollerton.co.uk", url: "https://jeffollerton.co.uk/" },
  },

  // Fishing
  {
    kind: "book",
    slug: "pacific-salmon-field-guide",
    title: "Pacific Salmon Field Guide",
    authors: "Sean Godwin and Martin Krkošek, illustrated by Joseph R. Tomelleri",
    publisher: "Lone Pine Publishing",
    independentNote: "a Canadian nature publisher founded in Edmonton in 1980",
    year: "2022",
    isbn: "9781774511343",
    pages: 160,
    blurb:
      "All the Pacific salmon and trout, at sea and in their spawning colours, painted by Tomelleri, with two salmon scientists on how each one lives and what threatens it.",
    topics: ["fishing", "wildlife"],
    nhbs: "https://www.nhbs.com/pacific-salmon-field-guide-book",
    bookshop: bookshop("9781774511343"),
    authorSite: { label: "americanfishes.com (Tomelleri)", url: "https://www.americanfishes.com/" },
  },
];

export function shelfFor(topic: ShelfTopic, slug?: string): ShelfItem[] {
  if (slug) return SHELF.filter((i) => i.topics.includes(topic) && i.alsoOn?.includes(slug));
  return SHELF.filter((i) => i.topics.includes(topic));
}

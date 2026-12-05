import { breadcrumbLd, jsonLd } from "@/lib/learn/ld";
import { SITE } from "@/lib/site";

/**
 * A section landing page's structured data: where it sits (Home › section) and what it is, a collection of the
 * guide's pages on one subject. The hubs carried none before the 2026-12-04 audit, while their own child pages did.
 */
export function HubLd({ path, name, description }: { path: string; name: string; description: string }) {
  const url = `${SITE.url}${path}`;
  const graph = [
    breadcrumbLd([
      ["Home", "/"],
      [name, path],
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name,
      description,
      inLanguage: "en-CA",
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />;
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { usePlace } from "@/lib/hooks";

/**
 * Sign-up for the Weekly Field Note. The note is about one place, so the form asks for a town unless the page is
 * already about one (`location` is a town's label). Region and zone pages pass their own name and set `askTown`:
 * the town wins, the page's name is the fallback.
 *
 * Nothing sends the note yet (README, "Monetization & lead capture"), so the form and its ending say so. When the first
 * one goes out, change the two sentences below.
 *
 * @param {{ source: string, location?: string, askTown?: boolean }} props
 */
export const NewsletterForm = function ({ source, location, askTown = !location }) {
  const place = usePlace();
  const [email, setEmail] = useState("");
  const [typedTown, setTypedTown] = useState(/** @type {string | null} */ (null));
  const [status, setStatus] = useState("idle");

  // The town last looked up on the site is offered, and can be changed or cleared.
  const town = askTown ? (typedTown ?? place?.label ?? "").trim() : "";
  const where = town || location || "";

  async function submit(event) {
    event.preventDefault();
    setStatus("busy");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, location: where || undefined }),
      });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    const next = nextStep({ source, town: askTown ? town : location, place });
    return (
      <div role="status" className="text-sm">
        <p className="font-medium">You&apos;re on the list for the Weekly Field Note{where ? ` for ${where}` : ""}.</p>
        <p className="mt-1">It hasn&apos;t started going out yet. We&apos;ll email you when the first one is ready.</p>
        <p className="mt-2">
          <Link href={next.href} className="font-medium underline">
            {next.label}
          </Link>
        </p>
      </div>
    );
  }

  const field =
    "min-w-0 rounded-full border border-edge bg-surface px-4 py-2 text-sm text-ink placeholder:text-ink-2 caret-moss focus:outline-none focus:border-moss focus:ring-2 focus:ring-moss/25";
  const fieldColours = { color: "#24302a", backgroundColor: "#fbfaf6" };
  return (
    <form onSubmit={submit} className="grid gap-2 w-full min-w-0">
      {askTown && (
        <>
          <label className="sr-only" htmlFor={`nl-town-${source}`}>
            Your town (optional)
          </label>
          <input
            id={`nl-town-${source}`}
            type="text"
            value={typedTown ?? place?.label ?? ""}
            onChange={(event) => setTypedTown(event.target.value)}
            placeholder="Your town, so the note fits it"
            maxLength={120}
            className={`w-full ${field}`}
            style={fieldColours}
          />
        </>
      )}
      <div className="flex gap-2 min-w-0">
        <label className="sr-only" htmlFor={`nl-${source}`}>
          Email address
        </label>
        <input
          id={`nl-${source}`}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className={`flex-1 w-0 ${field}`}
          style={fieldColours}
        />
        <button
          type="submit"
          disabled={status === "busy"}
          className="shrink-0 rounded-full bg-azure text-white px-4 py-2 text-sm font-medium hover:bg-azure-2 disabled:opacity-60 transition"
        >
          {status === "busy" ? "…" : "Join the list"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="text-xs font-medium">
          Not sent. Try again.
        </p>
      )}
      <p className="text-xs">It hasn&apos;t started going out yet. Join the list and we&apos;ll email you when the first one is ready.</p>
    </form>
  );
};

const SECTIONS = ["gardening", "fishing", "foraging", "homesteading", "ground"];

/**
 * What to read now: the topic they signed up from, for their town. Someone already on their town's page gets that
 * town's full guide, and someone already on the full guide gets the almanac.
 */
function nextStep({ source, town, place }) {
  if (source === "guide") return { href: "/almanac", label: "See day length and the moon in the almanac" };
  const section = source.startsWith("topic-") ? SECTIONS.find((s) => source === `topic-${s}`) : undefined;
  const guide = section ? `${section} guide` : "guide";
  if (!town) return { href: section ? `/guide?section=${section}` : "/guide", label: `Find the ${guide} for your town now` };
  const known = place?.slug && place.label === town;
  return {
    href: known ? `/${section ?? "guide"}/${place.slug}` : `/guide?q=${encodeURIComponent(town)}${section ? `&section=${section}` : ""}`,
    label: `Read the ${guide} for ${town.split(",")[0].trim()} now`,
  };
}

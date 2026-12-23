"use client";

import { useEffect, useState } from "react";
import { cachedPosts, type Post } from "./content";

type DevToArticle = {
  id: number;
  title: string;
  description: string;
  tag_list: string[];
  reading_time_minutes: number;
  user: { name: string };
  readable_publish_date: string;
  cover_image: string | null;
  social_image: string | null;
  url: string;
  published_at: string;
};

/** Dev.to tags that carry transport posts (others like "logistics" are mostly unrelated code) */
const TAGS = ["transportation", "mobility", "ridesharing", "uber", "electricvehicles"];
const feed = (tag: string) => `https://dev.to/api/articles?tag=${tag}&per_page=15`;

/** a post must actually be about getting people or things around */
const TRANSPORT =
  /\b(transport\w*|mobility|ride[- ]?(hail\w*|shar\w*)?|rides|taxi\w*|cab|uber|bolt|lyft|waymo|driv(er|ers|ing)|vehicle\w*|cars?|bus(es)?|traffic|commut\w*|deliver\w*|logistic\w*|fleet|courier|parcel\w*|freight|airport|transit|road\w*|ev|evs|electric vehicle\w*|e-?bike\w*|scooter\w*|charging|trip\w*|travel\w*)\b/i;
/** rough English check: common English words in the title + description */
const isEnglish = (text: string) => (text.match(/\b(the|and|to|of|for|with|in|how|your|why|what|is|are|a)\b/gi) ?? []).length >= 3;
const MAX_POSTS = 12;

/** readable transport categories for the filter chips; first matching tag wins */
const CATEGORY: Record<string, string> = {
  ridesharing: "Ride-hailing",
  rideshare: "Ride-hailing",
  uber: "Ride-hailing",
  taxi: "Ride-hailing",
  airport: "Airport",
  transportation: "Transport",
  transport: "Transport",
  mobility: "Mobility",
  electricvehicles: "EVs",
  ev: "EVs",
  logistics: "Logistics",
  delivery: "Logistics",
  fleetmanagement: "Fleet",
  fleet: "Fleet",
  automotive: "Cars",
  cars: "Cars",
  travel: "Travel",
};
const categoryOf = (tags: string[]) => tags.map((t) => CATEGORY[t.toLowerCase()]).find(Boolean) ?? "Transport";

export function fromDevTo(a: DevToArticle): Post {
  return {
    id: String(a.id),
    title: a.title,
    excerpt: a.description,
    category: categoryOf(a.tag_list ?? []),
    readTime: `${a.reading_time_minutes || 3} min read`,
    author: a.user?.name ?? "Dev.to",
    date: a.readable_publish_date,
    img: a.cover_image || a.social_image || "/images/driver2.webp",
    url: a.url,
  };
}

let memo: Post[] | null = null;

/** Booki's own guide first, then live transport posts from Dev.to. Falls back to cached posts offline. */
export function useBlogPosts() {
  const [posts, setPosts] = useState<Post[]>(memo ?? cachedPosts);
  const [loading, setLoading] = useState(!memo);
  const [cached, setCached] = useState(false);

  useEffect(() => {
    if (memo) return;
    const ctrl = new AbortController();
    // one tag at a time: Dev.to rate-limits bursts of parallel requests
    (async () => {
      const all: DevToArticle[] = [];
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      for (const [i, t] of TAGS.entries()) {
        if (i) await wait(350);
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const r = await fetch(feed(t), { signal: ctrl.signal });
            if (r.ok) {
              all.push(...((await r.json()) as DevToArticle[]));
              break;
            }
            if (r.status !== 429) break;
            await wait(1200); // "retry later" — try this tag once more
          } catch (e) {
            if ((e as Error).name === "AbortError") throw e;
            break;
          }
        }
      }
      return all;
    })()
      .then((all) => {
        const seen = new Set<number>();
        if (!all.length) throw new Error("no posts");
        const live = all
          .filter((a) => {
            if (seen.has(a.id)) return false;
            seen.add(a.id);
            const text = `${a.title} ${a.description}`;
            return Boolean(a.cover_image || a.social_image) && TRANSPORT.test(text) && isEnglish(text);
          })
          .sort((x, y) => Date.parse(y.published_at) - Date.parse(x.published_at))
          .slice(0, MAX_POSTS)
          .map(fromDevTo);
        memo = [cachedPosts[0], ...live];
        setPosts(memo);
      })
      .catch((e: Error) => {
        if (e.name !== "AbortError") setCached(true);
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, []);

  return { posts, loading, cached };
}

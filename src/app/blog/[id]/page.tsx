import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleView from "@/components/blog/ArticleView";
import JsonLd from "@/components/JsonLd";
import { cachedPosts } from "@/lib/content";
import { SITE, absoluteUrl, pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return cachedPosts.map((p) => ({ id: p.id }));
}

/** "25 Dec, 2025" -> "2025-12-25" for schema.org */
const isoDate = (d: string) => {
  const t = new Date(d.replace(",", ""));
  if (Number.isNaN(t.getTime())) return undefined;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
};

export async function generateMetadata({ params }: PageProps<"/blog/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = cachedPosts.find((p) => p.id === id);
  if (!post) {
    // Live Dev.to posts are mirrored client-side; the original lives on Dev.to, so keep these out of the index.
    return { title: "Article", robots: { index: false, follow: true } };
  }
  const base = pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.id}` });
  return {
    ...base,
    authors: [{ name: post.author }],
    // only Booki's own guides are original content worth indexing
    robots: post.local ? undefined : { index: false, follow: true },
    openGraph: {
      ...base.openGraph,
      type: "article",
      authors: [post.author],
      publishedTime: isoDate(post.date),
      section: post.category,
      images: [{ url: post.img, alt: post.title }],
    },
    twitter: { ...base.twitter, images: [post.img] },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[id]">) {
  const { id } = await params;
  const post = cachedPosts.find((p) => p.id === id && p.local);
  return (
    <>
      {post && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: absoluteUrl(post.img),
            datePublished: isoDate(post.date),
            author: { "@type": "Person", name: post.author },
            publisher: { "@type": "Organization", name: SITE.name, logo: absoluteUrl("/images/logo.png") },
            mainEntityOfPage: absoluteUrl(`/blog/${post.id}`),
          }}
        />
      )}
      <Suspense fallback={<div className="min-h-screen" />}>
        <ArticleView />
      </Suspense>
    </>
  );
}

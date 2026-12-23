import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import PageHero from "@/components/PageHero";
import BlogIndex from "@/components/blog/BlogIndex";

export const metadata: Metadata = pageMetadata({
  title: "Blog Insights",
  description: "Insights on ride-hailing, delivery, logistics and intercity travel in Nigeria from the BookiRides team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Insight News" title="Blog" highlight="Insights." sub="A center for all our resources and insights." image="/images/driver4.webp" />
      <BlogIndex />
    </>
  );
}

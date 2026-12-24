import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Manifesto from "@/components/Manifesto";
import Stats from "@/components/about/Stats";
import MissionVision from "@/components/about/MissionVision";
import Testimonials from "@/components/Testimonials";
import AppDownload from "@/components/AppDownload";
import { about } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: about.intro,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Connecting people" highlight="and places." sub={about.intro} image="/images/driver2.webp" />
      <Stats />
      <Manifesto />
      <MissionVision />
      <Testimonials />
      <AppDownload />
    </>
  );
}

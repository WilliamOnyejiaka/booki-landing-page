import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import PageHero from "@/components/PageHero";
import TermsContent from "@/components/TermsContent";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms and guidelines for using BookiRides rides, deliveries and seat reservations.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms of Service" title="Terms of" highlight="Service." sub="Guidelines for enjoying our services." image="/images/driver2.webp" />
      <TermsContent />
    </>
  );
}

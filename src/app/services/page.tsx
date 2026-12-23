import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ServiceDetails from "@/components/services/ServiceDetails";
import VelocityMarquee from "@/components/VelocityMarquee";
import HowItWorks from "@/components/HowItWorks";
import WhyBooki from "@/components/WhyBooki";
import Faq from "@/components/Faq";

export const metadata: Metadata = pageMetadata({
  title: "Our Services",
  description: "Ride-hailing, logistics delivery and intercity bus seat reservation in Aba, Port Harcourt, Owerri and 5+ cities.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Your daily movement,"
        highlight="simplified."
        sub="From rides to deliveries to seat reservation, we fix everyday mobility hassles."
        image="/images/driver1.webp"
      />
      <ServiceDetails />
      <VelocityMarquee />
      <HowItWorks />
      <WhyBooki />
      <Faq />
    </>
  );
}

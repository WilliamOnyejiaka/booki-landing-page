import Hero from "@/components/Hero";
import VelocityMarquee from "@/components/VelocityMarquee";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import GettingStarted from "@/components/GettingStarted";
import WhyBooki from "@/components/WhyBooki";
import Testimonials from "@/components/Testimonials";
import NewsCarousel from "@/components/blog/NewsCarousel";
import Waitlist from "@/components/Waitlist";
import AppDownload from "@/components/AppDownload";
import Faq from "@/components/Faq";
import ScrollThemes from "@/components/ScrollThemes";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/content";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <div data-theme="dark">
        <Hero />
        <VelocityMarquee />
        <Services />
      </div>
      <div data-theme="yellow">
        <HowItWorks />
      </div>
      <div data-theme="light">
        <GettingStarted />
      </div>
      <div data-theme="dark">
        <WhyBooki />
      </div>
      <div data-theme="yellow">
        <Testimonials />
      </div>
      <div data-theme="light">
        <NewsCarousel />
      </div>
      <div data-theme="dark">
        <Waitlist />
        <AppDownload />
        <Faq />
      </div>
      <ScrollThemes />
    </>
  );
}

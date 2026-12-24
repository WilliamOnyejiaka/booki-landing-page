import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import LiveMap from "@/components/contact/LiveMap";
import Faq from "@/components/Faq";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: "Call or WhatsApp +234 705 200 8482, or visit us at 44 Umuamacha, Aba. We value your feedback and respond promptly.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <LiveMap />
      <Faq />
    </>
  );
}

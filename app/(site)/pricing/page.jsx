import PageBanner from "@/components/PageBanner";
import PricingCards from "@/components/PricingCards";
import Accordion from "@/components/Accordion";
import InvestorCard from "@/components/InvestorCard";
import CallToAction from "@/components/CallToAction";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { FAQS } from "@/content/faqs";
import { BUNDLE, PLANS } from "@/content/pricing";

export const metadata = {
  title: "Pricing",
  description:
    "Fixed-scope audits and sprints, priced up front. One prevented incident typically covers the cost many times over.",
};

/* Every price is a "From" price, hence minPrice. Read from content/pricing.js
   so the markup can't drift from the cards. */
const offer = (p) => ({
  "@type": "Offer",
  name: p.name,
  description: p.summary ?? p.tagline,
  url: "https://vibecop.io/pricing",
  priceSpecification: {
    "@type": p.priceSuffix ? "UnitPriceSpecification" : "PriceSpecification",
    minPrice: Number(p.price.replace(/\D/g, "")),
    priceCurrency: "USD",
    ...(p.priceSuffix && { unitText: "MONTH" }),
  },
});

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vibecop software audits and quality assurance",
  url: "https://vibecop.io/pricing",
  provider: { "@id": "https://vibecop.io/#organization" },
  areaServed: "Worldwide",
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Plans", itemListElement: [...PLANS, BUNDLE].map(offer) },
};

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageBanner
        title="Pricing"
        lede="Fixed-scope audits and sprints, priced up front. One prevented incident typically covers the cost many times over."
      />

      <Section>
        <SectionHeading
          title="Scoped Engagements, Priced Up Front"
          lede="Pick a single audit or ongoing assurance. Every engagement ends in findings your team can act on."
        />
        <PricingCards className="mt-12" />
        <InvestorCard className="mt-12" />
      </Section>

      <Section tone="surface">
        <SectionHeading
          title="Frequently Asked Questions"
          lede="Clear, straightforward answers about scope, security, and what happens after the audit."
        />
        <Accordion items={FAQS} className="mx-auto mt-12 max-w-4xl" />
      </Section>

      <CallToAction />
    </>
  );
}

import PageBanner from "@/components/PageBanner";
import Accordion from "@/components/Accordion";
import CallToAction from "@/components/CallToAction";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { FAQS } from "@/content/faqs";

export const metadata = {
  title: "FAQs",
  description:
    "Clear, straightforward answers about scope, security, and what happens after the audit.",
};

/* Here only, not on /pricing, which shows the same list: one FAQPage per
   question set. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageBanner
        title="FAQs"
        lede="Find clear answers about how audits are scoped, how findings are verified, and what happens next."
      />

      <Section>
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

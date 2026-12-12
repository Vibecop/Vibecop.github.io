import { og } from "@/lib/og";
import { AUDIT_PAGES } from "@/content/audit-pages";
import { CASE_STUDY_PAGES } from "@/content/case-studies";
import { SERVICE_PAGES } from "@/content/service-pages";

/*
 * The share cards, written out as dist/og/<page>.png at build. A route rather
 * than opengraph-image files because Next refuses those under the [...slug]
 * catch-all. The ".png" in the param is what makes the exported file carry an
 * extension, so GitHub Pages serves it as an image.
 */
export const dynamic = "force-static";

const CARDS = Object.fromEntries([
  ...AUDIT_PAGES.map((p) => [p.path, [p.h1, "Independent audit"]]),
  ...CASE_STUDY_PAGES.map((s) => [`case-studies/${s.slug}`, [s.title, "Case study"]]),
  ...SERVICE_PAGES.map((s) => [`services/${s.slug}`, [s.title, "Service"]]),
].map(([path, card]) => [`${path.replaceAll("/", "_")}.png`, card]));

export function generateStaticParams() {
  return Object.keys(CARDS).map((name) => ({ name }));
}

export async function GET(_req, { params }) {
  const { name } = await params;
  return og(...CARDS[name]);
}

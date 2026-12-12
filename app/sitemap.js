/* `output: "export"` has no server to call this at request time. */
export const dynamic = "force-static";

import { execFileSync } from "node:child_process";

import { SERVICE_PAGES } from "@/content/service-pages";
import { CASE_STUDY_PAGES } from "@/content/case-studies";
import { AUDIT_PAGES } from "@/content/audit-pages";
import { ARTICLES } from "@/content/articles";

/*
 * The sitemap, generated at build time so it lands in dist/sitemap.xml and
 * ships with the static export.
 *
 * Service slugs are read from content/service-pages.js rather than repeated
 * here, so adding a service adds it to the sitemap on the next build.
 *
 * Deliberately excluded: /team. It is commented out of navigation, so
 * nothing on the site links to it, and submitting a page no visitor can reach
 * is what Semrush calls an orphan. Uncomment it in content/navigation.js and
 * it belongs back here.
 */
/* [path, files whose last commit is the page's lastmod]. Static pages are
   dated by their own page file; data-driven ones by the content file too. */
const PAGES = [
  ...["", "/about", "/about/founder", "/process", "/services", "/audits", "/blog", "/case-studies", "/faq", "/contact", "/privacy-policy", "/cookie-policy", "/term-of-use"]
    .map((path) => [path || "/", [`app/(site)${path}/page.jsx`]]),
  ["/pricing", ["app/(site)/pricing/page.jsx", "content/pricing.js"]],
  ...SERVICE_PAGES.map(({ slug }) => [`/services/${slug}`, ["content/service-pages.js"]]),
  ...AUDIT_PAGES.map(({ path }) => [`/${path}`, ["content/audit-pages.js"]]),
  ...ARTICLES.map(({ slug }) => [`/blog/${slug}`, ["content/articles.js"]]),
  ...CASE_STUDY_PAGES.map(({ slug }) => [`/case-studies/${slug}`, ["content/case-studies.js"]]),
];

/* ponytail: one file-level date per page, so an edit to one audit page
   re-dates all of them, and shared components don't count. Fine at this
   size; per-entry dates in content/ if it ever matters. */
function lastmod(files) {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined; /* no git: omit the date rather than invent one */
  }
}

export default function sitemap() {
  return PAGES.map(([path, files]) => ({
    url: `https://vibecop.io${path}`,
    lastModified: lastmod(files),
  }));
}

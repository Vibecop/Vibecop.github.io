/** BreadcrumbList for a page one level under a section: Home / section / page. */
export const breadcrumbs = (section, sectionPath, name, url) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://vibecop.io/" },
    { "@type": "ListItem", position: 2, name: section, item: `https://vibecop.io${sectionPath}` },
    { "@type": "ListItem", position: 3, name, item: url },
  ],
});

export function appMeta(title: string, description: string) {
  return [
    { title: `${title} | APP-IHC` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | APP-IHC` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ];
}

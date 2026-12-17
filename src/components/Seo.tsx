import { useEffect } from "react";
import { SITE, issue } from "../data/issue";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  published?: string;
};

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let node = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.content = content;
}

export function Seo({ title, description, path, type = "website", published }: SeoProps) {
  useEffect(() => {
    document.title = title;
    const url = `${SITE}${path}`;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:locale", "ru_KZ");
    upsertMeta("property", "og:site_name", issue.name);
    upsertMeta("name", "twitter:card", "summary");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const data: Record<string, unknown> =
      type === "article"
        ? {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title,
            description,
            datePublished: published,
            inLanguage: "ru",
            mainEntityOfPage: url,
            publisher: {
              "@type": "Organization",
              name: issue.name,
              url: SITE,
            },
          }
        : {
            "@context": "https://schema.org",
            "@type": "NewsMediaOrganization",
            name: issue.name,
            url: SITE,
            description,
            inLanguage: "ru",
          };

    let script = document.head.querySelector<HTMLScriptElement>("#ab-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "ab-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, [title, description, path, type, published]);

  return null;
}

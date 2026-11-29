import { useEffect } from "react";
import { HOSPITAL_INFO } from "../data/hospitalData";

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

export default function SeoHead({
  title,
  description,
  keywords,
  path = "/",
  image = "/logo1.png",
  type = "website",
  schema = null,
}) {
  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : HOSPITAL_INFO.siteUrl;

  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${origin}${cleanPath}`;
  const imageUrl = image.startsWith("http") ? image : `${origin}${image}`;

  useEffect(() => {
    if (title) document.title = title;

    setMetaTag("name", "description", description);
    if (keywords) setMetaTag("name", "keywords", keywords);
    setMetaTag(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    setCanonical(canonicalUrl);

    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:site_name", HOSPITAL_INFO.fullName);
    setMetaTag("property", "og:locale", "en_IN");
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:image", imageUrl);

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", imageUrl);

    // Replace route-specific JSON-LD schema
    document.head
      .querySelectorAll('script[data-seo-schema="true"]')
      .forEach((node) => node.remove());

    if (schema) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-schema", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, keywords, canonicalUrl, imageUrl, type, schema]);

  return null;
}

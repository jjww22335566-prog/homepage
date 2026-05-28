import { useLayoutEffect } from "react";
import { ROUTE_SEO, organizationSchema } from "../../../site/seo";

export function Seo({ path }: { path: string }) {
  useLayoutEffect(() => {
    const seo =
      ROUTE_SEO[path] ??
      ({ title: "AiBrio", description: "", canonicalPath: path } as const);

    document.title = seo.title;

    setMetaContent("description", seo.description);
    setLinkHref("canonical", seo.canonicalPath);
    setMetaProperty("og:title", seo.ogTitle ?? seo.title);
    setMetaProperty(
      "og:description",
      seo.ogDescription ?? seo.description
    );

    let jsonLd = document.querySelector('script[data-aibrio-seo]');
    if (!jsonLd) {
      jsonLd = document.createElement("script");
      jsonLd.setAttribute("type", "application/ld+json");
      jsonLd.setAttribute("data-aibrio-seo", "");
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify([
      organizationSchema(),
      ...(seo.schema ?? []),
    ]);
  }, [path]);

  return null;
}

function setMetaContent(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setMetaProperty(property: string, content: string) {
  let el = document.querySelector(
    `meta[property="${property}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkHref(rel: string, href: string) {
  let el = document.querySelector(
    `link[rel="${rel}"]`
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

import type { MetadataRoute } from "next";

import { siteUrl } from "./site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-05-13"),
      changeFrequency: "monthly",
      priority: 1
    },
    {
      url: new URL("kino-domowe/", siteUrl).href,
      changeFrequency: "monthly",
      priority: 0.8
    },
    { url: new URL("knx/", siteUrl).href },
    { url: new URL("serwis/", siteUrl).href },
    { url: new URL("dla-architektow/", siteUrl).href },
    {
      url: new URL("wycena/", siteUrl).href,
      lastModified: new Date("2026-08-22"),
      changeFrequency: "monthly",
      priority: 0.9
    }
  ];
}

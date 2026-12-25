import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/seo";
import { projects } from "@/data/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/services",
    "/work",
    "/process",
    "/about",
    "/contact",
    ...projects.map((project) => `/work/${project.slug}`),
  ];

  return routes.map((route) => ({ url: absoluteUrl(route) }));
}

// Vercel names its own production domain, so canonical links stay right if the domain changes.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const productionSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "https://build-it-ruddy-eight.vercel.app");
const isProductionDeployment = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const seoConfig = {
  siteName: "Build IT",
  shortName: "Build IT",
  legalName: "Build IT",
  tagline: "You imagine it. We build IT.",
  siteUrl: productionSiteUrl,
  logoPath: "/favicon.svg",
  defaultOgImage: "/og-card.png",
  socialProfiles: [] as string[],
  serviceAreas: ["India"] as const,
  isIndexable: isProductionDeployment,
  language: "en",
  locale: "en_IN",
  titleTemplate: "%s | Build IT",
  defaultTitle: "Build IT | Web & Software Development",
  defaultDescription: "Build IT designs and engineers high-performance websites, SaaS products, custom software and mobile applications for businesses in India.",
  twitterCard: "summary_large_image" as const,
  publicContact: {
    email: null,
    telephone: null,
  },
  organization: {
    description: "A two-person technology studio designing and engineering websites and applications for businesses in India.",
  },
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${seoConfig.siteUrl}/`).toString();
}

export function canonicalPath(path: string) {
  const cleanPath = path.split(/[?#]/, 1)[0] || "/";
  return cleanPath === "/" ? "/" : cleanPath.replace(/\/+$/, "");
}

import { Code2, Globe, Layers, PanelsTopLeft, Rocket, RefreshCw, Server, Smartphone } from "lucide-react";
import type { ServiceSlug } from "@/types";

const icons: Record<ServiceSlug, typeof Globe> = {
  "saas-development": Rocket,
  "business-websites": PanelsTopLeft,
  "redesigns": RefreshCw,
  "website-development": Globe,
  "custom-software": Code2,
  "web-applications": Layers,
  "mobile-applications": Smartphone,
  "api-backend-development": Server,
  "maintenance-deployment": RefreshCw,
};

export function ServiceIcon({ slug }: { slug: ServiceSlug }) {
  const Icon = icons[slug];
  return <Icon className="service-icon" size={20} aria-hidden="true" />;
}

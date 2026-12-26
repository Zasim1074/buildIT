import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  service,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  /** Ticks this service in the contact form on the same page. */
  service?: string;
}) {
  return (
    <Link className={`button button-${variant}`} href={href} data-service={service}>
      {children}
      <ArrowUpRight aria-hidden="true" size={17} />
    </Link>
  );
}

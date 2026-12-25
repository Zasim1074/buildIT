import type { ReactNode } from "react";
import type { BreadcrumbItem } from "@/lib/structured-data";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "./Container";

export function PageHero({
  title,
  copy,
  breadcrumbs,
}: {
  title: ReactNode;
  copy: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <section className="page-hero spotlight">
      <Container>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <h1>{title}</h1>
        <p>{copy}</p>
      </Container>
    </section>
  );
}

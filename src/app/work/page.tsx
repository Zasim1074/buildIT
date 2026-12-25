import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageSeo } from "@/config/seo-content";
import { projects } from "@/data/data";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({ ...pageSeo.work, path: "/work" });

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Selected work", path: "/work" },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Look at what we have built."
        copy="One client website, two products of our own and a concept study. Each is labelled for what it is, and each case study shows the real screens."
        breadcrumbs={breadcrumbs}
      />
      <section className="section">
        <Container><RevealGroup className="work-grid">
          {projects.map((project, index) => {
            // The first project can be on the first screen, so it must paint at once.
            const Cell = index < 1 ? "div" : RevealItem;
            return <Cell key={project.slug}><Link className="work-card" href={`/work/${project.slug}`}>
              <ProjectVisual project={project} priority={index === 0} />
              <span>{project.type} · {project.status}</span>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
            </Link></Cell>;
          })}
        </RevealGroup></Container>
      </section>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            path: "/work",
            name: pageSeo.work.title,
            description: pageSeo.work.description,
          }),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
    </>
  );
}

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageSeo } from "@/config/seo-content";
import { projects } from "@/data/data";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";
import type { Project } from "@/types";

export const metadata = createPageMetadata({ ...pageSeo.work, path: "/work" });

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Selected work", path: "/work" },
];

const groups = [
  { status: "Client project", title: "Client projects" },
  { status: "Independent project", title: "Independent projects" },
] as const;

/** The whole page of the project sits in its window and scrolls when the card is pointed at (services.css). */
function WorkCard({ project, first }: { project: Project; first: boolean }) {
  const { desktop, phone } = project.tour;
  const second = phone ? undefined : project.decisions[0].picture;

  return (
    // --long: how many windows tall the page is, so long pages take longer to scroll.
    <article className="work-item" style={{ "--long": (desktop.height / desktop.width / 0.625).toFixed(2) } as CSSProperties}>
      <div className="work-screens">
        <div className="work-window"><Image src={desktop.src} alt={desktop.alt} width={desktop.width} height={desktop.height} sizes="(max-width: 760px) 88vw, (max-width: 1400px) 44vw, 610px" loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} /></div>
        {phone && <div className="work-window work-phone"><Image src={phone.src} alt={phone.alt} width={phone.width} height={phone.height} sizes="120px" /></div>}
        {second && <div className="work-window work-second"><Image src={second.src} alt={second.alt} width={second.width} height={second.height} sizes="300px" /></div>}
      </div>
      <div className="work-text">
        <div>
          <span>{project.type}</span>
          <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
          <p>{project.summary}</p>
        </div>
        <ul>{project.decisions.map(({ title }) => <li key={title}><Check size={17} aria-hidden="true" />{title}</li>)}</ul>
        {project.liveUrl && <a className="section-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visit live website<span className="sr-only">: {project.title}</span> <ArrowUpRight size={17} aria-hidden="true" /></a>}
      </div>
    </article>
  );
}

export default function WorkPage() {
  return (
    <>
      <section className="work-page">
        <Container>
          <div className="work-head">
            <div>
              <Breadcrumbs items={breadcrumbs} />
              <h1>Look at what <span className="accent">we have built.</span></h1>
            </div>
            <p>Two client websites and two products of our own, shown with their real screens.</p>
          </div>
          {groups.map(({ status, title }, group) => {
            const cards = projects.filter((project) => project.status === status).map((project, index) => <WorkCard key={project.slug} project={project} first={group + index === 0} />);
            // The first row can be on the first screen, so it must paint at once.
            return (
              <section className="work-group" key={status} aria-labelledby={`work-${group}`}>
                <h2 id={`work-${group}`}>{title}</h2>
                {group === 0 ? <div className="work-row">{cards}</div> : <Reveal className="work-row">{cards}</Reveal>}
              </section>
            );
          })}
        </Container>
      </section>
      <div className="contact-page"><ContactBlock /></div>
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

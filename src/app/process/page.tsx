import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Approvals } from "@/components/motion/Approvals";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { Reveal } from "@/components/motion/Reveal";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { pageSeo } from "@/config/seo-content";
import { hero, projects } from "@/data/data";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({ ...pageSeo.process, path: "/process" });

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "How we work", path: "/process" },
];

// Client work first, then one product of our own.
const examples = ["hotel-sanwariya", "blue-ribbon-bakery", "trackhire"].map((slug) => projects.find((project) => project.slug === slug)!);

export default function ProcessPage() {
  return (
    <>
      <section className="section process-section">
        <Container>
          <ProcessSteps>
            <Breadcrumbs items={breadcrumbs} />
            <h1>How we come up with a <span className="accent">solution.</span></h1>
            <p>Know what happens next, what we need from you and what the work involves.</p>
            <div className="process-actions">
              <ButtonLink href="#contact">{hero.primaryCta}</ButtonLink>
              <span className="process-hint">Scroll to take it apart <ArrowDown size={17} aria-hidden="true" /></span>
            </div>
          </ProcessSteps>
        </Container>
      </section>
      <section className="section approvals-section" aria-labelledby="approvals-heading">
        <Container>
          <Reveal className="services-intro">
            <h2 id="approvals-heading">Nothing moves until you <span className="accent">say yes.</span></h2>
            <div>
              <p>We stop and wait for you three times. Dhruv keeps the scope and next steps clear. Jaseem leads the technical work.</p>
              <Link className="section-link" href="/about">Meet us both <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </Reveal>
          <Approvals />
        </Container>
      </section>
      <section className="section answers-section" aria-labelledby="answers-heading">
        <Container>
          <Reveal><h2 id="answers-heading">Real problems, and <span className="accent">what we built.</span></h2></Reveal>
          <div className="case-decisions">
            {examples.map(({ slug, title, status, problem, decisions }) => {
              const answer = decisions.find(({ picture }) => picture)!;
              const picture = answer.picture!;
              return (
                <Reveal className="case-decision" key={slug}>
                  <div>
                    <p className="answer-name">{title} · {status}</p>
                    <h3>{problem}</h3>
                    <p><b>{answer.title}.</b> {answer.body}</p>
                    <Link className="section-link" href={`/work/${slug}`}><span>See how we built it<span className="sr-only">: {title}</span></span> <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  </div>
                  <div className="case-picture" data-tall={picture.height > picture.width || undefined}>
                    <Image src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} sizes="(max-width: 900px) 100vw, 60vw" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
      <div className="contact-page"><ContactBlock /></div>
      <JsonLd data={[webPageSchema({ path: "/process", name: pageSeo.process.title, description: pageSeo.process.description }), breadcrumbSchema(breadcrumbs)]} />
    </>
  );
}

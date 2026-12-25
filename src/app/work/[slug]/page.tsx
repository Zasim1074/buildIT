import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { BuildStage } from "@/components/visuals/BuildStage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProjectTour } from "@/components/motion/ProjectTour";
import { absoluteUrl } from "@/config/seo";
import { projects } from "@/data/data";
import { createNoIndexMetadata, createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, projectSchema, webPageSchema } from "@/lib/structured-data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return createNoIndexMetadata("Project not found | Build IT");

  return createPageMetadata({
    title: `${project.title} — ${project.type}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.image,
    imageAlt: project.imageAlt,
    imageWidth: project.imageWidth,
    imageHeight: project.imageHeight,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Selected work", path: "/work" },
    { name: project.title, path: `/work/${project.slug}` },
  ];

  return (
    <>
      <section className="detail-hero project-detail-hero">
        <BuildStage scene="ring" />
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          {project.liveUrl && (
            <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
              {project.status === "Concept study" ? "Open the demo" : "Visit live website"} <ArrowUpRight aria-hidden="true" size={17}/>
            </a>
          )}
          <dl className="case-facts">
            <div><dt>Project</dt><dd>{project.status}</dd></div>
            <div><dt>Type</dt><dd>{project.type}</dd></div>
            <div><dt>Our part</dt><dd>{project.role}</dd></div>
          </dl>
        </Container>
      </section>
      <ProjectTour tour={project.tour} />
      <section className="section case-body">
        <Container>
          <Reveal className="case-problem"><h2 className="sr-only">The project</h2><h3>The problem</h3><p>{project.problem}</p></Reveal>
          <div className="case-decisions">
            {project.decisions.map(({ title, body, picture }) => (
              <Reveal className="case-decision" key={title}>
                {picture ? <div><h2>{title}</h2><p>{body}</p></div> : <><h2>{title}</h2><p>{body}</p></>}
                {picture && (
                  <div className="case-picture" data-tall={picture.height > picture.width || undefined}>
                    <Image src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} sizes="(max-width: 900px) 100vw, 60vw" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
          <Reveal className="case-under">
            <h2>How it is built</h2>
            <div>
              <p>{project.architecture}</p>
              <p className="case-tech">{project.technologies.join(", ")}</p>
              {project.note && <p>{project.note}</p>}
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="case-next" aria-label="Keep going">
        <Container>
          <Link href={`/work/${next.slug}`}><span>Next project</span><strong>{next.title} <ArrowUpRight aria-hidden="true" /></strong></Link>
          <ButtonLink href="/contact">Discuss your project</ButtonLink>
        </Container>
      </section>
      <JsonLd
        data={[
          projectSchema(project),
          webPageSchema({
            path: `/work/${project.slug}`,
            name: `${project.title} — ${project.type}`,
            description: project.summary,
            mainEntity: { "@id": absoluteUrl(`/work/${project.slug}#project`) },
            about: { "@id": absoluteUrl(`/work/${project.slug}#project`) },
          }),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
    </>
  );
}

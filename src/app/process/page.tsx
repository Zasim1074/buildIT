import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { pageSeo } from "@/config/seo-content";
import { hero } from "@/data/data";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({ ...pageSeo.process, path: "/process" });

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "How we work", path: "/process" },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title={<>How we come up <br />with a <span className="accent">solution.</span></>}
        copy="Know what happens next, what we need from you and what the work involves."
        breadcrumbs={breadcrumbs}
      />
      <section className="section process-section" aria-label="The six steps">
        <Container>
          <ProcessSteps />
          <div className="process-next">
            <h2>It starts with your problem, in your own words.</h2>
            <ButtonLink href="/contact">{hero.primaryCta}</ButtonLink>
          </div>
        </Container>
      </section>
      <JsonLd data={[webPageSchema({ path: "/process", name: pageSeo.process.title, description: pageSeo.process.description }), breadcrumbSchema(breadcrumbs)]} />
    </>
  );
}

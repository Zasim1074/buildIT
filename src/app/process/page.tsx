import { ProcessExample } from "@/components/motion/ProcessExample";
import { ProcessPicture } from "@/components/motion/ProcessPicture";
import { Reveal } from "@/components/motion/Reveal";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { pageSeo } from "@/config/seo-content";
import { hero, processSteps } from "@/data/data";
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
      <section className="process-hero">
        <Container>
          <div>
            <Breadcrumbs items={breadcrumbs} />
            <h1>How we come up with a <span className="accent">solution.</span></h1>
            <p>Know what happens next, what we need from you and what the work involves.</p>
            <ButtonLink href="#contact">{hero.primaryCta}</ButtonLink>
          </div>
          <figure>
            <div className="process-picture" data-step={processSteps.length - 1}><ProcessExample live /></div>
            <figcaption>An example: class bookings for a pottery studio.</figcaption>
          </figure>
        </Container>
      </section>
      <section className="section process-section" aria-labelledby="steps-heading">
        <Container>
          <Reveal className="services-intro">
            <h2 id="steps-heading">Six steps, <span className="accent">one example.</span></h2>
            <p>Follow a made-up pottery studio from three complaints to a working site. Your project takes the same steps.</p>
          </Reveal>
          <ol className="process-steps">
            {processSteps.map(({ title, copy, need }, index) => (
              <li key={title}>
                <ProcessPicture step={index} />
                <h3><span>{index + 1}</span> {title}</h3>
                <p>{copy}</p>
                <p><b>From you:</b> {need}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <div className="contact-page"><ContactBlock /></div>
      <JsonLd data={[webPageSchema({ path: "/process", name: pageSeo.process.title, description: pageSeo.process.description }), breadcrumbSchema(breadcrumbs)]} />
    </>
  );
}

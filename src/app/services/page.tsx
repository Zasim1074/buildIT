import { PageHero } from "@/components/ui/PageHero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { projects, services } from "@/data/data";
import { pageSeo } from "@/config/seo-content";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({ ...pageSeo.services, path: "/services" });

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we build, and what you get."
        copy="Come to us for one clear job or the whole path from first idea to launch. Each service lists what is included and how the work runs."
        breadcrumbs={breadcrumbs}
      />
      <section className="section">
        <Container>
          {services.map((service) => {
            const proof = projects.filter((project) => service.relatedProjectSlugs.includes(project.slug));
            return (
              <article className="service-detail" key={service.slug} id={service.slug}>
                <div className="service-lead">
                  <h2>{service.title}</h2>
                  <p>{service.summary}</p>
                  <ButtonLink href="/contact" variant="ghost">Discuss this service</ButtonLink>
                </div>
                <div className="service-facts">
                  <div><h3>Who it is for</h3><p>{service.audience}</p></div>
                  <div><h3>What you get</h3><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div><h3>How it runs</h3><ol>{service.deliverySteps.map((step) => <li key={step}>{step}</li>)}</ol></div>
                  {proof.length > 0 && (
                    <div>
                      <h3>See it in our work</h3>
                      <div className="service-proof">
                        {proof.map((project) => <Link className="section-link" key={project.slug} href={`/work/${project.slug}`}>{project.title} <ArrowUpRight size={17} aria-hidden="true" /></Link>)}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </Container>
      </section>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            path: "/services",
            name: pageSeo.services.title,
            description: pageSeo.services.description,
          }),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
    </>
  );
}

import { PageHero } from "@/components/ui/PageHero";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { services } from "@/data/data";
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
        title="Engineering capability, focused on business outcomes."
        copy="From a high-performing website to a custom operating system, we design the experience and engineer the system behind it."
        breadcrumbs={breadcrumbs}
      />
      <section className="section services-catalog">
        <Container>
          <div className="catalog-intro">
            <span className="eyebrow">{services.length} connected capabilities</span>
            <p>Engage us for one focused requirement or for the full path from product definition to deployment and ongoing care.</p>
          </div>
          <RevealGroup className="service-grid">
            {services.map((service) => (
              <RevealItem key={service.slug}><article className="service-card" id={service.slug}>
                <div className="service-card-head">
                  <ServiceIcon slug={service.slug} />
                </div>
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <div className="service-commercial">
                  <div><b>Problem</b><span>{service.problems[0]}</span></div>
                  <div><b>Value</b><span>{service.value}</span></div>
                  <div><b>Includes</b><span>{service.deliverables.join(" · ")}</span></div>
                </div>
                <ButtonLink href="/contact" variant="ghost">Discuss this service</ButtonLink>
              </article></RevealItem>
            ))}
          </RevealGroup>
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

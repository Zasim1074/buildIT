import { ServiceDesk } from "@/components/motion/ServiceDesk";
import { serviceDrawings } from "@/components/motion/ServiceDrawings";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { projects, services, shownBy } from "@/data/data";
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
      <section className="services-hero">
        <Container className="service-desk">
          <div className="desk-head">
            <Breadcrumbs items={breadcrumbs} />
            <h1>What we build, <span className="accent">and what you get.</span></h1>
            <p>Choose a service to see what is included and how the work runs.</p>
          </div>
          <ServiceDesk items={services.map((service) => ({
            service,
            pictures: serviceDrawings[service.slug] ? [] : shownBy(service),
            proof: projects.filter((project) => service.relatedProjectSlugs.includes(project.slug)),
          }))} />
        </Container>
      </section>
      <div className="contact-page"><ContactBlock /></div>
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

import { FounderProfiles } from "@/components/FounderProfiles";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { pageSeo } from "@/config/seo-content";
import { about, businessValues, hero } from "@/data/data";
import { createPageMetadata } from "@/lib/seo";
import { aboutPageSchema, breadcrumbSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({ ...pageSeo.about, path: "/about" });

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <section className="founders-section">
        <Container className="founders-layout">
          <div className="founders-intro">
            <div>
              <Breadcrumbs items={breadcrumbs} />
              <h1><span className="accent">Know us</span> before you work with us.</h1>
            </div>
            <div>
              <p className="founders-statement">{about}</p>
              <ButtonLink href="/contact">{hero.primaryCta}</ButtonLink>
            </div>
          </div>
          {/* No Reveal here: the portraits never move. */}
          <FounderProfiles />
        </Container>
      </section>
      <section className="section values-section" aria-labelledby="values-heading">
        <Container className="faq-layout">
          <Reveal><h2 id="values-heading">How we <span className="accent">work.</span></h2></Reveal>
          <Reveal>
            <ul className="values-list">
              {businessValues.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
            </ul>
          </Reveal>
        </Container>
      </section>
      <JsonLd data={[aboutPageSchema("/about", pageSeo.about.title, pageSeo.about.description), breadcrumbSchema(breadcrumbs)]} />
    </>
  );
}

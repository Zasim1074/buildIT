import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { FounderProfiles } from "@/components/FounderProfiles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Container } from "@/components/ui/Container";
import { Flights } from "@/components/motion/Flights";
import { HeroWork } from "@/components/motion/HeroWork";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { ProjectGallery } from "@/components/motion/ProjectGallery";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollText } from "@/components/motion/ScrollText";
import { JsonLd } from "@/components/seo/JsonLd";
import { about, faqs, hero, services, projects } from "@/data/data";
import type { ProjectSlug, Service } from "@/types";
import { absoluteUrl } from "@/config/seo";
import { pageSeo } from "@/config/seo-content";
import { webPageSchema, websiteSchema } from "@/lib/structured-data";

const project = (slug: ProjectSlug) => projects.find((item) => item.slug === slug)!;

// Each project's picture lands on the first service it is listed under in data.ts, and only there: it is one picture.
const shownBy = (service: Service) => projects.filter((item) => services.find((other) => other.relatedProjectSlugs.includes(item.slug)) === service);
// Services with real work to show come first, the one with most examples leading.
const shown = services.filter((service) => shownBy(service).length).sort((a, b) => shownBy(b).length - shownBy(a).length);

export default function Home() {
  return <>
    <section className="hero spotlight"><Container className="hero-inner">
      <div>
        <h1><span className="hero-line">You <em>imagine</em> it.</span>{" "}<span className="hero-line">We build <b>IT.</b></span></h1>
        <p className="hero-copy">{hero.description}</p>
        <div className="hero-actions"><ButtonLink href="/work">{hero.secondaryCta}</ButtonLink><ButtonLink href="/#contact" variant="ghost">{hero.primaryCta}</ButtonLink></div>
      </div>
      <HeroWork front={project("hotel-sanwariya")} back={project("blue-ribbon-bakery")} phone={project("trackhire")} />
    </Container></section>
    <section className="section work-section" id="work" aria-labelledby="work-heading"><ProjectGallery projects={projects} /></section>
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <Container>
        <Reveal className="services-intro">
          <div><h2 id="services-heading"><span className="accent">Services</span> we provide.</h2><p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p></div>
          <Link className="section-link" href="/services">See what each one includes <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </Reveal>
        <RevealGroup className="service-grid">
          {[...shown, ...services.filter(service => !shown.includes(service))].map(service => {
            const examples = shownBy(service);
            return (
              <RevealItem key={service.slug} className={`service-cell${examples.length > 1 ? " is-wide" : examples.length ? "" : " is-plain"}`}>
                <Link className="service-card" href={`/services#${service.slug}`}>
                  {examples.length > 0 && (
                    <span className="service-shots">{examples.map(item => (
                      <span key={item.slug} className="service-shot">
                        <span className="service-screen" data-fly={item.slug}><Image src={item.image} alt="" fill sizes="(max-width: 700px) 85vw, (max-width: 1024px) 45vw, 310px" /></span>
                        <small>{item.title} · {item.status}</small>
                      </span>
                    ))}</span>
                  )}
                  <div className="service-copy">
                    <h3>{service.title}<ArrowUpRight aria-hidden="true" /></h3>
                    <p>{service.benefit}</p>
                  </div>
                  {examples.length === 0 && <ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>}
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
    <section className="section process-section"><Container className="home-process"><Reveal><h2>How we come<br />up with a <span className="accent">solution.</span></h2><p>Know what happens next, what we need from you and what the work involves.</p></Reveal><ProcessSteps /></Container></section>
    <section className="section founders-section" id="about" aria-labelledby="about-heading">
      <Container>
        <Reveal><h2 id="about-heading"><span className="accent">Know us</span> before you work with us.</h2></Reveal>
        <ScrollText className="founders-statement">{about}</ScrollText>
        <Reveal><FounderProfiles /></Reveal>
      </Container>
    </section>
    <section className="section faq-section" aria-labelledby="faq-heading">
      <Container className="faq-layout">
        <Reveal><h2 id="faq-heading">Before you <span className="accent">ask.</span></h2></Reveal>
        <Reveal className="faq-list">
          {faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
    <div className="contact-page"><ContactBlock /></div>
    <Flights />
    <JsonLd data={[websiteSchema(), webPageSchema({path:"/",name:pageSeo.home.title,description:pageSeo.home.description,mainEntity:{"@id":absoluteUrl("/#organization")},about:{"@id":absoluteUrl("/#organization")}})]} />
  </>;
}

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { FounderProfiles } from "@/components/FounderProfiles";
import { BuildStage } from "@/components/visuals/BuildStage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Container } from "@/components/ui/Container";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { ProjectGallery } from "@/components/motion/ProjectGallery";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ScrollText } from "@/components/motion/ScrollText";
import { JsonLd } from "@/components/seo/JsonLd";
import { about, faqs, hero, services, projects } from "@/data/data";
import { absoluteUrl } from "@/config/seo";
import { pageSeo } from "@/config/seo-content";
import { webPageSchema, websiteSchema } from "@/lib/structured-data";

export default function Home() {
  const featured = [...projects].sort((a, b) => Number(b.status === "Client project") - Number(a.status === "Client project"));
  return <>
    <BuildStage />
    <section className="hero"><Container className="hero-inner">
      <h1><span className="hero-line"><span>{hero.heading}</span></span>{" "}<span className="hero-line hero-emphasis"><span>{hero.headingEmphasis}</span></span></h1>
      <p className="hero-copy">{hero.description}</p>
      <div className="hero-actions"><ButtonLink href="/#contact">{hero.primaryCta}</ButtonLink><ButtonLink href="/work" variant="ghost">{hero.secondaryCta}</ButtonLink></div>
      <span className="hero-hint" aria-hidden="true">Scroll to build it</span>
    </Container></section>
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <Container>
        <Reveal className="services-intro"><h2 id="services-heading"><span className="accent">Services</span> we provide.</h2><p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p></Reveal>
        <RevealGroup className="home-services">
          {services.map(service => (
            <RevealItem key={service.slug}>
              <Link className="service-row" href={`/services#${service.slug}`}>
                <h3>{service.title}</h3>
                <p>{service.benefit}</p>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
    <section className="section work-section" id="work" aria-labelledby="work-heading"><ProjectGallery projects={featured} /></section>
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
    <JsonLd data={[websiteSchema(), webPageSchema({path:"/",name:pageSeo.home.title,description:pageSeo.home.description,mainEntity:{"@id":absoluteUrl("/#organization")},about:{"@id":absoluteUrl("/#organization")}})]} />
  </>;
}

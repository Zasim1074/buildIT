import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { FounderProfiles } from "@/components/FounderProfiles";
import { AbstractVisual } from "@/components/visuals/AbstractVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Container } from "@/components/ui/Container";
import Magnet from "@/components/motion/Magnet";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { ProjectGallery } from "@/components/motion/ProjectGallery";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs, hero, services, projects } from "@/data/data";
import { absoluteUrl } from "@/config/seo";
import { pageSeo } from "@/config/seo-content";
import { webPageSchema, websiteSchema } from "@/lib/structured-data";

export default function Home() {
  const featured = [...projects].sort((a, b) => Number(b.status === "Client project") - Number(a.status === "Client project"));
  return <>
    <section className="hero"><Container className="hero-inner">
      <div className="hero-label"><span>Websites · Digital products · Software</span></div><div className="hero-copy"><h1><span className="hero-line"><span>{hero.heading}</span></span>{" "}<span className="hero-line hero-heading-emphasis"><span>{hero.headingEmphasis}</span></span></h1><p>{hero.description}</p><div className="hero-actions"><ButtonLink href="/#contact">{hero.primaryCta}</ButtonLink><ButtonLink href="/work" variant="ghost">{hero.secondaryCta}</ButtonLink></div></div>
      <div className="hero-art" aria-hidden="true">
        <Magnet
          padding={0}
          magnetStrength={28}
          maxOffset={8}
          style={{ position: "absolute", inset: 0, display: "block" }}
          innerClassName="hero-magnet-content"
        >
          <AbstractVisual />
        </Magnet>
      </div>
    </Container></section>
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <Container>
        <Reveal className="services-intro"><div><span className="eyebrow">What we do</span><h2 id="services-heading"><span className="accent">Services</span><br />we provide.</h2></div><p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p></Reveal>
        <RevealGroup className="home-services">
          {services.map(service => (
            <RevealItem key={service.slug}>
              <Link className="service-compact" href={`/services#${service.slug}`}>
                <ServiceIcon slug={service.slug} />
                <h3>{service.title}</h3>
                <p>{service.benefit}</p>
                <ArrowUpRight className="service-arrow" size={18} aria-hidden="true" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="services-footer"><Link className="section-link" href="/services">View all services <ArrowUpRight aria-hidden="true" size={17}/></Link></div>
      </Container>
    </section>
    <section className="section work-section" id="work" aria-labelledby="work-heading"><ProjectGallery projects={featured} /></section>
    <section className="section process-section"><Container className="home-process"><Reveal><span className="eyebrow">How it feels to work with us</span><h2>How we come<br />up with a <span className="accent">solution.</span></h2><p>Know what happens next, what we need from you and what the work involves.</p></Reveal><ProcessSteps /></Container></section>
    <section className="section founders-section" id="about" aria-labelledby="about-heading">
      <Container>
        <Reveal className="founders-intro">
          <div><span className="eyebrow">About Build IT</span><h2 id="about-heading"><span className="accent">Know us</span> before you work with us.</h2></div>
          <div>
            <p className="founders-lead">We’re a small team building meaningful digital experiences for ambitious ideas.</p>
            <p>Build IT is a two-founder studio creating websites, digital products and software. We work closely with you from the first conversation to the final handover. We listen first, make every detail count and build for the real world.</p>
          </div>
        </Reveal>
        <Reveal><FounderProfiles /></Reveal>
      </Container>
    </section>
    <section className="section faq-section" aria-labelledby="faq-heading">
      <Container className="faq-layout">
        <Reveal><span className="eyebrow">Common questions</span><h2 id="faq-heading">Before you <span className="accent">ask.</span></h2></Reveal>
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

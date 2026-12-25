import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AbstractVisual } from "@/components/visuals/AbstractVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Container } from "@/components/ui/Container";
import Magnet from "@/components/motion/Magnet";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { ProjectStack } from "@/components/motion/ProjectStack";
import { TravellingHeroArt } from "@/components/motion/TravellingHeroArt";
import { JsonLd } from "@/components/seo/JsonLd";
import { hero, services, projects } from "@/data/data";
import { absoluteUrl } from "@/config/seo";
import { pageSeo } from "@/config/seo-content";
import { webPageSchema, websiteSchema } from "@/lib/structured-data";

const servicesFromLeft = new Set(["business-websites", "website-development", "mobile-applications"]);

export default function Home() {
  const featured = [...projects].sort((a, b) => Number(b.status === "Client project") - Number(a.status === "Client project"));
  return <>
    <section className="hero"><Container className="hero-inner">
      <div className="hero-label"><span>Websites · Digital products · Software</span></div><div className="hero-copy"><h1><span>{hero.heading}</span>{" "}<span className="hero-heading-emphasis">{hero.headingEmphasis}</span></h1><p>{hero.description}</p><div className="hero-actions"><ButtonLink href="/#contact">{hero.primaryCta}</ButtonLink><ButtonLink href="/work" variant="ghost">{hero.secondaryCta}</ButtonLink></div></div>
      <TravellingHeroArt>
        <Magnet
          padding={0}
          magnetStrength={28}
          maxOffset={8}
          style={{ position: "absolute", inset: 0, display: "block" }}
          innerClassName="hero-magnet-content"
        >
          <AbstractVisual />
        </Magnet>
      </TravellingHeroArt>
    </Container></section>
    <section className="studio-intro" id="about" aria-labelledby="studio-intro-heading">
      <Container>
        <div className="studio-intro-heading"><span className="eyebrow">About Build IT</span><h2 id="studio-intro-heading"><span>Know us</span> before you <span>work with us.</span></h2><div className="studio-values" aria-label="Our approach"><div><span>01 / LISTEN</span><p>Understand the idea.</p></div><div><span>02 / CREATE</span><p>Make every detail count.</p></div><div><span>03 / DELIVER</span><p>Build for the real world.</p></div></div></div>
        <div className="studio-intro-copy"><p className="studio-intro-lead">We’re a small team building meaningful digital experiences for ambitious ideas.</p><p>Build IT is a two-founder studio creating websites, digital products and software. We work closely with you from the first conversation to the final handover, turning your goals into practical tools people want to use.</p></div>
      </Container>
    </section>
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <Container>
        <div className="services-intro"><div><span className="eyebrow">What we do</span><h2 id="services-heading"><span>Services</span><br />we provide.</h2></div><p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p></div>
        <div className="home-services">
          {services.map(service => (
            <div className="service-compact" data-enter-from={servicesFromLeft.has(service.slug) ? "left" : "right"} key={service.slug}>
              <ServiceIcon slug={service.slug} />
              <span>{service.title}</span>
            </div>
          ))}
        </div>
        <div className="services-footer"><Link className="section-link" href="/services">View all services <ArrowUpRight aria-hidden="true" size={17}/></Link></div>
      </Container>
    </section>
    <section className="section work-section" id="work" aria-labelledby="work-heading"><Container><ProjectStack projects={featured} /></Container></section>
    <section className="section process-section"><Container className="home-process"><div><span className="eyebrow">How it feels to work with us</span><h2>How we come<br />up with a <span>solution.</span></h2><p>Know what happens next, what we need from you and what the work involves.</p></div><ProcessSteps /></Container></section>
    <div className="contact-page"><ContactBlock /></div>
    <JsonLd data={[websiteSchema(), webPageSchema({path:"/",name:pageSeo.home.title,description:pageSeo.home.description,mainEntity:{"@id":absoluteUrl("/#organization")},about:{"@id":absoluteUrl("/#organization")}})]} />
  </>;
}

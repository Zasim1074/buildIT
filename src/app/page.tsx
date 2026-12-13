import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AbstractVisual } from "@/components/visuals/AbstractVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectMotion } from "@/components/motion/ProjectMotion";
import { faqs, hero, homeContent, homeServices, services, processSteps, projects } from "@/data/data";
import { absoluteUrl } from "@/config/seo";
import { pageSeo } from "@/config/seo-content";
import { webPageSchema, websiteSchema } from "@/lib/structured-data";

export default function Home() {
  const featured = [...projects].sort((a, b) => Number(b.status === "Client project") - Number(a.status === "Client project"));
  return <>
    <section className="hero"><Container className="hero-inner">
      <div className="hero-label"><span>Websites · Digital products · Software</span></div><div className="hero-copy"><h1><span>{hero.heading}</span>{" "}<span className="hero-heading-emphasis">{hero.headingEmphasis}</span></h1><p>{hero.description}</p><div className="hero-actions"><ButtonLink href="/contact">{hero.primaryCta}</ButtonLink><ButtonLink href="/work" variant="ghost">{hero.secondaryCta}</ButtonLink></div></div>
      <div className="hero-art"><AbstractVisual /></div>
    </Container></section>
    <section className="studio-intro" id="about" aria-labelledby="studio-intro-heading">
      <Container>
        <div className="studio-intro-heading"><span className="eyebrow">About Build IT</span><h2 id="studio-intro-heading"><span>Know us</span> before you <span>work with us.</span></h2><div className="studio-values" aria-label="Our approach"><div><span>01 / LISTEN</span><p>Understand the idea.</p></div><div><span>02 / CREATE</span><p>Make every detail count.</p></div><div><span>03 / DELIVER</span><p>Build for the real world.</p></div></div></div>
        <div className="studio-intro-copy"><p className="studio-intro-lead">We’re a small team building meaningful digital experiences for ambitious ideas.</p><p>Build IT is a two-founder studio creating websites, digital products and software. We work closely with you from the first conversation to the final handover, turning your goals into practical tools people want to use.</p><div className="studio-team-action"><ButtonLink href="/about">Meet the team</ButtonLink></div></div>
      </Container>
    </section>
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <Container>
        <div className="services-intro"><div><span className="eyebrow">What we do</span><h2 id="services-heading"><span>Services</span><br />we provide.</h2></div><p>Whether you’re starting fresh or building on what you have, we’ll help you create something that works for your business.</p></div>
        <div className="home-services">{[...homeServices.slice(0, 2), ...services.filter(service => service.slug !== "web-applications" && service.slug !== "maintenance-deployment").map(service => ({ title: service.title, href: `/services/${service.slug}` }))].map((service, i) => <Link className="service-compact" key={service.title} href={service.href}><span className="service-number">0{i+1}</span><span>{service.title}</span><ArrowUpRight aria-hidden="true" size={20} /></Link>)}</div>
        <div className="services-footer"><Link className="section-link" href="/services">View all services <ArrowUpRight aria-hidden="true" size={17}/></Link></div>
      </Container>
    </section>
    <section className="section work-section" id="work"><Container><Reveal className="section-heading"><span className="eyebrow">Selected work</span><h2>Two projects. Two different businesses. The same care for clarity.</h2></Reveal><div className="home-projects">{featured.map((project, i) => <article className="project-feature" key={project.slug}><ProjectMotion><Link href={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}><ProjectVisual project={project} priority={i === 0}/></Link></ProjectMotion><div className="project-copy"><span className="eyebrow">{project.type} · {project.status}</span><h3>{project.title}</h3><p className="project-lead">{project.summary}</p><div className="chips">{project.features.slice(0, 3).map(feature => <span key={feature}>{feature}</span>)}</div><p className="project-challenge">{project.challenge}</p><ButtonLink href={`/work/${project.slug}`} variant="ghost">Read the case study</ButtonLink></div></article>)}</div><p className="work-note">Client work and concept studies are clearly labelled. No invented results.</p></Container></section>
    <section className="section process-section"><Container className="home-process"><div><span className="eyebrow">How it feels to work with us</span><h2>A clear path. No mystery.</h2><p>Know what happens next, what we need from you and what the work involves.</p><ButtonLink href="/about" variant="ghost">Meet the studio</ButtonLink></div><ol>{processSteps.map(([title, copy], i) => <li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol></Container></section>
    <section className="section budget-section"><Container><div><span className="eyebrow">Working together</span><h2>A clear scope for your business goals.</h2><p>{homeContent.budget.description}</p><ButtonLink href="/contact">Discuss your product</ButtonLink></div><aside><h3>What shapes the price?</h3><p><strong>Pages & features</strong><br/>The size and complexity of the work.</p><p><strong>Content & design</strong><br/>What you already have and what needs creating.</p><p><strong>Integrations</strong><br/>The tools and services your project needs.</p></aside></Container></section>
    <section className="section contact-block home-contact" id="contact"><Container className="contact-grid"><div><span className="eyebrow">Questions, answered</span><h2>Straight answers.</h2><div className="faq-list">{faqs.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></div><div className="home-contact-prompt"><span className="eyebrow">Let’s make it happen</span><h2>Have a product in mind?</h2><p>Tell us about the problem you’re solving. We’ll help you find the right way forward.</p><ButtonLink href="/contact">Start a conversation</ButtonLink></div></Container></section>
    <JsonLd data={[websiteSchema(), webPageSchema({path:"/",name:pageSeo.home.title,description:pageSeo.home.description,mainEntity:{"@id":absoluteUrl("/#organization")},about:{"@id":absoluteUrl("/#organization")}})]} />
  </>;
}

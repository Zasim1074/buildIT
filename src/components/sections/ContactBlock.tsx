import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { ContactForm } from "@/components/ContactForm";
import { FromBothSides } from "@/components/motion/FromBothSides";
import { Container } from "@/components/ui/Container";
import { nextSteps } from "@/data/data";

export function ContactBlock({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  const text = <>
    <Heading>Let’s connect.<br />Let’s <span className="accent">build IT.</span></Heading>
    <ol>{nextSteps.map((step, index) => <li key={step} style={{ "--step": index } as CSSProperties}>{index > 0 && <ArrowRight size={20} aria-hidden="true" />}{step}</li>)}</ol>
  </>;

  return (
    <section className="contact-block" id="contact">
      {/* On /contact this is the first screen, so it must paint at once. */}
      {Heading === "h1"
        ? <Container className="contact-grid"><div className="contact-intro">{text}</div><div><ContactForm /></div></Container>
        : <FromBothSides text={text} form={<ContactForm />} />}
    </section>
  );
}

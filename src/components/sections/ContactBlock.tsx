import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { BuildStage } from "@/components/visuals/BuildStage";
import { Container } from "@/components/ui/Container";

export function ContactBlock({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  // On /contact this is the first screen, so it must paint at once.
  const Block = Heading === "h1" ? "div" : Reveal;

  return (
    <section className="contact-block" id="contact">
      {Heading === "h1" && <BuildStage scene="mark" />}
      <Container className="contact-grid">
        <Block>
          <Heading>Let’s connect.<br />Let’s <span className="accent">build IT.</span></Heading>
          <p>Tell us about the problem you’re solving. We’ll discuss your needs and suggest a practical next step.</p>
        </Block>
        <Block><ContactForm /></Block>
      </Container>
    </section>
  );
}

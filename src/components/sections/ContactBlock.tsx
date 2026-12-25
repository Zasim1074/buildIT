import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { nextSteps } from "@/data/data";

export function ContactBlock({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  // On /contact this is the first screen, so it must paint at once.
  const Block = Heading === "h1" ? "div" : Reveal;

  return (
    <section className="contact-block" id="contact">
      <Container className="contact-grid">
        <Block className="contact-intro">
          <Heading>Let’s connect.<br />Let’s <span className="accent">build IT.</span></Heading>
          <p>Tell us about the problem you’re solving. Here’s what happens next.</p>
          <ol>{nextSteps.map(([title, body]) => <li key={title}><b>{title}</b> {body}</li>)}</ol>
        </Block>
        <Block><ContactForm /></Block>
      </Container>
    </section>
  );
}

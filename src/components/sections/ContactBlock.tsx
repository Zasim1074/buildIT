import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/ui/Container";

export function ContactBlock({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section className="contact-block" id="contact">
      <Container className="contact-grid">
        <div>
          <span className="eyebrow">Start a conversation</span>
          <Heading>Let’s connect.<br />Let’s <span>build IT.</span></Heading>
          <p>Tell us about the problem you’re solving. We’ll discuss your needs and suggest a practical next step.</p>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}

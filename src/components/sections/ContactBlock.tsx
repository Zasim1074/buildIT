import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export function ContactBlock() {
  return (
    <section className="contact-block" id="contact">
      <Container className="contact-grid">
        <div>
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
          <span className="eyebrow">Start a conversation</span>
          <h1>Let’s build the right product for your business.</h1>
          <p>Tell us about the problem you’re solving. We’ll discuss your needs and suggest a practical next step.</p>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}

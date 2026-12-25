import Link from "next/link";
import { founders, navigation, services, site } from "@/data/data";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { seoConfig } from "@/config/seo";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer>
      <Container className="footer-grid">
        <div className="footer-lead">
          <Logo light />
          <p>Thoughtful websites and digital products for growing businesses.</p>
          <Link className="footer-cta" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
        </div>
        <div>
          <span className="footer-label">Navigate</span>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href === "#contact" ? "/contact" : item.href.replace("#", "/#")}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <span className="footer-label">Capabilities</span>
          {services.slice(0, 4).map((service) => (
            <Link key={service.slug} href="/services">
              {service.shortTitle}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <span className="footer-label">Contact</span>
          {founders.map((founder) => (
            <a
              key={founder.id}
              href={`tel:${founder.phone.replace(/\s/g, "")}`}
              aria-label={`Call ${founder.name} at ${founder.phone}`}
            >
              <span>{founder.phone}</span>
            </a>
          ))}
          {seoConfig.publicContact.email && (
            <a href={`mailto:${seoConfig.publicContact.email}`}>
              {seoConfig.publicContact.email}
            </a>
          )}
          <p>
            {site.location.city}, {site.location.country}
          </p>
        </div>
        <small>
          © <CurrentYear fallback={new Date().getFullYear()} /> {site.name}. All rights reserved.
        </small>
      </Container>
    </footer>
  );
}

import { ContactBlock } from "@/components/sections/ContactBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageSeo } from "@/config/seo-content";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({ ...pageSeo.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <div className="contact-page contact-route"><ContactBlock heading="h1" /></div>
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            path: "/contact",
            name: pageSeo.contact.title,
            description: pageSeo.contact.description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
    </>
  );
}

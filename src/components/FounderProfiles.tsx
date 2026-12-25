import Image from "next/image";
import { Linkedin, Mail } from "lucide-react";
import jaseemPortrait from "../../assets/jaseem.png";
import dhruvPortrait from "../../assets/dhruv.png";
import { founders } from "@/data/data";

const founderPortraits = {
  jaseem: jaseemPortrait,
  dhruv: dhruvPortrait,
};

export function FounderProfiles() {
  return (
    <div className="founder-grid">
      {founders.map((founder) => (
        <article key={founder.id}>
          <div className="portrait">
            <Image
              src={founderPortraits[founder.id]}
              alt={founder.name}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 260px"
              className="portrait-image"
            />
          </div>
          <h3>{founder.name}</h3>
          <b>{founder.role}</b>
          <p>{founder.description}</p>
          <div className="founder-profile-links">
            <a
              href={`mailto:${founder.email}`}
              aria-label={`Email ${founder.name}`}
            >
              <Mail size={15} aria-hidden="true" />
              <span>{founder.email}</span>
            </a>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn profile for ${founder.name}`}
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

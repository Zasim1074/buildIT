import Image from "next/image";
import { Linkedin, Mail } from "lucide-react";
// The photo mirrored, with a little more wall at the sides so all of it fits a card wider than it is tall (jaseem.png is the original).
import jaseemPortrait from "../../assets/jaseem-wide.png";
import dhruvPortrait from "../../assets/dhruv.png";
import { founders } from "@/data/data";

const founderPortraits = {
  jaseem: jaseemPortrait,
  dhruv: dhruvPortrait,
};

export function FounderProfiles() {
  return (
    <div className="founder-grid">
      {/* Dhruv first here; the footer keeps the order of the list. */}
      {[...founders].reverse().map((founder) => (
        <article key={founder.id}>
          <div className="portrait">
            <Image
              src={founderPortraits[founder.id]}
              alt={founder.name}
              fill
              loading="eager"
              sizes="(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 420px"
              className="portrait-image"
            />
          </div>
          <div className="founder-text">
            <h2>{founder.name}</h2>
            <b>{founder.role}</b>
            <p>{founder.description}</p>
            <div className="founder-profile-links">
              <a
                href={`mailto:${founder.email}`}
                aria-label={`Email ${founder.name}`}
              >
                <Mail size={15} aria-hidden="true" />
                <span>Email</span>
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
          </div>
        </article>
      ))}
    </div>
  );
}

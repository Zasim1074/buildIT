import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";

/** Three real products under one light. Flights carries them on to the work section. */
export function HeroWork({ front, back, phone }: { front: Project; back: Project; phone: Project }) {
  return (
    <div className="hero-work">
      <Link href={`/work/${back.slug}`} aria-label={`${back.title} case study`} className="hero-screen hero-back" data-fly={back.slug}><Image src={back.image} alt={back.imageAlt} fill sizes="(max-width: 1024px) 70vw, 40vw" loading="eager" /></Link>
      {/* The phone's own project sets off from behind the front screen, to take its place in the deck. */}
      <div className="hero-hidden" data-fly={phone.slug} />
      <Link href={`/work/${front.slug}`} aria-label={`${front.title} case study`} className="hero-screen hero-front" data-fly={front.slug}><Image src={front.image} alt={front.imageAlt} fill sizes="(max-width: 1024px) 85vw, 46vw" priority /></Link>
      {phone.tour.phone && <Link href={`/work/${phone.slug}`} aria-label={`${phone.title} case study`} className="hero-screen hero-phone" data-fly="phone"><Image src={phone.tour.phone.src} alt={phone.tour.phone.alt} fill sizes="200px" loading="eager" /></Link>}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState, type PointerEvent } from "react";
import { ServiceDrawing } from "@/components/ui/ServiceDrawing";
import type { Project, Service } from "@/types";

/** Six services side by side. The one you point at, tab to or tap opens; the others wait as slim panels. */
export function ServicePanels({ items }: { items: { service: Service; examples: Project[] }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="service-panels">
      {items.map(({ service, examples }, index) => {
        const isOpen = index === open;
        const id = `service-${service.slug}`;
        return (
          <li
            key={service.slug}
            className="service-panel"
            data-open={isOpen || undefined}
            onPointerEnter={(event: PointerEvent) => event.pointerType === "mouse" && window.innerWidth > 1024 && setOpen(index)}
          >
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(index)} onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpen(index)}>
                <span>{service.shortTitle}</span><Plus aria-hidden="true" />
              </button>
            </h3>
            <div className="service-media" aria-hidden="true">
              {examples.length === 0 && <div className="service-screen"><ServiceDrawing slug={service.slug} /></div>}
              {examples.map((item) => (
                <div key={item.slug} className="service-screen" data-fly={item.slug}><Image src={item.image} alt="" fill sizes="(max-width: 1024px) 92vw, 720px" /></div>
              ))}
            </div>
            <div className="service-body" id={id}>
              <p className="service-title">{service.title}</p>
              <p>{service.benefit}</p>
              <ul className="service-covers">{service.deliverables.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="service-foot">
                <Link className="section-link" href={`/services#${service.slug}`}>See what’s included<span className="sr-only"> in {service.title}</span> <ArrowUpRight size={17} aria-hidden="true" /></Link>
                {examples.length > 0 && <small>Shown: {examples.map((item) => `${item.title} (${item.status.toLowerCase()})`).join(", ")}</small>}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

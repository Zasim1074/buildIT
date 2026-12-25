"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { serviceDrawings } from "@/components/motion/ServiceDrawings";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project, Service } from "@/types";

type Item = { service: Service; pictures: Project[]; proof: Project[] };

const keys: Record<string, (index: number, count: number) => number> = {
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

/** The picture's own link is for the pointer only: "See it in our work" below says the same in words. */
function Shot({ project, back, first }: { project: Project; back?: boolean; first?: boolean }) {
  return (
    <Link className={back ? "desk-shot desk-back" : "desk-shot"} href={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true">
      <Image src={project.image} alt="" fill sizes="(max-width: 700px) 88vw, 420px" loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} />
    </Link>
  );
}

function Panel({ item: { service, pictures: [main, second], proof }, index, open, next, onNext }: { item: Item; index: number; open: boolean; next: Service; onNext: () => void }) {
  return (
    <div className="desk-panel" role="tabpanel" id={service.slug} aria-labelledby={`tab-${service.slug}`} data-open={open || undefined}>
      <div className="desk-top">
        <div className="desk-intro">
          <h2>{service.title}</h2>
          <p>{service.summary}</p>
        </div>
        <div className="desk-picture" data-pair={second ? true : undefined}>
          {second && <Shot project={second} back />}
          {main && <Shot project={main} first={index === 0} />}
          {main?.tour.phone && !second && <span className="desk-phone"><Image src={main.tour.phone.src} alt="" fill sizes="90px" /></span>}
          {serviceDrawings[service.slug]}
        </div>
        <div className="desk-get"><h3>What you get</h3><ul>{service.deliverables.map((line) => <li key={line}><Check size={18} aria-hidden="true" />{line}</li>)}</ul></div>
        <div className="desk-who"><h3>Who it is for</h3><p>{service.audience}</p></div>
      </div>
      <div className="desk-steps"><h3>How it runs</h3><ol>{service.deliverySteps.map((line) => <li key={line}>{line}</li>)}</ol></div>
      <div className="desk-links">
        <ButtonLink href="#contact" service={service.title}>Discuss this service</ButtonLink>
        {proof.length > 0 && <p>See it in our work: {proof.map((project) => <Link className="section-link" key={project.slug} href={`/work/${project.slug}`}>{project.title} <ArrowUpRight size={17} aria-hidden="true" /></Link>)}</p>}
        <button type="button" className="desk-next" onClick={onNext}>Next: {next.shortTitle} <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
}

/** Every service on one screen: choose on the left, read on the right. */
export function ServiceDesk({ items }: { items: Item[] }) {
  // "way" is where the new panel comes from. It is empty until the first choice, so the page opens without waiting.
  const [{ active, way }, setView] = useState<{ active: number; way: number }>({ active: 0, way: 0 });
  const tabs = useRef<HTMLDivElement>(null);

  const choose = (index: number) => {
    if (index === active) return;
    setView({ active: index, way: index > active ? 1 : -1 });
    window.history.replaceState(null, "", `#${items[index].service.slug}`);
  };
  const toPanel = (slug: string) => requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ behavior: "instant", block: "start" }));

  // The homepage cards link to one service, as in /services#redesigns.
  useLayoutEffect(() => {
    const follow = () => {
      const index = items.findIndex(({ service }) => `#${service.slug}` === window.location.hash);
      if (index < 0) return;
      setView({ active: index, way: 0 });
      toPanel(items[index].service.slug);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [items]);

  const onKeyDown = (event: KeyboardEvent) => {
    const index = keys[event.key]?.(active, items.length);
    if (index === undefined) return;
    event.preventDefault();
    choose(index);
    tabs.current?.querySelectorAll("button")[index].focus();
  };

  return (
    <>
      <div className="desk-tabs" role="tablist" aria-label="Services" ref={tabs} onKeyDown={onKeyDown} style={{ "--active": active, "--count": items.length } as CSSProperties}>
        {items.map(({ service }, index) => (
          <button key={service.slug} type="button" role="tab" id={`tab-${service.slug}`} aria-controls={service.slug} aria-selected={index === active} tabIndex={index === active ? 0 : -1} onClick={() => choose(index)}>
            {service.shortTitle}<small>{service.benefit}</small>
          </button>
        ))}
      </div>
      <div className="desk-panels" data-way={way || undefined} style={{ "--way": way } as CSSProperties}>
        {items.map((item, index) => {
          const next = (index + 1) % items.length;
          return <Panel key={item.service.slug} item={item} index={index} open={index === active} next={items[next].service} onNext={() => { choose(next); toPanel(items[next].service.slug); }} />;
        })}
      </div>
    </>
  );
}

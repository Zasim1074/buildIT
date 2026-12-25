"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navigation } from "@/data/data";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { BrandSpinner } from "@/components/ui/BrandSpinner";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const SectionLink = pathname === "/" ? "a" : Link;
  const sectionHref = (hash: string) => pathname === "/" ? hash : hash === "#contact" ? "/contact" : `/${hash}`;
  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    event.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let last = window.scrollY;
    const update = () => {
      const top = Math.max(0, window.scrollY);
      // Hide on the way down, return on the way up. A jump (deep link) keeps the header, and so does keyboard focus in it.
      if (Math.abs(top - last) > 4) {
        header.toggleAttribute("data-hidden", top > last && top - last < window.innerHeight && top > 160 && !header.querySelector(":focus-visible"));
        last = top;
      }
      header.toggleAttribute("data-scrolled", top > 80);
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      header.style.setProperty("--scroll-progress", String(max ? Math.min(1, top / max) : 0));
      header.style.setProperty("--scroll-rotation", `${top * .55}deg`);
    };
    const measure = () => {
      const brand = header.querySelector(".brand");
      if (brand) header.style.setProperty("--brand-gutter", `${Math.max(0, brand.getBoundingClientRect().left)}px`);
      update();
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) firstLinkRef.current?.focus();

    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header ref={headerRef} onFocus={() => headerRef.current?.removeAttribute("data-hidden")} className={`site-header${open ? " menu-open" : ""}`}>
      <div className="nav-scroll-progress" aria-hidden="true"><span /></div>
      <Container className="header-inner">
      <Logo onClick={handleLogoClick} leading={<span className="nav-brand-globe"><BrandSpinner size="nav" /></span>} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => <SectionLink key={item.href} href={sectionHref(item.href)}>{item.label}</SectionLink>)}
          <SectionLink className="nav-cta" href={sectionHref("#contact")}>Discuss your project</SectionLink>
        </nav>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <SectionLink
              ref={index === 0 ? firstLinkRef : undefined}
              key={item.href}
              href={sectionHref(item.href)}
              onClick={() => setOpen(false)}
            >
              <span>0{index + 1}</span>{item.label}
            </SectionLink>
          ))}
        </nav>
      )}
    </header>
  );
}

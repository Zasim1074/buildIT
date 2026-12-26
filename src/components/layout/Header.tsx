"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navigation } from "@/data/data";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const SectionLink = pathname === "/" ? "a" : Link;
  const sectionHref = (href: string) => pathname === "/" ? href : href === "#contact" ? "/contact" : href.replace("#", "/#");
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
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      progressRef.current?.style.setProperty("--scroll-progress", String(max ? Math.min(1, top / max) : 0));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    // Only while the menu is open, or Escape anywhere on the page would move focus to the menu button.
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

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
    <>
    {/* Outside the header, so it stays when the header slides away. */}
    <div ref={progressRef} className="nav-scroll-progress" aria-hidden="true"><span /></div>
    <header ref={headerRef} onFocus={() => headerRef.current?.removeAttribute("data-hidden")} className={`site-header${open ? " menu-open" : ""}`}>
      <Container className="header-inner">
      <Logo onClick={handleLogoClick} />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => {
            const NavLink = item.href.startsWith("#") ? SectionLink : Link;
            return <NavLink key={item.href} href={sectionHref(item.href)} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</NavLink>;
          })}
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
          {navigation.map((item, index) => {
            const NavLink = item.href.startsWith("#") ? SectionLink : Link;
            return (
              <NavLink
                ref={index === 0 ? firstLinkRef : undefined}
                key={item.href}
                href={sectionHref(item.href)}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
    </>
  );
}

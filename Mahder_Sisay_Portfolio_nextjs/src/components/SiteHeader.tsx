"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/content/site";

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch {}
    setDark(!dark);
  }
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className={"site-header" + (scrolled ? " scrolled" : "")}>
      <div className="wrap">
        <Link className="brand" href={home ? "#top" : "/"} aria-label="Home">
          <span className="brand-mark" aria-hidden="true">{SITE.person.initials}</span>
          <span className="hidden sm:inline">{SITE.person.name}</span><span className="sm:hidden">{SITE.person.shortName}</span>
        </Link>
        <nav className={"nav" + (open ? " open" : "")} id="nav" aria-label="Main" onClick={(e) => { if ((e.target as HTMLElement).tagName === "A") setOpen(false); }}>
          <Link href="/case-studies/">Case studies</Link>
          <Link href={to("about")}>About</Link>
          <Link href={to("experience")}>Experience</Link>
          <Link href={to("services")}>Services</Link>
          <Link className="nav-cta" href={to("contact")}>Contact</Link>
        </nav>
        <div className="header-tools">
          <button className="theme-switch" type="button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>
            <svg className="sun" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.2" fill="currentColor" /><g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3 3l1.1 1.1M11.9 11.9L13 13M3 13l1.1-1.1M11.9 4.1L13 3" /></g></svg>
            <svg className="moon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" /></svg>
            <span className="lbl">{dark ? "Light" : "Dark"}</span>
          </button>
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
        </div>
      </div>
    </header>
  );
}

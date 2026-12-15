"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { reducedMotion } from "@/lib/util";

/** Back-to-top button, cursor spotlight / magnetic buttons, and scroll reveal. */
export default function Effects() {
  const path = usePathname();
  const btn = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  // back to top, with a ring that shows scroll progress
  useEffect(() => {
    const b = btn.current, r = ring.current;
    if (!b || !r) return;
    const C = 2 * Math.PI * 24.5;
    r.style.strokeDasharray = String(C);
    const upd = () => {
      const max = document.documentElement.scrollHeight - innerHeight, y = window.scrollY;
      b.classList.toggle("show", y > Math.min(700, innerHeight * 0.9));
      r.style.strokeDashoffset = String(C * (1 - (max > 0 ? Math.min(y / max, 1) : 0)));
    };
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
    return () => { window.removeEventListener("scroll", upd); window.removeEventListener("resize", upd); };
  }, [path]);

  // scroll reveal
  useEffect(() => {
    const t = setTimeout(() => {
      const els = Array.from(document.querySelectorAll(".reveal:not(.in)"));
      if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      els.forEach((e) => io.observe(e));
    }, 30);
    return () => clearTimeout(t);
  }, [path]);

  // mouse effects: spotlight that follows the cursor, magnetic buttons
  useEffect(() => {
    const fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reducedMotion()) return;
    document.documentElement.classList.add("mouse");
    const SPOT = ".svc, .exp, .demo, .work-item a, .acc-head, .readout div, .fact";
    const RING = ".svc, .demo";
    const tag = () => {
      document.querySelectorAll(SPOT).forEach((el) => el.classList.add("spot"));
      document.querySelectorAll(RING).forEach((el) => el.classList.add("ring"));
    };
    tag();
    const mo = new MutationObserver(tag);
    mo.observe(document.body, { childList: true, subtree: true });
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest && ((e.target as Element).closest(".spot") as HTMLElement | null);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    };
    document.addEventListener("pointermove", move, { passive: true });
    const offs: (() => void)[] = [];
    const magnet = (el: HTMLElement, strength: number) => {
      if ((el as any)._mag) return;
      (el as any)._mag = 1;
      el.classList.add("magnetic");
      const cap = (v: number, m: number) => Math.max(-m, Math.min(m, v));
      const pm = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.classList.add("pull");
        el.style.transform = `translate(${cap(dx * strength, 10).toFixed(1)}px,${cap(dy * strength, 6).toFixed(1)}px)`;
      };
      const pl = () => { el.classList.remove("pull"); el.style.transform = ""; };
      el.addEventListener("pointermove", pm);
      el.addEventListener("pointerleave", pl);
      offs.push(() => { el.removeEventListener("pointermove", pm); el.removeEventListener("pointerleave", pl); (el as any)._mag = 0; });
    };
    const t = setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".btn, .back-top, .nav-cta, .play-btn").forEach((b) => magnet(b, b.classList.contains("back-top") ? 0.35 : 0.28));
    }, 50);
    return () => { clearTimeout(t); mo.disconnect(); document.removeEventListener("pointermove", move); offs.forEach((f) => f()); };
  }, [path]);

  return (
    <button ref={btn} className="back-top" type="button" aria-label="Back to top"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
        const brand = document.querySelector<HTMLElement>(".brand");
        if (brand) setTimeout(() => brand.focus({ preventScroll: true }), 600);
      }}>
      <svg className="prog" viewBox="0 0 52 52" aria-hidden="true"><circle ref={ring} cx="26" cy="26" r="24.5" /></svg>
      <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}

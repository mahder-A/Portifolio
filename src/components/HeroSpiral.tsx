"use client";
/* The spiral next to the headline, the star/dust backdrop, and the page-load intro.
   Ported from the original site's main.js; behaviour and timings are unchanged. */
import { useEffect, useRef } from "react";
import { SITE } from "@/content/site";
import { BASE, esc, reducedMotion } from "@/lib/util";

type SpiralApi = { hold(): void; show(): void; burst(ox?: number, oy?: number): void; el: HTMLElement };

export default function HeroSpiral() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const cleanups: (() => void)[] = [];
    const on = (t: EventTarget, ev: string, fn: any, opt?: any) => { t.addEventListener(ev, fn, opt); cleanups.push(() => t.removeEventListener(ev, fn, opt)); };
    const REDUCED = reducedMotion();
    let alive = true;
    cleanups.push(() => { alive = false; });

    /* ---------- spiral ---------- */
    const D = SITE.hero.spiral, items = D.items, N = items.length;
    const KINDS = D.kinds, KIND: Record<string, string> = {};
    Object.keys(KINDS).forEach((k) => { KIND[k] = KINDS[k].label; });
    el.innerHTML = '<div class="spiral" role="group" aria-label="Where people, process and technology meet">' +
      '<div class="sp-rot"><svg class="spiral-path" viewBox="0 0 100 100" aria-hidden="true"><path d=""/></svg>' +
      items.map((it, i) => '<button class="sp-item ' + esc(KINDS[it.kind].cls) + '" type="button" data-i="' + i + '" aria-label="' + esc(it.title) + '"><span>' + esc(it.short) + "</span></button>").join("") + "</div>" +
      '<button class="sp-center" type="button" data-i="-1"><b>' + esc(D.center.title) + "</b><small>" + esc(D.center.sub) + "</small></button></div>" +
      '<div class="sp-legend">' + Object.keys(KIND).map((k) => '<span><i class="' + KINDS[k].cls + '"></i>' + KIND[k] + "</span>").join("") + "</div>" +
      '<div class="sp-note" aria-live="polite"><div class="t"><b>' + esc(D.center.heading) + "</b></div><p>" + esc(D.prompt) + "</p></div>";

    const wrap = el.querySelector(".spiral") as HTMLElement, note = el.querySelector(".sp-note") as HTMLElement;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>(".sp-item")), path = el.querySelector(".spiral-path path") as SVGPathElement;
    let W = 0, TURNS = 1, R0 = 22, R1 = 38, S0 = 0, S1 = 0;
    const T0 = 0.9;
    function layout() {
      W = wrap.offsetWidth;
      TURNS = 1; R0 = 22; R1 = 38;
      S0 = W * 0.17; S1 = W * 0.22;
      wrap.classList.remove("dots");
      let fits = true;
      nodes.forEach((n, i) => {
        const t = i / (N - 1), sz = S0 + (S1 - S0) * t, span = n.firstChild as HTMLElement;
        let f = Math.min(15, sz * 0.17);
        n.style.width = n.style.height = sz.toFixed(1) + "px";
        do { n.style.fontSize = f.toFixed(1) + "px"; f -= 0.5; } while (f >= 7 && (span.scrollWidth > sz - 8 || span.scrollHeight > sz - 8));
        if (span.scrollWidth > sz - 4) fits = false;
      });
      wrap.classList.toggle("dots", !fits);
    }
    function pos(i: number, rot: number, unwind: number) {
      const u = Math.pow((i + 0.5) / N, 0.9) * unwind;
      const th = T0 + u * TURNS * Math.PI * 2 + rot;
      const r = R0 + (R1 - R0) * u;
      return { x: 50 + r * Math.cos(th), y: 50 + r * Math.sin(th) };
    }
    function drawPath(rot: number) {
      let d = "";
      for (let k = 0; k <= 120; k++) {
        const u = k / 120, th = T0 + u * TURNS * Math.PI * 2 + rot, r = R0 + (R1 - R0) * u;
        d += (k ? "L" : "M") + (50 + r * Math.cos(th)).toFixed(2) + "," + (50 + r * Math.sin(th)).toFixed(2);
      }
      path.setAttribute("d", d);
    }
    const rot = 0;
    let placedFinal = false, unwind = 1, paused = false, visible = true, last: number | null = null, tourAt = 0, tourI = -1, userAt = 0;
    function place() {
      nodes.forEach((n, i) => {
        const p = pos(i, rot, Math.min(1, unwind * 1.15 - (i / N) * 0.15 + 0.15));
        n.style.left = p.x + "%"; n.style.top = p.y + "%";
        n.style.setProperty("--dx", (((50 - p.x) / 100) * W).toFixed(1) + "px");
        n.style.setProperty("--dy", (((50 - p.y) / 100) * W).toFixed(1) + "px");
      });
      drawPath(rot);
    }
    function noteHtml(i: number) {
      if (i === -2) return '<div class="t"><b>' + esc(D.center.heading) + "</b></div><p>" + esc(D.prompt) + "</p>";
      if (i < 0) return '<div class="t"><b>' + esc(D.center.heading) + "</b></div><p>" + esc(D.center.note) + "</p>";
      const it = items[i];
      const link = it.link ? ' <a href="' + BASE + "/case-studies/#" + encodeURIComponent(it.link) + '">See the case study →</a>' : "";
      return '<div class="t"><b>' + esc(it.title) + "</b><span>" + KIND[it.kind] + "</span></div><p>" + esc(it.note) + link + "</p>";
    }
    function fixNote() {
      const keep = note.innerHTML;
      let max = 0;
      note.style.height = "";
      for (let k = -2; k < items.length; k++) { note.innerHTML = noteHtml(k); max = Math.max(max, note.offsetHeight); }
      note.innerHTML = keep;
      note.style.boxSizing = "border-box"; note.style.height = max + "px";
    }
    fixNote();
    on(window, "resize", fixNote);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) fixNote(); });
    function select(i: number, fromUser: boolean) {
      wrap.querySelectorAll(".on").forEach((e) => e.classList.remove("on"));
      if (fromUser) userAt = performance.now();
      if (i < 0) { note.innerHTML = noteHtml(-1); return; }
      nodes[i].classList.add("on");
      note.innerHTML = noteHtml(i);
    }
    function tick(ts: number) {
      if (!alive) return;
      const dt = last == null ? 0 : Math.min((ts - last) / 1000, 0.1); last = ts;
      if (visible) {
        if (unwind < 1) { unwind = Math.min(1, unwind + dt / 1.8); if (unwind > 0.02) wrap.classList.remove("intro"); }
        if (unwind >= 1 && !paused && ts - userAt > 8000 && ts - tourAt > 2600) { tourAt = ts; tourI = (tourI + 1) % N; select(tourI, false); }
        if (unwind < 1 || !placedFinal) { place(); placedFinal = unwind >= 1; }
      }
      requestAnimationFrame(tick);
    }
    layout(); place();
    if (!REDUCED) requestAnimationFrame(tick);
    const SPIRAL: SpiralApi = {
      hold() { wrap.classList.add("hold"); },
      show() { wrap.classList.remove("hold", "born"); },
      burst(ox?: number, oy?: number) {
        const c = wrap.getBoundingClientRect(), Z = parseFloat(document.documentElement.style.zoom) || 1;
        if (ox == null || oy == null) { ox = c.left + c.width / 2; oy = c.top + c.height / 2; }
        nodes.forEach((n, i) => {
          const r = n.getBoundingClientRect();
          n.style.setProperty("--dx", ((ox! - (r.left + r.width / 2)) / Z).toFixed(1) + "px");
          n.style.setProperty("--dy", ((oy! - (r.top + r.height / 2)) / Z).toFixed(1) + "px");
          n.style.setProperty("--d", (i * 0.05).toFixed(2) + "s");
        });
        wrap.classList.remove("hold"); wrap.classList.add("born");
        setTimeout(() => wrap.classList.remove("born"), 2000);
        userAt = performance.now() + 2500;
      },
      el: wrap,
    };
    on(window, "resize", () => { layout(); place(); });
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
      io.observe(wrap); cleanups.push(() => io.disconnect());
    }
    wrap.addEventListener("mouseenter", () => { paused = true; });
    wrap.addEventListener("mouseleave", () => { paused = false; userAt = performance.now(); });
    wrap.querySelectorAll<HTMLElement>("[data-i]").forEach((b) => {
      const i = +b.getAttribute("data-i")!;
      b.addEventListener("click", () => select(i, true));
      b.addEventListener("mouseenter", () => select(i, true));
      b.addEventListener("focus", () => select(i, true));
    });

    /* ---------- stars and golden dust behind the spiral ---------- */
    const dots = (n: number, fn: (k: number) => string) => { let h = ""; for (let k = 0; k < n; k++) h += fn(k); return h; };
    const stars = (n: number) => dots(n, () =>
      '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 100).toFixed(1) + "%;--z:" +
      (1 + Math.random() * 2).toFixed(1) + "px;--tw:" + (Math.random() * 3).toFixed(2) + 's"></i>');
    const st = document.createElement("div"); st.className = "hero-stars"; st.setAttribute("aria-hidden", "true");
    st.innerHTML = stars(60); wrap.insertBefore(st, wrap.firstChild);
    const dust = document.createElement("div"); dust.className = "hero-dust"; dust.setAttribute("aria-hidden", "true");
    dust.innerHTML = dots(46, (k) => {
      const spark = k % 6 === 0, z = spark ? 9 + Math.random() * 8 : 2 + Math.random() * 3.5;
      return '<i class="' + (spark ? "spk" : "mote") + '" style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 100).toFixed(1) +
        "%;--z:" + z.toFixed(1) + "px;--tw:" + (Math.random() * 4).toFixed(2) + "s;--fl:" + (14 + Math.random() * 16).toFixed(1) + 's"></i>';
    });
    wrap.insertBefore(dust, wrap.firstChild);

    /* ---------- intro: a bubble in space swells, bursts, and the page appears ---------- */
    (function intro() {
      const hero = document.querySelector(".hero") as HTMLElement | null;
      if (!hero) return;
      // plays on every load and refresh; skipped when arriving from another page of this site
      const w = window as any;
      const navEntry = (performance.getEntriesByType && (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming)) || ({} as any);
      let fromSite = !!w.__siteNavigated;
      try { fromSite = fromSite || (!!document.referrer && new URL(document.referrer).origin === location.origin && navEntry.type !== "reload"); } catch {}
      if (REDUCED || fromSite || (location.hash && location.hash !== "#top")) return;

      const vmin = Math.min(innerWidth, innerHeight), COLORS = ["#D9A066", "#F6C88E", "#F1E6D8", "#B87333"];
      const sparks = dots(64, (k) => {
        const a = Math.random() * Math.PI * 2, d = vmin * (0.15 + Math.random() * 0.45), sz = 3 + Math.random() * 8;
        return '<i style="--tx:' + (Math.cos(a) * d).toFixed(1) + "px;--ty:" + (Math.sin(a) * d).toFixed(1) + "px;--s:" + sz.toFixed(1) +
          "px;--sd:" + (Math.random() * 0.1).toFixed(3) + "s;background:" + COLORS[k % 4] + '"></i>';
      });
      const ov = document.createElement("div");
      ov.className = "bb";
      ov.innerHTML = '<div class="bb-stars" aria-hidden="true">' + stars(140) + '</div><div class="bb-haze" aria-hidden="true"></div>' +
        '<div class="bb-ball" aria-hidden="true"><b>' + esc(D.center.title) + "</b><small>" + esc(D.center.sub) + "</small></div>" +
        '<div class="bb-flash" aria-hidden="true"></div><div class="bb-wave" aria-hidden="true"></div><div class="bb-sparks" aria-hidden="true">' + sparks + "</div>" +
        '<button class="bb-skip" type="button">Skip intro</button>';
      document.body.appendChild(ov);
      hero.classList.add("bb-hold"); SPIRAL.hold();
      document.documentElement.classList.add("bb-lock");
      window.scrollTo(0, 0);
      const KEYS: Record<string, 1> = { ArrowDown: 1, ArrowUp: 1, PageDown: 1, PageUp: 1, Home: 1, End: 1, " ": 1 };
      const hold = (e: Event) => e.preventDefault();
      const holdKey = (e: KeyboardEvent) => { if (KEYS[e.key]) e.preventDefault(); };
      const pin = () => { if (window.scrollY) window.scrollTo(0, 0); };
      window.addEventListener("wheel", hold, { passive: false });
      window.addEventListener("touchmove", hold, { passive: false });
      window.addEventListener("keydown", holdKey);
      window.addEventListener("scroll", pin);
      function release() {
        window.removeEventListener("wheel", hold); window.removeEventListener("touchmove", hold);
        window.removeEventListener("keydown", holdKey); window.removeEventListener("scroll", pin);
        document.documentElement.classList.remove("bb-lock");
      }
      const timers: ReturnType<typeof setTimeout>[] = [];
      let done = false, waiting: IntersectionObserver | null = null;
      const later = (ms: number, fn: () => void) => { timers.push(setTimeout(fn, ms)); };
      function orbitWhenSeen() {
        const r = SPIRAL.el.getBoundingClientRect();
        if (r.top < innerHeight * 0.75 && r.bottom > 0) { SPIRAL.burst(innerWidth / 2, innerHeight / 2); return; }
        if ("IntersectionObserver" in window) {
          waiting = new IntersectionObserver((e) => { if (e[0].isIntersecting) { waiting!.disconnect(); waiting = null; SPIRAL.burst(); } }, { threshold: 0.45 });
          waiting.observe(SPIRAL.el);
        } else SPIRAL.show();
      }
      function onKey(e: KeyboardEvent) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish(); }
      function finish() {
        if (done) return; done = true;
        timers.forEach(clearTimeout);
        if (waiting) { waiting.disconnect(); waiting = null; }
        hero!.classList.remove("bb-hold", "bb-in"); SPIRAL.show();
        release();
        ov.remove(); document.removeEventListener("keydown", onKey);
      }
      ov.addEventListener("click", finish);
      document.addEventListener("keydown", onKey);
      cleanups.push(finish);
      requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add("go")));
      later(2700, () => ov.classList.add("boom"));
      later(2850, () => { hero.classList.remove("bb-hold"); hero.classList.add("bb-in"); window.scrollTo(0, 0); orbitWhenSeen(); });
      later(3000, () => ov.classList.add("fade"));
      later(3700, () => { window.scrollTo(0, 0); release(); });
      later(4700, () => { done = true; ov.remove(); hero.classList.remove("bb-in"); release(); document.removeEventListener("keydown", onKey); });
    })();
    (window as any).__siteNavigated = true;

    return () => { cleanups.forEach((f) => f()); el.innerHTML = ""; };
  }, []);

  return <div className="spiral-wrap" id="spiral" ref={host} />;
}

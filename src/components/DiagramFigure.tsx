"use client";
/* Workflow diagram (SVG flow or before/after compare) with an optional Play/Replay walkthrough. */
import { useEffect, useId, useRef } from "react";
import type { Diagram, Step } from "@/content/types";
import { esc, reducedMotion, sleep } from "@/lib/util";

function Flow({ d, onNodeTab }: { d: Diagram; onNodeTab?: (tab: string) => void }) {
  const mid = "ah" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const cols = d.columns!.length, nodes = d.nodes!, edges = d.edges || [];
  let rows = 0;
  nodes.forEach((n) => { rows = Math.max(rows, n.row + 1); });
  const W = 1000, pad = 4, nw = 200, nh = 60, top = 44, rowH = 92;
  const H = top + (rows - 1) * rowH + nh + 8;
  const step = cols > 1 ? (W - pad * 2 - nw) / (cols - 1) : 0;
  const pos: Record<string, { x: number; y: number; n: (typeof nodes)[number] }> = {};
  nodes.forEach((n) => { pos[n.id] = { x: pad + n.col * step, y: top + n.row * rowH, n }; });

  const paths = edges.map((e) => {
    const a = pos[e[0]], b = pos[e[1]];
    if (!a || !b) return null;
    let p: string;
    if (b.n.col > a.n.col) {
      const sx = a.x + nw, sy = a.y + nh / 2, ex = b.x - 2, ey = b.y + nh / 2, mx = (sx + ex) / 2;
      p = sy === ey ? `M${sx},${sy} L${ex},${ey}` : `M${sx},${sy} C${mx},${sy} ${mx},${ey} ${ex},${ey}`;
    } else if (b.n.col === a.n.col) {
      // a pair of arrows going both ways (a loop) is drawn side by side
      const back = edges.some((f) => f[0] === e[1] && f[1] === e[0]);
      const cx = a.x + nw / 2 + (back ? (b.n.row > a.n.row ? -22 : 22) : 0);
      p = b.n.row > a.n.row ? `M${cx},${a.y + nh} L${cx},${b.y - 2}` : `M${cx},${a.y} L${cx},${b.y + nh + 2}`;
    } else {
      const bx = b.x + nw / 2, by = b.n.row < a.n.row ? b.y + nh + 2 : b.y - 2;
      p = `M${a.x},${a.y + nh / 2} H${bx} V${by}`;
    }
    return <path key={e[0] + ">" + e[1]} className="dg-edge" data-e={e[0] + ">" + e[1]} d={p} markerEnd={`url(#${mid})`} />;
  });

  return (
    <div className="figure-scroll">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={d.caption}>
        <defs>
          <marker id={mid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path className="dg-arrow" d="M0,1 L9,5 L0,9 z" /></marker>
        </defs>
        {d.columns!.map((c, i) => {
          const x = pad + i * step;
          return (
            <g key={i}>
              <text className="dg-col" x={x} y="14">{c}</text>
              <line className="dg-lane" x1={x} y1="24" x2={x + nw} y2="24" />
            </g>
          );
        })}
        {paths}
        {nodes.map((n) => {
          const q = pos[n.id];
          const go = n.tab && onNodeTab ? () => onNodeTab(n.tab!) : undefined;
          return (
            <g key={n.id} className={"dg-node " + (n.tone || "")} data-id={n.id} transform={`translate(${q.x},${q.y})`}
              {...(go ? { role: "button", tabIndex: 0, style: { cursor: "pointer" }, "aria-label": "Show " + n.label, onClick: go,
                onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } } } : {})}>
              <rect width={nw} height={nh} rx="5" />
              <text className="dg-label" x="14" y={n.sub ? 25 : 35}>{n.label}</text>
              {n.sub && <text className="dg-sub" x="14" y="44">{n.sub}</text>}
            </g>
          );
        })}
        <circle className="dg-dot" r="6" cx="-20" cy="-20" opacity="0" />
      </svg>
    </div>
  );
}

function Compare({ d }: { d: Diagram }) {
  const col = (c: { title: string; items: string[] }, cls: string) => (
    <div className={"compare-col " + cls}><h3>{c.title}</h3><ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
  );
  return (
    <div className="compare">
      {col(d.before!, "before")}
      <div className="compare-arrow" aria-hidden="true">→</div>
      {col(d.after!, "after")}
    </div>
  );
}

export default function DiagramFigure({ d, steps, active = false, onNodeTab }: { d?: Diagram; steps?: Step[] | null; active?: boolean; onNodeTab?: (tab: string) => void }) {
  const fig = useRef<HTMLElement>(null);
  const run = useRef<object | null>(null);
  const autoplayed = useRef(false);
  const hasPlay = !!(d && steps && steps.length && d.type !== "compare");

  // light each step in turn and move a dot along the connecting lines
  async function play() {
    const f = fig.current;
    if (!f || !steps || !steps.length) return;
    const REDUCED = reducedMotion();
    const token = {}; run.current = token;
    const svg = f.querySelector("svg")!, dot = f.querySelector(".dg-dot") as SVGCircleElement, cap = f.querySelector(".play-caption"), lbl = f.querySelector(".play-btn span");
    svg.querySelectorAll(".lit").forEach((e) => e.classList.remove("lit"));
    if (lbl) lbl.textContent = "Replay";
    const node = (id: string) => svg.querySelector(`[data-id="${id}"]`);
    const edge = (a: string, b: string) => svg.querySelector(`[data-e="${a}>${b}"]`) as SVGPathElement | null;
    const along = (path: SVGPathElement, ms: number) => new Promise<void>((res) => {
      const len = path.getTotalLength(); let t0: number | null = null;
      dot.setAttribute("opacity", "1");
      const step = (ts: number) => {
        if (run.current !== token) return res();
        if (!t0) t0 = ts;
        const k = Math.min((ts - t0) / ms, 1), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const pt = path.getPointAtLength(len * e);
        dot.setAttribute("cx", String(pt.x)); dot.setAttribute("cy", String(pt.y));
        if (k < 1) requestAnimationFrame(step); else res();
      };
      requestAnimationFrame(step);
    });
    for (let i = 0; i < steps.length; i++) {
      if (run.current !== token) return;
      const id = steps[i][0], prev = i ? steps[i - 1][0] : null, e = prev && edge(prev, id);
      if (e && !REDUCED) { e.classList.add("lit"); await along(e, 700); }
      else if (e) e.classList.add("lit");
      const n = node(id); if (n) n.classList.add("lit");
      if (cap) cap.innerHTML = "<b>" + (i + 1) + "/" + steps.length + "</b> &nbsp;" + esc(steps[i][1]);
      await sleep(REDUCED ? 0 : 1100);
    }
    dot.setAttribute("opacity", "0");
  }

  // plays once by itself the first time the diagram is shown
  useEffect(() => {
    if (!active || !hasPlay || autoplayed.current || reducedMotion()) return;
    autoplayed.current = true;
    const t = setTimeout(play, 510);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, hasPlay]);
  useEffect(() => () => { run.current = null; }, []);

  if (!d) return null;
  return (
    <figure className="figure" ref={fig}>
      {d.type === "compare" ? <Compare d={d} /> : <Flow d={d} onNodeTab={onNodeTab} />}
      {hasPlay && (
        <div className="play-bar">
          <button className="play-btn" type="button" onClick={play}>
            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path fill="currentColor" d="M0 0l10 6-10 6z" /></svg><span>Play</span>
          </button>
          <span className="play-caption" aria-live="polite">Press play to watch it run.</span>
        </div>
      )}
      <figcaption>{d.caption}</figcaption>
    </figure>
  );
}

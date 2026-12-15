"use client";
/* Case studies: one accordion per project. Projects with tabs show a system map and
   tabbed panels; the others show results, a diagram and the full story. */
import { useCallback, useEffect, useState } from "react";
import { SITE } from "@/content/site";
import type { Project, Stat, Tab } from "@/content/types";
import { reducedMotion } from "@/lib/util";
import KindBadge from "./KindBadge";
import DiagramFigure from "./DiagramFigure";
import Demo from "./Demos";

function StatStrip({ items }: { items: Stat[] }) {
  return (
    <div className="stat-strip">
      {items.map((r, i) => (
        <div key={i}><div className="v">{r.v ?? r.value}</div><div className="l">{r.l ?? r.label}</div></div>
      ))}
    </div>
  );
}

function TabPanel({ t, active }: { t: Tab; active: boolean }) {
  return (
    <div className="tab-panel" role="tabpanel" id={"panel-" + t.id} aria-labelledby={"tab-" + t.id} hidden={!active}>
      <p className="tab-lede">{t.lede}</p>
      <StatStrip items={t.stats} />
      <DiagramFigure d={t.diagram} steps={t.steps} active={active} />
      {t.demo && <Demo name={t.demo} active={active} />}
      {t.tools && (
        <div className="tools-used"><span>Tools used</span><ul className="stack-chips">{t.tools.map((x) => <li key={x}>{x}</li>)}</ul></div>
      )}
      {t.fixes && (
        <div className="fixes">
          <div className="fx-head"><span>Challenge</span><span>Solution</span></div>
          {t.fixes.map((f, i) => <div className="fx" key={i}><p>{f[0]}</p><p>{f[1]}</p></div>)}
        </div>
      )}
      {t.points && (
        <ul className={"points" + (t.fixes ? " mt-7" : "")}>
          {t.points.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: x }} />)}
        </ul>
      )}
    </div>
  );
}

function TabsBody({ p, open, tab, setTab }: { p: Project; open: boolean; tab: string; setTab: (id: string, scroll?: boolean) => void }) {
  const tabs = p.tabs!;
  return (
    <>
      {p.lead && <p className="cs-lead">{p.lead}</p>}
      {p.lead && p.results && <StatStrip items={p.results} />}
      <div className="sysmap-wrap">
        <DiagramFigure d={p.sysmap} steps={p.steps || null} active={open} onNodeTab={(id) => setTab(id, true)} />
      </div>
      <div className="tabs" role="tablist" aria-label="Parts of this project">
        {tabs.map((t, i) => (
          <button key={t.id} className="tab" role="tab" type="button" id={"tab-" + t.id} aria-controls={"panel-" + t.id} aria-selected={t.id === tab}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              const n = tabs[(i + d + tabs.length) % tabs.length];
              setTab(n.id);
              document.getElementById("tab-" + n.id)?.focus();
            }}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => <TabPanel key={t.id} t={t} active={open && t.id === tab} />)}
      {p.reflection && <p className="reflection mt-12">{p.reflection}</p>}
    </>
  );
}

function SimpleBody({ p, open }: { p: Project; open: boolean }) {
  const solution = (p.solution || []).slice(0, 4);
  return (
    <>
      <StatStrip items={p.results} />
      <DiagramFigure d={p.diagram} steps={p.steps} active={open} />
      <div className="pss">
        <div><h4>The problem</h4><p>{p.problem}</p></div>
        <div><h4>What I did</h4><ul>{solution.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
        <div><h4>The result</h4><ul>{p.results.map((r, i) => <li key={i}><b>{r.value}</b> {r.label}</li>)}</ul></div>
      </div>
      <div className="role-line"><KindBadge kind={p.kind} /><ul className="stack-chips">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul></div>
      <details className="more">
        <summary>Read the full story</summary>
        <div className="more-body">
          <div><h5>Context</h5><p>{p.overview}</p></div>
          <div><h5>My role</h5><p>{p.role}</p></div>
          <div><h5>Challenges</h5>{(p.challenges || []).map((c, i) => <p key={i}><b>{c.title}.</b> {c.text}</p>)}</div>
          <div><h5>How it was delivered</h5>{(p.implementation || []).map((s, i) => <p key={i}>{i + 1}. <b>{s.step}.</b> {s.text}</p>)}</div>
          {p.reflection && <div><h5>Looking back</h5><p>{p.reflection}</p></div>}
        </div>
      </details>
    </>
  );
}

export default function CaseStudies() {
  const projects = SITE.projects;
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [tabs, setTabs] = useState<Record<string, string>>(() =>
    Object.fromEntries(projects.filter((p) => p.tabs).map((p) => [p.slug, p.tabs![0].id])));

  const setTab = useCallback((slug: string, id: string, scroll = false) => {
    setTabs((t) => ({ ...t, [slug]: id }));
    if (scroll) {
      const tb = document.getElementById(slug)?.querySelector(".tabs");
      tb?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    }
  }, []);

  // open the project named in the address (#slug or #slug~tab), otherwise the first one
  useEffect(() => {
    (window as any).__siteNavigated = true;
    function fromHash() {
      const parts = decodeURIComponent(location.hash.slice(1)).split("~"), id = parts[0];
      const p = id && projects.find((x) => x.slug === id);
      if (!p) return false;
      setOpen((o) => ({ ...o, [p.slug]: true }));
      if (parts[1] && p.tabs?.some((t) => t.id === parts[1])) setTabs((t) => ({ ...t, [p.slug]: parts[1] }));
      setTimeout(() => document.getElementById(p.slug)?.scrollIntoView({ behavior: "auto", block: "start" }), 80);
      return true;
    }
    if (!fromHash()) setOpen({ [projects[0].slug]: true });
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [projects]);

  const anyClosed = projects.some((p) => !open[p.slug]);
  function toggle(slug: string) {
    const willOpen = !open[slug];
    setOpen((o) => ({ ...o, [slug]: willOpen }));
    if (willOpen) try { history.replaceState(null, "", "#" + slug); } catch {}
  }

  const groups = [
    { kind: "built", title: "Systems built", note: "Requirements, design, build, testing and documentation." },
    { kind: "managed", title: "Projects managed", note: "Scope, priorities, client communication and delivery, with engineering teams building the software." },
  ];

  return (
    <>
      <section className="hero cs-intro">
        <div className="wrap">
          <a className="crumb" href={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/"}><span aria-hidden="true">←</span> Home</a>
          <h1>Case studies</h1>
          <p>Open any project to watch its workflow run and try the logic yourself. Client details are anonymized, and diagrams are recreated with made-up example data.</p>
          <div className="cs-tools">
            <div className="legend m-0">{Object.keys(SITE.roleKinds).map((k) => <KindBadge key={k} kind={k} />)}</div>
            <button className="text-btn" type="button"
              onClick={() => setOpen(Object.fromEntries(projects.map((p) => [p.slug, anyClosed])))}>
              {anyClosed ? "Expand all" : "Collapse all"}
            </button>
          </div>
        </div>
      </section>
      <div>
        {groups.map((g) => (
          <section className="group" key={g.kind}>
            <div className="wrap">
              <div className="group-head"><h2>{g.title}</h2><p>{g.note}</p></div>
              {projects.filter((p) => p.kind === g.kind).map((p) => {
                const isOpen = !!open[p.slug];
                return (
                  <div className={"acc" + (isOpen ? " open" : "")} id={p.slug} key={p.slug} style={{ ["--c" as string]: p.accent }}>
                    <button className="acc-head" type="button" aria-expanded={isOpen} aria-controls={"body-" + p.slug} onClick={() => toggle(p.slug)}>
                      <span>
                        <span className="acc-title">{p.title}</span>
                        <span className="acc-hook">{p.hook || p.subtitle}</span>
                        <span className="acc-tags"><KindBadge kind={p.kind} /><span className="mono muted">{p.client} · {p.period}</span></span>
                      </span>
                      <span className="acc-metric"><span className="v">{p.metric ? p.metric.v : ""}</span><span className="l">{p.metric ? p.metric.l : ""}</span></span>
                      <span className="acc-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" /></svg></span>
                    </button>
                    <div className="acc-body" id={"body-" + p.slug} role="region">
                      <div className="acc-inner"><div className="acc-content">
                        {p.tabs
                          ? <TabsBody p={p} open={isOpen} tab={tabs[p.slug]} setTab={(id, scroll) => setTab(p.slug, id, scroll)} />
                          : <SimpleBody p={p} open={isOpen} />}
                      </div></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

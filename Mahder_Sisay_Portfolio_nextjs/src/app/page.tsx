import Link from "next/link";
import { SITE } from "@/content/site";
import { bold, caseHref, projectBySlug, rich } from "@/lib/util";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Contact from "@/components/Contact";
import KindBadge from "@/components/KindBadge";
import HeroSpiral from "@/components/HeroSpiral";

export default function Home() {
  const P = SITE.person, H = SITE.hero, A = SITE.about;
  return (
    <>
      <SiteHeader home />
      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="hero" id="top">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-text">
                <p className="eyebrow">{H.eyebrow}</p>
                <h1 dangerouslySetInnerHTML={{ __html: rich(H.headline) }} />
                <div className="hero-lede">
                  {H.lede.map((t, i) => <p key={i} dangerouslySetInnerHTML={{ __html: bold(t) }} />)}
                </div>
                <div className="hero-actions">
                  <Link className="btn btn-primary" href="/case-studies/">See the case studies <span className="arrow" aria-hidden="true">→</span></Link>
                  <a className="btn btn-ghost" href="#contact">Get in touch</a>
                </div>
                <div className="hero-meta">
                  <span><span className="status-dot" aria-hidden="true" />{P.status}</span>
                  <span>{P.location}</span>
                </div>
              </div>
              <HeroSpiral />
            </div>
            <div className="facts">
              {H.facts.map((f, i) => (
                <div className="fact" key={i}><div className="fact-value">{f.value}</div><div className="fact-label">{f.label}</div></div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- selected work ---------- */}
        <section id="work">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 className="section-title">Six case studies, two kinds of work.</h2>
              </div>
              <p>Some are systems I designed and built. Others are software projects I managed while engineering teams wrote the code. Each card says which.</p>
            </div>
            <ul className="work-grid">
              {SITE.projects.map((p, i) => (
                <li className="wcard reveal" key={p.slug}>
                  <Link href={caseHref(p.slug)} style={{ ["--c" as string]: p.accent }}>
                    <span className="wc-top"><span className="work-num">{String(i + 1).padStart(2, "0")}</span><KindBadge kind={p.kind} /></span>
                    <span className="wc-title">{p.title}</span>
                    <span className="wc-sub">{p.subtitle}</span>
                    <span className="wc-meta">{p.client} · {p.period}<span className="work-go" aria-hidden="true">→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="work-foot">
              <div className="legend">{Object.keys(SITE.roleKinds).map((k) => <KindBadge key={k} kind={k} />)}</div>
              <Link className="btn btn-primary" href="/case-studies/">Open all case studies <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        {/* ---------- about + expertise ---------- */}
        <section id="about">
          <div className="wrap">
            <div className="about-split">
              <div>
                <p className="eyebrow">About</p>
                <h2 className="section-title">{A.heading}</h2>
                <div className="about-copy">
                  {A.paragraphs.map((t, i) => <p key={i} dangerouslySetInnerHTML={{ __html: bold(t) }} />)}
                </div>
              </div>
              <div id="expertise">
                <p className="eyebrow">Expertise</p>
                <h3 className="split-title">What I bring to a project.</h3>
                <div className="expertise-mini">
                  {SITE.expertise.map((e) => <div className="xm" key={e.title}><h4>{e.title}</h4><p>{e.text}</p></div>)}
                </div>
              </div>
            </div>
            <ul className="details-strip">
              {A.details.map((d) => <li key={d.label}><span className="k">{d.label}</span><span>{d.value}</span></li>)}
            </ul>
          </div>
        </section>

        {/* ---------- experience ---------- */}
        <section id="experience">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Experience</p>
                <h2 className="section-title">Where the work happened.</h2>
              </div>
              <p>Some roles overlap: my automation work for U.S. clients is part-time and remote, and ran alongside full-time project management.</p>
            </div>
            <ol className="tl-list">
              {SITE.experience.map((x) => {
                const links = (x.links || []).map((s) => projectBySlug(s)).filter(Boolean);
                return (
                  <li className="tlr reveal" key={x.role + x.org}>
                    <details>
                      <summary>
                        <span className="tl-period">{x.period}</span>
                        <span className="tlr-main"><span className="tl-role">{x.role}</span><span className="tl-org">{x.org} · <span className="tl-place">{x.place}</span></span></span>
                        <span className="tlr-more" aria-hidden="true">More</span>
                      </summary>
                      <div className="tlr-body">
                        <p className="tl-story">{x.story}</p>
                        {links.length > 0 && (
                          <div className="tl-links">{links.map((p) => <Link key={p!.slug} href={caseHref(p!.slug)}>{p!.title} →</Link>)}</div>
                        )}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------- tools + services ---------- */}
        <section id="services">
          <div className="wrap">
            <div className="ts-split">
              <div id="stack">
                <p className="eyebrow">Technology</p>
                <h2 className="section-title">Tools I&apos;ve used on real projects.</h2>
                <div className="stack-mini">
                  {SITE.stack.map((g) => (
                    <div className="sm" key={g.group}><h4>{g.group}</h4><ul className="stack-chips">{g.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
                  ))}
                </div>
                <p className="stack-note">&quot;Software projects managed&quot; are technologies on projects I managed; engineering teams did the implementation.</p>
              </div>
              <div>
                <p className="eyebrow">Consulting</p>
                <h2 className="section-title">Ways I can help.</h2>
                <div className="svc-list">
                  {SITE.services.map((s) => (
                    <div className="svm" key={s.title}><h4>{s.title}</h4><p>{s.text}</p><span className="fit">Good fit for: {s.fit}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

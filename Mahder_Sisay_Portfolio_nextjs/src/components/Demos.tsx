"use client";
/* The small interactive demos inside the nonprofit case study. */
import { useEffect, useRef, useState } from "react";
import { money, reducedMotion, sleep } from "@/lib/util";

function Ctrl({ id, label, min, max, step, value, onChange, out }: { id: string; label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; out: string }) {
  return (
    <div className="ctrl">
      <label htmlFor={id}>{label}</label>
      <input type="range" id={id} min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
      <output htmlFor={id} id={id + "-o"}>{out}</output>
    </div>
  );
}

/* ---------- matching thermometer ---------- */
function Matching() {
  const [g, setG] = useState(18000), [p, setP] = useState(15000), [b, setB] = useState(4500);
  const goal = 60000;
  const m = Math.min(g, p), raised = g + m + b, left = p - m, scale = Math.max(goal, raised);
  const explain = p === 0 ? "No pool: every gift counts once."
    : left > 0 ? `Every general-fund gift is doubled. ${money(left)} of the pool is left, so the pool panel stays on the page.`
    : `Pool used up: the extra ${money(g - p)} counts once, and the pool panel hides itself.`;
  return (
    <>
      <div className="demo-head"><h4>Try the matching</h4><span className="demo-note">Example numbers, same rules as the live campaign</span></div>
      <Ctrl id="gf" label="General fund gifts" min={0} max={40000} step={500} value={g} onChange={setG} out={money(g)} />
      <Ctrl id="pl" label="Matching pool" min={0} max={30000} step={500} value={p} onChange={setP} out={money(p)} />
      <Ctrl id="bd" label="Board member pages" min={0} max={15000} step={250} value={b} onChange={setB} out={money(b)} />
      <div className="therm">
        <div className="therm-bar" aria-hidden="true">
          <span className="seg-gift" style={{ width: (g / scale) * 100 + "%" }} />
          <span className="seg-match" style={{ width: (m / scale) * 100 + "%" }} />
          <span className="seg-board" style={{ width: (b / scale) * 100 + "%" }} />
        </div>
        <div className="therm-legend"><span><i className="seg-gift" />Gifts</span><span><i className="seg-match" />Match</span><span><i className="seg-board" />Board pages (not matched)</span><span>Goal $60,000</span></div>
      </div>
      <div className="readout">
        <div className="hi"><div className="v">{money(raised)}</div><div className="l">Raised (shown on site)</div></div>
        <div><div className="v">{money(m)}</div><div className="l">Match applied</div></div>
        <div><div className="v">{money(left)}</div><div className="l">Pool still available</div></div>
        <div><div className="v">{Math.min(Math.round((raised / goal) * 100), 100)}%</div><div className="l">Of goal</div></div>
      </div>
      <p className="explain" aria-live="polite">{explain}</p>
    </>
  );
}

/* ---------- donor tiers ---------- */
const BANDS: Record<string, [number, string, string][]> = {
  Individual: [[15000, "Tier 1 — Investment", "$15,000+"], [1000, "Tier 2 — Mid", "$1,000–14,999"], [250, "Tier 3 — Entry", "$250–999"], [1, "Tier 4 — Emerging", "$1–249"]],
  Corporate: [[25000, "Tier 1 — Investment", "$25,000+"], [5000, "Tier 2 — Mid", "$5,000–24,999"], [1, "Tier 3 — Entry", "$1–4,999"]],
  Foundation: [[25000, "Tier 1 — Investment", "$25,000+"], [5000, "Tier 2 — Mid", "$5,000–24,999"], [1, "Tier 3 — Entry", "$1–4,999"]],
};
function Tiers() {
  const [type, setType] = useState("Individual"), [amt, setAmt] = useState(1200), [mo, setMo] = useState(9);
  const b = BANDS[type];
  let hit: number | null = null;
  for (let i = 0; i < b.length; i++) if (amt >= b[i][0]) { hit = i; break; }
  return (
    <>
      <div className="demo-head"><h4>Try the tier formula</h4><span className="demo-note">Same thresholds as the live formulas</span></div>
      <div className="seg" role="group" aria-label="Donor type">
        {Object.keys(BANDS).map((k) => <button key={k} type="button" aria-pressed={k === type} onClick={() => setType(k)}>{k}</button>)}
      </div>
      <Ctrl id="amt" label="Giving this year" min={0} max={40000} step={50} value={amt} onChange={setAmt} out={money(amt)} />
      <div className="tier-out" aria-live="polite">{hit === null ? <>No tier <small>new donors stay blank, not Tier 4</small></> : b[hit][1]}</div>
      <div className="ladder">{b.map((r, i) => <div key={r[1]} className={"rung" + (i === hit ? " on" : "")}><b>{r[1]}</b><span>{r[2]}</span></div>)}</div>
      <div className="mt-7 border-t border-rule pt-5">
        <div className="demo-head"><h4>Active or Lapsed?</h4><span className="demo-note">The category rule</span></div>
        <Ctrl id="mo" label="Months since last gift" min={0} max={48} step={1} value={mo} onChange={setMo} out={mo + (mo === 1 ? " month" : " months")} />
        <div className="mt-2.5"><span className={"status-pill " + (mo < 24 ? "active" : "lapsed")}>{mo < 24 ? "Active Donor" : "Lapsed Donor"}</span></div>
      </div>
    </>
  );
}

/* ---------- AI intake assistant ---------- */
const SAMPLES = [
  { btn: "Book a meeting", from: "voice note · 0:12", text: "Set up a call with Jordan Ellis from Northside Bank next Tuesday at 2pm about the spring sponsorship.",
    recs: [["Calendar invite", [["With", "Jordan Ellis"], ["When", "Tue · 2:00 pm"], ["About", "Spring sponsorship"]]], ["Reminder task", [["Task", "Write meeting follow-up"], ["Due", "Tue · after the call"]]]] },
  { btn: "Someone new", from: "email · from phone", text: "Met Priya Shah at the education summit. She's VP of Community at Lakeview Health and wants to volunteer.",
    recs: [["New person", [["Name", "Priya Shah"], ["Title", "VP of Community"], ["Company", "Lakeview Health (linked)"], ["Interest", "Volunteering"]]], ["Action", [["Type", "Met at event"], ["Note", "Education summit"]]]] },
  { btn: "Reminder", from: "email", text: "Remind me on Friday to send the board the Q3 grant report.",
    recs: [["Reminder task", [["Task", "Send Q3 grant report to the board"], ["Due", "Friday"]]]] },
] as { btn: string; from: string; text: string; recs: [string, [string, string][]][] }[];

function Agent({ active }: { active: boolean }) {
  const [sel, setSel] = useState(0);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(false);
  const [phase, setPhase] = useState<"wait" | "busy" | "done">("wait");
  const run = useRef(0);
  const started = useRef(false);

  async function show(i: number) {
    const my = ++run.current, s = SAMPLES[i];
    setSel(i); setTyped(""); setPhase("wait");
    if (reducedMotion()) setTyped(s.text);
    else {
      setTyping(true);
      for (let k = 0; k <= s.text.length; k += 2) { if (my !== run.current) return; setTyped(s.text.slice(0, k)); await sleep(18); }
    }
    if (my !== run.current) return;
    setTyping(false); setTyped(s.text); setPhase("busy");
    await sleep(reducedMotion() ? 0 : 900);
    if (my !== run.current) return;
    setPhase("done");
  }
  useEffect(() => { if (active && !started.current) { started.current = true; show(0); } }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { run.current++; }, []);

  const s = SAMPLES[sel];
  return (
    <>
      <div className="demo-head"><h4>See the agent work</h4><span className="demo-note">Simulated example · names are fictional</span></div>
      <div className="seg" role="group" aria-label="Example note">
        {SAMPLES.map((x, i) => <button key={x.btn} type="button" aria-pressed={i === sel} onClick={() => show(i)}>{x.btn}</button>)}
      </div>
      <div className="agent">
        <div className="note-card"><div className="from">{s.from}</div><p className="txt">{typed}{typing && <span className="caret" />}</p></div>
        <div className="agent-mid" aria-hidden="true"><div className={"spark" + (phase === "busy" ? " busy" : "")}>AI</div></div>
        <div className="rec-card" aria-live="polite">
          {phase === "wait" && <div className="rec-empty">Waiting for a note…</div>}
          {phase === "busy" && <div className="rec-empty">Working out what you meant…</div>}
          {phase === "done" && s.recs.map((r, j) => (
            <div key={sel + "-" + j} className="fade" style={{ animationDelay: j * 180 + "ms", ...(j ? { marginTop: 16 } : {}) }}>
              <span className="kind-tag">{r[0]}</span>
              <dl>{r[1].map((f) => [<dt key={"t" + f[0]}>{f[0]}</dt>, <dd key={"d" + f[0]}>{f[1]}</dd>])}</dl>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function Demo({ name, active }: { name: "matching" | "tiers" | "agent"; active: boolean }) {
  return (
    <div className="demo">
      {name === "matching" && <Matching />}
      {name === "tiers" && <Tiers />}
      {name === "agent" && <Agent active={active} />}
    </div>
  );
}

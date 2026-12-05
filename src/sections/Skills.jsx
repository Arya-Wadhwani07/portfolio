import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import { skillGroups } from "../data/skills";
import { usedIn } from "../lib/skillUsage";
import "./Skills.css";

export default function Skills() {
  const [selected, setSelected] = useState("Python");
  const counts = useMemo(() => {
    const m = new Map();
    skillGroups.forEach((g) => g.items.forEach((s) => m.set(s, usedIn(s).length)));
    return m;
  }, []);
  const uses = useMemo(() => usedIn(selected), [selected]);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">03 / Skills</span>
          <h2 id="skills-title" className="section-title">
            The <span className="serif">toolbox</span>, with receipts.
          </h2>
        </Reveal>
        <p className="skills-hint muted">Pick any skill to see exactly where I've used it.</p>

        <div className="skills-grid">
          <div className="skills-groups">
            {skillGroups.map((g, gi) => (
              <Reveal key={g.group} delay={gi * 60} className="skills-group">
                <h3 className="skills-group-title">{g.group}</h3>
                <ul className="skills-chips">
                  {g.items.map((s) => {
                    const n = counts.get(s);
                    return (
                      <li key={s}>
                        <button
                          type="button"
                          className={`skill ${selected === s ? "is-selected" : ""}`}
                          aria-pressed={selected === s}
                          onClick={() => setSelected(s)}
                        >
                          {s}
                          {n > 0 && (
                            <>
                              <span className="skill-count" aria-hidden="true">
                                {n}
                              </span>
                              <span className="sr-only">(used in {n} {n === 1 ? "place" : "places"})</span>
                            </>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <aside className="receipt sheet" aria-live="polite" aria-label={`Where ${selected} is used`}>
            <div className="receipt-head">
              <span className="eyebrow">Receipt</span>
              <span className="receipt-count">{String(uses.length).padStart(2, "0")} hits</span>
            </div>
            <h3 className="receipt-title" key={selected}>
              {selected}
            </h3>
            {uses.length > 0 ? (
              <ul className="receipt-list">
                {uses.map((u, i) => (
                  <li key={u.title} style={{ "--i": i }}>
                    <span className="receipt-kind">{u.kind}</span>
                    <span className="receipt-name">{u.title}</span>
                    <span className="receipt-sub">{u.sub}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="receipt-empty">Used in coursework and day-to-day work. No showcase project on this page yet.</p>
            )}
            <div className="receipt-foot" aria-hidden="true">
              <span>* * *</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

import { useRef } from "react";
import Emphasis from "../components/Emphasis";
import Reveal from "../components/Reveal";
import useScrollProgress from "../hooks/useScrollProgress";
import { experience } from "../data/experience";
import "./Experience.css";

export default function Experience() {
  const listRef = useRef(null);
  const progress = useScrollProgress(listRef, 0.65);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">02 / Work</span>
          <h2 id="work-title" className="section-title">
            Where I've <span className="serif">built</span>.
          </h2>
        </Reveal>

        <div className="xp-wrap" ref={listRef}>
          <span className="xp-rail" aria-hidden="true">
            <span className="xp-rail-fill" style={{ transform: `scaleY(${progress})` }} />
          </span>
          <ol className="xp">
          {experience.map((e) => (
            <Reveal as="li" key={e.company} className="xp-item">
              <span className="xp-dot" aria-hidden="true" />
              <div className="xp-when">
                <span className="xp-period">{e.period}</span>
                <span className="xp-place">{e.place}</span>
              </div>
              <div className="xp-body">
                <div className="xp-top">
                  <h3 className="xp-role">
                    {e.role} <span className="xp-at">at</span> <span className="xp-company">{e.company}</span>
                  </h3>
                  {e.stamp && <span className="stamp">{e.stamp}</span>}
                </div>
                <p className="xp-summary">{e.summary}</p>
                {e.points.length > 0 && (
                  <ul className="xp-points">
                    {e.points.map((p) => (
                      <li key={p}>
                        <Emphasis text={p} />
                      </li>
                    ))}
                  </ul>
                )}
                {e.lab && (
                  <details className="lab sheet">
                    <summary>
                      <span className="lab-title">Inside the test lab</span>
                      <span className="lab-hint">What I actually broke, and how it recovered</span>
                    </summary>
                    <dl className="lab-grid">
                      {e.lab.map(([label, items]) => (
                        <div key={label} className="lab-row">
                          <dt>{label}</dt>
                          <dd>
                            {items.map((it) => (
                              <span key={it} className="lab-item">
                                {it}
                              </span>
                            ))}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                )}
                <ul className="xp-stack" aria-label="Tools used">
                  {e.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

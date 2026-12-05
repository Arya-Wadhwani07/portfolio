import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Flip, GitHub } from "./Icons";
import "./FlipCard.css";

function Links({ links }) {
  if (!links.live && !links.code) return null;
  return (
    <div className="fc-links">
      {links.live && (
        <a className="text-link" href={links.live} target="_blank" rel="noopener noreferrer">
          Live <ArrowUpRight />
        </a>
      )}
      {links.code && (
        <a className="text-link" href={links.code} target="_blank" rel="noopener noreferrer">
          <GitHub /> Code
        </a>
      )}
    </div>
  );
}

/** Project "flashcard": front = pitch + headline number, back = how it works. */
export default function FlipCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);
  const frontBtn = useRef(null);
  const backBtn = useRef(null);
  const didMount = useRef(false);

  // The face being hidden becomes inert, so move focus to the matching button on the visible face.
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    (flipped ? backBtn : frontBtn).current?.focus({ preventScroll: true });
  }, [flipped]);
  const n = String(index + 1).padStart(2, "0");

  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article className={`fc ${flipped ? "is-flipped" : ""}`} aria-label={project.title} onPointerMove={onPointerMove}>
      <div className="fc-inner">
        <div className="fc-face fc-front sheet" inert={flipped ? true : undefined} aria-hidden={flipped || undefined}>
          <div className="fc-meta">
            <span>P/{n}</span>
            <span>{project.kind}</span>
            <span className="fc-date">{project.date}</span>
          </div>
          <h3 className="fc-title">{project.title}</h3>
          {project.award && <span className="stamp fc-stamp">{project.award}</span>}
          <p className="fc-tagline">{project.tagline}</p>
          <ul className="fc-stack fc-stack-preview" aria-label="Tech stack">
            {project.stack.slice(0, 5).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
            {project.stack.length > 5 && <li className="chip chip-more">+{project.stack.length - 5}</li>}
          </ul>
          <div className="fc-metric">
            <span className="fc-metric-value">{project.metric.value}</span>
            <span className="fc-metric-label">{project.metric.label}</span>
          </div>
          <div className="fc-foot">
            <Links links={project.links} />
            <button ref={frontBtn} type="button" className="fc-flip" onClick={() => setFlipped(true)} aria-label={`How ${project.title} works`}>
              <Flip /> How it works
            </button>
          </div>
        </div>

        <div className="fc-face fc-back sheet" inert={flipped ? undefined : true} aria-hidden={!flipped || undefined}>
          <div className="fc-meta">
            <span>P/{n}</span>
            <span>Under the hood</span>
          </div>
          <h3 className="fc-title fc-title-sm">{project.title}</h3>
          <ol className="fc-how">
            {project.how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
          <ul className="fc-stack" aria-label="Tech stack">
            {project.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
          <div className="fc-foot">
            <Links links={project.links} />
            <button ref={backBtn} type="button" className="fc-flip" onClick={() => setFlipped(false)} aria-label={`Back to ${project.title} summary`}>
              <Flip /> Flip back
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

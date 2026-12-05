import Reveal from "../components/Reveal";
import { awards, leadership } from "../data/highlights";
import "./Highlights.css";

export default function Highlights() {
  return (
    <section id="highlights" className="section highlights" aria-labelledby="highlights-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">05 / Recognition</span>
          <h2 id="highlights-title" className="section-title">
            Wins, and the people I <span className="serif">show up</span> for.
          </h2>
        </Reveal>

        <ul className="awards">
          {awards.map((a, i) => (
            <Reveal as="li" key={a.event} delay={i * 80} className="award">
              <span className="award-n">A/{String(i + 1).padStart(2, "0")}</span>
              <span className="award-title">{a.title}</span>
              <span className="award-event">{a.event}</span>
              <span className="award-detail">{a.detail}</span>
            </Reveal>
          ))}
        </ul>

        <Reveal as="h3" className="lead-title">
          Leadership
        </Reveal>
        <ul className="leads">
          {leadership.map((l, i) => (
            <Reveal as="li" key={l.role + l.org} delay={(i % 2) * 80} className="lead">
              <div className="lead-row">
                <span className="lead-role">{l.role}</span>
                <span className="lead-org">{l.org}</span>
              </div>
              {l.note && <p className="lead-note">{l.note}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

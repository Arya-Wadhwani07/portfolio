import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import { impact } from "../data/profile";
import "./Impact.css";

export default function Impact() {
  return (
    <section className="impact" aria-label="Impact in numbers">
      <div className="container">
        <ul className="impact-grid">
          {impact.map((m, i) => (
            <Reveal as="li" key={m.label} delay={i * 80} className="impact-item">
              <span className="impact-value">
                <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} />
              </span>
              <span className="impact-label">{m.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

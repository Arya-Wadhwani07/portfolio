import { profile } from "../data/profile";
import { ArrowRight, Mail } from "../components/Icons";
import ClusterSim from "./ClusterSim";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-status">
            <span className="hero-pulse" aria-hidden="true" />
            {profile.status}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-name">{profile.name}</span>
            <span className="hero-statement">
              {profile.headline.lead} <span className="serif hero-em">{profile.headline.emphasis}</span>
            </span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              See my work <ArrowRight />
            </a>
            <a href={`mailto:${profile.email}`} className="btn">
              <Mail /> Email me
            </a>
          </div>
          <dl className="hero-facts">
            {profile.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-demo">
          <ClusterSim />
          <p className="hero-demo-cap">
            <span className="hero-demo-arrow" aria-hidden="true">↑</span> {profile.demoCaption}
          </p>
        </div>
      </div>
    </section>
  );
}

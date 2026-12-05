import FlipCard from "../components/FlipCard";
import Reveal from "../components/Reveal";
import { ArrowUpRight, GitHub } from "../components/Icons";
import { featuredProjects, moreProjects } from "../data/projects";
import { profile } from "../data/profile";
import AgentTrace from "./AgentTrace";
import "./Projects.css";

export default function Projects() {
  const [spotlight, ...rest] = featuredProjects;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">02 / Projects</span>
          <h2 id="projects-title" className="section-title">
            Things I've <span className="serif">shipped</span> lately.
          </h2>
        </Reveal>

        <Reveal className="spot sheet">
          <div className="spot-copy">
            <div className="spot-meta">
              <span className="stamp">Spotlight</span>
              <span className="eyebrow">{spotlight.kind} · {spotlight.date}</span>
            </div>
            <h3 className="spot-title">{spotlight.title}</h3>
            <p className="spot-tagline">{spotlight.tagline}</p>
            <dl className="spot-stats">
              {spotlight.stats.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="spot-note muted">{spotlight.statsNote}</p>
            <div className="spot-links">
              <a className="btn btn-primary" href={spotlight.links.live} target="_blank" rel="noopener noreferrer">
                Try it live <ArrowUpRight />
              </a>
              <a className="btn" href={spotlight.links.code} target="_blank" rel="noopener noreferrer">
                <GitHub /> Code
              </a>
            </div>
          </div>
          <AgentTrace />
        </Reveal>

        <div className="pgrid">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90} className="pgrid-item">
              <FlipCard project={p} index={i + 1} />
            </Reveal>
          ))}
          <Reveal delay={180} className="pgrid-item">
            <a className="gh-card" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              <GitHub className="gh-card-icon" />
              <span className="gh-card-title">
                Everything else lives on <span className="serif">GitHub</span>.
              </span>
              <span className="gh-card-cta">
                github.com/Arya-Wadhwani07 <ArrowUpRight />
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal className="more">
          <h3 className="more-head">
            <span className="eyebrow">Also built</span>
          </h3>
          <ul className="more-list">
            {moreProjects.map((m) => (
              <li key={m.title}>
                <div className="more-row">
                  {m.link ? (
                    <a href={m.link} target="_blank" rel="noopener noreferrer" className="more-title">
                      {m.title} <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="more-title">{m.title}</span>
                  )}
                  <span className="more-date">{m.date}</span>
                </div>
                <p>{m.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

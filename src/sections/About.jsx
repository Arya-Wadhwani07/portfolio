import Reveal from "../components/Reveal";
import { about, education, profile } from "../data/profile";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">04 / About</span>
          <h2 id="about-title" className="section-title">
            {about.title.lead} <span className="serif">{about.title.emphasis}</span> {about.title.tail}
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-photo">
            <figure className="photo-frame">
              <img
                src={`${process.env.PUBLIC_URL}/arya_potrait.jpeg`}
                alt="Portrait of Arya Wadhwani"
                width="766"
                height="912"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>fig. 01</span>
                <span>{profile.fullName}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="about-copy">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={p} delay={i * 80} className={i === 0 ? "about-lede" : "about-p"}>
                {p}
              </Reveal>
            ))}

            <Reveal className="now sheet" delay={120}>
              <span className="eyebrow">Right now</span>
              <dl>
                {about.now.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
                <div>
                  <dt>Speaks</dt>
                  <dd>{profile.languages.join(", ")}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 100} className="edu-card">
              <div className="edu-grade">
                <span className="edu-grade-value">{e.grade}</span>
                <span className="edu-grade-unit">{e.gradeUnit}</span>
              </div>
              <div>
                <h3 className="edu-school">{e.school}</h3>
                <p className="edu-degree">{e.degree}</p>
                <p className="edu-when">
                  {e.period} · {e.place}
                </p>
                <ul className="edu-courses">
                  {e.courses.map((c) => (
                    <li key={c} className="chip">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

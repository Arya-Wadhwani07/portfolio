import { useState } from "react";
import Reveal from "../components/Reveal";
import { ArrowUpRight, Check, Copy, Doc, GitHub, LinkedIn, Phone } from "../components/Icons";
import { profile } from "../data/profile";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">06 / Contact</span>
        </Reveal>
        <Reveal as="h2" id="contact-title" className="contact-title">
          {profile.contact.lead} <span className="serif">{profile.contact.emphasis}</span>
        </Reveal>
        <Reveal as="p" delay={80} className="contact-sub">
          {profile.contact.sub}
        </Reveal>

        <Reveal delay={140} className="contact-email-row">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight />
          </a>
          <button type="button" className="btn contact-copy" onClick={copy} aria-label="Copy email address">
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
          </button>
          <span className="sr-only" role="status">
            {copied ? "Email address copied" : ""}
          </span>
        </Reveal>

        <Reveal as="ul" delay={200} className="contact-links">
          <li>
            <a className="btn" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedIn /> LinkedIn
            </a>
          </li>
          <li>
            <a className="btn" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              <GitHub /> GitHub
            </a>
          </li>
          <li>
            <a className="btn" href={profile.links.resume} target="_blank" rel="noopener noreferrer">
              <Doc /> Resume
            </a>
          </li>
          <li>
            <a className="btn" href={profile.phone.href}>
              <Phone /> {profile.phone.display}
            </a>
          </li>
        </Reveal>

        <Reveal as="p" delay={240} className="contact-refs">
          {profile.contact.references}
        </Reveal>
      </div>

      <footer className="container">
        <div className="footer">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <span className="footer-mid">Designed and built by hand. No templates, a little failure injection.</span>
        <span>{profile.location}</span>
        </div>
      </footer>
    </section>
  );
}

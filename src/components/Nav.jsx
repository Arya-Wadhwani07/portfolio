import { useEffect, useState } from "react";
import useScrollProgress from "../hooks/useScrollProgress";
import { Doc, Moon, Search, Sun } from "./Icons";
import { profile } from "../data/profile";
import "./Nav.css";

export const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const IDS = SECTIONS.map((s) => s.id);

export default function Nav({ theme, onToggleTheme, onOpenMenu }) {
  const progress = useScrollProgress();
  const active = useActiveSection(IDS);
  const [scrolled, setScrolled] = useState(false);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner container">
        <a href="#top" className="nav-brand" aria-label={`${profile.name}, back to top`}>
          <span className="nav-mark" aria-hidden="true">
            AW<span className="nav-mark-dot" />
          </span>
          <span className="nav-name">{profile.name}</span>
        </a>

        <nav aria-label="Sections" className="nav-links">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "is-active" : ""} aria-current={active === s.id ? "true" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="nav-cmd" onClick={onOpenMenu} aria-label="Open command menu">
            <Search />
            <span className="nav-cmd-label">Menu</span>
            <kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <button
            type="button"
            className="nav-icon"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <a className="btn btn-primary nav-resume" href={profile.links.resume} target="_blank" rel="noopener noreferrer">
            <Doc /> Resume
          </a>
        </div>
      </div>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}

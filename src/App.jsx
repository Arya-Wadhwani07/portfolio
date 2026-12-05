import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import CommandMenu from "./components/CommandMenu";
import Ticker from "./components/Ticker";
import useTheme from "./hooks/useTheme";
import Hero from "./sections/Hero";
import Impact from "./sections/Impact";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Highlights from "./sections/Highlights";
import Contact from "./sections/Contact";
import { ticker } from "./data/highlights";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggleTheme} onOpenMenu={openMenu} />
      <main id="main">
        <Hero />
        <Ticker items={ticker} />
        <Impact />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Highlights />
        <Contact />
      </main>
      <CommandMenu open={menuOpen} onClose={closeMenu} onToggleTheme={toggleTheme} />
    </>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile";
import { SECTIONS } from "./Nav";
import { ArrowRight, ArrowUpRight, Copy, Moon } from "./Icons";
import "./CommandMenu.css";

/** ⌘K / Ctrl+K palette: jump to a section or run a quick action. Doubles as the mobile menu. */
export default function CommandMenu({ open, onClose, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const lastFocus = useRef(null);

  const actions = useMemo(
    () => [
      ...SECTIONS.map((s) => ({
        id: `go-${s.id}`,
        group: "Go to",
        label: s.label,
        icon: ArrowRight,
        run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      {
        id: "break",
        group: "Go to",
        label: "Break the cluster",
        hint: "hero demo",
        icon: ArrowRight,
        run: () => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setToast("Email copied");
          } catch (_) {
            setToast(profile.email);
          }
        },
      },
      { id: "resume", group: "Actions", label: "Open resume", icon: ArrowUpRight, run: () => window.open(profile.links.resume, "_blank", "noopener") },
      { id: "linkedin", group: "Actions", label: "Open LinkedIn", icon: ArrowUpRight, run: () => window.open(profile.links.linkedin, "_blank", "noopener") },
      { id: "github", group: "Actions", label: "Open GitHub", icon: ArrowUpRight, run: () => window.open(profile.links.github, "_blank", "noopener") },
      { id: "theme", group: "Actions", label: "Toggle light / dark", icon: Moon, run: onToggleTheme },
    ],
    [onToggleTheme]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint || ""} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setQuery("");
      setIndex(0);
      setToast("");
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (lastFocus.current && lastFocus.current.focus) {
      lastFocus.current.focus();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const run = (a) => {
    if (!a) return;
    a.run();
    if (!a.keepOpen) onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  let lastGroup = null;
  return (
    <div className="cmd-backdrop" onMouseDown={onClose}>
      <div
        className="cmd"
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="cmd-input-row">
          <span className="cmd-prompt" aria-hidden="true">&gt;</span>
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Type a command or section…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
          />
          <kbd className="cmd-esc">esc</kbd>
        </div>
        <ul id="cmd-list" className="cmd-list" role="listbox" aria-label="Commands">
          {results.length === 0 && <li className="cmd-empty">No match. Try “projects” or “email”.</li>}
          {results.map((a, i) => {
            const header = a.group !== lastGroup ? a.group : null;
            lastGroup = a.group;
            const Icon = a.icon;
            return [
              header && (
                <li key={`h-${header}`} className="cmd-group" role="presentation">
                  {header}
                </li>
              ),
              <li
                key={a.id}
                id={`cmd-${a.id}`}
                role="option"
                aria-selected={i === index}
                className={`cmd-item ${i === index ? "is-active" : ""}`}
                onMouseMove={() => setIndex(i)}
                onClick={() => run(a)}
              >
                <Icon />
                <span>{a.label}</span>
                {a.hint && <span className="cmd-hint">{a.hint}</span>}
              </li>,
            ];
          })}
        </ul>
        <div className="cmd-foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>↵</kbd> to run
          </span>
          <span className="cmd-toast" role="status">
            {toast}
          </span>
        </div>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import useInView from "../hooks/useInView";
import useReducedMotion from "../hooks/useReducedMotion";
import { Play } from "../components/Icons";

// Book Companion's request path, drawn as a small interactive diagram.
const NODES = {
  you: { x: 52, y: 190, label: "You" },
  api: { x: 165, y: 190, label: "FastAPI" },
  sup: { x: 285, y: 190, label: "Supervisor" },
  research: { x: 425, y: 115, label: "Research" },
  summary: { x: 425, y: 190, label: "Summary" },
  data: { x: 425, y: 265, label: "Data" },
  pinecone: { x: 360, y: 38, label: "Pinecone" },
  tavily: { x: 490, y: 38, label: "Tavily · MCP" },
  synth: { x: 565, y: 190, label: "Synthesis" },
  check: { x: 672, y: 190, label: "Cite check" },
};

const EDGES = [
  ["you", "api"],
  ["api", "sup"],
  ["sup", "research"],
  ["sup", "summary"],
  ["sup", "data"],
  ["research", "pinecone"],
  ["research", "tavily"],
  ["research", "synth"],
  ["summary", "synth"],
  ["data", "synth"],
  ["synth", "check"],
  ["check", "you"],
];

const edgeId = (a, b) => `${a}-${b}`;
const pathFor = (a, b) => {
  const p = NODES[a];
  const q = NODES[b];
  if (a === "check" && b === "you") return `M${p.x},${p.y + 18} Q${(p.x + q.x) / 2},420 ${q.x},${q.y + 18}`;
  return `M${p.x},${p.y} L${q.x},${q.y}`;
};

export const STEPS = [
  { edges: [["you", "api"]], text: "Your question streams into the FastAPI service." },
  { edges: [["api", "sup"]], text: "The LangGraph supervisor plans which specialists to call." },
  { edges: [["sup", "research"]], text: "The Research agent takes the lookup." },
  { edges: [["research", "pinecone"]], text: "Pinecone returns the top 6 matching passages from 864 chunks." },
  { edges: [["research", "tavily"]], text: "If the book isn't enough, Tavily web search runs through MCP." },
  { edges: [["sup", "summary"]], text: "The Summary agent condenses context, respecting the spoiler limit." },
  { edges: [["research", "synth"], ["summary", "synth"]], text: "Synthesis merges the drafts into one cited answer." },
  { edges: [["synth", "check"]], text: "The server verifies every citation points to a real chunk." },
  { edges: [["check", "you"]], text: "The answer streams back with citations. ✓" },
];

const STEP_MS = 1150;

export default function AgentTrace() {
  const [step, setStep] = useState(-1); // -1 = idle, STEPS.length = done
  const timer = useRef(null);
  const reduced = useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.5 });
  const autoRan = useRef(false);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const advance = useCallback((i) => {
    setStep(i);
    if (i < STEPS.length) timer.current = setTimeout(() => advance(i + 1), STEP_MS);
  }, []);

  const run = () => {
    clear();
    advance(0);
  };

  useEffect(() => {
    if (inView && !reduced && !autoRan.current) {
      autoRan.current = true;
      timer.current = setTimeout(() => advance(0), 600);
    }
  }, [inView, reduced, advance]);

  useEffect(() => clear, []);

  const running = step >= 0 && step < STEPS.length;
  const activeEdges = new Set(running ? STEPS[step].edges.map(([a, b]) => edgeId(a, b)) : []);
  const doneEdges = new Set(
    STEPS.slice(0, Math.max(0, Math.min(step, STEPS.length)))
      .flatMap((s) => s.edges)
      .map(([a, b]) => edgeId(a, b))
  );
  const litNodes = new Set();
  [...doneEdges, ...activeEdges].forEach((id) => id.split("-").forEach((n) => litNodes.add(n)));
  if (step >= 0) litNodes.add("you");

  return (
    <div className="trace" ref={ref}>
      <div className="trace-scroll" role="region" tabIndex={0} aria-label="Agent diagram, scroll sideways on small screens">
      <svg className="trace-svg" viewBox="0 0 724 330" role="img" aria-label="Diagram of how Book Companion answers a question: you, FastAPI, a supervisor agent, Research, Summary and Data agents, Pinecone and Tavily tools, synthesis, then a citation check.">
        {EDGES.map(([a, b]) => {
          const id = edgeId(a, b);
          const cls = activeEdges.has(id) ? "is-active" : doneEdges.has(id) ? "is-done" : "";
          return <path key={id} d={pathFor(a, b)} className={`trace-edge ${cls}`} />;
        })}
        {!reduced &&
          running &&
          STEPS[step].edges.map(([a, b]) => (
            <circle key={`${step}-${a}-${b}`} r="5" className="trace-packet">
              <animateMotion dur={`${STEP_MS * 0.8}ms`} path={pathFor(a, b)} fill="freeze" />
            </circle>
          ))}
        {Object.entries(NODES).map(([id, n]) => {
          const w = Math.max(76, n.label.length * 8.4 + 22);
          return (
            <g key={id} className={`trace-node ${litNodes.has(id) ? "is-lit" : ""} ${id === "you" ? "is-you" : ""}`} transform={`translate(${n.x},${n.y})`}>
              <rect x={-w / 2} y={-17} width={w} height={34} rx={17} />
              <text textAnchor="middle" dy="0.35em">
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
      </div>

      <div className="trace-panel">
        <button type="button" className="btn btn-primary trace-run" onClick={run} disabled={running}>
          <Play /> {step === -1 ? "Ask a question" : running ? `Step ${step + 1} of ${STEPS.length}` : "Run it again"}
        </button>
        <p className="trace-log" aria-live="polite">
          <span className="trace-log-prompt" aria-hidden="true">
            {running ? `[${String(step + 1).padStart(2, "0")}]` : step === STEPS.length ? "[ok]" : "[--]"}
          </span>{" "}
          {running ? STEPS[step].text : step === STEPS.length ? "Done: a grounded answer where every citation is verified." : "Press the button to trace one question through the system."}
        </p>
      </div>
    </div>
  );
}

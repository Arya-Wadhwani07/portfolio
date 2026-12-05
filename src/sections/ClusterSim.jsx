import { useCallback, useEffect, useRef, useState } from "react";
import useInView from "../hooks/useInView";
import useReducedMotion from "../hooks/useReducedMotion";
import {
  VIEW_H,
  VIEW_W,
  canFail,
  createCluster,
  nodeLabel,
  nodeRect,
  pct,
  rebalance,
  relocate,
  scaleTo,
  slotIndex,
  slotRect,
} from "../lib/cluster";
import "./ClusterSim.css";

const CHUNKS = 48;
const STATUS_TEXT = { healthy: "Healthy", degraded: "Degraded", rebuilding: "Rebuilding" };

/**
 * Interactive toy storage cluster: click a node to fail it and watch its data
 * relocate, then rebalance once a replacement comes online. Scale 8 <-> 16 nodes.
 */
export default function ClusterSim() {
  const [state, setState] = useState(() => ({ ...createCluster(8, CHUNKS), moving: [], busy: false, status: "healthy" }));
  const [log, setLog] = useState([{ id: 0, text: "Cluster online: 8 nodes, 48 data chunks." }]);
  const stateRef = useRef(state);
  stateRef.current = state;
  const timers = useRef([]);
  const touched = useRef(false);
  const logId = useRef(1);
  const reduced = useReducedMotion();
  const [viewRef, inView] = useInView({ threshold: 0.4 });

  const later = (ms, fn) => timers.current.push(setTimeout(fn, ms));
  const say = useCallback((text) => {
    setLog((l) => [...l.slice(-3), { id: logId.current++, text }]);
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const failNode = useCallback(
    (id, fromUser = true) => {
      if (fromUser) touched.current = true;
      const s = stateRef.current;
      const label = nodeLabel(id);
      if (s.busy) {
        say("Hold on, the cluster is still recovering.");
        return;
      }
      if (!canFail(s.nodes, s.chunks, id)) {
        say("Not enough healthy capacity left to lose that node.");
        return;
      }
      const down = s.nodes.map((n) => (n.id === id ? { ...n, status: "down" } : n));
      setState({ ...s, nodes: down, busy: true, status: "degraded" });
      say(`${label} failed: drive enclosure offline.`);

      later(650, () => {
        const cur = stateRef.current;
        const { chunks, moved } = relocate(cur.nodes, cur.chunks, id);
        setState({ ...cur, chunks, moving: moved, status: "rebuilding" });
        say(`Relocating ${moved.length} chunks to healthy nodes…`);
      });
      later(2100, () => {
        setState((cur) => ({ ...cur, moving: [], status: "degraded" }));
        say(`Rebuild done. ${CHUNKS} of ${CHUNKS} chunks safe, 0 lost.`);
      });
      later(3500, () => {
        const cur = stateRef.current;
        const nodes = cur.nodes.map((n) => (n.id === id ? { ...n, status: "up" } : n));
        const { chunks, moved } = rebalance(nodes, cur.chunks);
        setState({ ...cur, nodes, chunks, moving: moved, status: "rebuilding" });
        say(`Replacement ${label} online. Rebalancing…`);
      });
      later(4800, () => {
        setState((cur) => ({ ...cur, moving: [], busy: false, status: "healthy" }));
        say("Cluster healthy again. Try another node.");
      });
    },
    [say]
  );

  const toggleScale = () => {
    touched.current = true;
    const s = stateRef.current;
    if (s.busy) {
      say("Hold on, the cluster is still recovering.");
      return;
    }
    const target = s.nodes.length === 8 ? 16 : 8;
    const next = scaleTo(s.chunks, target);
    setState({ ...s, ...next, busy: true, status: "rebuilding" });
    say(`Scaling ${s.nodes.length} → ${target} nodes. Rebalancing ${CHUNKS} chunks…`);
    later(1500, () => {
      setState((cur) => ({ ...cur, moving: [], busy: false, status: "healthy" }));
      say(`Balanced: ${CHUNKS / target} chunks per node.`);
    });
  };

  // Passive visitors: run one failure automatically if nobody has clicked yet.
  useEffect(() => {
    if (!inView || reduced) return undefined;
    const t = setTimeout(() => {
      if (!touched.current) failNode(2, false);
    }, 2200);
    return () => clearTimeout(t);
  }, [inView, reduced, failNode]);

  const { nodes, chunks, moving, busy, status } = state;
  const count = nodes.length;
  const slots = slotIndex(chunks);
  const movingSet = new Set(moving);
  const up = nodes.filter((n) => n.status === "up").length;

  return (
    <div className="sim sheet" ref={viewRef}>
      <div className="sim-head">
        <span className="sim-title">sim://storage-cluster</span>
        <span className={`sim-status is-${status}`}>
          <span className="sim-led" aria-hidden="true" />
          {STATUS_TEXT[status]}
        </span>
      </div>

      <div className="sim-stage" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
        {nodes.map((n) => {
          const r = nodeRect(n.id, count);
          const isDown = n.status === "down";
          return (
            <button
              key={n.id}
              type="button"
              className={`sim-node ${isDown ? "is-down" : ""} ${count > 8 ? "is-small" : ""}`}
              style={{ left: pct(r.x, VIEW_W), top: pct(r.y, VIEW_H), width: pct(r.w, VIEW_W), height: pct(r.h, VIEW_H) }}
              onClick={() => failNode(n.id)}
              aria-disabled={busy || isDown || undefined}
              aria-label={`${nodeLabel(n.id)}, ${isDown ? "failed" : "healthy"}. ${isDown ? "" : "Click to fail this node."}`}
            >
              <span className="sim-node-label">{nodeLabel(n.id)}</span>
              <span className="sim-node-led" aria-hidden="true" />
              {isDown && <span className="sim-node-fail">FAILED</span>}
            </button>
          );
        })}
        {chunks.map((c, i) => {
          const s = slotRect(c.node, count, slots.get(c.id));
          const isMoving = movingSet.has(c.id);
          return (
            <span
              key={c.id}
              className={`sim-chunk ${isMoving ? "is-moving" : ""}`}
              style={{
                left: pct(s.x, VIEW_W),
                top: pct(s.y, VIEW_H),
                width: pct(s.size, VIEW_W),
                height: pct(s.size, VIEW_H),
                transitionDelay: isMoving ? `${(moving.indexOf(c.id) % 12) * 40}ms` : "0ms",
              }}
              aria-hidden="true"
            />
          );
        })}
      </div>

      <div className="sim-controls">
        <dl className="sim-stats">
          <div>
            <dt>Nodes up</dt>
            <dd>
              {up}/{count}
            </dd>
          </div>
          <div>
            <dt>Chunks safe</dt>
            <dd>
              {CHUNKS}/{CHUNKS}
            </dd>
          </div>
          <div>
            <dt>Data lost</dt>
            <dd>0</dd>
          </div>
        </dl>
        <button type="button" className="btn sim-scale" onClick={toggleScale} aria-disabled={busy || undefined}>
          {count === 8 ? "Scale to 16 nodes" : "Back to 8 nodes"}
        </button>
      </div>

      <ol className="sim-log" aria-live="polite" aria-label="Cluster event log">
        {log.map((l, i) => (
          <li key={l.id} className={i === log.length - 1 ? "is-latest" : ""}>
            <span aria-hidden="true">&gt;</span> {l.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

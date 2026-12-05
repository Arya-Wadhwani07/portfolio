// Pure logic for the hero's storage-cluster simulation.
// A cluster has nodes (up/down) and data chunks that each live on one node.
// When a node fails its chunks are relocated to the healthiest nodes, then
// the cluster rebalances, loosely modelled on chunklet relocation in HPE Alletra MP.

export const VIEW_W = 440;
export const VIEW_H = 300;
export const SLOTS_PER_NODE = 9; // 3 x 3 grid of chunk slots
const COLS = 4;
const GAP = 10;

export function createCluster(nodeCount = 8, chunkCount = 48) {
  const nodes = Array.from({ length: nodeCount }, (_, id) => ({ id, status: "up" }));
  const chunks = Array.from({ length: chunkCount }, (_, id) => ({ id, node: id % nodeCount }));
  return { nodes, chunks };
}

export function nodeLabel(id) {
  return `N${String(id + 1).padStart(2, "0")}`;
}

export function countByNode(chunks) {
  const counts = new Map();
  chunks.forEach((c) => counts.set(c.node, (counts.get(c.node) || 0) + 1));
  return counts;
}

/** Can the cluster lose `failedId` and still hold every chunk? */
export function canFail(nodes, chunks, failedId) {
  const healthy = nodes.filter((n) => n.status === "up" && n.id !== failedId).length;
  return healthy * SLOTS_PER_NODE >= chunks.length;
}

/** Move every chunk off `failedId` onto the least-loaded healthy node. Returns { chunks, moved }. */
export function relocate(nodes, chunks, failedId) {
  const healthy = nodes.filter((n) => n.status === "up" && n.id !== failedId).map((n) => n.id);
  const counts = countByNode(chunks);
  const moved = [];
  const next = chunks.map((c) => {
    if (c.node !== failedId) return c;
    let target = null;
    healthy.forEach((id) => {
      const load = counts.get(id) || 0;
      if (load < SLOTS_PER_NODE && (target === null || load < (counts.get(target) || 0))) target = id;
    });
    if (target === null) return c; // no capacity; caller should have checked canFail
    counts.set(failedId, (counts.get(failedId) || 1) - 1);
    counts.set(target, (counts.get(target) || 0) + 1);
    moved.push(c.id);
    return { ...c, node: target };
  });
  return { chunks: next, moved };
}

/** Even out chunks across healthy nodes so no two differ by more than one. Returns { chunks, moved }. */
export function rebalance(nodes, chunks) {
  const healthy = nodes.filter((n) => n.status === "up").map((n) => n.id);
  if (healthy.length === 0) return { chunks, moved: [] };
  const counts = countByNode(chunks);
  healthy.forEach((id) => counts.set(id, counts.get(id) || 0));
  const next = chunks.map((c) => ({ ...c }));
  const moved = new Set();

  // Chunks stranded on nodes that no longer exist or are down go first.
  next.forEach((c) => {
    if (!healthy.includes(c.node)) {
      counts.set(c.node, (counts.get(c.node) || 1) - 1);
      const target = healthy.reduce((a, b) => ((counts.get(b) || 0) < (counts.get(a) || 0) ? b : a));
      counts.set(target, (counts.get(target) || 0) + 1);
      c.node = target;
      moved.add(c.id);
    }
  });

  for (let guard = 0; guard < next.length; guard += 1) {
    const max = healthy.reduce((a, b) => ((counts.get(b) || 0) > (counts.get(a) || 0) ? b : a));
    const min = healthy.reduce((a, b) => ((counts.get(b) || 0) < (counts.get(a) || 0) ? b : a));
    if ((counts.get(max) || 0) - (counts.get(min) || 0) <= 1) break;
    // move the most recently added chunk from the busiest node
    for (let i = next.length - 1; i >= 0; i -= 1) {
      if (next[i].node === max) {
        next[i].node = min;
        moved.add(next[i].id);
        break;
      }
    }
    counts.set(max, counts.get(max) - 1);
    counts.set(min, (counts.get(min) || 0) + 1);
  }
  return { chunks: next, moved: [...moved] };
}

/** Change the number of nodes (e.g. 8 -> 16) and rebalance. All nodes come back up. */
export function scaleTo(chunks, nodeCount) {
  const nodes = Array.from({ length: nodeCount }, (_, id) => ({ id, status: "up" }));
  return { nodes, ...rebalance(nodes, chunks) };
}

/** Node rectangle in view units. */
export function nodeRect(id, nodeCount) {
  const rows = Math.ceil(nodeCount / COLS);
  const w = (VIEW_W - (COLS - 1) * GAP) / COLS;
  const h = (VIEW_H - (rows - 1) * GAP) / rows;
  const col = id % COLS;
  const row = Math.floor(id / COLS);
  return { x: col * (w + GAP), y: row * (h + GAP), w, h };
}

/** Position of chunk slot `slot` inside node `id`, in view units. */
export function slotRect(id, nodeCount, slot) {
  const r = nodeRect(id, nodeCount);
  const header = nodeCount > 8 ? 18 : 26;
  const innerX = r.x + 8;
  const innerY = r.y + header;
  const innerW = r.w - 16;
  const innerH = r.h - header - 6;
  const cell = Math.min(innerW / 3, innerH / 3, 22);
  const size = cell * 0.72;
  const ox = innerX + (innerW - 3 * cell) / 2;
  const oy = innerY + (innerH - 3 * cell) / 2;
  return {
    x: ox + (slot % 3) * cell + (cell - size) / 2,
    y: oy + Math.floor(slot / 3) * cell + (cell - size) / 2,
    size,
  };
}

/** Slot index for every chunk: chunks keep stable order within their node. */
export function slotIndex(chunks) {
  const seen = new Map();
  const slots = new Map();
  chunks.forEach((c) => {
    const n = seen.get(c.node) || 0;
    slots.set(c.id, n);
    seen.set(c.node, n + 1);
  });
  return slots;
}

export const pct = (v, total) => `${(v / total) * 100}%`;

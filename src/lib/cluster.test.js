import { canFail, createCluster, countByNode, rebalance, relocate, scaleTo, SLOTS_PER_NODE } from "./cluster";

const ids = (chunks) => chunks.map((c) => c.id).sort((a, b) => a - b);

test("a new cluster spreads chunks evenly", () => {
  const { chunks } = createCluster(8, 48);
  const counts = countByNode(chunks);
  expect([...counts.values()].every((n) => n === 6)).toBe(true);
});

test("failing a node moves all its chunks to healthy nodes and loses nothing", () => {
  const c = createCluster(8, 48);
  const nodes = c.nodes.map((n) => (n.id === 3 ? { ...n, status: "down" } : n));
  const { chunks, moved } = relocate(nodes, c.chunks, 3);
  expect(moved).toHaveLength(6);
  expect(chunks.some((ch) => ch.node === 3)).toBe(false);
  expect(ids(chunks)).toEqual(ids(c.chunks));
  expect(Math.max(...countByNode(chunks).values())).toBeLessThanOrEqual(SLOTS_PER_NODE);
});

test("rebalance evens out load after a replacement comes back", () => {
  const c = createCluster(8, 48);
  const down = c.nodes.map((n) => (n.id === 0 ? { ...n, status: "down" } : n));
  const afterFail = relocate(down, c.chunks, 0).chunks;
  const { chunks } = rebalance(c.nodes, afterFail);
  const loads = [...countByNode(chunks).values()];
  expect(Math.max(...loads) - Math.min(...loads)).toBeLessThanOrEqual(1);
  expect(countByNode(chunks).get(0)).toBe(6);
});

test("scaling 8 -> 16 -> 8 keeps every chunk and balances load", () => {
  const c = createCluster(8, 48);
  const up = scaleTo(c.chunks, 16);
  expect(up.nodes).toHaveLength(16);
  expect([...countByNode(up.chunks).values()].every((n) => n === 3)).toBe(true);
  const down = scaleTo(up.chunks, 8);
  expect(down.chunks.every((ch) => ch.node < 8)).toBe(true);
  expect([...countByNode(down.chunks).values()].every((n) => n === 6)).toBe(true);
  expect(ids(down.chunks)).toEqual(ids(c.chunks));
});

test("refuses a failure when the rest of the cluster could not hold the data", () => {
  const nodes = [0, 1, 2].map((id) => ({ id, status: id === 2 ? "down" : "up" }));
  const chunks = Array.from({ length: 12 }, (_, id) => ({ id, node: id % 2 }));
  expect(canFail(nodes, chunks, 0)).toBe(false);
});

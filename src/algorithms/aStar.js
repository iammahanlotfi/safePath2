// Independent A*: nonnegative edge costs and an admissible heuristic.
export function aStar(graph, start, goal, { cost = e => e.weight, heuristic = () => 0, trace = false } = {}) {
  const started = performance.now();
  if (!graph.vertices.has(start) || !graph.vertices.has(goal)) throw new Error('Unknown endpoint');
  const open = new Set([start]), closed = new Set(), g = new Map([[start, 0]]), f = new Map([[start, heuristic(start, goal)]]), parent = new Map(), steps = [];
  let expanded = 0;
  while (open.size) {
    // Select the smallest f = g + h. Set scan keeps the teaching implementation simple.
    let current, best = Infinity;
    for (const id of open) if (f.get(id) < best) { current = id; best = f.get(id); }
    open.delete(current); closed.add(current); expanded++;
    if (trace) steps.push({ current, opened: [], reopened: [] });
    if (current === goal) {
      const edges = []; let node = goal;
      while (node !== start) { const edge = parent.get(node); edges.push(edge); node = edge.from; }
      edges.reverse();
      return { path: [start, ...edges.map(e => e.to)], edges, cost: g.get(goal), expanded, steps, elapsedMs: performance.now() - started };
    }
    for (const edge of graph.adjacencyList.get(current) ?? []) {
      const weight = cost(edge);
      if (weight === Infinity) continue;
      if (!Number.isFinite(weight) || weight < 0) throw new Error('Invalid edge cost');
      const tentative = g.get(current) + weight;
      if (tentative >= (g.get(edge.to) ?? Infinity)) continue;
      parent.set(edge.to, edge); g.set(edge.to, tentative);
      f.set(edge.to, tentative + heuristic(edge.to, goal));
      if (closed.delete(edge.to) && trace) steps.at(-1).reopened.push(edge.to);
      open.add(edge.to);
      if (trace) steps.at(-1).opened.push(edge.to);
    }
  }
  return null;
}

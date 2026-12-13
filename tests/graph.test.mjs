
import fs from "node:fs";
import assert from "node:assert/strict";

import { buildRoadGraph } from "../src/services/graph/graphBuilder.js";

const rawData = JSON.parse(
  fs.readFileSync(
    new URL(
      "./urmia-road-network.json",
      import.meta.url
    ),
    "utf8"
  )
);

console.time("Graph Build Time");

const graph = buildRoadGraph(rawData.data);

console.timeEnd("Graph Build Time");

let countedEdges = 0;

for (const [nodeId, edges] of graph.adjacencyList) {
  for (const edge of edges) {
    assert.equal(edge.from, nodeId);
    assert.ok(graph.vertices.has(edge.to));
    assert.ok(Number.isFinite(edge.weight));
    assert.ok(edge.weight >= 0);

    countedEdges++;
  }
}

assert.equal(
  graph.vertices.size,
  rawData.data.nodes.length
);

assert.equal(
  graph.adjacencyList.size,
  graph.vertices.size
);

assert.equal(countedEdges, graph.edgeCount);

console.log("\nGraph Summary:");

console.table({
  vertices: graph.vertices.size,
  edges: graph.edgeCount,
  adjacencyList: graph.adjacencyList.size,
});

const sampleNodeId = 832409063;

console.log("\nSample Vertex:");
console.log(graph.vertices.get(sampleNodeId));

console.log("\nSample Edges:");
console.log(graph.adjacencyList.get(sampleNodeId));

console.log("\nAll graph integrity checks passed.");

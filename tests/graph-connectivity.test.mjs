
import fs from "node:fs";
import assert from "node:assert/strict";

import {
  buildRoadGraph,
} from "../src/services/graph/graphBuilder.js";

import {
  snapSheltersToGraph,
} from "../src/services/graph/graphSnapper.js";

import {
  analyzeGraphConnectivity,
  findReachableNodes,
} from "../src/services/graph/graphConnectivity.js";

/* =========================================
   1. Load Road Network
========================================= */

const roadData = JSON.parse(
  fs.readFileSync(
    new URL("./urmia-road-network.json", import.meta.url),
    "utf8"
  )
);

/* =========================================
   2. Load Shelters
========================================= */

const shelters = JSON.parse(
  fs.readFileSync(
    new URL(
      "../src/constants/shelters.json",
      import.meta.url
    ),
    "utf8"
  )
);

assert.ok(Array.isArray(shelters));
assert.equal(shelters.length, 124);

/* =========================================
   3. Build Road Graph
========================================= */

console.time("Graph Build Time");

const graph = buildRoadGraph(roadData.data);

console.timeEnd("Graph Build Time");

/* =========================================
   4. Snap Shelters to Graph
========================================= */

const snappedShelters = snapSheltersToGraph(
  shelters,
  graph,
  250
);

const connectedShelters = snappedShelters.filter(
  (shelter) => shelter.snapStatus === "connected"
);

assert.equal(
  connectedShelters.length,
  shelters.length,
  "Some shelters could not be connected to the graph."
);

/* =========================================
   5. Analyze Graph Connectivity
========================================= */

console.time("Connectivity Analysis Time");

const analysis = analyzeGraphConnectivity(graph);

console.timeEnd("Connectivity Analysis Time");

/* =========================================
   6. Validate Components
========================================= */

assert.equal(
  analysis.componentByNode.size,
  graph.vertices.size
);

assert.equal(
  analysis.components.reduce(
    (sum, component) => sum + component.length,
    0
  ),
  graph.vertices.size
);

assert.ok(analysis.componentCount > 0);

/* =========================================
   7. Analyze Shelter Components
========================================= */

const shelterComponents = connectedShelters.map(
  (shelter) => ({
    id: shelter.id,
    name: shelter.name,

    componentId: analysis.componentByNode.get(
      shelter.graphNodeId
    ),
  })
);

const shelterComponentCounts = new Map();

shelterComponents.forEach((shelter) => {
  const count =
    shelterComponentCounts.get(shelter.componentId) ?? 0;

  shelterComponentCounts.set(
    shelter.componentId,
    count + 1
  );
});

/* =========================================
   8. Find Reachable Nodes
========================================= */

const largestComponentNode =
  analysis.components[analysis.largestComponentId]?.[0];

const reachableNodes =
  largestComponentNode !== undefined
    ? findReachableNodes(graph, largestComponentNode)
    : new Set();

/* =========================================
   9. Check Shelter Reachability
========================================= */

const reachableShelters = connectedShelters.filter(
  (shelter) =>
    reachableNodes.has(shelter.graphNodeId)
);

const unreachableShelters = connectedShelters.filter(
  (shelter) =>
    !reachableNodes.has(shelter.graphNodeId)
);

/* =========================================
   10. Validate Reachability Results
========================================= */

assert.equal(
  reachableShelters.length + unreachableShelters.length,
  shelters.length
);

unreachableShelters.forEach((shelter) => {
  assert.ok(
    graph.vertices.has(shelter.graphNodeId),
    `Invalid graph node for ${shelter.id}`
  );
});

/* =========================================
   11. Calculate Statistics
========================================= */

const largestComponentShelters =
  shelterComponents.filter(
    (shelter) =>
      shelter.componentId === analysis.largestComponentId
  );

const reachablePercentage =
  shelters.length > 0
    ? (
        (reachableShelters.length / shelters.length) * 100
      ).toFixed(2)
    : "0.00";

/* =========================================
   12. Graph Connectivity Summary
========================================= */

console.log("\nGraph Connectivity Summary:");

console.table({
  totalVertices: graph.vertices.size,
  totalEdges: graph.edgeCount,

  componentCount: analysis.componentCount,

  largestComponent: analysis.largestComponentSize,

  shelters: shelters.length,

  shelterComponents: shelterComponentCounts.size,

  sheltersInLargestComponent:
    largestComponentShelters.length,

  reachableFromLargestComponent:
    reachableNodes.size,
});

/* =========================================
   13. Shelter Component Distribution
========================================= */

console.log("\nShelter Component Distribution:");

console.table(
  Array.from(
    shelterComponentCounts,
    ([componentId, count]) => ({
      componentId,
      shelterCount: count,
    })
  )
);

/* =========================================
   14. Shelter Reachability Summary
========================================= */

console.log("\nShelter Reachability:");

console.table({
  totalShelters: shelters.length,

  reachableShelters: reachableShelters.length,

  unreachableShelters: unreachableShelters.length,

  reachablePercentage: `${reachablePercentage}%`,
});

/* =========================================
   15. Unreachable Shelters Details
========================================= */

console.log("\nUnreachable Shelters:");

console.table(
  unreachableShelters.map((shelter) => ({
    id: shelter.id,
    name: shelter.name,

    graphNodeId: shelter.graphNodeId,

    componentId: analysis.componentByNode.get(
      shelter.graphNodeId
    ),
  }))
);

/* =========================================
   16. Final Result
========================================= */

console.log(
  "\nGraph Connectivity Tests Passed."
);


import fs from "node:fs";
import assert from "node:assert/strict";

import {
  buildRoadGraph,
} from "../src/services/graph/graphBuilder.js";

import {
  snapSheltersToGraph,
} from "../src/services/graph/graphSnapper.js";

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

assert.ok(
  Array.isArray(shelters),
  "Shelters data must be an array."
);

assert.equal(
  shelters.length,
  124,
  "Expected exactly 124 shelters."
);

/* =========================================
   3. Validate Shelter Coordinates
========================================= */

shelters.forEach((shelter) => {
  assert.ok(
    Number.isFinite(shelter.latitude),
    `Invalid latitude for ${shelter.id}`
  );

  assert.ok(
    Number.isFinite(shelter.longitude),
    `Invalid longitude for ${shelter.id}`
  );

  assert.ok(
    shelter.latitude >= -90 &&
    shelter.latitude <= 90,
    `Latitude out of range for ${shelter.id}`
  );

  assert.ok(
    shelter.longitude >= -180 &&
    shelter.longitude <= 180,
    `Longitude out of range for ${shelter.id}`
  );
});

/* =========================================
   4. Validate Unique Shelter IDs
========================================= */

const shelterIds = shelters.map(
  (shelter) => shelter.id
);

assert.equal(
  new Set(shelterIds).size,
  shelters.length,
  "Duplicate shelter IDs detected."
);

assert.ok(
  !shelterIds.includes("shelter-111"),
  "shelter-111 should not exist in the dataset."
);

/* =========================================
   5. Build Road Graph
========================================= */

console.time("Graph Build Time");

const graph = buildRoadGraph(roadData.data);

console.timeEnd("Graph Build Time");

/* =========================================
   6. Validate Graph
========================================= */

assert.ok(graph.vertices.size > 0);
assert.ok(graph.adjacencyList.size > 0);

/* =========================================
   7. Snap Shelters to Graph
========================================= */

console.time("Shelter Snapping Time");

const snappedShelters = snapSheltersToGraph(
  shelters,
  graph,
  250
);

console.timeEnd("Shelter Snapping Time");

/* =========================================
   8. Validate Snapping Results
========================================= */

assert.equal(
  snappedShelters.length,
  shelters.length,
  "Some shelters were not processed."
);

const connectedShelters = snappedShelters.filter(
  (shelter) => shelter.snapStatus === "connected"
);

const tooFarShelters = snappedShelters.filter(
  (shelter) => shelter.snapStatus === "too_far"
);

assert.equal(
  connectedShelters.length,
  124,
  "Expected all 124 shelters to be connected."
);

assert.equal(
  tooFarShelters.length,
  0,
  "Some shelters are too far from the road network."
);

/* =========================================
   9. Validate Connected Graph Nodes
========================================= */

connectedShelters.forEach((shelter) => {
  assert.ok(
    graph.vertices.has(shelter.graphNodeId),
    `Invalid graph node for ${shelter.id}`
  );

  assert.ok(
    Number.isFinite(shelter.snapDistanceMeters),
    `Invalid snapping distance for ${shelter.id}`
  );

  assert.ok(
    shelter.snapDistanceMeters >= 0 &&
    shelter.snapDistanceMeters <= 250,
    `Invalid snapping distance range for ${shelter.id}`
  );
});

/* =========================================
   10. Calculate Snapping Statistics
========================================= */

const distances = connectedShelters.map(
  (shelter) => shelter.snapDistanceMeters
);

const averageDistance =
  distances.reduce(
    (sum, distance) => sum + distance,
    0
  ) / distances.length;

const minimumDistance = Math.min(...distances);

const maximumDistance = Math.max(...distances);

/* =========================================
   11. Print Snapping Summary
========================================= */

console.log("\nShelter Snapping Summary:");

console.table({
  totalShelters: shelters.length,

  connected: connectedShelters.length,

  tooFar: tooFarShelters.length,

  averageDistance:
    `${averageDistance.toFixed(2)} m`,

  minimumDistance:
    `${minimumDistance.toFixed(2)} m`,

  maximumDistance:
    `${maximumDistance.toFixed(2)} m`,
});

/* =========================================
   12. Final Result
========================================= */

console.log(
  "\nAll shelter graph snapping tests passed."
);

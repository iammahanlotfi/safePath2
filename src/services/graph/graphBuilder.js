
import { calculateGeographicDistance } from "../../utils/geographicDistance.js";

/* =========================================
   1. Create Graph
========================================= */

function createGraph() {
  return {
    vertices: new Map(),
    adjacencyList: new Map(),
    edgeCount: 0,
  };
}

/* =========================================
   2. Add Vertex
========================================= */

function addVertex(graph, node) {
  graph.vertices.set(node.id, {
    id: node.id,
    lat: node.lat,
    lon: node.lon,
  });

  graph.adjacencyList.set(node.id, []);
}

/* =========================================
   3. Add Directed Edge
========================================= */

function addEdge(
  graph,
  from,
  to,
  distance,
  way
) {
  const edge = {
    from,
    to,
    weight: distance,
    distance,
    wayId: way.id,
    tags: way.tags ?? {},
  };

  graph.adjacencyList.get(from).push(edge);

  graph.edgeCount += 1;
}

/* =========================================
   4. Determine Road Direction
========================================= */

function getRoadDirection(tags = {}) {
  const oneway = tags.oneway;

  if (oneway === "-1") {
    return "backward";
  }

  if (["yes", "1", "true"].includes(oneway)) {
    return "forward";
  }

  if (["no", "0", "false"].includes(oneway)) {
    return "both";
  }

  if (
    tags.junction === "roundabout" ||
    tags.highway === "motorway"
  ) {
    return "forward";
  }

  return "both";
}

/* =========================================
   5. Process Way Segments
========================================= */

function processWay(graph, way) {
  const direction = getRoadDirection(way.tags);

  for (let i = 0; i < way.nodes.length - 1; i++) {
    const from = way.nodes[i];
    const to = way.nodes[i + 1];

    const firstVertex = graph.vertices.get(from);
    const secondVertex = graph.vertices.get(to);

    if (!firstVertex || !secondVertex) {
      throw new Error(
        `Missing node in OSM way ${way.id}.`
      );
    }

    if (from === to) {
      continue;
    }

    const distance = calculateGeographicDistance(
      firstVertex,
      secondVertex
    );

    if (direction !== "backward") {
      addEdge(graph, from, to, distance, way);
    }

    if (direction !== "forward") {
      addEdge(graph, to, from, distance, way);
    }
  }
}

/* =========================================
   6. Build Road Graph
========================================= */

export function buildRoadGraph({ nodes, ways }) {
  if (
    !Array.isArray(nodes) ||
    !Array.isArray(ways)
  ) {
    throw new Error("Invalid road network data.");
  }

  const graph = createGraph();

  nodes.forEach((node) => {
    addVertex(graph, node);
  });

  ways.forEach((way) => {
    processWay(graph, way);
  });

  return graph;
}

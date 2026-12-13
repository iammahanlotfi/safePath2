
import { calculateGeographicDistance } from "../../utils/geographicDistance.js";

/* =========================================
   1. Find Connected Graph Vertices
========================================= */

function getConnectedVertexIds(graph) {
  const connectedIds = new Set();

  graph.adjacencyList.forEach((edges, fromId) => {
    if (edges.length > 0) {
      connectedIds.add(fromId);
    }

    edges.forEach((edge) => {
      connectedIds.add(edge.to);
    });
  });

  return connectedIds;
}

/* =========================================
   2. Find Nearest Graph Vertex
========================================= */

function findNearestVertex(shelter, graph, connectedIds) {
  let nearestVertex = null;
  let shortestDistance = Infinity;

  connectedIds.forEach((vertexId) => {
    const vertex = graph.vertices.get(vertexId);

    if (!vertex) return;

    const distance = calculateGeographicDistance(
      {
        lat: shelter.latitude,
        lon: shelter.longitude,
      },
      vertex
    );

    if (distance < shortestDistance) {
      shortestDistance = distance;
      nearestVertex = vertex;
    }
  });

  if (!nearestVertex) {
    throw new Error(
      `No connected graph vertex found for shelter ${shelter.id}.`
    );
  }

  return {
    vertex: nearestVertex,
    distance: shortestDistance,
  };
}

/* =========================================
   3. Snap Shelters to Graph
========================================= */

export function snapSheltersToGraph(
  shelters,
  graph,
  maxDistance = 250
) {
  if (!Array.isArray(shelters) || shelters.length === 0) {
    throw new Error("Invalid shelters data.");
  }

  if (
    !graph?.vertices ||
    !graph?.adjacencyList
  ) {
    throw new Error("Invalid road graph.");
  }

  const connectedIds = getConnectedVertexIds(graph);

  return shelters.map((shelter) => {
    const { vertex, distance } = findNearestVertex(
      shelter,
      graph,
      connectedIds
    );

    if (distance > maxDistance) {
      console.warn(
        `[Graph Snapping] Shelter ${shelter.id} is too far from the road network: ${distance.toFixed(2)} meters.`
      );

      return {
        ...shelter,
        graphNodeId: null,
        snapDistanceMeters: Number(distance.toFixed(2)),
        snapStatus: "too_far",
      };
    }

    return {
      ...shelter,

      graphNodeId: vertex.id,

      snapDistanceMeters: Number(distance.toFixed(2)),

      snapStatus: "connected",
    };
  });
}

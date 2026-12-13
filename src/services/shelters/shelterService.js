
import sheltersData from "../../constants/shelters.json" with { type: "json" };

import {
  snapSheltersToGraph,
} from "../graph/graphSnapper.js";

/* =========================================
   1. Validate Shelters Data
========================================= */

function validateShelters(shelters) {
  if (!Array.isArray(shelters) || shelters.length === 0) {
    throw new Error("Invalid shelters dataset.");
  }

  const ids = new Set();

  shelters.forEach((shelter) => {
    if (!shelter.id || ids.has(shelter.id)) {
      throw new Error(
        `Invalid or duplicate shelter ID: ${shelter.id}`
      );
    }

    ids.add(shelter.id);

    if (
      !Number.isFinite(shelter.latitude) ||
      !Number.isFinite(shelter.longitude)
    ) {
      throw new Error(
        `Invalid coordinates for ${shelter.id}`
      );
    }
  });
}

/* =========================================
   2. Initialize Shelter Service
========================================= */

export function initializeShelterService(graph) {
  if (
    !graph?.vertices ||
    !graph?.adjacencyList
  ) {
    throw new Error("Invalid road graph.");
  }

  const shelters = sheltersData;

  validateShelters(shelters);

  /* =========================================
     3. Connect Shelters to Road Graph
  ========================================= */

  const snappedShelters = snapSheltersToGraph(
    shelters,
    graph,
    250
  );

  const connectedShelters = snappedShelters.filter(
    (shelter) => shelter.snapStatus === "connected"
  );

  const disconnectedShelters = snappedShelters.filter(
    (shelter) => shelter.snapStatus !== "connected"
  );

  if (disconnectedShelters.length > 0) {
    throw new Error(
      `${disconnectedShelters.length} shelters could not be connected to the road graph.`
    );
  }

  /* =========================================
     4. Validate Graph Node References
  ========================================= */

  connectedShelters.forEach((shelter) => {
    if (!graph.vertices.has(shelter.graphNodeId)) {
      throw new Error(
        `Graph node not found for ${shelter.id}.`
      );
    }
  });

  /* =========================================
     5. Return Shelter Service
  ========================================= */

  return {
    getAll() {
      return connectedShelters.map((shelter) => ({
        ...shelter,
        accessibility: {
          ...shelter.accessibility,
        },
      }));
    },

    getById(id) {
      const shelter = connectedShelters.find(
        (item) => item.id === id
      );

      if (!shelter) return null;

      return {
        ...shelter,
        accessibility: {
          ...shelter.accessibility,
        },
      };
    },

    getByStatus(status) {
      return connectedShelters
        .filter((shelter) => shelter.status === status)
        .map((shelter) => ({
          ...shelter,
          accessibility: {
            ...shelter.accessibility,
          },
        }));
    },

    getSummary() {
      return {
        total: connectedShelters.length,

        connected: connectedShelters.length,

        disconnected: disconnectedShelters.length,

        averageSnapDistance: Number(
          (
            connectedShelters.reduce(
              (sum, shelter) =>
                sum + shelter.snapDistanceMeters,
              0
            ) / connectedShelters.length
          ).toFixed(2)
        ),
      };
    },
  };
}

import { getRoadGraph } from '../graph/graphService.js';
let service;
export function getShelterService() { return service ??= initializeShelterService(getRoadGraph()); }

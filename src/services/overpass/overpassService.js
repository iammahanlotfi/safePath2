
import {
  OVERPASS_CONFIG,
  ROAD_HIGHWAY_TYPES,
  URMIA_BOUNDS,
} from "@/constants/geographicData";

/* =========================================
   1. Build Overpass Query
========================================= */

function buildRoadNetworkQuery() {
  const { south, west, north, east } = URMIA_BOUNDS;

  const highwayPattern = ROAD_HIGHWAY_TYPES.join("|");

  return `
    [out:json][timeout:${OVERPASS_CONFIG.timeoutSeconds}];

    (
      way["highway"~"^(${highwayPattern})$"]
      (${south},${west},${north},${east});
    );

    out body;

    >;

    out skel qt;
  `;
}

/* =========================================
   2. Fetch Urmia Road Network
========================================= */

export async function fetchUrmiaRoadNetwork() {
  const query = buildRoadNetworkQuery();

  const response = await fetch(OVERPASS_CONFIG.endpoint, {
    method: "POST",

    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    "User-Agent": "SafePathAI/1.0 (University Research Project)",
    },

    body: new URLSearchParams({
      data: query,
    }),
    next : {
        revalidate: OVERPASS_CONFIG.cacheSeconds,
    }
  });

  /* =========================================
     3. Handle HTTP Errors
  ========================================= */

  if (!response.ok) {
    const errorDetails = await response.text();

    console.error("[Overpass Status]", response.status);
    console.error("[Overpass Response]", errorDetails);

    throw new Error(
      `Overpass API request failed with status ${response.status}.`
    );
  }

  /* =========================================
     4. Parse and Validate Response
  ========================================= */

  const result = await response.json();

  if (result.remark) {
    throw new Error(result.remark);
  }

  if (!Array.isArray(result.elements)) {
    throw new Error(
      "Overpass API returned an invalid response format."
    );
  }

  return result;
}

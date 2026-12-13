
import {
  OVERPASS_CONFIG,
  URMIA_BOUNDS,
} from "@/constants/geographicData";

/* =========================================
   1. Build Medical Centers Query
========================================= */

function buildMedicalCentersQuery() {
  const { south, west, north, east } = URMIA_BOUNDS;

  return `
    [out:json][timeout:${OVERPASS_CONFIG.timeoutSeconds}];

    (
      nwr["amenity"~"^(hospital|clinic|doctors)$"]
      (${south},${west},${north},${east});

      nwr["healthcare"~"^(hospital|clinic|doctor)$"]
      (${south},${west},${north},${east});
    );

    out center tags;
  `;
}

/* =========================================
   2. Fetch Medical Centers
========================================= */

export async function fetchUrmiaMedicalCenters() {
  const query = buildMedicalCentersQuery();

  const response = await fetch(
    OVERPASS_CONFIG.endpoint,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent":
          "SafePathAI/1.0 (University Research Project)",
      },

      body: new URLSearchParams({
        data: query,
      }),

      next: {
        revalidate: OVERPASS_CONFIG.cacheSeconds,
      },
    }
  );

  /* =========================================
     3. Handle HTTP Errors
  ========================================= */

  if (!response.ok) {
    const errorDetails = await response.text();

    console.error(
      "[Medical Centers Overpass Status]",
      response.status
    );

    console.error(
      "[Medical Centers Overpass Response]",
      errorDetails
    );

    throw new Error(
      `Medical centers request failed with status ${response.status}.`
    );
  }

  /* =========================================
     4. Parse Response
  ========================================= */

  const result = await response.json();

  if (result.remark) {
    throw new Error(result.remark);
  }

  if (!Array.isArray(result.elements)) {
    throw new Error(
      "Invalid medical centers response from Overpass."
    );
  }

  return result;
}

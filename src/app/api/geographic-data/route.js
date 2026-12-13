import { NextResponse } from "next/server";

import { URMIA_BOUNDS } from "@/constants/geographicData";

import {
  fetchUrmiaRoadNetwork,
} from "@/services/overpass/overpassService";

// Cache API response for one day

export const revalidate = 86400;

// Get geographic data

export async function GET() {
  try {
    const result = await fetchUrmiaRoadNetwork();

    const ways = result.elements.filter(
      (element) => element.type === "way"
    );

    const nodes = result.elements.filter(
      (element) => element.type === "node"
    );

    return NextResponse.json({
      success: true,

      source: "OpenStreetMap",

      attribution: "© OpenStreetMap contributors",

      retrievedAt: new Date().toISOString(),

      osmDataTimestamp:
        result.osm3s?.timestamp_osm_base ?? null,

      bounds: URMIA_BOUNDS,

      summary: {
        waysCount: ways.length,
        nodesCount: nodes.length,
      },

      data: {
        ways,
        nodes,
      },
    });

  } catch (error) {
    console.error("[Geographic Data API]", error);

    return NextResponse.json(
      {
        success: false,
        message: "دریافت اطلاعات خیابان‌های ارومیه با خطا مواجه شد.",
      },
      { status: 502 }
    );
  }
}
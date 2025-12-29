// Data access layer for travel tips - Sanity CMS integration

import { client } from "../../../sanity/lib/client";
import type { TravelTip } from "../types";
import { allTravelTipsQuery } from "../sanity/queries";
import { mapSanityTravelTipToTravelTip } from "../sanity/mappers";

/**
 * Get all travel tips
 */
export async function getAllTravelTips(): Promise<TravelTip[]> {
  try {
    const tips = await client.fetch(allTravelTipsQuery);
    return tips.map(mapSanityTravelTipToTravelTip).filter(Boolean);
  } catch (error) {
    console.error("Error fetching travel tips:", error);
    return [];
  }
}


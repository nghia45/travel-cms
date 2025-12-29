// Data access layer for destinations - Sanity CMS integration

import { client } from "../../../sanity/lib/client";
import type { Destination } from "../types";
import {
  allDestinationsQuery,
  destinationsByRegionQuery,
} from "../sanity/queries";
import { mapSanityDestinationToDestination } from "../sanity/mappers";

/**
 * Get all destinations
 */
export async function getAllDestinations(): Promise<Destination[]> {
  try {
    const destinations = await client.fetch(allDestinationsQuery);
    return destinations.map(mapSanityDestinationToDestination).filter(Boolean);
  } catch (error) {
    console.error("Error fetching destinations:", error);
    return [];
  }
}

/**
 * Get destinations by region
 */
export async function getDestinationsByRegion(
  region: string
): Promise<Destination[]> {
  try {
    const destinations = await client.fetch(destinationsByRegionQuery, {
      region,
    });
    return destinations.map(mapSanityDestinationToDestination).filter(Boolean);
  } catch (error) {
    console.error("Error fetching destinations by region:", error);
    return [];
  }
}


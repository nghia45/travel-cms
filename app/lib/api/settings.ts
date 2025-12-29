// Data access layer for site settings - Sanity CMS integration

import { client } from "../../../sanity/lib/client";
import { settingsQuery } from "../sanity/queries";

export interface SiteSettings {
  siteName?: string;
  siteDescription?: string;
  logo?: any;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    twitter?: string;
  };
  contactEmail?: string;
  newsletterText?: string;
}

/**
 * Get site settings
 */
export async function getSettings(): Promise<SiteSettings | null> {
  try {
    const settings = await client.fetch(settingsQuery);
    return settings || null;
  } catch (error) {
    console.error("Error fetching settings:", error);
    return null;
  }
}


// Data access layer for categories - Sanity CMS integration

import { client } from "../../../sanity/lib/client";
import type { Category } from "../types";
import { allCategoriesQuery, categoryBySlugQuery } from "../sanity/queries";
import { mapSanityCategoryToCategory } from "../sanity/mappers";

/**
 * Get all categories with post counts
 */
export async function getAllCategories(): Promise<Category[]> {
  try {
    const categories = await client.fetch(allCategoriesQuery);
    return categories.map(mapSanityCategoryToCategory).filter(Boolean);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

/**
 * Get category by slug
 */
export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  try {
    const category = await client.fetch(categoryBySlugQuery, { slug });
    return category ? mapSanityCategoryToCategory(category) : null;
  } catch (error) {
    console.error("Error fetching category by slug:", error);
    return null;
  }
}


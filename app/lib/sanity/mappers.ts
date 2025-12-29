// Mappers to convert Sanity data to app types

import type { Post, Category, Destination, TravelTip } from "../types";
import { urlFor } from "../../../sanity/lib/image";
import { formatDate, calculateReadTime } from "../utils";
import { portableTextToPlainText } from "./portableText";

/**
 * Convert Sanity post to app Post type
 */
export function mapSanityPostToPost(sanityPost: any): Post | null {
  if (!sanityPost || !sanityPost._id) {
    return null;
  }

  try {
    // Convert body (portable text) to plain text for content
    const bodyText = sanityPost.body 
      ? portableTextToPlainText(sanityPost.body)
      : "";

    // Get image URL from Sanity
    // Optimize for carousel use (1920x1080 for hero, will be cropped to 1920x520)
    let imageUrl = "";
    if (sanityPost.imageUrl) {
      // Direct URL from query - optimize it for carousel
      // Sanity CDN URLs can be optimized by adding query params
      if (sanityPost.imageUrl.includes('cdn.sanity.io')) {
        try {
          const url = new URL(sanityPost.imageUrl);
          // Optimize for carousel: 1920px width, high quality
          url.searchParams.set('w', '1920');
          url.searchParams.set('h', '1080');
          url.searchParams.set('fit', 'crop');
          url.searchParams.set('q', '90');
          imageUrl = url.toString();
        } catch {
          imageUrl = sanityPost.imageUrl;
        }
      } else {
        imageUrl = sanityPost.imageUrl;
      }
    } else if (sanityPost.mainImage?.asset) {
      try {
        // Generate optimized image URL from Sanity for carousel
        // 1920x1080 (16:9) - will be cropped to hero height
        const url = urlFor(sanityPost.mainImage)
          .width(1920)
          .height(1080)
          .fit('crop')
          .quality(90)
          .url();
        if (url) imageUrl = url;
      } catch (error) {
        console.error("Error generating image URL:", error);
      }
    }
    
    // If no image, use empty string (component will show placeholder)
    if (!imageUrl) {
      imageUrl = "";
    }

    // Format date
    let formattedDate = formatDate(new Date());
    if (sanityPost.publishedAt) {
      try {
        formattedDate = formatDate(new Date(sanityPost.publishedAt));
      } catch (error) {
        console.error("Error formatting date:", error);
      }
    }

    // Calculate or use readTime
    const readTime = sanityPost.readTime || 
      (bodyText ? calculateReadTime(bodyText) : "5 phút đọc");

    return {
      id: sanityPost._id,
      title: sanityPost.title || "",
      excerpt: sanityPost.excerpt || "",
      content: bodyText,
      image: imageUrl,
      category: sanityPost.categoryName || sanityPost.category?.title || "",
      date: formattedDate,
      readTime,
      location: sanityPost.location || undefined,
      slug: sanityPost.slug || undefined,
    };
  } catch (error) {
    console.error("Error mapping Sanity post:", error);
    return null;
  }
}

/**
 * Convert Sanity category to app Category type
 */
export function mapSanityCategoryToCategory(sanityCategory: any): Category {
  if (!sanityCategory) return null as any;

  return {
    name: sanityCategory.title || "",
    slug: sanityCategory.slug || "",
    icon: sanityCategory.icon || "📝",
    count: sanityCategory.count || 0,
    color: sanityCategory.color || "from-sky-500 to-cyan-500",
    description: sanityCategory.description || undefined,
    highlights: sanityCategory.highlights || undefined,
  };
}

/**
 * Convert Sanity destination to app Destination type
 */
export function mapSanityDestinationToDestination(sanityDest: any): Destination {
  if (!sanityDest) return null as any;

  return {
    name: sanityDest.name || "",
    description: sanityDest.description || "",
    region: sanityDest.region || "",
  };
}

/**
 * Convert Sanity travel tip to app TravelTip type
 */
export function mapSanityTravelTipToTravelTip(sanityTip: any): TravelTip {
  if (!sanityTip) return null as any;

  return {
    category: sanityTip.category || "",
    items: sanityTip.items || [],
  };
}


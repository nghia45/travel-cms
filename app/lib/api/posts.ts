// Data access layer for posts - Sanity CMS integration

import { client } from "../../../sanity/lib/client";
import type { Post } from "../types";
import {
  allPostsQuery,
  featuredPostsQuery,
  postBySlugQuery,
  postByIdQuery,
  postsByCategoryQuery,
  relatedPostsQuery,
  searchPostsQuery,
} from "../sanity/queries";
import { mapSanityPostToPost } from "../sanity/mappers";

/**
 * Get all published posts
 */
export async function getAllPosts(): Promise<Post[]> {
  try {
    const posts = await client.fetch(allPostsQuery);
    return posts.map(mapSanityPostToPost).filter((post: Post | null): post is Post => post !== null);
  } catch (error) {
    console.error("Error fetching all posts:", error);
    return [];
  }
}

/**
 * Get featured posts (for homepage)
 */
export async function getFeaturedPosts(limit: number = 6): Promise<Post[]> {
  try {
    const posts = await client.fetch(featuredPostsQuery, { limit });
    if (!posts || !Array.isArray(posts)) {
      return [];
    }
    return posts.map(mapSanityPostToPost).filter((post: Post | null): post is Post => post !== null);
  } catch (error) {
    console.error("Error fetching featured posts:", error);
    return [];
  }
}

/**
 * Get post by slug
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const post = await client.fetch(postBySlugQuery, { slug });
    return post ? mapSanityPostToPost(post) : null;
  } catch (error) {
    console.error("Error fetching post by slug:", error);
    return null;
  }
}

/**
 * Get post by ID (Sanity _id) or slug
 */
export async function getPostById(idOrSlug: number | string): Promise<Post | null> {
  try {
    // If id is a number, try to find by slug first (for backward compatibility)
    if (typeof idOrSlug === "number") {
      // Fallback: try to get all posts and find by index (not ideal, but for migration)
      const allPosts = await getAllPosts();
      return allPosts[idOrSlug - 1] || null;
    }
    
    // If id is a string, try slug first, then _id
    // Try by slug first (most common case)
    let postBySlug = null;
    try {
      postBySlug = await client.fetch(postBySlugQuery, { slug: idOrSlug });
    } catch (slugError) {
      console.error("Error fetching post by slug:", slugError);
    }
    
    if (postBySlug && postBySlug._id) {
      const mapped = mapSanityPostToPost(postBySlug);
      if (mapped) return mapped;
    }
    
    // Fallback to _id if slug didn't work
    // Sanity _id might have "drafts." prefix, try both
    let postById = null;
    try {
      // Try with the id as-is first
      postById = await client.fetch(postByIdQuery, { id: idOrSlug });
      
      // If not found and doesn't start with "drafts.", try with drafts prefix
      if (!postById && !idOrSlug.toString().startsWith("drafts.")) {
        postById = await client.fetch(postByIdQuery, { id: `drafts.${idOrSlug}` });
      }
      
      // If still not found and starts with "drafts.", try without prefix
      if (!postById && idOrSlug.toString().startsWith("drafts.")) {
        const idWithoutDrafts = idOrSlug.toString().replace("drafts.", "");
        postById = await client.fetch(postByIdQuery, { id: idWithoutDrafts });
      }
    } catch (idError) {
      console.error("Error fetching post by id:", idError);
    }
    
    if (postById && postById._id) {
      const mapped = mapSanityPostToPost(postById);
      if (mapped) return mapped;
    }
    
    // If still not found, log for debugging
    console.warn(`Post not found with id/slug: ${idOrSlug}`);
    return null;
  } catch (error) {
    console.error("Error fetching post by id/slug:", error);
    return null;
  }
}

/**
 * Get posts by category slug
 */
export async function getPostsByCategory(
  categorySlug: string
): Promise<Post[]> {
  try {
    if (!categorySlug) return [];
    const posts = await client.fetch(postsByCategoryQuery, {
      categorySlug,
    });
    if (!posts || !Array.isArray(posts)) {
      return [];
    }
    return posts.map(mapSanityPostToPost).filter((post: Post | null): post is Post => post !== null);
  } catch (error) {
    console.error("Error fetching posts by category:", error);
    return [];
  }
}

/**
 * Get related posts by post ID
 */
export async function getRelatedPostsById(
  postId: number | string,
  limit: number = 3
): Promise<Post[]> {
  try {
    const postIdString = typeof postId === "string" ? postId : "";
    
    // If id is a number, we can't use it for Sanity query
    if (typeof postId === "number") {
      // Fallback: get all posts and exclude current one
      const allPosts = await getAllPosts();
      return allPosts.filter((_, index) => index !== postId - 1).slice(0, limit);
    }
    
    // Get the category slug from Sanity directly
    const currentPostData = await client.fetch(
      `*[_type == "post" && _id == $id][0] {
        "categorySlug": category->slug.current
      }`,
      { id: postIdString }
    );
    
    if (!currentPostData?.categorySlug) {
      // If no category, return empty array
      return [];
    }
    
    // Get posts by same category slug, excluding current post
    const posts = await client.fetch(relatedPostsQuery, {
      postId: postIdString,
      categorySlug: currentPostData.categorySlug,
      limit,
    });
    
    return posts.map(mapSanityPostToPost).filter((post: Post | null): post is Post => post !== null);
  } catch (error) {
    console.error("Error fetching related posts:", error);
    return [];
  }
}

/**
 * Search posts by query string
 */
export async function searchPosts(query: string): Promise<Post[]> {
  try {
    if (!query || query.trim() === "") return [];
    
    // Sanity match operator uses plain text, not wildcards
    // Use type assertion to fix TypeScript error
    const posts = await client.fetch<Post[]>(searchPostsQuery, {
      query: query.trim(),
    } as any);
    return posts.map(mapSanityPostToPost).filter((post: Post | null): post is Post => post !== null);
  } catch (error) {
    console.error("Error searching posts:", error);
    return [];
  }
}


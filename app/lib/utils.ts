// Utility functions

import type { Post } from "./types";

/**
 * Generate a URL-friendly slug from a string
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove diacritics
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .trim();
}

/**
 * Format date string to Vietnamese format
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(dateObj);
}

/**
 * Calculate reading time from content length
 */
export function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} phút đọc`;
}

/**
 * Get excerpt from content
 */
export function getExcerpt(content: string, maxLength: number = 150): string {
  if (content.length <= maxLength) return content;
  return content.slice(0, maxLength).trim() + "...";
}

/**
 * Find post by ID
 */
export function findPostById(posts: Post[], id: number | string): Post | undefined {
  const postId = typeof id === "string" ? Number(id) : id;
  return posts.find((post) => post.id === postId);
}

/**
 * Filter posts by category
 */
export function filterPostsByCategory(posts: Post[], category: string): Post[] {
  return posts.filter((post) => post.category === category);
}

/**
 * Get related posts (excluding current post)
 */
export function getRelatedPosts(
  posts: Post[],
  currentPostId: number,
  limit: number = 3
): Post[] {
  return posts
    .filter((post) => post.id !== currentPostId)
    .slice(0, limit);
}


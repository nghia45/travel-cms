// Type definitions for the application

export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  location?: string;
  slug?: string;
}

export interface Category {
  name: string;
  icon: string;
  count: number;
  color: string;
  slug: string;
  description?: string;
  highlights?: string[];
}

export interface Destination {
  name: string;
  description: string;
  region: string;
}

export interface TravelTip {
  category: string;
  items: string[];
}

export interface NavigationItem {
  label: string;
  href: string;
}


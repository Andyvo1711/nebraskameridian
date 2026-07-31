export const CATEGORIES = [
  "nebraska",
  "politics",
  "business",
  "agriculture",
  "technology",
  "environment",
  "travel",
  "beauty-wellness",
  "sports",
  "culture",
  "opinion",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "omaha",
  "lincoln",
  "bellevue",
  "grand-island",
  "kearney",
  "hastings",
  "north-platte",
  "scottsbluff",
  "norfolk",
  "fremont",
  "eastern-nebraska",
  "central-nebraska",
  "western-nebraska",
  "the-panhandle",
  "the-sandhills",
  "platte-valley",
  "rural-nebraska",
] as const;

export type Location = (typeof LOCATIONS)[number];

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  category: Category;
  location?: string;
  image?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: number;
  hasValidDate: boolean;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTime: number;
  hasValidDate: boolean;
}

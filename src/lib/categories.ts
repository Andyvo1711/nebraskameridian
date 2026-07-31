import { CATEGORIES, type Category } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface CategoryMeta {
  slug: Category;
  /** Editorial section name used in breadcrumbs, nav, and page headings. */
  label: string;
  /** Plain technical name, used as a sub-label where the editorial name is shared by several categories. */
  technicalLabel: string;
  subtitle: string;
  description: string;
}

const CATEGORY_META: Record<Category, CategoryMeta> = {
  nebraska: {
    slug: "nebraska",
    label: "Nebraska",
    technicalLabel: "Nebraska",
    subtitle: "Statewide reporting, coast to coast of the Cornhusker State.",
    description:
      "Statewide Nebraska reporting on the people, places, and decisions connecting cities, small towns, and open land across the state.",
  },
  politics: {
    slug: "politics",
    label: "Groundwork",
    technicalLabel: "Politics",
    subtitle: "Decisions beneath the headlines.",
    description:
      "Legislative coverage, state government, elections, and public-policy reporting from Lincoln and communities across Nebraska.",
  },
  business: {
    slug: "business",
    label: "The Exchange",
    technicalLabel: "Business",
    subtitle: "Where land, work, goods, data, and ideas move.",
    description:
      "Nebraska business news — banking, manufacturing, logistics, small business, and the economic forces moving across the state.",
  },
  agriculture: {
    slug: "agriculture",
    label: "The Exchange",
    technicalLabel: "Agriculture",
    subtitle: "Where land, work, goods, data, and ideas move.",
    description:
      "Agriculture and agritech reporting on production, land, water, and the workforce behind Nebraska's largest industry.",
  },
  technology: {
    slug: "technology",
    label: "The Exchange",
    technicalLabel: "Technology",
    subtitle: "Where land, work, goods, data, and ideas move.",
    description:
      "Technology, data infrastructure, and innovation reporting from Nebraska's growing cities and research institutions.",
  },
  environment: {
    slug: "environment",
    label: "The Platte",
    technicalLabel: "Environment",
    subtitle: "A river crossing the state. A story connecting it.",
    description:
      "Water, wildlife, conservation, and environmental policy reporting centered on the Platte River and the land it shapes.",
  },
  travel: {
    slug: "travel",
    label: "Open Country",
    technicalLabel: "Travel",
    subtitle: "Beyond the cities, Nebraska continues in every direction.",
    description:
      "Travel, outdoor recreation, and rural-life reporting from the Sandhills, the Panhandle, and Nebraska's open country.",
  },
  "beauty-wellness": {
    slug: "beauty-wellness",
    label: "Well Made",
    technicalLabel: "Beauty & Wellness",
    subtitle: "Care, craft, and standards in everyday life.",
    description:
      "Consumer-focused reporting on Nebraska's beauty and wellness businesses — pricing transparency, cleanliness, and service quality.",
  },
  sports: {
    slug: "sports",
    label: "Field & Court",
    technicalLabel: "Sports",
    subtitle: "Nebraska sports, from Memorial Stadium to the county fairgrounds.",
    description:
      "College, professional, high school, and community athletics reporting from across Nebraska.",
  },
  culture: {
    slug: "culture",
    label: "After Sundown",
    technicalLabel: "Culture",
    subtitle: "Nebraska's cultural life, after the workday ends.",
    description:
      "Arts, music, dining, and entertainment reporting on the creative life of Nebraska's cities and communities.",
  },
  opinion: {
    slug: "opinion",
    label: "Longitude",
    technicalLabel: "Opinion",
    subtitle: "Looking farther than the daily headline.",
    description:
      "Editorials, analysis, and guest essays on the issues and ideas defining Nebraska's future.",
  },
};

export function getAllCategories(): CategoryMeta[] {
  return CATEGORIES.map((slug) => CATEGORY_META[slug]);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export function normalizeCategorySlug(value: unknown): Category | null {
  const normalized = normalizeSlug(value);
  return isCategory(normalized) ? normalized : null;
}

export function getCategoryMeta(slug: unknown): CategoryMeta | null {
  const category = normalizeCategorySlug(slug);
  return category ? CATEGORY_META[category] : null;
}

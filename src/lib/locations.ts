import { LOCATIONS, type Location } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface LocationMeta {
  slug: Location;
  label: string;
  coordinate?: string;
  description: string;
}

const LOCATION_META: Record<Location, LocationMeta> = {
  omaha: {
    slug: "omaha",
    label: "Omaha",
    coordinate: "41.2565° N / 95.9345° W",
    description: "Metro growth, industry, and neighborhood reporting from Nebraska's largest city.",
  },
  lincoln: {
    slug: "lincoln",
    label: "Lincoln",
    coordinate: "40.8136° N / 96.7026° W",
    description: "State government, education, and community life from Nebraska's capital city.",
  },
  bellevue: {
    slug: "bellevue",
    label: "Bellevue",
    coordinate: "41.1544° N / 95.9145° W",
    description: "Local government, schools, and community reporting from Bellevue and Sarpy County.",
  },
  "grand-island": {
    slug: "grand-island",
    label: "Grand Island",
    coordinate: "40.9264° N / 98.3420° W",
    description: "Central Nebraska's industry and community hub, reported from the ground up.",
  },
  kearney: {
    slug: "kearney",
    label: "Kearney",
    coordinate: "40.6994° N / 99.0817° W",
    description: "Education, small business, and the crossroads of the Platte Valley.",
  },
  hastings: {
    slug: "hastings",
    label: "Hastings",
    coordinate: "40.5861° N / 98.3887° W",
    description: "Community and economic reporting from south-central Nebraska.",
  },
  "north-platte": {
    slug: "north-platte",
    label: "North Platte",
    coordinate: "41.1239° N / 100.7654° W",
    description: "Rail, ranching, and western Nebraska community reporting.",
  },
  scottsbluff: {
    slug: "scottsbluff",
    label: "Scottsbluff",
    coordinate: "41.8666° N / 103.6672° W",
    description: "Panhandle news, agriculture, and community life near the Wyoming border.",
  },
  norfolk: {
    slug: "norfolk",
    label: "Norfolk",
    coordinate: "41.9911° N / 97.4170° W",
    description: "Northeast Nebraska industry, agriculture, and community coverage.",
  },
  fremont: {
    slug: "fremont",
    label: "Fremont",
    coordinate: "41.4331° N / 96.4981° W",
    description: "Growth and industry reporting from the Elkhorn and Platte river valleys.",
  },
  "eastern-nebraska": {
    slug: "eastern-nebraska",
    label: "Eastern Nebraska",
    description: "Community and regional reporting from the Missouri River corridor east of Lincoln.",
  },
  "central-nebraska": {
    slug: "central-nebraska",
    label: "Central Nebraska",
    description: "Regional reporting from the Platte Valley and the state's agricultural center.",
  },
  "western-nebraska": {
    slug: "western-nebraska",
    label: "Western Nebraska",
    description: "Regional reporting from the Panhandle, the high plains, and the Wyoming and Colorado borders.",
  },
  "the-panhandle": {
    slug: "the-panhandle",
    label: "The Panhandle",
    description: "News from Nebraska's westernmost region, from Scottsbluff to Chadron.",
  },
  "the-sandhills": {
    slug: "the-sandhills",
    label: "The Sandhills",
    description: "Reporting from one of the largest intact grassland ecosystems in the world.",
  },
  "platte-valley": {
    slug: "platte-valley",
    label: "Platte Valley",
    description: "Coverage of the communities, water, and agriculture along the Platte River corridor.",
  },
  "rural-nebraska": {
    slug: "rural-nebraska",
    label: "Rural Nebraska",
    description: "Stories from Nebraska's rural counties, small towns, and open-land communities.",
  },
};

export function getAllLocations(): LocationMeta[] {
  return LOCATIONS.map((slug) => LOCATION_META[slug]);
}

export function isLocation(value: unknown): value is Location {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function normalizeLocationSlug(value: unknown): Location | null {
  const normalized = normalizeSlug(value);
  return isLocation(normalized) ? normalized : null;
}

export function getLocationMeta(slug: unknown): LocationMeta | null {
  const location = normalizeLocationSlug(slug);
  return location ? LOCATION_META[location] : null;
}

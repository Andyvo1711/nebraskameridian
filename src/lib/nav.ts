export interface NavItem {
  label: string;
  href: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: "Nebraska", href: "/category/nebraska" },
  { label: "Groundwork", href: "/category/politics" },
  { label: "The Exchange", href: "/category/business" },
  { label: "The Platte", href: "/category/environment" },
  { label: "Open Country", href: "/category/travel" },
  { label: "Well Made", href: "/category/beauty-wellness" },
  { label: "Field & Court", href: "/category/sports" },
  { label: "Culture", href: "/category/culture" },
  { label: "Longitude", href: "/category/opinion" },
];

export const REGIONS_NAV: NavItem[] = [
  { label: "Omaha", href: "/local/omaha" },
  { label: "Lincoln", href: "/local/lincoln" },
  { label: "Bellevue", href: "/local/bellevue" },
  { label: "Grand Island", href: "/local/grand-island" },
  { label: "Kearney", href: "/local/kearney" },
  { label: "North Platte", href: "/local/north-platte" },
  { label: "Scottsbluff", href: "/local/scottsbluff" },
  { label: "Eastern Nebraska", href: "/local/eastern-nebraska" },
  { label: "Central Nebraska", href: "/local/central-nebraska" },
  { label: "Western Nebraska", href: "/local/western-nebraska" },
  { label: "The Panhandle", href: "/local/the-panhandle" },
  { label: "The Sandhills", href: "/local/the-sandhills" },
  { label: "Platte Valley", href: "/local/platte-valley" },
  { label: "Rural Nebraska", href: "/local/rural-nebraska" },
];

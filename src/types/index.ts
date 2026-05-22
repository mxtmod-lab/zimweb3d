export type NavItem = {
  title: string;
  href: string;
};

export type FeaturedStat = {
  label: string;
  value: string;
  description: string;
};

export type HeritageLocation = {
  id: number;
  name: string;
  slug: string;
  lat: number;
  lng: number;
  altitude?: number | null;
  description?: string | null;
  category: string;
  highlight?: string;
  period?: string;
  cameraHeight?: number;
};

export type ArtifactCardData = {
  id: number;
  title: string;
  slug: string;
  description: string;
  type: string;
  era: string;
  material: string;
  region: string;
  image: string;
  modelUrl?: string;
};

export type StoryPreview = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  year: string;
};

export type TourPreview = {
  id: number;
  title: string;
  slug: string;
  image: string;
  description: string;
};

export type EventPreview = {
  id: number;
  title: string;
  slug: string;
  date: string;
  description: string;
};

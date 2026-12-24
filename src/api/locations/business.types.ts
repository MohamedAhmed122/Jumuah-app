import type { ContactLinks, OpeningHours } from "./locations.types";

export type BusinessSection = "food" | "other";

export type FoodPlaceCategory = "restaurant" | "grocery" | "fast_food" | "supermarket_halal";

export interface BusinessCategory {
  businessCount: number;
  id: string;
  name: string;
  section: BusinessSection;
}

export interface Business extends ContactLinks {
  address?: string;
  averageMealCost?: number;
  categories?: Omit<BusinessCategory, "businessCount">[];
  categoryIds?: string[];
  category?: FoodPlaceCategory;
  city: string;
  country: string;
  descriptionHtml: string;
  discountPercent?: number;
  foodCategories?: string[];
  gallery?: string[];
  hours?: string;
  id: string;
  image: string;
  lat?: number;
  lng?: number;
  locationType?: "shop" | "mobile";
  name: string;
  openingHours?: OpeningHours;
  promoCode?: string;
  sections?: BusinessSection[];
  serviceAllLithuania?: boolean;
  serviceCities?: string[];
}

export type HalalPlace = Business;

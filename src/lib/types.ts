export interface Product {
  id: string;
  brand: string;
  title: string;
  color: string;
  hex: string;
  price: string;
  link: string;
  imageUrl: string;
  description: string[];
}

export interface Swatch {
  id: string;
  color: string;
  hex: string;
}

export interface ScannedItem {
  id: string;
  path: string;
  color: string;
}

export interface RailItem {
  id: string;
  tint: string;
  bg: string;
  bgSize: string;
  color: string;
}

export interface Rail {
  cat: CategoryKey;
  label: string;
  scan: boolean;
  items: RailItem[];
}

export type View = "home" | "wishlist" | "trial";
export type TrialTab = "wardrobe" | "saved";
export type SheetState = "peek" | "std" | "deep";
export type GenState = "idle" | "loading" | "done";
export type ScanState = "idle" | "scanning";
export type FilterCat = "tops" | "bottoms" | "shoes";
export type CategoryKey =
  | "tops"
  | "bottoms"
  | "outerwear"
  | "shoes"
  | "accessories";

import type { CategoryKey, Product, Swatch } from "./types";

export const SCAN_CUTOUTS: Record<CategoryKey, string> = {
  tops: "/generated/scan-tops.png",
  bottoms: "/generated/scan-bottoms.png",
  outerwear: "/generated/scan-outerwear.png",
  shoes: "/generated/scan-shoes.png",
  accessories: "/generated/scan-accessories.png",
};

export const CATS: ReadonlyArray<"tops" | "bottoms" | "shoes"> = [
  "tops",
  "bottoms",
  "shoes",
];

export const catMatch: Record<"tops" | "bottoms" | "outerwear", RegExp> = {
  tops: /shirt|tee|tank|knit|polo|blouse|cardigan|lambswool|overshirt|dress|slip/i,
  bottoms: /trouser|denim|skirt|chino/i,
  outerwear: /coat|jacket|blazer|overcoat/i,
};

// No real footwear/accessories in the catalog — synthesize neutral swatches.
export const SHOES: Swatch[] = [
  { id: "sh1", color: "white", hex: "#EDEAE3" },
  { id: "sh2", color: "sand", hex: "#D8C7A8" },
  { id: "sh3", color: "tan", hex: "#B98E5E" },
  { id: "sh4", color: "grey", hex: "#9C9A98" },
  { id: "sh5", color: "brown", hex: "#6B4A30" },
  { id: "sh6", color: "black", hex: "#1A1A1C" },
];

export const ACCESSORIES: Swatch[] = [
  { id: "ac1", color: "cream", hex: "#ECE5D6" },
  { id: "ac2", color: "tan", hex: "#B98E5E" },
  { id: "ac3", color: "silver", hex: "#C8C8CC" },
  { id: "ac4", color: "gold", hex: "#C2A04F" },
  { id: "ac5", color: "navy", hex: "#28324A" },
  { id: "ac6", color: "black", hex: "#1A1A1C" },
];

export const GEN_LOOKS: string[] = [
  "/generated/trial-look-a.jpg",
  "/generated/trial-look-b.jpg",
];

export const PRODUCTS: Product[] = [
  { id: "p01", brand: "COS", title: "Boxy Poplin Shirt", color: "chalk", hex: "#F2F0EC", price: "£69", link: "#", imageUrl: "/uploads/pasted-1781895814115-0.png", description: ["Crisp organic cotton poplin.", "A relaxed, squared silhouette.", "Quiet enough to wear with anything."] },
  { id: "p02", brand: "Arket", title: "Wide Wool Trouser", color: "ivory", hex: "#EFEAE0", price: "£89", link: "#", imageUrl: "/uploads/pasted-1781895826134-0.png", description: ["Pressed double-pleat front.", "Falls clean from the hip.", "Warm winter-weight wool."] },
  { id: "p03", brand: "Massimo Dutti", title: "Bone Knit Tank", color: "bone", hex: "#E9E3D6", price: "£45", link: "#", imageUrl: "/uploads/pasted-1781895590727-0.png", description: ["Fine-gauge ribbed knit.", "A second-skin layer.", "Holds its shape all day."] },
  { id: "p04", brand: "Weekday", title: "Oat Oversized Tee", color: "oat", hex: "#E2DACB", price: "£25", link: "#", imageUrl: "/uploads/pasted-1781895803452-0.png", description: ["Heavyweight combed jersey.", "Dropped shoulder, long body.", "Softens with every wash."] },
  { id: "p05", brand: "Uniqlo", title: "Powder Oxford Shirt", color: "powder", hex: "#D7E0EC", price: "£35", link: "#", imageUrl: "", description: ["Classic button-down collar.", "A soft, washed blue.", "Tailored but never tight."] },
  { id: "p06", brand: "COS", title: "Sky Linen Dress", color: "sky", hex: "#BFD2E6", price: "£99", link: "#", imageUrl: "", description: ["Breathable washed linen.", "A column that skims, not clings.", "Made for long warm evenings."] },
  { id: "p07", brand: "Zara", title: "Cornflower Knit", color: "cornflower", hex: "#A7BEDD", price: "£49", link: "#", imageUrl: "/uploads/pasted-1781895653218-0.png", description: ["Soft merino-blend yarn.", "A clear, calm blue.", "Crew neck, true to size."] },
  { id: "p08", brand: "& Other Stories", title: "Slate Wrap Coat", color: "slate", hex: "#7E91AC", price: "£165", link: "#", imageUrl: "/uploads/pasted-1781895630281-0.png", description: ["Unstructured wrap silhouette.", "Tie belt, no buttons.", "Felted wool with weight."] },
  { id: "p09", brand: "Acne Studios", title: "Indigo Denim", color: "indigo", hex: "#3E4E6E", price: "£190", link: "#", imageUrl: "", description: ["Rigid Japanese selvedge.", "A deep, even indigo.", "Straight leg, high rise."] },
  { id: "p10", brand: "Mango", title: "Navy Tailored Blazer", color: "navy", hex: "#28324A", price: "£119", link: "#", imageUrl: "/uploads/pasted-1781895774360-0.png", description: ["Single-breasted, two button.", "Lightly padded shoulder.", "A wardrobe anchor."] },
  { id: "p11", brand: "Arket", title: "Sage Overshirt", color: "sage", hex: "#C3CDBC", price: "£79", link: "#", imageUrl: "/uploads/pasted-1781895696870-0.png", description: ["Brushed cotton twill.", "A muted garden green.", "Wear open or buttoned."] },
  { id: "p12", brand: "COS", title: "Moss Pleated Skirt", color: "moss", hex: "#9AA98C", price: "£89", link: "#", imageUrl: "", description: ["Knife pleats, midi length.", "A soft, dusty green.", "Moves with every step."] },
  { id: "p13", brand: "Massimo Dutti", title: "Olive Field Jacket", color: "olive", hex: "#76794F", price: "£135", link: "#", imageUrl: "/uploads/pasted-1781895705678-0.png", description: ["Four-pocket utility cut.", "Garment-dyed olive.", "Built to be lived in."] },
  { id: "p14", brand: "Weekday", title: "Forest Cord Trouser", color: "forest", hex: "#4E5A3E", price: "£59", link: "#", imageUrl: "", description: ["Fine-wale corduroy.", "A deep forest green.", "Tapered, cropped ankle."] },
  { id: "p15", brand: "Uniqlo", title: "Butter Lambswool", color: "butter", hex: "#EEE2B0", price: "£39", link: "#", imageUrl: "/uploads/pasted-1781895751937-0.png", description: ["Pure lambswool knit.", "A soft, pale yellow.", "Lightweight and warm."] },
  { id: "p16", brand: "Zara", title: "Ochre Slip Dress", color: "ochre", hex: "#D9B25C", price: "£55", link: "#", imageUrl: "", description: ["Bias-cut satin finish.", "A warm golden ochre.", "Drapes close to the body."] },
  { id: "p17", brand: "Mango", title: "Mustard Cardigan", color: "mustard", hex: "#C39427", price: "£65", link: "#", imageUrl: "", description: ["Chunky button knit.", "A rich, earthy mustard.", "Deep patch pockets."] },
  { id: "p18", brand: "& Other Stories", title: "Terracotta Blouse", color: "terracotta", hex: "#C97B57", price: "£69", link: "#", imageUrl: "/uploads/pasted-1781895737755-0.png", description: ["Fluid viscose drape.", "A sun-baked terracotta.", "Tie neck, full sleeve."] },
  { id: "p19", brand: "COS", title: "Rust Wool Coat", color: "rust", hex: "#A85A38", price: "£225", link: "#", imageUrl: "/uploads/pasted-1781895573069-0.png", description: ["Double-faced wool.", "A burnished rust tone.", "Falls to mid-calf."] },
  { id: "p20", brand: "Acne Studios", title: "Brick Knit Polo", color: "brick", hex: "#8F4631", price: "£120", link: "#", imageUrl: "/uploads/pasted-1781895603989-0.png", description: ["Open-collar knit polo.", "A muted, dusty brick.", "Ribbed trims."] },
  { id: "p21", brand: "Massimo Dutti", title: "Crimson Silk Shirt", color: "crimson", hex: "#8A2E32", price: "£99", link: "#", imageUrl: "/uploads/pasted-1781895726600-0.png", description: ["Sandwashed pure silk.", "A deep heraldic crimson.", "Relaxed camp collar."] },
  { id: "p22", brand: "Mango", title: "Burgundy Trouser", color: "burgundy", hex: "#5E2A33", price: "£75", link: "#", imageUrl: "/uploads/pasted-1781895615609-0.png", description: ["Pressed straight leg.", "A dark wine burgundy.", "Wool-blend suiting."] },
  { id: "p23", brand: "Arket", title: "Camel Overcoat", color: "camel", hex: "#C2A074", price: "£199", link: "#", imageUrl: "/uploads/pasted-1781895644206-0.png", description: ["Timeless camel wool.", "A soft sand-gold hue.", "Concealed placket."] },
  { id: "p24", brand: "Uniqlo", title: "Tobacco Chino", color: "tobacco", hex: "#9A7144", price: "£35", link: "#", imageUrl: "", description: ["Brushed cotton twill.", "A warm tobacco brown.", "Slim, tailored fit."] },
  { id: "p25", brand: "Weekday", title: "Chocolate Knit", color: "chocolate", hex: "#6B4A30", price: "£55", link: "#", imageUrl: "", description: ["Soft alpaca blend.", "A deep chocolate brown.", "Roll neck, full length."] },
  { id: "p26", brand: "COS", title: "Espresso Leather", color: "espresso", hex: "#46301F", price: "£280", link: "#", imageUrl: "", description: ["Vegetable-tanned leather.", "A dark espresso finish.", "Ages beautifully."] },
  { id: "p27", brand: "Zara", title: "Charcoal Wide Knit", color: "charcoal", hex: "#3A3A3C", price: "£49", link: "#", imageUrl: "/uploads/pasted-1781895716477-0.png", description: ["Heavy ribbed knit.", "A soft charcoal grey.", "Generous, easy fit."] },
  { id: "p28", brand: "Acne Studios", title: "Graphite Trouser", color: "graphite", hex: "#2C2C2E", price: "£150", link: "#", imageUrl: "/uploads/pasted-1781895785205-0.png", description: ["Sharp pressed crease.", "A near-black graphite.", "Tailored, high waist."] },
  { id: "p29", brand: "Massimo Dutti", title: "Onyx Silk Dress", color: "onyx", hex: "#1A1A1C", price: "£139", link: "#", imageUrl: "/uploads/pasted-1781895686736-0.png", description: ["Fluid black silk.", "An inky, even onyx.", "Cut on the bias."] },
  { id: "p30", brand: "Mango", title: "Black Wool Suit", color: "black", hex: "#101012", price: "£165", link: "#", imageUrl: "/uploads/pasted-1781895766136-0.png", description: ["Crisp black suiting.", "A true, deep black.", "Razor-clean tailoring."] },
];

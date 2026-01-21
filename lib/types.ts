export type ClothingCategory = "tops" | "bottoms" | "accessories" | "shoes" | "outerwear"

export interface ClothingItem {
  id: string
  name: string
  category: ClothingCategory
  imageUrl: string
  dominantColor: string
  colorName: string
  createdAt: string
}

export interface Outfit {
  id: string
  name: string
  items: string[] // Array of clothing item IDs
  createdAt: string
}

export interface OutfitSuggestion {
  top?: ClothingItem
  bottom?: ClothingItem
  accessory?: ClothingItem
  shoes?: ClothingItem
  outerwear?: ClothingItem
  matchScore: number
  reason: string
}

export const CATEGORY_LABELS: Record<ClothingCategory, string> = {
  tops: "Tops",
  bottoms: "Bottoms",
  accessories: "Accessories",
  shoes: "Shoes",
  outerwear: "Outerwear",
}

export const COLOR_PALETTE = [
  { name: "Black", hex: "#1a1a1a", category: "neutral" },
  { name: "White", hex: "#ffffff", category: "neutral" },
  { name: "Gray", hex: "#6b7280", category: "neutral" },
  { name: "Navy", hex: "#1e3a5f", category: "cool" },
  { name: "Blue", hex: "#3b82f6", category: "cool" },
  { name: "Light Blue", hex: "#93c5fd", category: "cool" },
  { name: "Teal", hex: "#14b8a6", category: "cool" },
  { name: "Green", hex: "#22c55e", category: "cool" },
  { name: "Olive", hex: "#65a30d", category: "neutral" },
  { name: "Red", hex: "#ef4444", category: "warm" },
  { name: "Burgundy", hex: "#881337", category: "warm" },
  { name: "Orange", hex: "#f97316", category: "warm" },
  { name: "Yellow", hex: "#eab308", category: "warm" },
  { name: "Pink", hex: "#ec4899", category: "warm" },
  { name: "Brown", hex: "#92400e", category: "neutral" },
  { name: "Beige", hex: "#d4a574", category: "neutral" },
  { name: "Cream", hex: "#fef3c7", category: "neutral" },
] as const

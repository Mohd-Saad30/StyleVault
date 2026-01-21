import type { ClothingItem, OutfitSuggestion } from "./types"
import { COLOR_PALETTE } from "./types"

// Get the color category (warm, cool, neutral) from a hex color
function getColorCategory(hex: string): "warm" | "cool" | "neutral" {
  const color = COLOR_PALETTE.find((c) => c.hex.toLowerCase() === hex.toLowerCase())
  return color?.category || "neutral"
}

// Calculate color brightness (0-255)
function getColorBrightness(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return (r * 299 + g * 587 + b * 114) / 1000
}

// Check if color is light (brightness > 128)
function isLightColor(hex: string): boolean {
  return getColorBrightness(hex) > 128
}

// Color matching rules
const MATCHING_RULES = {
  // Neutrals go with everything
  neutral: ["warm", "cool", "neutral"],
  // Warm colors pair well with neutrals and other warm colors
  warm: ["warm", "neutral"],
  // Cool colors pair well with neutrals and other cool colors
  cool: ["cool", "neutral"],
}

// Check if two colors match well
function colorsMatch(color1: string, color2: string): boolean {
  const cat1 = getColorCategory(color1)
  const cat2 = getColorCategory(color2)
  return MATCHING_RULES[cat1].includes(cat2)
}

// Rule: Light top + dark bottom is classic
function hasGoodContrast(topColor: string, bottomColor: string): boolean {
  const topLight = isLightColor(topColor)
  const bottomLight = isLightColor(bottomColor)
  // Good contrast: different brightness levels
  return topLight !== bottomLight
}

// Shuffle array using Fisher-Yates algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Generate outfit suggestions based on color matching and rules
export function generateOutfitSuggestions(
  items: ClothingItem[],
  count: number = 3
): OutfitSuggestion[] {
  const tops = shuffleArray(items.filter((i) => i.category === "tops"))
  const bottoms = shuffleArray(items.filter((i) => i.category === "bottoms"))
  const accessories = shuffleArray(items.filter((i) => i.category === "accessories"))
  const shoes = shuffleArray(items.filter((i) => i.category === "shoes"))
  const outerwear = shuffleArray(items.filter((i) => i.category === "outerwear"))

  if (tops.length === 0 || bottoms.length === 0) {
    return []
  }

  const suggestions: OutfitSuggestion[] = []

  for (const top of tops) {
    for (const bottom of bottoms) {
      let score = 0
      const reasons: string[] = []

      // Rule 1: Color harmony (40 points max)
      if (colorsMatch(top.dominantColor, bottom.dominantColor)) {
        score += 40
        reasons.push("Colors harmonize well together")
      }

      // Rule 2: Contrast rule - light top dark bottom or vice versa (30 points)
      if (hasGoodContrast(top.dominantColor, bottom.dominantColor)) {
        score += 30
        if (isLightColor(top.dominantColor) && !isLightColor(bottom.dominantColor)) {
          reasons.push("Classic light top + dark bottom combination")
        } else {
          reasons.push("Good contrast between pieces")
        }
      }

      // Rule 3: Neutral pairing bonus (20 points)
      const topCat = getColorCategory(top.dominantColor)
      const bottomCat = getColorCategory(bottom.dominantColor)
      if (topCat === "neutral" || bottomCat === "neutral") {
        score += 20
        reasons.push("Neutral base allows versatile styling")
      }

      // Find matching accessories
      let matchingAccessory: ClothingItem | undefined
      for (const acc of accessories) {
        if (
          colorsMatch(acc.dominantColor, top.dominantColor) ||
          colorsMatch(acc.dominantColor, bottom.dominantColor)
        ) {
          matchingAccessory = acc
          score += 10
          reasons.push("Accessory complements the outfit")
          break
        }
      }

      // Find matching shoes
      let matchingShoes: ClothingItem | undefined
      for (const shoe of shoes) {
        if (
          colorsMatch(shoe.dominantColor, bottom.dominantColor) ||
          getColorCategory(shoe.dominantColor) === "neutral"
        ) {
          matchingShoes = shoe
          score += 10
          break
        }
      }

      // Find matching outerwear
      let matchingOuterwear: ClothingItem | undefined
      for (const outer of outerwear) {
        if (
          colorsMatch(outer.dominantColor, top.dominantColor) ||
          getColorCategory(outer.dominantColor) === "neutral"
        ) {
          matchingOuterwear = outer
          break
        }
      }

      suggestions.push({
        top,
        bottom,
        accessory: matchingAccessory,
        shoes: matchingShoes,
        outerwear: matchingOuterwear,
        matchScore: score,
        reason: reasons.join(". ") || "Basic outfit combination",
      })
    }
  }

  // Sort by score and return top suggestions
  return suggestions.sort((a, b) => b.matchScore - a.matchScore).slice(0, count)
}

// Extract dominant color from image using canvas
export async function extractDominantColor(imageUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      if (!ctx) {
        resolve("#6b7280") // Default gray
        return
      }

      // Sample a small version of the image
      const size = 50
      canvas.width = size
      canvas.height = size
      ctx.drawImage(img, 0, 0, size, size)

      const imageData = ctx.getImageData(0, 0, size, size).data
      let r = 0,
        g = 0,
        b = 0,
        count = 0

      // Sample pixels, skipping very light/dark pixels (likely background)
      for (let i = 0; i < imageData.length; i += 16) {
        const pr = imageData[i]
        const pg = imageData[i + 1]
        const pb = imageData[i + 2]
        const brightness = (pr + pg + pb) / 3

        // Skip very white or very black pixels
        if (brightness > 20 && brightness < 235) {
          r += pr
          g += pg
          b += pb
          count++
        }
      }

      if (count > 0) {
        r = Math.round(r / count)
        g = Math.round(g / count)
        b = Math.round(b / count)
      }

      const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`
      resolve(hex)
    }
    img.onerror = () => resolve("#6b7280")
    img.src = imageUrl
  })
}

// Find closest color name from palette
export function findClosestColorName(hex: string): string {
  let closestColor = COLOR_PALETTE[0]
  let minDistance = Infinity

  const r1 = parseInt(hex.slice(1, 3), 16)
  const g1 = parseInt(hex.slice(3, 5), 16)
  const b1 = parseInt(hex.slice(5, 7), 16)

  for (const color of COLOR_PALETTE) {
    const r2 = parseInt(color.hex.slice(1, 3), 16)
    const g2 = parseInt(color.hex.slice(3, 5), 16)
    const b2 = parseInt(color.hex.slice(5, 7), 16)

    const distance = Math.sqrt(
      Math.pow(r1 - r2, 2) + Math.pow(g1 - g2, 2) + Math.pow(b1 - b2, 2)
    )

    if (distance < minDistance) {
      minDistance = distance
      closestColor = color
    }
  }

  return closestColor.name
}

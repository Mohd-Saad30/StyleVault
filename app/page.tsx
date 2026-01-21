"use client"

import { useState } from "react"
import { NavHeader } from "@/components/nav-header"
import { AddClothingDialog } from "@/components/add-clothing-dialog"
import { ClothingGrid } from "@/components/clothing-grid"
import { useWardrobe } from "@/lib/wardrobe-context"
import { CATEGORY_LABELS, type ClothingCategory } from "@/lib/types"
import { cn } from "@/lib/utils"

const categories = [
  { value: "all", label: "All Items" },
  ...Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
]

export default function WardrobePage() {
  const { items } = useWardrobe()
  const [activeCategory, setActiveCategory] = useState<ClothingCategory | "all">("all")

  const getCategoryCount = (category: string) => {
    if (category === "all") return items.length
    return items.filter((item) => item.category === category).length
  }

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Wardrobe</h1>
            <p className="text-muted-foreground mt-1">
              {items.length} {items.length === 1 ? "item" : "items"} in your collection
            </p>
          </div>
          <AddClothingDialog />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value as ClothingCategory | "all")}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                activeCategory === category.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {category.label}
              <span className="ml-2 text-xs opacity-70">
                ({getCategoryCount(category.value)})
              </span>
            </button>
          ))}
        </div>

        <ClothingGrid filterCategory={activeCategory} />
      </main>
    </div>
  )
}

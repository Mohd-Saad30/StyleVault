"use client"

import { useWardrobe } from "@/lib/wardrobe-context"
import { CATEGORY_LABELS, type ClothingCategory } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

interface ClothingGridProps {
  filterCategory?: ClothingCategory | "all"
  selectable?: boolean
  selectedIds?: string[]
  onSelect?: (id: string) => void
}

export function ClothingGrid({
  filterCategory = "all",
  selectable = false,
  selectedIds = [],
  onSelect,
}: ClothingGridProps) {
  const { items, removeItem } = useWardrobe()

  const filteredItems =
    filterCategory === "all" ? items : items.filter((item) => item.category === filterCategory)

  if (filteredItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        </div>
        <p className="text-muted-foreground font-medium">No items yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          Add some clothes to your wardrobe to get started
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {filteredItems.map((item) => {
        const isSelected = selectedIds.includes(item.id)
        return (
          <div
            key={item.id}
            className={`group relative rounded-xl overflow-hidden border transition-all ${
              selectable ? "cursor-pointer" : ""
            } ${
              isSelected
                ? "border-accent ring-2 ring-accent ring-offset-2"
                : "border-border hover:border-accent/50"
            }`}
            onClick={() => selectable && onSelect?.(item.id)}
            onKeyDown={(e) => {
              if (selectable && (e.key === "Enter" || e.key === " ")) {
                onSelect?.(item.id)
              }
            }}
            role={selectable ? "button" : undefined}
            tabIndex={selectable ? 0 : undefined}
          >
            <div className="aspect-square bg-secondary">
              <img
                src={item.imageUrl || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 bg-card">
              <p className="font-medium text-sm truncate">{item.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <div
                  className="w-3 h-3 rounded-full border border-border"
                  style={{ backgroundColor: item.dominantColor }}
                />
                <span className="text-xs text-muted-foreground">{item.colorName}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {CATEGORY_LABELS[item.category]}
              </span>
            </div>
            {!selectable && (
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation()
                  removeItem(item.id)
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        )
      })}
    </div>
  )
}

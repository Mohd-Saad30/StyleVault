"use client"

import { useState } from "react"
import { NavHeader } from "@/components/nav-header"
import { ClothingGrid } from "@/components/clothing-grid"
import { OutfitCard } from "@/components/outfit-card"
import { useWardrobe } from "@/lib/wardrobe-context"
import { CATEGORY_LABELS, type ClothingCategory } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Layers } from "lucide-react"

export default function OutfitsPage() {
  const { outfits, items, addOutfit } = useWardrobe()
  const [createOpen, setCreateOpen] = useState(false)
  const [outfitName, setOutfitName] = useState("")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState<ClothingCategory | "all">("all")

  const handleSelectItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const handleCreateOutfit = () => {
    if (!outfitName || selectedItems.length === 0) return

    addOutfit({
      id: crypto.randomUUID(),
      name: outfitName,
      items: selectedItems,
      createdAt: new Date().toISOString(),
    })

    setOutfitName("")
    setSelectedItems([])
    setCreateOpen(false)
  }

  const categories = [
    { value: "all", label: "All" },
    ...Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
  ]

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Outfits</h1>
            <p className="text-muted-foreground mt-1">
              {outfits.length} saved {outfits.length === 1 ? "outfit" : "outfits"}
            </p>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2" disabled={items.length === 0}>
                <Plus className="h-4 w-4" />
                Create Outfit
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Outfit</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-6 py-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="outfit-name">Outfit Name</Label>
                  <Input
                    id="outfit-name"
                    value={outfitName}
                    onChange={(e) => setOutfitName(e.target.value)}
                    placeholder="e.g., Casual Friday, Date Night"
                  />
                </div>

                <div>
                  <Label className="mb-3 block">Select Items ({selectedItems.length} selected)</Label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => setActiveCategory(cat.value as ClothingCategory | "all")}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          activeCategory === cat.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                  <ClothingGrid
                    filterCategory={activeCategory}
                    selectable
                    selectedIds={selectedItems}
                    onSelect={handleSelectItem}
                  />
                </div>

                <Button
                  onClick={handleCreateOutfit}
                  disabled={!outfitName || selectedItems.length === 0}
                  className="w-full"
                >
                  Save Outfit
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {outfits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Layers className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground font-medium">No outfits yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Create outfit combinations from your wardrobe
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {outfits.map((outfit) => (
              <OutfitCard key={outfit.id} outfit={outfit} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

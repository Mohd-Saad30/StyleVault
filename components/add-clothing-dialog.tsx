"use client"

import React from "react"

import { useState, useRef } from "react"
import { useWardrobe } from "@/lib/wardrobe-context"
import { extractDominantColor, findClosestColorName } from "@/lib/color-matching"
import { CATEGORY_LABELS, COLOR_PALETTE, type ClothingCategory } from "@/lib/types"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Upload, X } from "lucide-react"

export function AddClothingDialog() {
  const { addItem } = useWardrobe()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [category, setCategory] = useState<ClothingCategory>("tops")
  const [imageUrl, setImageUrl] = useState("")
  const [selectedColor, setSelectedColor] = useState(COLOR_PALETTE[0].hex)
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    const reader = new FileReader()
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string
      setImageUrl(dataUrl)

      // Extract dominant color
      const dominantColor = await extractDominantColor(dataUrl)
      // Find closest palette color
      const closestPaletteColor = COLOR_PALETTE.reduce((closest, color) => {
        const distance = colorDistance(dominantColor, color.hex)
        const closestDistance = colorDistance(dominantColor, closest.hex)
        return distance < closestDistance ? color : closest
      }, COLOR_PALETTE[0])
      setSelectedColor(closestPaletteColor.hex)
      setIsLoading(false)
    }
    reader.readAsDataURL(file)
  }

  const colorDistance = (hex1: string, hex2: string) => {
    const r1 = parseInt(hex1.slice(1, 3), 16)
    const g1 = parseInt(hex1.slice(3, 5), 16)
    const b1 = parseInt(hex1.slice(5, 7), 16)
    const r2 = parseInt(hex2.slice(1, 3), 16)
    const g2 = parseInt(hex2.slice(3, 5), 16)
    const b2 = parseInt(hex2.slice(5, 7), 16)
    return Math.sqrt(Math.pow(r1 - r2, 2) + Math.pow(g1 - g2, 2) + Math.pow(b1 - b2, 2))
  }

  const handleSubmit = () => {
    if (!name || !imageUrl || !category) return

    addItem({
      id: crypto.randomUUID(),
      name,
      category,
      imageUrl,
      dominantColor: selectedColor,
      colorName: findClosestColorName(selectedColor),
      createdAt: new Date().toISOString(),
    })

    setName("")
    setCategory("tops")
    setImageUrl("")
    setSelectedColor(COLOR_PALETTE[0].hex)
    setOpen(false)
  }

  const clearImage = () => {
    setImageUrl("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Clothing
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Clothing Item</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="image">Photo</Label>
            {imageUrl ? (
              <div className="relative">
                <img
                  src={imageUrl || "/placeholder.svg"}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg border border-border"
                />
                <button
                  onClick={clearImage}
                  className="absolute top-2 right-2 p-1 rounded-full bg-background/80 hover:bg-background border border-border"
                  type="button"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-lg hover:border-accent transition-colors cursor-pointer bg-secondary/30"
              >
                <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">Click to upload image</span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Blue Oxford Shirt"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as ClothingCategory)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Dominant Color</Label>
            <div className="flex flex-wrap gap-2">
              {COLOR_PALETTE.map((color) => (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => setSelectedColor(color.hex)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColor === color.hex
                      ? "border-foreground scale-110"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Selected: {findClosestColorName(selectedColor)}
            </p>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!name || !imageUrl || isLoading}
            className="w-full mt-2"
          >
            {isLoading ? "Processing..." : "Add to Wardrobe"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

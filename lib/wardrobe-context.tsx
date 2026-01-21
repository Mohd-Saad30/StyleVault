"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { ClothingItem, Outfit } from "./types"

interface WardrobeContextType {
  items: ClothingItem[]
  outfits: Outfit[]
  addItem: (item: ClothingItem) => void
  removeItem: (id: string) => void
  addOutfit: (outfit: Outfit) => void
  removeOutfit: (id: string) => void
  getItemById: (id: string) => ClothingItem | undefined
  getItemsByCategory: (category: string) => ClothingItem[]
}

const WardrobeContext = createContext<WardrobeContextType | undefined>(undefined)

const STORAGE_KEY_ITEMS = "wardrobe-items"
const STORAGE_KEY_OUTFITS = "wardrobe-outfits"

const SAMPLE_ITEMS: ClothingItem[] = [
  {
    id: "sample-1",
    name: "White T-Shirt",
    category: "tops",
    color: "#FFFFFF",
    imageUrl: "/samples/white-tshirt.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-2",
    name: "Navy Dress Shirt",
    category: "tops",
    color: "#1a365d",
    imageUrl: "/samples/navy-shirt.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-3",
    name: "Black Sweater",
    category: "tops",
    color: "#1a1a1a",
    imageUrl: "/samples/black-sweater.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-4",
    name: "Blue Jeans",
    category: "bottoms",
    color: "#4a69bd",
    imageUrl: "/samples/blue-jeans.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-5",
    name: "Khaki Chinos",
    category: "bottoms",
    color: "#c7a17a",
    imageUrl: "/samples/khaki-chinos.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-6",
    name: "Black Dress Pants",
    category: "bottoms",
    color: "#1a1a1a",
    imageUrl: "/samples/black-pants.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-7",
    name: "White Sneakers",
    category: "shoes",
    color: "#FFFFFF",
    imageUrl: "/samples/white-sneakers.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-8",
    name: "Brown Oxford Shoes",
    category: "shoes",
    color: "#8b4513",
    imageUrl: "/samples/brown-shoes.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-9",
    name: "Silver Watch",
    category: "accessories",
    color: "#c0c0c0",
    imageUrl: "/samples/silver-watch.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "sample-10",
    name: "Brown Leather Jacket",
    category: "outerwear",
    color: "#8b4513",
    imageUrl: "/samples/brown-jacket.jpg",
    createdAt: new Date().toISOString(),
  },
]

export function WardrobeProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ClothingItem[]>([])
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const storedItems = localStorage.getItem(STORAGE_KEY_ITEMS)
    const storedOutfits = localStorage.getItem(STORAGE_KEY_OUTFITS)
    
    if (storedItems) {
      const parsed = JSON.parse(storedItems)
      setItems(parsed.length > 0 ? parsed : SAMPLE_ITEMS)
    } else {
      setItems(SAMPLE_ITEMS)
    }
    if (storedOutfits) {
      setOutfits(JSON.parse(storedOutfits))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items))
    }
  }, [items, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY_OUTFITS, JSON.stringify(outfits))
    }
  }, [outfits, isLoaded])

  const addItem = (item: ClothingItem) => {
    setItems((prev) => [...prev, item])
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
    setOutfits((prev) =>
      prev.map((outfit) => ({
        ...outfit,
        items: outfit.items.filter((itemId) => itemId !== id),
      }))
    )
  }

  const addOutfit = (outfit: Outfit) => {
    setOutfits((prev) => [...prev, outfit])
  }

  const removeOutfit = (id: string) => {
    setOutfits((prev) => prev.filter((outfit) => outfit.id !== id))
  }

  const getItemById = (id: string) => {
    return items.find((item) => item.id === id)
  }

  const getItemsByCategory = (category: string) => {
    return items.filter((item) => item.category === category)
  }

  return (
    <WardrobeContext.Provider
      value={{
        items,
        outfits,
        addItem,
        removeItem,
        addOutfit,
        removeOutfit,
        getItemById,
        getItemsByCategory,
      }}
    >
      {children}
    </WardrobeContext.Provider>
  )
}

export function useWardrobe() {
  const context = useContext(WardrobeContext)
  if (!context) {
    throw new Error("useWardrobe must be used within a WardrobeProvider")
  }
  return context
}

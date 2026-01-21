"use client"

import { useMemo } from "react"

import { useState, useCallback } from "react"
import { NavHeader } from "@/components/nav-header"
import { SuggestionCard } from "@/components/suggestion-card"
import { useWardrobe } from "@/lib/wardrobe-context"
import { generateOutfitSuggestions } from "@/lib/color-matching"
import { Button } from "@/components/ui/button"
import { Sparkles, RefreshCw, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function SuggestionsPage() {
  const { items } = useWardrobe()

  const tops = items.filter((i) => i.category === "tops")
  const bottoms = items.filter((i) => i.category === "bottoms")
  const hasMinimumItems = tops.length > 0 && bottoms.length > 0

  const [suggestions, setSuggestions] = useState<ReturnType<typeof generateOutfitSuggestions>>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Generate suggestions on mount and when items change
  const generateSuggestions = useCallback(() => {
    if (hasMinimumItems) {
      setSuggestions(generateOutfitSuggestions(items, 6))
    } else {
      setSuggestions([])
    }
  }, [items, hasMinimumItems])

  // Initialize suggestions on first render
  if (!isInitialized && hasMinimumItems) {
    setIsInitialized(true)
    setSuggestions(generateOutfitSuggestions(items, 6))
  }

  const handleRefresh = () => {
    generateSuggestions()
  }

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Sparkles className="h-8 w-8 text-accent" />
              Smart Suggestions
            </h1>
            <p className="text-muted-foreground mt-1">
              AI-powered outfit combinations based on color matching
            </p>
          </div>
          {hasMinimumItems && (
            <Button onClick={handleRefresh} variant="outline" className="gap-2 bg-transparent">
              <RefreshCw className="h-4 w-4" />
              Refresh Suggestions
            </Button>
          )}
        </div>

        {!hasMinimumItems ? (
          <div className="flex flex-col items-center justify-center py-16 text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-amber-600" />
            </div>
            <p className="text-foreground font-medium mb-2">Not enough items</p>
            <p className="text-sm text-muted-foreground mb-6">
              Add at least one top and one bottom to your wardrobe to get outfit suggestions.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 text-sm">
              <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg">
                <span className={tops.length > 0 ? "text-green-600" : "text-muted-foreground"}>
                  {tops.length > 0 ? "Tops added" : "Need tops"}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg">
                <span className={bottoms.length > 0 ? "text-green-600" : "text-muted-foreground"}>
                  {bottoms.length > 0 ? "Bottoms added" : "Need bottoms"}
                </span>
              </div>
            </div>
            <Link href="/" className="mt-6">
              <Button>Go to Wardrobe</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-secondary/50 border border-border rounded-xl p-4 mb-8">
              <h2 className="font-medium mb-2">How it works</h2>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>
                  <span className="text-foreground font-medium">Color Harmony:</span> Matches warm
                  colors with warm, cool with cool, and neutrals with everything
                </li>
                <li>
                  <span className="text-foreground font-medium">Contrast Rule:</span> Prefers light
                  tops with dark bottoms for classic styling
                </li>
                <li>
                  <span className="text-foreground font-medium">Neutral Base:</span> Outfits with
                  neutral pieces score higher for versatility
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suggestions.map((suggestion, index) => (
                <SuggestionCard key={index} suggestion={suggestion} index={index} />
              ))}
            </div>

            {suggestions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No suggestions available. Try adding more items to your wardrobe.
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

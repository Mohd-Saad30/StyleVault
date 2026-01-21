"use client"

import type { OutfitSuggestion } from "@/lib/types"
import { useWardrobe } from "@/lib/wardrobe-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Save, Sparkles } from "lucide-react"

interface SuggestionCardProps {
  suggestion: OutfitSuggestion
  index: number
}

export function SuggestionCard({ suggestion, index }: SuggestionCardProps) {
  const { addOutfit } = useWardrobe()

  const items = [
    suggestion.top,
    suggestion.bottom,
    suggestion.accessory,
    suggestion.shoes,
    suggestion.outerwear,
  ].filter((item) => item !== undefined)

  const handleSave = () => {
    addOutfit({
      id: crypto.randomUUID(),
      name: `Suggested Outfit ${index + 1}`,
      items: items.map((item) => item.id),
      createdAt: new Date().toISOString(),
    })
  }

  const getScoreColor = (score: number) => {
    if (score >= 70) return "bg-green-500/10 text-green-700 border-green-200"
    if (score >= 50) return "bg-amber-500/10 text-amber-700 border-amber-200"
    return "bg-secondary text-secondary-foreground"
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            Suggestion {index + 1}
          </CardTitle>
          <Badge variant="outline" className={getScoreColor(suggestion.matchScore)}>
            {suggestion.matchScore}% match
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="grid grid-cols-2 gap-3 mb-4">
          {suggestion.top && (
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Top</span>
              <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
                <img
                  src={suggestion.top.imageUrl || "/placeholder.svg"}
                  alt={suggestion.top.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-medium truncate">{suggestion.top.name}</p>
            </div>
          )}
          {suggestion.bottom && (
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Bottom</span>
              <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
                <img
                  src={suggestion.bottom.imageUrl || "/placeholder.svg"}
                  alt={suggestion.bottom.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-medium truncate">{suggestion.bottom.name}</p>
            </div>
          )}
        </div>

        {(suggestion.accessory || suggestion.shoes || suggestion.outerwear) && (
          <div className="flex gap-2 mb-4">
            {suggestion.accessory && (
              <div className="flex-1 space-y-1">
                <span className="text-xs text-muted-foreground">Accessory</span>
                <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
                  <img
                    src={suggestion.accessory.imageUrl || "/placeholder.svg"}
                    alt={suggestion.accessory.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            {suggestion.shoes && (
              <div className="flex-1 space-y-1">
                <span className="text-xs text-muted-foreground">Shoes</span>
                <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
                  <img
                    src={suggestion.shoes.imageUrl || "/placeholder.svg"}
                    alt={suggestion.shoes.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            {suggestion.outerwear && (
              <div className="flex-1 space-y-1">
                <span className="text-xs text-muted-foreground">Outerwear</span>
                <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
                  <img
                    src={suggestion.outerwear.imageUrl || "/placeholder.svg"}
                    alt={suggestion.outerwear.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1 mb-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="w-4 h-4 rounded-full border border-border"
              style={{ backgroundColor: item.dominantColor }}
              title={item.colorName}
            />
          ))}
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">{suggestion.reason}</p>
      </CardContent>
      <CardFooter className="pt-0">
        <Button onClick={handleSave} variant="outline" className="w-full gap-2 bg-transparent">
          <Save className="h-4 w-4" />
          Save to Outfits
        </Button>
      </CardFooter>
    </Card>
  )
}

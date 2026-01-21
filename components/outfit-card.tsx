"use client"

import { useWardrobe } from "@/lib/wardrobe-context"
import type { Outfit } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2 } from "lucide-react"

interface OutfitCardProps {
  outfit: Outfit
}

export function OutfitCard({ outfit }: OutfitCardProps) {
  const { getItemById, removeOutfit } = useWardrobe()

  const outfitItems = outfit.items
    .map((id) => getItemById(id))
    .filter((item) => item !== undefined)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{outfit.name}</CardTitle>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="grid grid-cols-2 gap-2">
          {outfitItems.slice(0, 4).map((item) => (
            <div key={item.id} className="aspect-square rounded-lg overflow-hidden bg-secondary">
              <img
                src={item.imageUrl || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {outfitItems.length === 0 && (
            <div className="col-span-2 aspect-video flex items-center justify-center bg-secondary rounded-lg">
              <p className="text-sm text-muted-foreground">No items</p>
            </div>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {outfitItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-1 px-2 py-1 bg-secondary rounded-full text-xs"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: item.dominantColor }}
              />
              <span className="truncate max-w-20">{item.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="pt-2">
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive hover:bg-destructive/10 ml-auto"
          onClick={() => removeOutfit(outfit.id)}
        >
          <Trash2 className="h-4 w-4 mr-1" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingBag } from 'lucide-react'
import { Product } from '@/data/products'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice, cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  return (
    <div
      className="group relative"
      onMouseEnter={() => {
        setIsHovered(true)
        if (product.images.length > 1) setCurrentImage(1)
      }}
      onMouseLeave={() => {
        setIsHovered(false)
        setCurrentImage(0)
      }}
    >
      {/* Image */}
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <Image
            src={product.images[currentImage]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {product.new && (
              <Badge variant="enso">New</Badge>
            )}
            {product.bestseller && (
              <Badge variant="default">Bestseller</Badge>
            )}
          </div>

          {/* Quick actions */}
          <div
            className={cn(
              'absolute bottom-0 left-0 right-0 flex gap-2 p-3 transition-all duration-300',
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            )}
          >
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 rounded-none bg-white/90 backdrop-blur-sm hover:bg-white"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Quick Add
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="rounded-none bg-white/90 backdrop-blur-sm hover:bg-white"
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Link>

      {/* Product info */}
      <div className="mt-4 space-y-1">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-medium text-gray-900 hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground">{product.category}</p>
        <div className="flex items-center gap-3">
          <p className="font-semibold">{formatPrice(product.price)}</p>
          {/* Color swatches */}
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color.name}
                className="h-4 w-4 rounded-full border border-gray-300"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

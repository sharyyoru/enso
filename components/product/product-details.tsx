'use client'

import { useState } from 'react'
import { Check, Minus, Plus } from 'lucide-react'
import { Product } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/store/cart-store'
import { useToast } from '@/components/ui/use-toast'
import { formatPrice, cn } from '@/lib/utils'

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const { toast } = useToast()

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: 'Please select a size',
        description: 'Choose a size before adding to cart.',
        variant: 'destructive',
      })
      return
    }

    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColor.name,
      quantity,
      image: product.images[0],
    })

    toast({
      title: 'Added to cart',
      description: `${product.name} (${selectedSize}, ${selectedColor.name}) x ${quantity}`,
    })
  }

  return (
    <div className="space-y-6">
      {/* Badges */}
      <div className="flex gap-2">
        {product.new && <Badge variant="enso">New</Badge>}
        {product.bestseller && <Badge>Bestseller</Badge>}
      </div>

      {/* Title & Price */}
      <div>
        <h1 className="enso-heading-2">{product.name}</h1>
        <p className="mt-2 text-2xl font-bold">{formatPrice(product.price)}</p>
      </div>

      {/* Description */}
      <p className="text-muted-foreground">{product.description}</p>

      <Separator />

      {/* Color Selection */}
      <div>
        <p className="mb-3 font-medium">
          Color: <span className="font-normal">{selectedColor.name}</span>
        </p>
        <div className="flex gap-2">
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              className={cn(
                'h-10 w-10 rounded-full border-2 transition-all',
                selectedColor.name === color.name
                  ? 'border-enso-black scale-110'
                  : 'border-transparent hover:border-gray-300'
              )}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              {selectedColor.name === color.name && (
                <Check
                  className={cn(
                    'h-5 w-5 mx-auto',
                    color.hex === '#FFFFFF' || color.hex === '#FFFDD0'
                      ? 'text-black'
                      : 'text-white'
                  )}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="font-medium">
            Size: <span className="font-normal">{selectedSize || 'Select a size'}</span>
          </p>
          <button className="text-sm underline underline-offset-4">
            Size Guide
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={cn(
                'h-10 min-w-[3rem] px-3 border-2 text-sm font-medium transition-all',
                selectedSize === size
                  ? 'border-enso-black bg-enso-black text-white'
                  : 'border-gray-200 hover:border-enso-black'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <p className="mb-3 font-medium">Quantity</p>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center font-medium">{quantity}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(quantity + 1)}
            disabled={quantity >= 10}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Add to Cart */}
      <Button
        variant="enso"
        size="xl"
        className="w-full"
        onClick={handleAddToCart}
      >
        Add to Cart — {formatPrice(product.price * quantity)}
      </Button>

      {/* Stock Info */}
      <p className="text-sm text-muted-foreground text-center">
        {product.stock > 20
          ? 'In Stock'
          : product.stock > 0
          ? `Only ${product.stock} left in stock`
          : 'Out of Stock'}
      </p>

      <Separator />

      {/* Product Details Accordion */}
      <div className="space-y-4">
        <details className="group">
          <summary className="flex cursor-pointer items-center justify-between font-medium">
            Product Details
            <span className="transition-transform group-open:rotate-180">▼</span>
          </summary>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {product.details.map((detail, i) => (
              <li key={i}>• {detail}</li>
            ))}
          </ul>
        </details>

        <details className="group">
          <summary className="flex cursor-pointer items-center justify-between font-medium">
            Care Instructions
            <span className="transition-transform group-open:rotate-180">▼</span>
          </summary>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {product.care.map((instruction, i) => (
              <li key={i}>• {instruction}</li>
            ))}
          </ul>
        </details>

        <details className="group">
          <summary className="flex cursor-pointer items-center justify-between font-medium">
            Shipping & Returns
            <span className="transition-transform group-open:rotate-180">▼</span>
          </summary>
          <div className="mt-3 text-sm text-muted-foreground space-y-2">
            <p>• Free shipping on orders over $75</p>
            <p>• Standard shipping: 5-7 business days</p>
            <p>• Express shipping: 2-3 business days</p>
            <p>• 30-day hassle-free returns</p>
          </div>
        </details>
      </div>
    </div>
  )
}

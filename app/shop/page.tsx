import { Suspense } from 'react'
import { products } from '@/data/products'
import { ProductCard } from '@/components/product/product-card'
import { ProductFilters } from '@/components/product/product-filters'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop All T-Shirts',
  description: 'Browse our collection of premium T-shirts inspired by Zen philosophy. Crafted from 100% organic cotton with unique Japanese-inspired designs.',
}

interface ShopPageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  const filter = searchParams.filter as string | undefined
  const category = searchParams.category as string | undefined
  const sort = searchParams.sort as string | undefined

  let filteredProducts = [...products]

  // Apply filters
  if (filter === 'new') {
    filteredProducts = filteredProducts.filter((p) => p.new)
  } else if (filter === 'bestseller') {
    filteredProducts = filteredProducts.filter((p) => p.bestseller)
  }

  if (category) {
    filteredProducts = filteredProducts.filter((p) => p.category === category)
  }

  // Apply sorting
  if (sort === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sort === 'name') {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
  }

  return (
    <div className="enso-container py-8 md:py-12">
      {/* Page Header */}
      <div className="mb-8 text-center">
        <h1 className="enso-heading-1 mb-4">
          {filter === 'new'
            ? 'New Arrivals'
            : filter === 'bestseller'
            ? 'Bestsellers'
            : category
            ? `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`
            : 'All T-Shirts'}
        </h1>
        <p className="enso-text-large max-w-2xl mx-auto">
          Premium T-shirts crafted from 100% organic cotton. Each design tells a story.
        </p>
      </div>

      {/* Filters */}
      <Suspense fallback={<div className="h-12" />}>
        <ProductFilters />
      </Suspense>

      {/* Product Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg text-muted-foreground">
            No products found matching your criteria.
          </p>
        </div>
      )}
    </div>
  )
}

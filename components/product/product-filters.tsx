'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'

const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'essentials', label: 'Essentials' },
  { value: 'graphics', label: 'Graphics' },
  { value: 'premium', label: 'Premium' },
]

const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A-Z' },
]

export function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentCategory = searchParams.get('category') || 'all'
  const currentSort = searchParams.get('sort') || 'default'
  const currentFilter = searchParams.get('filter')

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'all' || value === 'default') {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    router.push(`/shop?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push('/shop')
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-4">
      <div className="flex flex-wrap gap-2">
        <Button
          variant={!currentFilter ? 'enso' : 'enso-outline'}
          size="sm"
          onClick={() => {
            const params = new URLSearchParams(searchParams.toString())
            params.delete('filter')
            router.push(`/shop?${params.toString()}`)
          }}
        >
          All
        </Button>
        <Button
          variant={currentFilter === 'new' ? 'enso' : 'enso-outline'}
          size="sm"
          onClick={() => updateParams('filter', 'new')}
        >
          New
        </Button>
        <Button
          variant={currentFilter === 'bestseller' ? 'enso' : 'enso-outline'}
          size="sm"
          onClick={() => updateParams('filter', 'bestseller')}
        >
          Bestsellers
        </Button>
      </div>

      <div className="flex gap-2">
        <Select
          value={currentCategory}
          onValueChange={(value) => updateParams('category', value)}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentSort}
          onValueChange={(value) => updateParams('sort', value)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(currentFilter || currentCategory !== 'all' || currentSort !== 'default') && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear
          </Button>
        )}
      </div>
    </div>
  )
}

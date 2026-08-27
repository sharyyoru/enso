export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  images: string[]
  colors: { name: string; hex: string }[]
  sizes: string[]
  category: string
  featured: boolean
  new: boolean
  bestseller: boolean
  stock: number
  details: string[]
  care: string[]
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'enso-circle-tee',
    name: 'Enso Circle Tee',
    description: 'Our signature piece featuring the iconic brush-stroke enso circle. A symbol of enlightenment, strength, and elegance. This minimalist design embodies the Zen philosophy of finding beauty in simplicity.',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'essentials',
    featured: true,
    new: false,
    bestseller: true,
    stock: 150,
    details: [
      '100% Organic Cotton',
      '180 GSM Premium Weight',
      'Relaxed Fit',
      'Screen Printed Design',
      'Pre-shrunk Fabric',
    ],
    care: [
      'Machine wash cold',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '2',
    slug: 'kanji-flow',
    name: 'Kanji Flow',
    description: 'Traditional Japanese calligraphy meets modern streetwear. The flowing brush strokes represent the continuous journey of self-discovery and personal growth.',
    price: 48,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      'https://images.unsplash.com/photo-1622445275576-721325763afe?w=800&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'graphics',
    featured: true,
    new: true,
    bestseller: false,
    stock: 100,
    details: [
      '100% Organic Cotton',
      '180 GSM Premium Weight',
      'Regular Fit',
      'Water-based Ink Print',
      'Reinforced Stitching',
    ],
    care: [
      'Machine wash cold',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '3',
    slug: 'minimalist-wave',
    name: 'Minimalist Wave',
    description: 'Inspired by Hokusai\'s Great Wave, reimagined with clean, minimal lines. Represents the power of nature and the peace found in its contemplation.',
    price: 42,
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80',
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Navy', hex: '#000080' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'graphics',
    featured: false,
    new: false,
    bestseller: true,
    stock: 80,
    details: [
      '100% Organic Cotton',
      '160 GSM Lightweight',
      'Slim Fit',
      'Discharge Print',
      'Soft Hand Feel',
    ],
    care: [
      'Machine wash cold',
      'Hang dry recommended',
      'Do not bleach',
      'Iron on low',
    ],
  },
  {
    id: '4',
    slug: 'zen-garden',
    name: 'Zen Garden',
    description: 'A contemplative design featuring delicate botanical ink illustrations. Each element represents a different aspect of Japanese garden philosophy.',
    price: 50,
    images: [
      'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80',
      'https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=800&q=80',
    ],
    colors: [
      { name: 'Sage', hex: '#9CAF88' },
      { name: 'Black', hex: '#000000' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'premium',
    featured: true,
    new: true,
    bestseller: false,
    stock: 60,
    details: [
      '100% Organic Cotton',
      '200 GSM Heavyweight',
      'Oversized Fit',
      'Multi-layer Print Process',
      'Garment Dyed',
    ],
    care: [
      'Machine wash cold inside out',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '5',
    slug: 'stroke-series',
    name: 'Stroke Series',
    description: 'Bold, expressive brush strokes that capture the energy and spontaneity of Zen calligraphy. Each shirt is a wearable piece of art.',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80',
      'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=800&q=80',
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'graphics',
    featured: false,
    new: false,
    bestseller: false,
    stock: 120,
    details: [
      '100% Organic Cotton',
      '180 GSM Premium Weight',
      'Regular Fit',
      'High-density Print',
      'Double-needle Hem',
    ],
    care: [
      'Machine wash cold',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '6',
    slug: 'mountain-mist',
    name: 'Mountain Mist',
    description: 'Serene mountain silhouettes fading into mist. Inspired by traditional ink wash paintings and the tranquility of nature.',
    price: 48,
    images: [
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    ],
    colors: [
      { name: 'Gray', hex: '#808080' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'graphics',
    featured: false,
    new: false,
    bestseller: false,
    stock: 90,
    details: [
      '100% Organic Cotton',
      '180 GSM Premium Weight',
      'Relaxed Fit',
      'Gradient Print Technique',
      'Reinforced Collar',
    ],
    care: [
      'Machine wash cold',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '7',
    slug: 'bamboo-spirit',
    name: 'Bamboo Spirit',
    description: 'Elegant bamboo ink wash design symbolizing resilience and flexibility. The bamboo bends but never breaks – a lesson in life.',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80',
    ],
    colors: [
      { name: 'Forest', hex: '#228B22' },
      { name: 'Black', hex: '#000000' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'graphics',
    featured: false,
    new: false,
    bestseller: true,
    stock: 110,
    details: [
      '100% Organic Cotton',
      '180 GSM Premium Weight',
      'Regular Fit',
      'Eco-friendly Water-based Ink',
      'Tagless Label',
    ],
    care: [
      'Machine wash cold',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '8',
    slug: 'empty-mind',
    name: 'Empty Mind',
    description: 'Clean, minimal typography exploring the Zen concept of mushin – the mind without mind. Simplicity at its finest.',
    price: 42,
    images: [
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80',
      'https://images.unsplash.com/photo-1618354691229-88d47f285158?w=800&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'essentials',
    featured: false,
    new: false,
    bestseller: false,
    stock: 140,
    details: [
      '100% Organic Cotton',
      '160 GSM Lightweight',
      'Slim Fit',
      'Minimalist Typography',
      'Soft Touch Finish',
    ],
    care: [
      'Machine wash cold',
      'Hang dry recommended',
      'Do not bleach',
      'Iron on low',
    ],
  },
  {
    id: '9',
    slug: 'ink-drop',
    name: 'Ink Drop',
    description: 'Abstract ink splatter design capturing the moment of creation. Controlled chaos meets artistic expression.',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'graphics',
    featured: false,
    new: true,
    bestseller: false,
    stock: 85,
    details: [
      '100% Organic Cotton',
      '180 GSM Premium Weight',
      'Relaxed Fit',
      'Splatter Print Effect',
      'Each Print Unique',
    ],
    care: [
      'Machine wash cold',
      'Tumble dry low',
      'Do not bleach',
      'Iron on reverse',
    ],
  },
  {
    id: '10',
    slug: 'heritage',
    name: 'Heritage',
    description: 'Our premium heavyweight tee with embroidered ENSO logo. A timeless piece crafted for those who appreciate the finest quality.',
    price: 55,
    images: [
      'https://images.unsplash.com/photo-1627225924765-552d49cf47ad?w=800&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Cream', hex: '#FFFDD0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    category: 'premium',
    featured: true,
    new: false,
    bestseller: true,
    stock: 50,
    details: [
      '100% Organic Cotton',
      '240 GSM Super Heavyweight',
      'Boxy Fit',
      'Embroidered Logo',
      'Premium Construction',
    ],
    care: [
      'Machine wash cold inside out',
      'Tumble dry low',
      'Do not bleach',
      'Steam iron if needed',
    ],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.new)
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.bestseller)
}

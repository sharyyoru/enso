import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Truck, RefreshCw, Shield, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product/product-card'
import { getFeaturedProducts, getNewProducts, getBestsellers } from '@/data/products'

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over $75',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '30-day return policy',
  },
  {
    icon: Shield,
    title: 'Secure Checkout',
    description: 'SSL encrypted payment',
  },
  {
    icon: Leaf,
    title: '100% Organic',
    description: 'Sustainable materials',
  },
]

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()
  const newProducts = getNewProducts()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-enso-black text-white">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1920&q=80"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        {/* Animated Enso Circle */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <svg
            viewBox="0 0 100 100"
            className="h-[80vh] w-[80vh]"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="white"
              strokeWidth="2"
              className="enso-circle animate"
            />
          </svg>
        </div>

        <div className="relative z-10 enso-container text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-enso-red">
            円相 | Wear Your Story
          </p>
          <h1 className="enso-heading-1 mb-6 max-w-4xl mx-auto">
            Where Zen Philosophy Meets Modern Fashion
          </h1>
          <p className="enso-text-large mb-8 max-w-2xl mx-auto text-gray-300">
            Premium T-shirts inspired by Japanese aesthetics. Each piece tells a story 
            of mindfulness, crafted from 100% organic cotton.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="enso-accent" size="xl" asChild>
              <Link href="/shop">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="enso-outline" size="xl" className="border-white text-white hover:bg-white hover:text-black" asChild>
              <Link href="/about">Our Story</Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-12 w-6 rounded-full border-2 border-white/50 p-1">
            <div className="h-2 w-1 mx-auto rounded-full bg-white animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-b bg-white py-6">
        <div className="enso-container">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-3">
                <feature.icon className="h-6 w-6 text-enso-red flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">{feature.title}</p>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="enso-section bg-white">
        <div className="enso-container">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-enso-red mb-2">
              Curated Selection
            </p>
            <h2 className="enso-heading-2">Featured Collection</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="enso-outline" size="lg" asChild>
              <Link href="/shop">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="enso-section bg-enso-gray">
        <div className="enso-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                alt="ENSO Brand Story"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <p className="text-sm font-medium uppercase tracking-wider text-enso-red">
                Our Philosophy
              </p>
              <h2 className="enso-heading-2">
                The Circle of Enlightenment
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The ensō (円相) is a sacred symbol in Zen Buddhism — a circle drawn in 
                  one or two brushstrokes to express a moment when the mind is free to 
                  let the body create.
                </p>
                <p>
                  At ENSO, we believe clothing should be an extension of your inner self. 
                  Our designs are inspired by the principles of wabi-sabi: finding beauty 
                  in imperfection and transience.
                </p>
                <p>
                  Each T-shirt is crafted from 100% organic cotton, screen-printed with 
                  water-based inks, and designed to tell your unique story.
                </p>
              </div>
              <Button variant="enso" size="lg" asChild>
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="enso-section bg-white">
          <div className="enso-container">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-enso-red mb-2">
                  Just Dropped
                </p>
                <h2 className="enso-heading-2">New Arrivals</h2>
              </div>
              <Link
                href="/shop?filter=new"
                className="hidden sm:flex items-center gap-2 text-sm font-medium hover:underline"
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {newProducts.slice(0, 3).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Feed Mockup */}
      <section className="enso-section bg-enso-black text-white">
        <div className="enso-container text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-enso-red mb-2">
            @enso.wear
          </p>
          <h2 className="enso-heading-2 mb-4">Join Our Community</h2>
          <p className="enso-text-large mb-8 text-gray-400 max-w-2xl mx-auto">
            Share your ENSO story with us. Tag your photos with #WearYourStory 
            for a chance to be featured.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square overflow-hidden">
                <Image
                  src={`https://images.unsplash.com/photo-${1520975954732 + i * 1000}-e3dfc3de2e78?w=400&q=80`}
                  alt={`Instagram post ${i}`}
                  fill
                  className="object-cover transition-transform hover:scale-105"
                />
              </div>
            ))}
          </div>
          <Button variant="enso-outline" size="lg" className="mt-8 border-white text-white hover:bg-white hover:text-black" asChild>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              Follow Us on Instagram
            </a>
          </Button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="enso-section bg-white">
        <div className="enso-container max-w-2xl text-center">
          <h2 className="enso-heading-2 mb-4">Stay in the Loop</h2>
          <p className="enso-text-large mb-8">
            Subscribe for exclusive drops, early access, and 10% off your first order.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 h-12 px-4 border border-gray-300 focus:border-enso-black focus:outline-none"
            />
            <Button variant="enso" size="lg">
              Subscribe
            </Button>
          </form>
          <p className="mt-4 text-xs text-muted-foreground">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </section>
    </div>
  )
}

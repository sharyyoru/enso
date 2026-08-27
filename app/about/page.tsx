import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About ENSO',
  description: 'Discover the story behind ENSO — premium T-shirts inspired by Zen philosophy and Japanese aesthetics.',
}

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-enso-black text-white">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
            alt="Zen aesthetic"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 enso-container text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-enso-red">
            Our Story
          </p>
          <h1 className="enso-heading-1 max-w-3xl mx-auto">
            The Circle of Enlightenment
          </h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="enso-section bg-white">
        <div className="enso-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-enso-red mb-4">
                円相 — Ensō
              </p>
              <h2 className="enso-heading-2 mb-6">
                A Symbol of Infinite Possibilities
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The ensō is a sacred symbol in Zen Buddhism — a circle drawn in 
                  one or two uninhibited brushstrokes to express a moment when the 
                  mind is free to let the body create.
                </p>
                <p>
                  It represents enlightenment, strength, elegance, the universe, 
                  and mu (the void). It is characterized by a minimalism born of 
                  Japanese aesthetics and the concept that true beauty lies in 
                  imperfection.
                </p>
                <p>
                  At ENSO, we believe clothing should be an extension of your inner 
                  self. Our designs are inspired by the principles of wabi-sabi — 
                  finding beauty in imperfection and transience.
                </p>
              </div>
            </div>
            <div className="relative aspect-square">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full text-enso-black"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="enso-circle animate"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="enso-section bg-enso-gray">
        <div className="enso-container">
          <div className="text-center mb-12">
            <p className="text-sm font-medium uppercase tracking-wider text-enso-red mb-2">
              Our Values
            </p>
            <h2 className="enso-heading-2">What We Stand For</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 text-4xl">🌱</div>
              <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
              <p className="text-muted-foreground">
                100% organic cotton, water-based inks, and eco-friendly packaging. 
                We're committed to reducing our environmental footprint.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">✨</div>
              <h3 className="text-xl font-semibold mb-2">Quality</h3>
              <p className="text-muted-foreground">
                Premium materials and meticulous craftsmanship. Every piece is 
                designed to last and become a cherished part of your wardrobe.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Artistry</h3>
              <p className="text-muted-foreground">
                Each design is a work of art, inspired by traditional Japanese 
                aesthetics and modern minimalism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="enso-section bg-white">
        <div className="enso-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                alt="Our process"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-enso-red mb-4">
                Our Process
              </p>
              <h2 className="enso-heading-2 mb-6">
                Crafted with Intention
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-enso-black text-white font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Design</h3>
                    <p className="text-sm text-muted-foreground">
                      Each design begins with meditation on Zen principles, 
                      translated into visual form through traditional brush techniques.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-enso-black text-white font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Source</h3>
                    <p className="text-sm text-muted-foreground">
                      We source only GOTS-certified organic cotton from 
                      sustainable farms committed to ethical practices.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-enso-black text-white font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Craft</h3>
                    <p className="text-sm text-muted-foreground">
                      Each piece is screen-printed by hand with water-based, 
                      eco-friendly inks that are gentle on the earth.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-enso-black text-white font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Deliver</h3>
                    <p className="text-sm text-muted-foreground">
                      Your order ships in recycled, plastic-free packaging, 
                      delivered with care to your doorstep.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="enso-section bg-enso-black text-white">
        <div className="enso-container text-center">
          <h2 className="enso-heading-2 mb-4">Wear Your Story</h2>
          <p className="enso-text-large text-gray-400 max-w-2xl mx-auto mb-8">
            Join us in celebrating mindfulness, sustainability, and the art of 
            intentional living.
          </p>
          <Button variant="enso-accent" size="xl" asChild>
            <Link href="/shop">
              Shop the Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

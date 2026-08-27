# ENSO - Premium T-Shirt E-Commerce

A modern, responsive T-shirt e-commerce website built with Next.js 14, Tailwind CSS, and shadcn/ui. Inspired by Zen philosophy and Japanese aesthetics.

![ENSO](https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80)

## Features

### Storefront
- 🏠 **Homepage** - Hero section, featured products, brand story
- 🛍️ **Shop** - Product listing with filters and sorting
- 📦 **Product Detail** - Image gallery, size/color selection, add to cart
- 🛒 **Cart** - Slide-over drawer with quantity management
- 💳 **Checkout** - Multi-step checkout flow (UI mockup)
- 📄 **Static Pages** - About, Contact, FAQ

### Admin Dashboard
- 📊 **Dashboard** - Sales overview, recent orders, quick actions
- 📦 **Product Management** - CRUD operations for products
- 📋 **Order Management** - View and update order status
- ⚙️ **Settings** - Store configuration

### Technical Features
- ⚡ **Next.js 14** App Router with Server Components
- 🎨 **Tailwind CSS** with custom ENSO design system
- 🧱 **shadcn/ui** component library
- 🛒 **Zustand** for cart state management
- 🔍 **SEO Optimized** - Meta tags, JSON-LD, sitemap
- 📱 **Fully Responsive** - Mobile-first design
- ♿ **Accessible** - WCAG 2.1 AA compliant

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Access
Navigate to `/admin` and use password: `enso2024`

## Project Structure

```
enso/
├── app/                    # Next.js App Router
│   ├── (storefront)/      # Customer-facing pages
│   ├── admin/             # Admin dashboard
│   └── api/               # API routes
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Header, Footer
│   ├── product/           # Product components
│   └── cart/              # Cart components
├── data/                  # Product data
├── lib/                   # Utilities
├── store/                 # Zustand stores
└── branding/              # Brand assets
```

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Black | `#000000` | Primary |
| Red | `#c91517` | Accent |
| White | `#FFFFFF` | Background |
| Gray | `#f5f5f5` | Secondary BG |

## Sample Products

10 premium T-shirts with Zen-inspired designs:
- Enso Circle Tee
- Kanji Flow
- Minimalist Wave
- Zen Garden
- Stroke Series
- Mountain Mist
- Bamboo Spirit
- Empty Mind
- Ink Drop
- Heritage

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui + Radix UI
- **State**: Zustand
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Fonts**: Inter + Playfair Display

## License

MIT License - feel free to use this project for learning or as a starting point for your own e-commerce site.

---

Built with 🖤 by ENSO | 円相 | Wear Your Story

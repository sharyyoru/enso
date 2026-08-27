import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about ENSO T-shirts, shipping, returns, and more.',
}

const faqs = [
  {
    question: 'What materials are your T-shirts made from?',
    answer: 'All ENSO T-shirts are made from 100% GOTS-certified organic cotton. We use premium weights ranging from 160-240 GSM depending on the style, ensuring durability and comfort.',
  },
  {
    question: 'How do I find my size?',
    answer: 'We offer sizes XS through 3XL. Each product page includes a detailed size guide with measurements. If you\'re between sizes, we recommend sizing up for a more relaxed fit or sizing down for a slimmer fit.',
  },
  {
    question: 'What is your shipping policy?',
    answer: 'We offer free standard shipping on orders over $75. Standard shipping takes 5-7 business days, while express shipping (2-3 business days) is available for an additional fee. We ship to the US, Canada, UK, and EU.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day hassle-free return policy. Items must be unworn, unwashed, and in original condition with tags attached. Contact us to initiate a return and we\'ll provide a prepaid shipping label.',
  },
  {
    question: 'How should I care for my ENSO T-shirt?',
    answer: 'Machine wash cold with like colors, tumble dry low or hang dry. Do not bleach. Iron on reverse if needed. Following these care instructions will help maintain the quality and longevity of your garment.',
  },
  {
    question: 'Are your products sustainable?',
    answer: 'Yes! Sustainability is core to our brand. We use organic cotton, water-based inks, and plastic-free packaging. We\'re committed to reducing our environmental impact at every step of production.',
  },
  {
    question: 'Do you offer international shipping?',
    answer: 'Yes, we ship to select international destinations including Canada, UK, and EU countries. International shipping rates and delivery times vary by location.',
  },
  {
    question: 'Can I track my order?',
    answer: 'Absolutely! Once your order ships, you\'ll receive an email with a tracking number and link to monitor your package\'s journey.',
  },
  {
    question: 'Do you offer gift wrapping?',
    answer: 'Yes, we offer eco-friendly gift wrapping for a small additional fee. You can select this option at checkout and include a personalized message.',
  },
  {
    question: 'How can I contact customer support?',
    answer: 'You can reach our customer support team via email at support@enso.com or through our contact form. We typically respond within 24 hours.',
  },
]

export default function FAQPage() {
  return (
    <div className="enso-container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="enso-heading-1 mb-4">Frequently Asked Questions</h1>
          <p className="enso-text-large">
            Find answers to common questions about our products and services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group border border-gray-200 p-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between font-medium">
                {faq.question}
                <span className="ml-4 flex-shrink-0 transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center border-t pt-12">
          <h2 className="text-xl font-semibold mb-2">Still have questions?</h2>
          <p className="text-muted-foreground mb-6">
            We're here to help. Reach out to our support team.
          </p>
          <Button variant="enso" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </div>
  )
}

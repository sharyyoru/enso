'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Check, CreditCard, Truck } from 'lucide-react'
import { useCartStore } from '@/store/cart-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { formatPrice } from '@/lib/utils'

type Step = 'shipping' | 'payment' | 'confirmation'

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>('shipping')
  const [orderNumber] = useState(() => Math.random().toString(36).substring(2, 10).toUpperCase())
  const { items, getTotal, clearCart } = useCartStore()

  const subtotal = getTotal()
  const shipping = subtotal >= 75 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="enso-container py-16 text-center">
        <h1 className="enso-heading-2 mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">Add some items to checkout.</p>
        <Button variant="enso" asChild>
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  if (step === 'confirmation') {
    return (
      <div className="enso-container py-16 text-center max-w-2xl mx-auto">
        <div className="mb-8 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <Check className="h-10 w-10 text-green-600" />
          </div>
        </div>
        <h1 className="enso-heading-2 mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your order.</p>
        <p className="text-lg font-medium mb-8">Order #{orderNumber}</p>
        <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
          <h3 className="font-medium mb-4">What's Next?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• You'll receive an email confirmation shortly</li>
            <li>• Your order will be processed within 1-2 business days</li>
            <li>• Track your order using the link in your email</li>
            <li>• Expected delivery: 5-7 business days</li>
          </ul>
        </div>
        <Button variant="enso" asChild>
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="enso-container py-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </Link>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-enso-black' : 'text-muted-foreground'}`}>
          <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 'shipping' ? 'bg-enso-black text-white' : 'bg-gray-200'}`}>
            <Truck className="h-4 w-4" />
          </div>
          <span className="hidden sm:inline font-medium">Shipping</span>
        </div>
        <div className="h-px w-12 bg-gray-300" />
        <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-enso-black' : 'text-muted-foreground'}`}>
          <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 'payment' ? 'bg-enso-black text-white' : 'bg-gray-200'}`}>
            <CreditCard className="h-4 w-4" />
          </div>
          <span className="hidden sm:inline font-medium">Payment</span>
        </div>
        <div className="h-px w-12 bg-gray-300" />
        <div className="flex items-center gap-2 text-muted-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
            <Check className="h-4 w-4" />
          </div>
          <span className="hidden sm:inline font-medium">Confirmation</span>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Form Section */}
        <div>
          {step === 'shipping' && (
            <div className="space-y-6">
              <h2 className="enso-heading-3">Shipping Information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Main Street" />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="New York" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" placeholder="NY" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" placeholder="10001" />
                </div>
              </div>
              <Button
                variant="enso"
                size="lg"
                className="w-full"
                onClick={() => setStep('payment')}
              >
                Continue to Payment
              </Button>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <h2 className="enso-heading-3">Payment Method</h2>
              <div className="space-y-4">
                <div className="border-2 border-enso-black p-4 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-4 rounded-full border-2 border-enso-black flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-enso-black" />
                    </div>
                    <CreditCard className="h-5 w-5" />
                    <span className="font-medium">Credit Card</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="4242 4242 4242 4242" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="123" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardName">Name on Card</Label>
                  <Input id="cardName" placeholder="John Doe" />
                </div>
              </div>
              <div className="flex gap-4">
                <Button
                  variant="enso-outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => setStep('shipping')}
                >
                  Back
                </Button>
                <Button
                  variant="enso"
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    clearCart()
                    setStep('confirmation')
                  }}
                >
                  Place Order — {formatPrice(total)}
                </Button>
              </div>
              <p className="text-xs text-center text-muted-foreground">
                This is a demo checkout. No real payment will be processed.
              </p>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:pl-8 lg:border-l">
          <h2 className="enso-heading-3 mb-6">Order Summary</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="relative h-20 w-20 bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-enso-black text-xs text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.color} / {item.size}
                  </p>
                </div>
                <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          {shipping === 0 && (
            <p className="mt-4 text-sm text-green-600 text-center">
              🎉 You qualify for free shipping!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

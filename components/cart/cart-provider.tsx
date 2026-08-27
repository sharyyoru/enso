'use client'

import { ReactNode } from 'react'
import { CartDrawer } from './cart-drawer'

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  return (
    <>
      {children}
      <CartDrawer />
    </>
  )
}

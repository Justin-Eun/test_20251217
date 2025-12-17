'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { cartItems } = useCart()
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            📷 카메라샵
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition">
              홈
            </Link>
            <Link href="/products?category=camera" className="text-gray-700 hover:text-primary-600 transition">
              카메라
            </Link>
            <Link href="/products?category=lens" className="text-gray-700 hover:text-primary-600 transition">
              렌즈
            </Link>
            <Link href="/products?category=accessory" className="text-gray-700 hover:text-primary-600 transition">
              액세서리
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link href="/cart" className="relative p-2">
            <FiShoppingCart className="w-6 h-6 text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 text-gray-700 hover:text-primary-600"
              onClick={() => setIsMenuOpen(false)}
            >
              홈
            </Link>
            <Link
              href="/products?category=camera"
              className="block py-2 text-gray-700 hover:text-primary-600"
              onClick={() => setIsMenuOpen(false)}
            >
              카메라
            </Link>
            <Link
              href="/products?category=lens"
              className="block py-2 text-gray-700 hover:text-primary-600"
              onClick={() => setIsMenuOpen(false)}
            >
              렌즈
            </Link>
            <Link
              href="/products?category=accessory"
              className="block py-2 text-gray-700 hover:text-primary-600"
              onClick={() => setIsMenuOpen(false)}
            >
              액세서리
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}



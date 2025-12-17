'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types/product'
import { useCart } from '@/context/CartContext'
import { FiStar, FiShoppingCart } from 'react-icons/fi'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart(product)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price)
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="relative w-full h-64 bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.originalPrice && (
            <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% 할인
            </span>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="mb-2">
            <span className="text-sm text-gray-500">{product.brand}</span>
            <h3 className="text-lg font-semibold text-gray-900 mt-1">{product.name}</h3>
          </div>
          <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center mb-2">
            <div className="flex items-center text-yellow-500">
              <FiStar className="fill-current" />
              <span className="ml-1 text-gray-700">{product.rating}</span>
            </div>
            <span className="text-gray-500 text-sm ml-2">({product.reviews})</span>
          </div>
          <div className="flex items-center justify-between mt-auto">
            <div>
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-sm mr-2">
                  {formatPrice(product.originalPrice)}원
                </span>
              )}
              <span className="text-xl font-bold text-primary-600">
                {formatPrice(product.price)}원
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <FiShoppingCart />
              <span className="hidden sm:inline">담기</span>
            </button>
          </div>
          {!product.inStock && (
            <p className="text-red-500 text-sm mt-2">품절</p>
          )}
        </div>
      </div>
    </Link>
  )
}



'use client'

import { use } from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { products } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { FiStar, FiShoppingCart, FiCheck } from 'react-icons/fi'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const product = products.find((p) => p.id === productId)
  const { addToCart } = useCart()

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">제품을 찾을 수 없습니다</h1>
        <Link href="/products" className="text-primary-600 hover:underline">
          제품 목록으로 돌아가기
        </Link>
      </div>
    )
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price)
  }

  const handleAddToCart = () => {
    addToCart(product)
    alert('장바구니에 추가되었습니다!')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="relative w-full h-96 lg:h-[600px] bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <span className="text-primary-600 font-semibold">{product.brand}</span>
            <h1 className="text-3xl font-bold mt-2 mb-4">{product.name}</h1>
            <div className="flex items-center mb-4">
              <div className="flex items-center text-yellow-500">
                <FiStar className="fill-current" />
                <span className="ml-1 text-gray-700 font-semibold">{product.rating}</span>
              </div>
              <span className="text-gray-500 ml-2">({product.reviews}개 리뷰)</span>
            </div>
          </div>

          <div className="mb-6">
            {product.originalPrice && (
              <div className="mb-2">
                <span className="text-gray-400 line-through text-lg">
                  {formatPrice(product.originalPrice)}원
                </span>
                <span className="ml-2 text-red-500 font-semibold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% 할인
                </span>
              </div>
            )}
            <div className="text-4xl font-bold text-primary-600 mb-2">
              {formatPrice(product.price)}원
            </div>
            {product.inStock ? (
              <p className="text-green-600 flex items-center gap-2">
                <FiCheck /> 재고 있음
              </p>
            ) : (
              <p className="text-red-600">품절</p>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">제품 설명</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {product.features && product.features.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-3">주요 특징</h2>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-primary-600 text-white px-6 py-4 rounded-lg hover:bg-primary-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold text-lg"
            >
              <FiShoppingCart />
              장바구니에 추가
            </button>
            <button
              disabled={!product.inStock}
              className="px-6 py-4 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition disabled:border-gray-300 disabled:text-gray-300 disabled:cursor-not-allowed font-semibold"
            >
              바로 구매
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}



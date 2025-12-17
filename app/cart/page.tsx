'use client'

import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi'

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR').format(price)
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center py-16">
          <FiShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">장바구니가 비어있습니다</h2>
          <p className="text-gray-600 mb-8">제품을 추가해보세요!</p>
          <Link
            href="/products"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition inline-block"
          >
            쇼핑하러 가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">장바구니</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-4"
            >
              <div className="relative w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{item.brand}</p>
                <p className="text-xl font-bold text-primary-600 mb-4">
                  {formatPrice(item.price)}원
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-gray-100"
                    >
                      <FiMinus />
                    </button>
                    <span className="px-4 py-2 min-w-[3rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-100"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold">
                  {formatPrice(item.price * item.quantity)}원
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">주문 요약</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>상품 금액</span>
                <span>{formatPrice(getTotalPrice())}원</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>배송비</span>
                <span>
                  {getTotalPrice() >= 500000 ? (
                    <span className="text-green-600">무료</span>
                  ) : (
                    <span>3,000원</span>
                  )}
                </span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>총 결제금액</span>
                  <span className="text-primary-600">
                    {formatPrice(
                      getTotalPrice() + (getTotalPrice() >= 500000 ? 0 : 3000)
                    )}
                    원
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={clearCart}
              className="w-full mb-4 text-gray-600 hover:text-gray-800 py-2 text-sm"
            >
              장바구니 비우기
            </button>
            <button className="w-full bg-primary-600 text-white py-4 rounded-lg hover:bg-primary-700 transition font-semibold text-lg">
              주문하기
            </button>
            {getTotalPrice() < 500000 && (
              <p className="text-sm text-gray-500 mt-4 text-center">
                {formatPrice(500000 - getTotalPrice())}원 더 구매하시면 무료배송!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}



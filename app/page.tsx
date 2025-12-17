import Link from 'next/link'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const featuredProducts = products.slice(0, 6)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">최고의 카메라를 만나보세요</h1>
          <p className="text-xl mb-8 text-primary-100">
            전문가가 선택한 디지털 카메라와 액세서리
          </p>
          <Link
            href="/products"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition inline-block"
          >
            제품 둘러보기
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">인기 제품</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="text-primary-600 hover:text-primary-700 font-semibold text-lg"
          >
            모든 제품 보기 →
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">무료 배송</h3>
              <p className="text-gray-600">50만원 이상 구매 시 무료 배송</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold mb-2">A/S 보장</h3>
              <p className="text-gray-600">정품 보증 및 전문 A/S 서비스</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold mb-2">안전한 결제</h3>
              <p className="text-gray-600">다양한 결제 수단 지원</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}



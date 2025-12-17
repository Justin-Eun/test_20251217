'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { products } from '@/data/products'
import { Product } from '@/types/product'
import ProductCard from '@/components/ProductCard'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const category = searchParams.get('category')
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(category)

  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(
        products.filter((p) => p.category === selectedCategory)
      )
    } else {
      setFilteredProducts(products)
    }
  }, [selectedCategory])

  const categories = [
    { id: null, name: '전체', label: '전체' },
    { id: 'camera', name: '카메라', label: '카메라' },
    { id: 'lens', name: '렌즈', label: '렌즈' },
    { id: 'accessory', name: '액세서리', label: '액세서리' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">제품 목록</h1>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id || 'all'}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-lg transition ${
              selectedCategory === cat.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">해당 카테고리의 제품이 없습니다.</p>
        </div>
      )}
    </div>
  )
}



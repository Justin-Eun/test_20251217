export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  description: string
  category: 'camera' | 'lens' | 'accessory'
  brand: string
  rating: number
  reviews: number
  inStock: boolean
  features?: string[]
}

export interface CartItem extends Product {
  quantity: number
}



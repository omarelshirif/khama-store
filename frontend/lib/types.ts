export interface ProductImage {
  id: number
  image: string
  position: number
}

export interface ProductVariant {
  id: number
  color: string
  size: string
  fabric: string
  price: string
  compare_at_price: string | null
  is_on_sale: boolean
  available: boolean
}

export interface ProductListItem {
  id: number
  title: string
  handle: string
  main_image: ProductImage | null
  min_price: string
  min_compare_at_price: string | null
  is_on_sale: boolean
}

export interface ProductDetail {
  id: number
  title: string
  handle: string
  description_html: string
  vendor: string
  tag_list: string[]
  images: ProductImage[]
  variants: ProductVariant[]
  colors: string[]
  sizes: string[]
}

export interface Paginated<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface CartLine {
  handle: string
  title: string
  color: string
  size: string
  price: string
  image: string | null
  quantity: number
}

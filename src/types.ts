export interface Product {
  id: string
  name: string
  shortDesc: string
  img: string
  rate: number
  stockQuantity: number,
  originalPrice: number
  fullDesc?: string
  discount?: ProductDiscount;
  property?: ProductProperty;
  variants?: ProductVariants[];
  onPromote?: ProductPoster;
}


export interface ProductDiscount {
  percentage: number
  discount_price?: number
}

export interface ProductProperty {
  property_name: string
  property_value: string[]
}

export interface ProductVariants {
  name: string,
  img: string,
  property_value?: string[]
}

export interface ProductPoster {
  src: string
  alt: string
}
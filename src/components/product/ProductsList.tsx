"use client"

import { useCartStore } from "@/app/stores/productStore"
import ProductCard from "./ProductCard"
import { useEffect } from "react"

export default function ProductsList() {
	const products = useCartStore((state) => state.products)
	const loading = useCartStore((state) => state.loading)
	const getAllProduct = useCartStore((state) => state.getAllProduct)

	useEffect(() => {
		getAllProduct()
	}, [getAllProduct]) // include function as dependency

	if (loading) return <div>Loading products...</div>
	if (!products.length) return <div>No products available.</div>

	return (
		<div className="flex gap-4 flex-wrap justify-center">
			{products?.length > 0 ? (
				products.map((product) => (
					<ProductCard
						key={product.id}
						product={product}
					/>
				))
			) : (
				<p>No products available.</p>
			)}
		</div>
	)
}

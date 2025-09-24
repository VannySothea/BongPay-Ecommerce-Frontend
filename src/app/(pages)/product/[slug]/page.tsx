"use client"

import { use, useEffect, useState } from "react"
import { Product } from "@/types"
import BackButton from "@/components/BackButton"
import ProductVariantScroller from "@/components/product/ProductVariantScroller"
import RatingStars from "@/components/product/RatingStars"
import { Button } from "@/components/ui/button"
import RangeButton from "@/components/product/RangeButton"
import PropertyOptions from "@/components/product/PropertyOptions"

import { useCartStore } from "@/app/stores/productStore"
import { useAuthStore } from "@/app/stores/authStore"
import { useRouter } from "next/navigation"
import { CircleCheckBig } from "lucide-react"
import { toast } from "sonner"
import EditProductModal from "@/components/admin/post/edit/EditProductModal"

export default function ProductDetailsPage({
	params,
}: {
	params: Promise<{ slug: string }>
}) {
	const { slug } = use(params)
	const { isAuth, user } = useAuthStore()
	const addToCart = useCartStore((state) => state.addToCart)
	const router = useRouter()
	const [isAdded, setIsAdded] = useState(false)

	const [selectedProperty, setSelectedProperty] = useState<string | null>(null)
	const [quantity, setQuantity] = useState<number>(1)

	const product = useCartStore((state) => state.currentProduct)
	const getProductById = useCartStore((state) => state.getProductById)

	useEffect(() => {
		getProductById(slug)
	}, [slug])

	if (!product) return <div>Loading product...</div>

	const finalPrice = product.discount
		? product.discount.discount_price
			? product.originalPrice - product.discount.discount_price
			: product.originalPrice -
			  product.originalPrice * product.discount.percentage
		: product.originalPrice

	const priceSaved = product.originalPrice - finalPrice

	const handleAddToCart = () => {
		if (isAuth) {
			if (product.property && !selectedProperty) {
				toast.warning(
					`Please select a ${product.property.property_name} before adding to cart.`
				)
				return
			}
			addToCart(product, quantity, selectedProperty)
			setIsAdded(true)
			toast.success("Added to cart successfully!")
		} else {
			router.push(`/auth/login?redirect=/product/${slug}`)
		}
	}

	return (
		<>
			<div>
				<BackButton className="mb-16" />
				{product ? (
					<>
						<div className="flex gap-8 py-4">
							<ProductVariantScroller product={product} />

							<aside className="flex flex-col gap-4 w-full">
								<div className="flex flex-col gap-1">
									<h2 className="text-4xl font-bold text-primary">
										{product.shortDesc}
									</h2>
									<RatingStars average={product.rate} />
								</div>

								{product.discount && (
									<div className="flex flex-col gap-1">
										<h3 className="text-3xl text-secondary font-semibold">
											{product.discount.percentage * 100}% OFF
										</h3>
										<p className="bg-secondary/25 text-secondary px-4 py-1 w-fit rounded-md text-sm font-medium uppercase">
											${priceSaved} SAVED
										</p>
										<p className="font-normal text-body">
											Original Price:{" "}
											<span className="line-through">
												${product.originalPrice}
											</span>
										</p>
									</div>
								)}

								<h1 className="text-6xl text-primary font-medium">
									${finalPrice}
								</h1>
								<div className="flex justify-between items-end">
									{product.property && (
										<div className="flex flex-col gap-3">
											<strong className="text-primary text-base font-medium">
												{product.property.property_name}
											</strong>
											<PropertyOptions
												product={product}
												onSelect={setSelectedProperty}
											/>
										</div>
									)}
									{user?.role === "ADMIN" ? (
										<EditProductModal
											product={product}
											finalPrice={finalPrice}
										/>
									) : (
										<div className="flex flex-col gap-3">
											<strong className="text-primary text-xl font-medium">
												In Stock
											</strong>
											<div className="flex gap-2">
												<RangeButton
													initial={quantity}
													onChange={setQuantity}
												/>
												<Button
													className="px-4 py-2 !h-12 min-w-[180px]"
													onClick={handleAddToCart}>
													{isAdded ? (
														<>
															<CircleCheckBig /> Added
														</>
													) : (
														"Add to Cart"
													)}
												</Button>
											</div>
										</div>
									)}
								</div>
							</aside>
						</div>
						<article className="flex flex-col gap-6 mt-16">
							<h3 className="text-3xl primary font-semibold">Description</h3>
							<p className="text-base text-body">{product.fullDesc}</p>
						</article>
					</>
				) : (
					<h1>Product not found</h1>
				)}
			</div>
		</>
	)
}

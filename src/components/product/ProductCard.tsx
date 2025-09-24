import Image from "next/image"
import { assets } from "../../../public/assets"
import { Product } from "@/types"
import Link from "next/link"

export default function ProductCard({ product }: { product: Product }) {
	const finalPrice = product.discount
		? product.discount.discount_price
			? product.originalPrice - product.discount.discount_price
			: product.originalPrice -
			  product.originalPrice * product.discount.percentage
		: product.originalPrice

	return (
		<Link
			href={`/product/${product.id}`}
			className="flex flex-col w-[200px] h-[350px] shadow-sm hover:shadow-lg transition-shadow duration-300 ease-out">
			<div className="relative w-full h-[200px] aspect-square">
				<Image
					src={product.img}
					alt={product.name}
					fill
					sizes="200px" // <-- add this
					className="object-cover"
				/>
			</div>
			<article className="px-3 py-4 flex flex-col gap-2">
				<h3 className="text-primary text-base font-medium">
					{product.shortDesc.length > 28
						? product.shortDesc.slice(0, 28) + "..."
						: product.shortDesc}
				</h3>
				{/* Pricing */}
				<div>
					{product.discount ? (
						<>
							<p className="text-caption line-through font-normal">
								${product.originalPrice}
							</p>
							<div className="flex justify-between">
								<p className="text-secondary font-semibold">${finalPrice}</p>
								<div className="px-4 py-1 rounded-md bg-secondary/25 w-fit">
									<p className="text-sm font-medium text-secondary">
										{product.discount.percentage * 100}% OFF
									</p>
								</div>
							</div>
						</>
					) : (
						<p className="text-secondary font-semibold">${finalPrice}</p>
					)}
				</div>
			</article>
		</Link>
	)
}

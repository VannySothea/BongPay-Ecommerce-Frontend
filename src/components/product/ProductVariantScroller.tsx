"use client"

import { Product } from "@/types"
import { useRef, useState } from "react"
import { Button } from "../ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"

export default function ProductVariantScroller({
	product,
}: {
	product: Product
}) {
	const [startIndex, setStartIndex] = useState(0)
	const [hoveredImg, setHoveredImg] = useState("")
	const visibleCount = 4

	const handleScrollUp = () => {
		if (startIndex > 0) setStartIndex((prev) => prev - 1)
	}

	const handleScrollDown = () => {
		if (startIndex + visibleCount < (product.variants?.length ?? 0))
			setStartIndex((prev) => prev + 1)
	}

	const visibleVariants = (product.variants ?? []).slice(
		startIndex,
		startIndex + visibleCount
	)

	return (
		<div className="flex gap-4 items-center h-fit">
			{product.variants && (
				<div className="flex flex-col items-center ml-8">
					<div className="flex flex-col gap-4">
						{startIndex > 0 ? (
							<Button
								onClick={handleScrollUp}
								variant="iconButton"
								size="lg">
								<ChevronUp className="!w-8 !h-auto" />
							</Button>
						) : (
							<Button
								variant="iconButton"
								size="lg"
								className="cursor-default">
								<ChevronUp className="!w-8 !h-auto opacity-0" />
							</Button>
						)}

						{visibleVariants.map((variant, index) => {
							const isActive = hoveredImg === variant.img
							return (
								<div
									key={index}
									className={`w-[76px] h-[76px] relative rounded-xl bg-background ${
										isActive && "customize_shadow"
									}`}
									onMouseEnter={() => setHoveredImg(variant.img)}>
									<Image
										src={variant.img}
										alt={variant.name}
										fill
										className="object-cover p-2"
									/>
								</div>
							)
						})}

						{startIndex + visibleCount < (product.variants?.length ?? 0) ? (
							<Button
								onClick={handleScrollDown}
								variant="iconButton"
								size="lg">
								<ChevronDown className="!w-8 !h-auto" />
							</Button>
						) : (
							<Button
								variant="iconButton"
								size="lg"
								className="cursor-default">
								<ChevronDown className="!w-8 !h-auto opacity-0" />
							</Button>
						)}
					</div>
				</div>
			)}
			<div className="relative w-[400px] h-[400px] aspect-square">
				<Image
					src={hoveredImg || product.img}
					alt={product.name}
					fill
					className="object-cover p-4"
				/>
			</div>
		</div>
	)
}

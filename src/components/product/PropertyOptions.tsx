"use client"

import { Product } from "@/types"
import { Button } from "../ui/button"
import { useState } from "react"

export default function PropertyOptions({
	product,
	onSelect,
}: {
	product: Product
	onSelect?: (value: string | null) => void
}) {
	const [activeButton, setActiveButton] = useState<string | null>(null)
	const selectButton = (btn: string) => {
		const newValue = activeButton === btn ? null : btn
		setActiveButton(newValue)
		onSelect?.(newValue)
	}

	if (!product.property || !product.property.property_value.length) {
		return null
	}
	return (
		<div className="flex gap-2">
			{product.property.property_value.map((value, index) => (
				<Button
					key={index}
					variant={"labelButton"}
					className={`text-secondary border-secondary hover:bg-secondary text-xl px-3 min-w-12 h-12 font-medium uppercase ${
						activeButton === value
							? "bg-secondary text-secondary-foreground"
							: ""
					}`}
					onClick={() => selectButton(value)}>
					{value}
				</Button>
			))}
		</div>
	)
}

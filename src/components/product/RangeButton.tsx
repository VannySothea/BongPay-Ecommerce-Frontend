"use client"

import { Minus, Plus } from "lucide-react"
import { Button } from "../ui/button"
import { useState } from "react"

interface RangeButtonProps {
	initial?: number // optional initial value
	min?: number // optional minimum value
	onChange?: (value: number) => void
}

export default function RangeButton({
	initial = 1,
	min = 1,
	onChange,
}: RangeButtonProps) {
	const [quantity, setQuantity] = useState<number>(initial)

	const updateQuantity = (newValue: number) => {
		setQuantity(newValue)
		onChange?.(newValue)
	}

	const handleMinus = () => updateQuantity(Math.max(quantity - 1, min))
	const handlePlus = () => updateQuantity(quantity + 1)

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value
		if (value === "") {
			updateQuantity(0)
		} else {
			const num = parseInt(value)
			if (!isNaN(num)) updateQuantity(num)
		}
	}

	const handleBlur = () => {
		if (!quantity || quantity < min) {
			updateQuantity(min)
		}
	}

	return (
		<div className="flex items-center customize_shadow rounded-md w-fit">
			<Button
				className="rounded-none rounded-tl-md rounded-bl-md text-xl w-12 h-12 font-medium"
				variant={"ghost"}
				onClick={handleMinus}>
				<Minus />
			</Button>
			<input
				type="number"
				value={quantity === 0 ? "" : quantity}
				onChange={handleChange}
				onBlur={handleBlur}
				className="w-12 text-center h-12
          [&::-webkit-outer-spin-button]:appearance-none
          [&::-webkit-inner-spin-button]:appearance-none
          [&::-moz-appearance]:textfield"
			/>
			<Button
				className="rounded-none rounded-tr-md rounded-br-md text-xl px-3 min-w-12 h-12 font-medium"
				variant={"ghost"}
				onClick={handlePlus}>
				<Plus />
			</Button>
		</div>
	)
}

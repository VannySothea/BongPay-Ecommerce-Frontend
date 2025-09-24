"use client"

import Image from "next/image"
import { Button } from "../ui/button"
import { Ellipsis, X } from "lucide-react"
import RangeButton from "./RangeButton"
import { Product } from "@/types"
import { useCartStore } from "@/app/stores/productStore"
import { useAuthStore } from "@/app/stores/authStore"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { useState } from "react"

interface CartItemProps {
	product: Product
	quantity: number
	selectedProperty: string | null
	showPriceLabel: boolean
	isEditable?: boolean
}

export default function CartItem({
	product,
	quantity,
	selectedProperty,
	showPriceLabel,
	isEditable,
}: CartItemProps) {
	const { updateQuantity, removeFromCart } = useCartStore()
	const { isAuth, user } = useAuthStore()
	const [showConfirm, setShowConfirm] = useState(false)

	const finalPrice = product.discount
		? product.discount.discount_price
			? product.originalPrice - product.discount.discount_price
			: product.originalPrice -
			  product.originalPrice * product.discount.percentage
		: product.originalPrice

	return (
		<div className="flex gap-4 w-full">
			<div className="relative p-8 w-full max-w-[200px] aspect-square h-auto">
				{isEditable && (
					<Button
						variant={"iconButton"}
						className="absolute top-2 left-2 !p-0 !h-fit"
						onClick={() => removeFromCart(product.id, selectedProperty)}>
						<X />
					</Button>
				)}
				<div className="relative w-full h-full">
					<Image
						src={product.img}
						alt={product.name}
						fill
						className="object-cover"
					/>
				</div>
			</div>
			<aside className="flex flex-col gap-3 py-2 w-full">
				<p className="text-primary font-medium">{product.name}</p>
				<div className="flex flex-col">
					{product.property && (
						<p className="text-caption font-medium">
							{product.property.property_name}: {selectedProperty}
						</p>
					)}
					{isEditable ? (
						<>
							<p className="text-caption font-medium mb-2">Quantity</p>
							<RangeButton
								initial={quantity}
								onChange={(newQty) =>
									updateQuantity(product.id, selectedProperty, newQty)
								}
							/>
						</>
					) : (
						<p className="text-caption font-medium mb-2">
							Quantity: <span>{quantity}</span>
						</p>
					)}
				</div>
			</aside>
			<div className="flex flex-col gap-3 w-[150px] h-full text-right py-2">
				{user?.role === "ADMIN" && (
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant={"iconButton"}
								size={"lg"}>
								<Ellipsis />
							</Button>
						</DropdownMenuTrigger>

						<DropdownMenuContent
							className="w-56"
							align="end">
							<DropdownMenuItem
								onClick={() => setShowConfirm(true)}>
								Move to Completed
							</DropdownMenuItem>
							<DropdownMenuItem
								onClick={() => setShowConfirm(true)}
								className="text-destructive">
								Remove
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				)}
				<p className="text-secondary text-sm font-medium min-h-[20px]">
					{showPriceLabel ? "PRICE" : ""}
				</p>
				<h3 className="text-primary text-3xl font-semibold">${finalPrice}</h3>
			</div>
		</div>
	)
}

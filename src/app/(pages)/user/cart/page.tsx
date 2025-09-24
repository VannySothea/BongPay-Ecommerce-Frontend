"use client"

import BackButton from "@/components/BackButton"
import CartItem from "@/components/product/CartItem"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/app/stores/productStore"
import { useRouter } from "next/navigation"

export default function CartPage() {

  const router = useRouter()
	const { items, getTotal, getPendingOrders, getCompletedOrders, checkout } =
		useCartStore()

	const pendingOrders = getPendingOrders()
	const completedOrders = getCompletedOrders()

	// Check if everything is empty
	const isEmpty =
		items.length === 0 &&
		pendingOrders.length === 0 &&
		completedOrders.length === 0

	if (isEmpty) {
		return (
			<>
				<BackButton className="w-fit" />
				<div className="flex flex-col items-center gap-12">
					<h2 className="text-4xl text-primary font-bold text-center">
						Cart
					</h2>
					<p className="text-center">Your cart is empty!</p>
					<Button onClick={() => router.push("/")} className="w-fit">Shop Now</Button>
				</div>
			</>
		)
	}

	return (
		<>
			<BackButton className="w-fit" />
			{items.length > 0 && (
				<section>
					<h2 className="text-4xl text-primary font-bold text-center mb-8">
						Cart
					</h2>
					<div className="flex gap-8 items-start">
						<div className="flex flex-col items-center justify-center gap-8 w-full">
							{items.map((cartItem, index) => (
								<CartItem
									key={cartItem.product.id + (cartItem.selectedProperty ?? "")}
									product={cartItem.product}
									quantity={cartItem.quantity}
									selectedProperty={cartItem.selectedProperty}
									showPriceLabel={index === 0}
                  isEditable={true}
								/>
							))}
						</div>
						<div className="flex flex-col gap-4 w-[250px] text-right py-6 px-8 bg-background customize_shadow">
							<p className="text-body font-normal">
								Total:
								<span className="text-primary font-medium ml-1">
									${getTotal().toFixed(2)}
								</span>
							</p>
							<Button onClick={checkout}>Process to Checkout</Button>
						</div>
					</div>
				</section>
			)}

			{pendingOrders.length > 0 && (
				<section>
					<h2 className="text-4xl text-primary font-bold text-center mb-8">
						Pending Orders
					</h2>
					<div className="flex gap-8 items-start">
						<div className="flex flex-col items-center justify-center gap-8 w-full">
							{pendingOrders.map((pendingOrder, index) => (
								<CartItem
									key={
										pendingOrder.product.id +
										(pendingOrder.selectedProperty ?? "")
									}
									product={pendingOrder.product}
									quantity={pendingOrder.quantity}
									selectedProperty={pendingOrder.selectedProperty}
									showPriceLabel={index === 0}
                  isEditable={false}
								/>
							))}
						</div>
					</div>
				</section>
			)}

			{completedOrders.length > 0 && (
				<section>
					<h2 className="text-4xl text-primary font-bold text-center mb-8">
						History
					</h2>
					<div className="flex gap-8 items-start">
						<div className="flex flex-col items-center justify-center gap-8 w-full">
							{completedOrders.map((completedOrder, index) => (
								<CartItem
									key={
										completedOrder.product.id +
										(completedOrder.selectedProperty ?? "")
									}
									product={completedOrder.product}
									quantity={completedOrder.quantity}
									selectedProperty={completedOrder.selectedProperty}
									showPriceLabel={index === 0}
                  isEditable={false}
								/>
							))}
						</div>
					</div>
				</section>
			)}
		</>
	)
}

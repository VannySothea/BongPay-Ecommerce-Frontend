"use client"

import { useCartStore } from "@/app/stores/productStore"
import BackButton from "@/components/BackButton"
import CartItem from "@/components/product/CartItem"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
	const { items, getTotal, getPendingOrders, getCompletedOrders, checkout } =
		useCartStore()

	const pendingOrders = getPendingOrders()
	const completedOrders = getCompletedOrders()

	
	return (
		<>
			<BackButton className="w-fit" />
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

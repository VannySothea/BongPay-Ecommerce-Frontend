"use client"

import { create } from "zustand"
import { Product } from "@/types"
import { productApi } from "@/lib/productApi"
import { AddProductFormValues } from "../schemas/productSchema"

export interface CartItem {
	product: Product
	quantity: number
	selectedProperty: string | null
}

export interface OrderItem extends CartItem {
	status: "pending" | "completed"
	orderId: string
	createdAt: Date
}

interface CartState {
	items: CartItem[]
	orders: OrderItem[]
	addToCart: (
		product: Product,
		quantity: number,
		selectedProperty?: string | null
	) => void
	removeFromCart: (id: string, selectedProperty?: string | null) => void
	updateQuantity: (
		id: string,
		selectedProperty: string | null,
		quantity: number
	) => void
	clearCart: () => void
	checkout: () => void
	getTotal: () => number
	getPendingOrders: () => OrderItem[]
	getCompletedOrders: () => OrderItem[]
	getAllProduct: () => Promise<Product[] | null>
	currentProduct: Product | null
	getProductById: (id: string | number) => Promise<Product | null>
	products: Product[] // add this
	loading: boolean // add loading
	addProduct: (values: AddProductFormValues) => Promise<boolean>;
}

// Helper to calculate the discounted price
const getFinalPrice = (product: Product): number => {
	if (!product.discount) return product.originalPrice

	if (product.discount.discount_price) {
		return product.originalPrice - product.discount.discount_price
	}

	return (
		product.originalPrice - product.originalPrice * product.discount.percentage
	)
}

export const useCartStore = create<CartState>((set, get) => ({
	items: [],
	orders: [],
	products: [],
	loading: false,
	currentProduct: null,

	getAllProduct: async () => {
		set({ loading: true })
		try {
			const products = await productApi.getAllProduct()
			if (products) {
				set({ products }) // products is already Product[]
				return products
			}
			return null
		} catch (err) {
			console.error("Error fetching products", err)
			return null
		} finally {
			set({ loading: false })
		}
	},

	getProductById: async (id) => {
		set({ loading: true })
		try {
			const product = await productApi.getProductById(id)
			if (product) set({ currentProduct: product })
			return product
		} finally {
			set({ loading: false })
		}
	},

	addProduct: async (values) => {
		const product = await productApi.addProduct(values)
		if (product) {
			set((state) => ({ products: [product, ...state.products] }))
			return true
		}
		return false
	},

	addToCart: (product, quantity, selectedProperty) =>
		set((state) => {
			const existingIndex = state.items.findIndex(
				(item) =>
					(item.product.id === product.id &&
						item.selectedProperty === selectedProperty) ??
					null
			)

			if (existingIndex !== -1) {
				const updatedItems = [...state.items]
				updatedItems[existingIndex].quantity += quantity
				return { items: updatedItems }
			}

			return {
				items: [
					...state.items,
					{ product, quantity, selectedProperty: selectedProperty ?? null },
				],
			}
		}),
	removeFromCart: (id, selectedProperty) =>
		set((state) => ({
			items: state.items.filter(
				(item) =>
					!(
						item.product.id === id &&
						item.selectedProperty === (selectedProperty ?? null)
					)
			),
		})),

	updateQuantity: (id, selectedProperty, quantity) =>
		set((state) => ({
			items: state.items.map((item) =>
				item.product.id === id && item.selectedProperty === selectedProperty
					? { ...item, quantity }
					: item
			),
		})),

	clearCart: () => set({ items: [] }),

	checkout: () => {
		const { items, orders } = get()
		if (items.length === 0) return

		const orderId = Date.now().toString()
		const newOrders: OrderItem[] = items.map((item) => ({
			...item,
			status: "pending",
			orderId,
			createdAt: new Date(),
		}))

		set({
			items: [],
			orders: [...orders, ...newOrders],
		})
	},

	getTotal: () => {
		return get().items.reduce(
			(sum, { product, quantity }) => sum + getFinalPrice(product) * quantity,
			0
		)
	},

	getPendingOrders: () => get().orders.filter((o) => o.status === "pending"),
	getCompletedOrders: () =>
		get().orders.filter((o) => o.status === "completed"),
}))

import { Product } from "@/types"
import api from "./axios"
import { AddProductFormValues } from "@/app/schemas/productSchema"

export const productApi = {
	getAllProduct: async (): Promise<Product[] | null> => {
		try {
			const res = await api.get("/v1/product/all", {
				withCredentials: true,
			})

			if (res.data.success) {
				return res.data.products
			}
			return null
		} catch (err) {
			console.error("Error fetching products:", err)
			return null
		}
	},

	getProductById: async (id: number | string) => {
		try {
			const res = await api.get(`/v1/product/${id}`, {
				withCredentials: true,
			})
			if (res.data.success) return res.data.product
			return null
		} catch (err) {
			console.error(`Error fetching product ${id}:`, err)
			return null
		}
	},

	addProduct: async (values: AddProductFormValues) => {
		try {
			const formData = new FormData()
			formData.append("name", values.productName)
			formData.append("shortDesc", values.shortDescription)
			formData.append("fullDesc", values.fullDescription ?? "")
			formData.append("originalPrice", values.originalPrice.toString())
			formData.append("stockQuantity", values.stockQuantity.toString())
			formData.append("isFeatured", (values.isFeatured ?? false).toString())

			if (values.image) {
				formData.append("img", values.image)
			}

			if (values.discountPercentage !== undefined) {
				formData.append(
					"discountPercentage",
					values.discountPercentage.toString()
				)
			}

			if (values.finalPrice !== undefined) {
				formData.append("finalPrice", values.finalPrice.toString())
			}

			// If variants exist, serialize them
			if (values.variants.length > 0) {
				formData.append("variants", JSON.stringify(values.variants))
			}

			const res = await api.post("/v1/product/add", formData, {
				headers: { "Content-Type": "multipart/form-data" },
				withCredentials: true,
			})

			return res.data.success ? res.data.product : null
		} catch (err) {
			console.error("Error adding product:", err)
			return null
		}
	},

	register: async (
		firstName: string,
		lastName: string,
		email: string,
		password: string
	) => {
		const res = await api.post("/v1/auth/register", {
			firstName,
			lastName,
			email,
			password,
		})
		return res.data
	},

	login: async (email: string, password: string) => {
		const res = await api.post("/v1/auth/login", { email, password })
		return res.data
	},

	logout: async () => {
		const res = await api.post("/v1/auth/logout")
		return res.data
	},

	verifyAccount: async (code: string) => {
		const res = await api.post("/v1/auth/verify-account", { code })
		return res.data
	},

	verificationCodeResend: async () => {
		const res = await api.post("/v1/auth/verify-account/resend-code")
		return res.data
	},

	forgotPassword: async (email: string) => {
		const res = await api.post("/v1/auth/forgot-password", { email })
		return res.data
	},

	verifyResetPassword: async (code: string) => {
		const res = await api.post("/v1/auth/verify-reset-password", { code })
		return res.data
	},

	verificationResetPasswordResend: async () => {
		const res = await api.post("/v1/auth/verify-reset-password/resend-code")
		return res.data
	},

	resetPassword: async (newPassword: string) => {
		const res = await api.put("/v1/auth/reset-password", { newPassword })
		return res.data
	},

	refresh: async () => {
		const res = await api.post("/v1/auth/refresh")
		return res.data
	},
}

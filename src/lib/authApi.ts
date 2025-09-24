import api from "./axios"

export const authApi = {
	checkAuth: async () => {
		try {
			const res = await api.get("/v1/auth/check-auth", {
				withCredentials: true,
			})
			if (res.data.success) {
				return res.data.user
			}
			return null
		} catch (err) {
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

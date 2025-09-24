import { create } from "zustand"
import { authApi } from "@/lib/authApi"

interface User {
	id: string
	firstName: string
	lastName: string
	email: string
	role: "USER" | "ADMIN"
	profilePicture?: string
	twoFactorCode?: string
}

interface AuthState {
	isLoading: boolean
	isAuth: boolean
	user: User | null
	setAuth: (auth: boolean) => void
	checkAuth: () => Promise<void>
	register: (
		firstName: string,
		lastName: string,
		email: string,
		password: string
	) => Promise<{ success: boolean; message: any }>

	verifyAccount: (
		twoFactorCode: string
	) => Promise<{ success: boolean; message: any }>

	verificationCodeResend: () => Promise<{ success: boolean; message: any }>

	forgotPassword: (email: string) => Promise<{ success: boolean; message: any }>

	verifyResetPassword: (
		code: string
	) => Promise<{ success: boolean; message: any }>

	verificationResetPasswordResend: () => Promise<{
		success: boolean
		message: any
	}>

	login: (
		email: string,
		password: string
	) => Promise<{ success: boolean; message: any }>
	logout: () => Promise<{ success: boolean; message: any }>
	resetPassword: (
		newPassword: string
	) => Promise<{ success: boolean; message: any }>
}

export const useAuthStore = create<AuthState>((set) => ({
	isAuth: false,
	user: null,
	isLoading: false,
	errorMessage: null,

	checkAuth: async () => {
		set({ isLoading: true })
		try {
			const user = await authApi.checkAuth()
			if (user) {
				set({ isAuth: true, user })
			}
		} catch (err) {
			console.error("Error checking auth", err)
		} finally {
			set({ isLoading: false })
		}
	},

	register: async (
		firstName: string,
		lastName: string,
		email: string,
		password: string
	) => {
		set({ isLoading: true })
		try {
			const data = await authApi.register(firstName, lastName, email, password)
			return {
				success: data.success,
				message: data.message || "Registration failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message || err.message || "Registration failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},
	verifyAccount: async (twoFactorCode) => {
		set({ isLoading: true })
		try {
			const data = await authApi.verifyAccount(twoFactorCode)
			if (data.success) {
				set({ isAuth: true, user: data.user })
			}
			return {
				success: data.success,
				message: data.message || "Verification failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message || err.message || "Verification failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},

	verificationCodeResend: async () => {
		set({ isLoading: true })
		try {
			const data = await authApi.verificationCodeResend()
			return {
				success: data.success,
				message: data.message || "Resend verification code failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message ||
				err.message ||
				"Resend verification code failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},
	forgotPassword: async (email) => {
		set({ isLoading: true })
		try {
			const data = await authApi.forgotPassword(email)
			return {
				success: data.success,
				message: data.message || "Forgot password failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message || err.message || "Forgot password failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},
	verifyResetPassword: async (twoFactorCode) => {
		set({ isLoading: true })
		try {
			const data = await authApi.verifyResetPassword(twoFactorCode)
			if (data.success) {
				set({ isAuth: true, user: data.user })
			}
			return {
				success: data.success,
				message: data.message || "Reset password verification failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message ||
				err.message ||
				"Reset password verification failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},

	verificationResetPasswordResend: async () => {
		set({ isLoading: true })
		try {
			const data = await authApi.verificationResetPasswordResend()
			return {
				success: data.success,
				message: data.message || "Resend reset password code failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message ||
				err.message ||
				"Resend reset password code failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},

	login: async (email: string, password: string) => {
		set({ isLoading: true })
		try {
			const data = await authApi.login(email, password)
			if (data.success) {
				set({ isAuth: true, user: data.user })
			}
			return {
				success: data.success,
				message: data.message || "Login failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message || err.message || "Login failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},

	logout: async () => {
		set({ isLoading: true })
		try {
			const data = await authApi.logout()
			if (data.success) {
				set({ isAuth: false, user: null })
			}
			return {
				success: data.success,
				message: data.message || "Logout failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message || err.message || "Logout failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},

	resetPassword: async (newPassword: string) => {
		set({ isLoading: true })
		try {
			const data = await authApi.resetPassword(newPassword)
			return {
				success: data.success,
				message: data.message || "Reset password failed",
			}
		} catch (err: any) {
			const message =
				err.response?.data?.message || err.message || "Reset password failed"
			return { success: false, message }
		} finally {
			set({ isLoading: false })
		}
	},

	setAuth: (auth) => set({ isAuth: auth }),
}))

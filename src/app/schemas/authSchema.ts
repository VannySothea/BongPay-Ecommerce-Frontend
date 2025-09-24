import z from "zod"

export const signupSchema = z
	.object({
		firstName: z
			.string()
			.min(3, "First name must be at least 3 characters long!"),
		lastName: z
			.string()
			.min(3, "Last name must be at least 3 characters long!"),
		email: z.string().email("Please enter a valid email address"),
		password: z.string().min(6, "Password must be at least 6 characters long"),
		confirmPassword: z
			.string()
			.min(6, "Password must be at least 6 characters long"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	})

export const loginSchema = z.object({
	email: z
		.string()
		.nonempty("Enter an email")
		.email("Please enter a valid email address"),
	password: z
		.string()
		.nonempty("Enter a password")
		.min(6, "Password must be at least 6 characters long"),
})

export const forgotPasswordSchema = z.object({
	email: z.string().email("Please enter a valid email address"),
})

export const resetPasswordSchema = z
	.object({
		password: z.string().min(6, "Password must be at least 6 characters long"),
		confirmPassword: z
			.string()
			.min(6, "Password must be at least 6 characters long"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	})

export const verifyEmailSchema = z.object({
	code: z
		.string()
		.length(6, "Code must be exactly 6 digits")
		.regex(/^\d{6}$/, "Code must contain only digits"),
})

export type RegisterFormValues = z.infer<typeof signupSchema>
export type LoginFormValues = z.infer<typeof loginSchema>
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>
export type VerifyEmailFormValues = z.infer<typeof verifyEmailSchema>
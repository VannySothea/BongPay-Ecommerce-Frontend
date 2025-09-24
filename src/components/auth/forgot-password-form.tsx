"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Form } from "../ui/Form/form"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/app/stores/authStore"
import { toast } from "sonner"
import { RHFInput } from "../ui/Form/RHF/RHFInput"
import {
	ForgotPasswordFormValues,
	forgotPasswordSchema,
} from "@/app/schemas/authSchema"

export default function ForgotPasswordForm() {
	const router = useRouter()
	const { forgotPassword, isLoading } = useAuthStore()

	const form = useForm<ForgotPasswordFormValues>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: {
			email: "",
		},
	})

	const onForgotPasswordSubmit = async (values: ForgotPasswordFormValues) => {
		try {
			const result = await forgotPassword(values.email)
			if (result.success) {
				toast.success(
					"Please check your email for a 6-digit verification code."
				)
				router.push("/auth/verify-password-reset?redirect=/auth/reset-password")
			} else {
				form.setError("root", { message: result.message })
			}
		} catch (error) {
			form.setError("root", { message: "An unexpected error occurred" })
		}
	}
	
	return (
		<aside className="px-[128px] flex flex-col gap-6">
			<h2 className="text-4xl font-bold">Forgot your password?</h2>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onForgotPasswordSubmit)}
					className="space-y-8">
					<RHFInput
						name="email"
						label="EMAIL"
						placeholder="Enter your email"
					/>
					<div className="flex flex-col gap-4 items-center">
						<Button
							type="submit"
							disabled={isLoading}
							className="w-fit">
							{isLoading ? "Submitting..." : "Submit"}
						</Button>
						{form.formState.errors.root && (
							<p className="text-destructive text-sm text-center">
								{form.formState.errors.root.message}
							</p>
						)}
						<div className="flex gap-1">
							<p className="text-sm font-medium text-caption">
								Remembered your password?
							</p>
							<Button
								type="button"
								onClick={() => router.push("/auth/login")}
								variant={"link"}>
								[Back to Login]
							</Button>
						</div>
					</div>
				</form>
			</Form>
		</aside>
	)
}

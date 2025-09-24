"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Form } from "../ui/Form/form"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/app/stores/authStore"
import { toast } from "sonner"
import { RHFPasswordInput } from "../ui/Form/RHF/RHFPasswordInput"
import {
	ResetPasswordFormValues,
	resetPasswordSchema,
} from "@/app/schemas/authSchema"

export default function ResetPasswordForm() {
	const router = useRouter()
	const { resetPassword, isLoading } = useAuthStore()

	const form = useForm<ResetPasswordFormValues>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
	})

	const handleResetPasswordSubmit = async (values: ResetPasswordFormValues) => {
		try {
			const result = await resetPassword(values.password)
			if (result.success) {
				router.push("/auth/login")
				toast.success("Password reset successfully. You can login back now.")
			} else {
				form.setError("root", { message: result.message })
			}
		} catch (err) {
			form.setError("root", { message: "An unexpected error occurred" })
		}
	}
	return (
		<aside className="px-[128px] flex flex-col gap-6">
			<h2 className="text-4xl font-bold">Enter your new password below</h2>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(handleResetPasswordSubmit)}
					className="space-y-8">
					<RHFPasswordInput
						name="password"
						label="NEW PASSWORD"
						placeholder="Enter your new password"
						isShowForgotPasswordLink={false}
					/>
					<RHFPasswordInput
						name="confirmPassword"
						label="CONFIRM NEW PASSWORD"
						placeholder="Confirm your new password"
						isShowForgotPasswordLink={false}
					/>
					<div className="flex flex-col gap-4 items-center">
						<Button
							type="submit"
							disabled={isLoading}
							className="w-fit">
							{isLoading ? "Resetting Password..." : "Reset Password"}
						</Button>
						{form.formState.errors.root && (
							<p className="text-destructive text-sm text-center">
								{form.formState.errors.root.message}
							</p>
						)}
						<Button
							type="button"
							onClick={() => router.push("/auth/login")}
							variant={"link"}>
							[Cancel]
						</Button>
					</div>
				</form>
			</Form>
		</aside>
	)
}

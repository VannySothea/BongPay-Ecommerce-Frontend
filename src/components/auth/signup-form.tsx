"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Form } from "../ui/Form/form"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import BackButton from "../BackButton"
import { useAuthStore } from "@/app/stores/authStore"
import { toast } from "sonner"
import { RHFInput } from "../ui/Form/RHF/RHFInput"
import { RHFPasswordInput } from "../ui/Form/RHF/RHFPasswordInput"
import { RegisterFormValues, signupSchema } from "@/app/schemas/authSchema"

export default function SignupForm() {
	const router = useRouter()
	const { register, isLoading } = useAuthStore()

	const form = useForm<RegisterFormValues>({
		resolver: zodResolver(signupSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
	})

	const onSignupSubmit = async (values: RegisterFormValues) => {
		try {
			const result = await register(
				values.firstName,
				values.lastName,
				values.email,
				values.password
			)
			if (result.success) {
				toast.success(
					"Account registered successfully, please verify your email."
				)
				router.push("/auth/verify?redirect=/auth/login")
			} else {
				form.setError("root", { message: result.message })
			}
		} catch (err) {
			form.setError("root", { message: "An unexpected error occurred" })
		}
	}

	return (
		<aside className="px-[128px] flex flex-col gap-6 h-full justify-center relative">
			<BackButton
				className="absolute left-16 top-16"
				onClick={() => router.push("/auth/login")}
			/>
			<h2 className="text-4xl font-bold">Create your account</h2>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSignupSubmit)}
					className="space-y-8">
					<div className="grid grid-cols-2 gap-4">
						<RHFInput
							name="firstName"
							label="FIRST NAME"
							placeholder="Enter your first name"
						/>
						<RHFInput
							name="lastName"
							label="LAST NAME"
							placeholder="Enter your last name"
						/>
					</div>
					<RHFInput
						name="email"
						label="EMAIL"
						placeholder="Enter your email"
					/>
					<RHFPasswordInput
						name="password"
						label="PASSWORD"
						placeholder="Enter your password"
						isShowForgotPasswordLink={false}
					/>
					<RHFPasswordInput
						name="confirmPassword"
						label="CONFIRM PASSWORD"
						placeholder="Confirm your password"
						isShowForgotPasswordLink={false}
					/>
					<div className="flex flex-col gap-4 items-center">
						<Button
							type="submit"
							disabled={isLoading}
							className="w-fit">
							{isLoading ? "Signing Up..." : "Sign Up"}
						</Button>
						{form.formState.errors.root && (
							<p className="text-destructive text-sm text-center">
								{form.formState.errors.root.message}
							</p>
						)}
						<div className="flex gap-1">
							<p className="text-sm font-medium text-caption">
								Already have an account?
							</p>
							<Button
								type="button"
								onClick={() => router.push("/auth/login")}
								variant={"link"}>
								[Login]
							</Button>
						</div>
					</div>
				</form>
			</Form>
		</aside>
	)
}

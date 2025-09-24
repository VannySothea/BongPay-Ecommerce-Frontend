"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Form } from "../ui/Form/form"
import { Button } from "../ui/button"
import { useRouter, useSearchParams } from "next/navigation"
import BackButton from "../BackButton"
import { useAuthStore } from "@/app/stores/authStore"
import { toast } from "sonner"
import { RHFInput } from "../ui/Form/RHF/RHFInput"
import { RHFPasswordInput } from "../ui/Form/RHF/RHFPasswordInput"
import { LoginFormValues, loginSchema } from "@/app/schemas/authSchema"

export default function LoginForm() {
	const router = useRouter()
	const searchParams = useSearchParams()
	const { login, isLoading } = useAuthStore()

	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	})

	const onLoginSubmit = async (values: LoginFormValues) => {
		try {
			const result = await login(values.email, values.password)
			if (result.success) {
				const redirectTo = searchParams.get("redirect") || "/"
				router.push(redirectTo)
				toast.success("Login successful!")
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
				onClick={() => router.push("/")}
			/>
			<h2 className="text-4xl font-bold">Welcome back! Log in to continue</h2>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onLoginSubmit)}
					className="space-y-8">
					<RHFInput
						name="email"
						label="EMAIL"
						placeholder="Enter your email"
					/>
					<RHFPasswordInput
						name="password"
						label="PASSWORD"
						placeholder="Enter your password"
					/>
					<div className="flex flex-col gap-4 items-center">
						<Button
							type="submit"
							disabled={isLoading}
							className="w-fit">
							{isLoading ? "Logging In..." : "Log In"}
						</Button>
						{form.formState.errors.root && (
							<p className="text-destructive text-sm text-center">
								{form.formState.errors.root.message}
							</p>
						)}
						<div className="flex gap-1">
							<p className="text-sm font-medium text-caption">
								Don’t have an account?
							</p>
							<Button
								type="button"
								onClick={() => router.push("/auth/sign-up")}
								variant={"link"}>
								[Sign Up]
							</Button>
						</div>
					</div>
				</form>
			</Form>
		</aside>
	)
}

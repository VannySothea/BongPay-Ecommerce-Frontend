"use client"

import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "../ui/Form/form"
import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "../ui/button"
import { Input } from "../ui/Form/input"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuthStore } from "@/app/stores/authStore"
import { toast } from "sonner"
import {
	verifyEmailSchema,
	VerifyEmailFormValues,
} from "@/app/schemas/authSchema"

export default function PasswordResetRequestVerifyForm() {
	const [isResendingCode, setIsResendingCode] = useState(false)
	const { verifyResetPassword, verificationResetPasswordResend, isLoading } =
		useAuthStore()
	const router = useRouter()
	const searchParams = useSearchParams()
	const [codeArr, setCodeArr] = useState<string[]>(["", "", "", "", "", ""])
	const inputRefs = useRef<Array<HTMLInputElement | null>>([])

	const form = useForm<VerifyEmailFormValues>({
		resolver: zodResolver(verifyEmailSchema),
		defaultValues: {
			code: "",
		},
	})

	useEffect(() => {
		form.setValue("code", codeArr.join(""))
	}, [codeArr])

	const handleVerifyEmailSubmit = async (values: VerifyEmailFormValues) => {
		try {
			const result = await verifyResetPassword(values.code)
			if (result.success) {
				const redirectTo = searchParams.get("redirect") || "/auth/login"
				router.push(redirectTo)
				toast.success(
					"Email verified successfully. You can reset your password now."
				)
			} else {
				form.setError("root", { message: result.message })
			}
		} catch (err) {
			form.setError("root", { message: "An unexpected error occurred" })
		}
	}

	const handleVerificationCodeResend = async () => {
		setIsResendingCode(true)
		try {
			const result = await verificationResetPasswordResend()
			if (result.success) {
				setCodeArr(["", "", "", "", "", ""])
				toast.success(
					"Verification code resent successfully. Check your email now."
				)
			} else {
				toast.error(result.message)
			}
		} catch (err) {
			toast.error(`An unexpected error occurred ${err}`)
		} finally {
			setIsResendingCode(false)
		}
	}

	const handleInputChange = (index: number, value: string) => {
		const newCode = [...codeArr]

		if (value.length > 1) {
			// Handle paste
			const pastedCode = value.slice(0, 6).split("")
			for (let i = 0; i < 6; i++) {
				newCode[i] = pastedCode[i] || ""
			}
			setCodeArr(newCode)

			const lastFilledIndex = newCode.findLastIndex((digit) => digit !== "")
			const focusIndex = lastFilledIndex + 5 ? lastFilledIndex + 1 : 5
			inputRefs.current[focusIndex]?.focus()
		} else {
			// Single digit input
			newCode[index] = value
			setCodeArr(newCode)

			if (value && index < 5) {
				inputRefs.current[index + 1]?.focus()
			}
		}
	}

	const handleKeyDown = (
		index: number,
		e: React.KeyboardEvent<HTMLInputElement>
	) => {
		if (e.key === "Backspace" && !codeArr[index] && index > 0) {
			inputRefs.current[index - 1]?.focus()
		}
	}

	const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
		e.preventDefault()
		const pastedData = e.clipboardData.getData("text").slice(0, 6)
		const newCode = pastedData.split("")
		setCodeArr((prev) => {
			const updated = [...prev]
			newCode.forEach((char, i) => {
				updated[i] = char
			})
			return updated
		})

		const lastFilledIndex = newCode.length - 1
		const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5
		inputRefs.current[focusIndex]?.focus()
	}

	//  Auto submit when all fields are filled
	useEffect(() => {
		if (codeArr.every((digit) => digit !== "")) {
			form.handleSubmit(handleVerifyEmailSubmit)()
		}
	}, [codeArr])

	return (
		<aside className="px-[128px] flex flex-col gap-6">
			<h2 className="text-4xl font-bold">Two-Step Verification</h2>
			<p>
				We sent you a 6 digit code to verify your email address. Enter in the
				field below.
			</p>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(handleVerifyEmailSubmit)}
					className="space-y-8">
					<FormField
						control={form.control}
						name="code"
						render={({ field }) => (
							<FormItem>
								<FormLabel
									className="w-fit"
									onClick={() => {
										const firstEmpty = codeArr.findIndex((d) => !d)
										const focusIndex = firstEmpty === -1 ? 0 : firstEmpty
										inputRefs.current[focusIndex]?.focus()
									}}>
									VERIFICATION CODE
								</FormLabel>
								<FormControl>
									<div className="flex justify-between">
										{codeArr.map((digit, index) => (
											<Input
												variant={"digitBox"}
												key={index}
												type="tel"
												inputMode="numeric"
												pattern="[0-9]*"
												maxLength={1}
												value={digit}
												onChange={(e) =>
													handleInputChange(
														index,
														e.target.value.replace(/\D/, "")
													)
												}
												onKeyDown={(e) => handleKeyDown(index, e)}
												ref={(el) => {
													inputRefs.current[index] = el
												}}
												onPaste={handlePaste}
											/>
										))}
									</div>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<div className="flex flex-col gap-4 items-center">
						<div className="flex gap-1">
							<p className="text-sm font-medium text-caption">
								Didn’t get the code?
							</p>
							<Button
								type="button"
								onClick={() => handleVerificationCodeResend()}
								variant={"link"}>
								[Resend code]
							</Button>
						</div>
						<Button
							type="submit"
							disabled={isLoading || codeArr.some((d) => !d)}
							className="w-fit">
							{isLoading ? "Verifying..." : "Verify Email"}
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

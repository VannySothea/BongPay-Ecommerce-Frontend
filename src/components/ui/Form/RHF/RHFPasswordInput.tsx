"use client"

import {
	FormField,
	FormItem,
	FormLabel,
	FormControl,
	FormMessage,
} from "@/components/ui/Form/form"
import { Input } from "@/components/ui/Form/input"
import { FieldPath, FieldValues, useFormContext } from "react-hook-form"
import { Button } from "../../button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

interface RHFPasswordInputProps<T extends FieldValues> {
	name: FieldPath<T>
	label: string
	placeholder?: string
	isShowForgotPasswordLink?: boolean
}

export function RHFPasswordInput<T extends FieldValues>({
	name,
	label,
	placeholder,
	isShowForgotPasswordLink = true,
}: RHFPasswordInputProps<T>) {
	const [showPassword, setShowPassword] = useState(false)
	const router = useRouter()
	const form = useFormContext<T>()

	return (
		<FormField
			control={form.control}
			name={name}
			render={({ field }) => (
				<FormItem>
					<div className="flex items-center justify-between">
						<FormLabel>{label}</FormLabel>
						{isShowForgotPasswordLink && (
							<Button
								type="button"
								variant={"link"}
								onClick={() => router.push("/auth/forgot-password")}>
								Forgot password?
							</Button>
						)}
					</div>
					<div className="relative">
						<FormControl>
							<Input
								className="pr-10"
								type={showPassword ? "text" : "password"}
								placeholder={placeholder}
								{...field}
								value={field.value as string}
							/>
						</FormControl>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-2 top-1/2 -translate-y-1/2 p-1 cursor-pointer">
							{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
						</button>
					</div>
					<FormMessage />
				</FormItem>
			)}
		/>
	)
}

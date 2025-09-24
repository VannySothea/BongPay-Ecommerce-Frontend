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

interface RHFInputProps <T extends FieldValues>{
	name: FieldPath<T>
	label: string
	type?: string
	placeholder?: string
}

export function RHFInput<T extends FieldValues>({
	name,
	label,
	type = "text",
	placeholder,
}: RHFInputProps<T>) {

	const form = useFormContext<T>()

	return (
		<FormField
			control={form.control}
			name={name}
			render={({ field }) => (
				<FormItem>
					<FormLabel>{label}</FormLabel>
					<FormControl>
						<Input
							type={type}
							placeholder={placeholder}
							{...field}
							value={field.value as string | number}
						/>
					</FormControl>
					<FormMessage />
				</FormItem>
			)}
		/>
	)
}

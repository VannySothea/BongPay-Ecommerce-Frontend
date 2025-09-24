"use client"
import {
	FormField,
	FormItem,
	FormLabel,
	FormControl,
	FormMessage,
} from "@/components/ui/Form/form"
import { Textarea } from "@/components/ui/Form/textarea"
import { FieldPath, FieldValues, useFormContext } from "react-hook-form"

interface RHFTextareaProps<T extends FieldValues> {
	name: FieldPath<T>
	label: string
	placeholder?: string
	rows?: number
}

export function RHFTextarea<T extends FieldValues>({
	name,
	label,
	placeholder,
	rows = 4,
}: RHFTextareaProps<T>) {
	const form = useFormContext<T>()

	return (
		<FormField
			control={form.control}
			name={name}
			render={({ field }) => (
				<FormItem>
					<FormLabel>{label}</FormLabel>
					<FormControl>
						<Textarea
							placeholder={placeholder}
							rows={rows}
							{...field}
							value={field.value as string}
                            className="h-32"
						/>
					</FormControl>
					<FormMessage />
				</FormItem>
			)}
		/>
	)
}

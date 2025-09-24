"use client"
import { Checkbox } from "@/components/ui/checkbox"
import {
	FormField,
	FormItem,
	FormLabel,
	FormControl,
	FormMessage,
} from "@/components/ui/Form/form"
import { Input } from "@/components/ui/Form/input"
import {
	FieldPath,
	FieldValues,
	PathValue,
	useFormContext,
} from "react-hook-form"

interface ConditionalInputProps<T extends FieldValues> {
	checkboxName: FieldPath<T>
	inputName: FieldPath<T>
	label: string
	type?: string
	placeholder?: string
}

export function ConditionalInput<T extends FieldValues>({
	checkboxName,
	inputName,
	label,
	type = "number",
	placeholder,
}: ConditionalInputProps<T>) {
	const form = useFormContext<T>()
	const isChecked = form.watch(checkboxName) as boolean

	const handleCheckboxChange = (checked: boolean) => {
		form.setValue(checkboxName, checked as PathValue<T, typeof checkboxName>, {
			shouldValidate: true,
		})

		if (!checked) {
			form.setValue(inputName, undefined as any, { shouldValidate: true })
		}
	}

	return (
		<div className="space-y-2">
			<FormField
				control={form.control}
				name={checkboxName}
				render={({ field }) => (
					<FormItem className="flex items-center gap-2">
						<FormControl>
							<Checkbox
								id={String(checkboxName)}
								checked={!!field.value}
								onCheckedChange={handleCheckboxChange}
							/>
						</FormControl>
						<FormLabel htmlFor={String(checkboxName)}>{label}</FormLabel>
					</FormItem>
				)}
			/>

			<FormField
				control={form.control}
				name={inputName}
				render={({ field }) => (
					<FormItem>
						<FormControl>
							<Input
								type={type}
								placeholder={placeholder}
								{...field}
								disabled={!isChecked}
								value={(field.value as number | string | undefined) ?? ""}
							/>
						</FormControl>
						<FormMessage />
					</FormItem>
				)}
			/>
		</div>
	)
}

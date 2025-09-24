"use client"

import { useState } from "react"
import { Button } from "../button"
import { Minus, Plus } from "lucide-react"
import { ConditionalInput } from "./ConditionalInput"
import { RHFInput } from "./RHF/RHFInput"
import { useFormContext } from "react-hook-form"
import RHFImageUpload from "./RHF/RHFImageUpload"

interface DynamicVariantFieldProps {
	setValue: any
	trigger: any
	control: any

	variantName: string
	variantLabel: string
	variantPlaceholder?: string

	propertyCheckboxName: string
	propertyName: string
	propertyLabel: string
	propertyPlaceholder?: string

	index: number
	onRemove?: (index: number) => void
}

export default function DynamicVariantInput({
	setValue,
	trigger,
	control,

	variantName,
	variantLabel,
	variantPlaceholder,

	propertyCheckboxName,
	propertyName,
	propertyLabel,
	propertyPlaceholder,

	index,
	onRemove,
}: DynamicVariantFieldProps) {
	const form = useFormContext()

	return (
		<div className="flex gap-3">
			<div className="min-w-[120px]">
				<Button
					variant="destructive"
					size="lg"
					type="button"
					className="!px-4 !py-1.5"
					onClick={() => onRemove?.(index)}>
					<Minus /> Remove
				</Button>
			</div>

			<div>
				<RHFImageUpload
					name={`variants.${index}.image`}
					control={form.control}
					setValue={setValue}
					trigger={trigger}
				/>
			</div>
			<div className="w-full grid grid-cols-2 gap-3">
				<RHFInput
					name={variantName}
					label={variantLabel}
					placeholder={variantPlaceholder}
				/>

				<ConditionalInput
					checkboxName={propertyCheckboxName}
					inputName={propertyName}
					label={propertyLabel}
					placeholder={propertyPlaceholder}
				/>
			</div>
		</div>
	)
}

"use client"
import { RHFInput } from "@/components/ui/Form/RHF/RHFInput"
import { ConditionalInput } from "@/components/ui/Form/ConditionalInput"
import { Form } from "@/components/ui/Form/form"
import { Button } from "@/components/ui/button"
import { useForm, FormProvider, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
	addProductSchema,
	AddProductFormValues,
} from "@/app/schemas/productSchema"
import { useState } from "react"
import { RHFTextarea } from "@/components/ui/Form/RHF/RHFTextarea"
import DynamicVariantInput from "@/components/ui/Form/DynamicVariantInput"
import { Plus } from "lucide-react"
import RHFImageUpload from "@/components/ui/Form/RHF/RHFImageUpload"
import { Product } from "@/types"
import { toast } from "sonner"

export default function EditProductForm( {product, finalPrice}: {product: Product, finalPrice: number} ) {
	const [isLoading, setIsLoading] = useState(false)

	const form = useForm({
		resolver: zodResolver(addProductSchema),
		defaultValues: {
			productName: product.name ?? "",
			shortDescription: product.shortDesc ?? "",
			image: undefined as unknown as File,
			originalPrice: product.originalPrice ?? 0,
			stockQuantity: product.stockQuantity ?? 0,
			discountPercentage: product.discount?.percentage ?? 0,
			finalPrice: finalPrice ?? undefined,
			fullDescription: product.fullDesc ?? "",
			isDiscountChecked: product.discount ? true : false,
			isFinalPriceChecked: finalPrice !== undefined ? true : false,
			isVariantChecked: product.variants ? true : false,
			variants: [
				{
					variantName: "",
					isVariantPropertyChecked: false,
					propertyValue: "",
					// image: undefined,
				},
			],
			propertyValue: "",
		},
	})

	const { control, setValue, trigger } = form

	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: "variants",
	})

	const handleAddProduct = async (values: AddProductFormValues) => {
		setIsLoading(true)
		try {
			console.log(values)
			toast.success("Product updated successfully!")
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<FormProvider {...form}>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(handleAddProduct)}
					className="space-y-6">
					<div className="flex gap-3">
						<div className="space-y-6 w-full">
							<RHFInput
								name="productName"
								label="PRODUCT NAME"
								placeholder="Enter product name"
							/>
							<RHFInput
								name="shortDescription"
								label="SHORT DESCRIPTION (80)"
								placeholder="Enter short description"
							/>
						</div>
						<div className="min-h-full">
							<RHFImageUpload
								name="image"
								label="Upload Image(s)"
								control={control}
								setValue={setValue}
								trigger={trigger}
							/>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<RHFInput
							name="originalPrice"
							label="ORIGINAL PRICE ($)"
							type="number"
							placeholder="Enter original price"
						/>
						<RHFInput
							name="stockQuantity"
							label="STOCK QUANTITY"
							type="number"
							placeholder="Enter stock quantity"
						/>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<ConditionalInput
							checkboxName="isDiscountChecked"
							inputName="discountPercentage"
							label="DISCOUNT PERCENTAGE (%)"
							type="number"
							placeholder="Enter discount percentage"
						/>
						<ConditionalInput
							checkboxName="isFinalPriceChecked"
							inputName="finalPrice"
							label="FINAL PRICE ($)"
							type="number"
							placeholder="Enter final price"
						/>
					</div>

					<RHFTextarea
						name="fullDescription"
						label="FULL DESCRIPTION"
						placeholder="Enter full description (paragraph)"
						rows={6}
					/>

					{fields.map((field, index) => (
						<DynamicVariantInput
							key={field.id}
							index={index}
							setValue={setValue}
							trigger={trigger}
							control={control}
							variantName={`variants.${index}.variantName`}
							variantLabel="Variant Name"
							propertyCheckboxName={`variants.${index}.isVariantPropertyChecked`}
							propertyName={`variants.${index}.propertyValue`}
							propertyLabel="Property"
							onRemove={(i) => remove(i)}
							variantPlaceholder={`Enter variant ${index + 1} name`}
							propertyPlaceholder={`Enter property for variant ${index + 1}`}
						/>
					))}

					<Button
						type="button"
						variant={"secondary"}
						className="!py-1.5 !px-4"
						size={"lg"}
						onClick={() =>
							append({
								expanded: true,
								variantName: "",
								isVariantPropertyChecked: false,
								propertyValue: "",
								// image: undefined,
							})
						}>
						<Plus /> Add Variant {fields.length + 1}
					</Button>

					<div className="flex flex-col gap-4 items-end">
						<Button
							type="submit"
							disabled={isLoading}
							className="w-fit">
							{isLoading ? "Updating Product..." : "Update Product"}
						</Button>
					</div>
				</form>
			</Form>
		</FormProvider>
	)
}

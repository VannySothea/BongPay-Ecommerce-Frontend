import z from "zod"

export const addProductSchema = z
	.object({
		productName: z
			.string()
			.min(3, "Product name must be at least 3 characters long"),
		shortDescription: z
			.string()
			.min(10, "Short description must be at least 10 characters long")
			.max(80, "Short description must not exceed 80 characters"),
		image: z.instanceof(File, { message: "Image is required." }),
		originalPrice: z.coerce
			.number()
			.min(0, "Original price must be a positive number")
			.refine((val) => val > 0, "Original price field cannot be empty"),
		stockQuantity: z.coerce
			.number()
			.min(0, "Stock quantity must be a positive number")
			.refine((val) => val > 0, "Stock quantity field cannot be empty"),
		fullDescription: z
			.string()
			.min(20, "Full description must be at least 20 characters long")
			.optional(),
		discountPercentage: z.preprocess(
			(val) => (val === "" || val === undefined ? undefined : Number(val)),
			z
				.number()
				.min(0, "Discount must be >= 0")
				.max(100, "Discount must be <= 100")
				.optional()
		),
		finalPrice: z.preprocess(
			(val) => (val === "" || val === undefined ? undefined : Number(val)),
			z.number().min(0.01, "Final price must be a positive number").optional()
		),
		isDiscountChecked: z.boolean().default(false),
		isFinalPriceChecked: z.boolean().default(false),
		isVariantChecked: z.boolean().default(false),
		isVariantPropertyChecked: z.boolean().default(false),
		isFeatured: z.boolean().default(false), // <-- Add this
		variants: z.array(
			z
				.object({
					expanded: z.boolean().default(false),
					variantName: z.string().optional(),
					isVariantPropertyChecked: z.boolean().default(false),
					propertyValue: z.string().optional(),
				})
				.refine(
					(data) =>
						!data.expanded ||
						(data.variantName && data.variantName.length >= 3),
					{
						message: "Variant name is required when expanded",
						path: ["variantName"],
					}
				)
				.refine(
					(data) =>
						!data.isVariantPropertyChecked ||
						(data.propertyValue?.length ?? 0) > 0,
					{
						message: "Property value is required when checkbox is checked",
						path: ["propertyValue"],
					}
				)
		),
		propertyValue: z.string().optional(),
	})
	.refine(
		(data) => !data.isDiscountChecked || data.discountPercentage !== undefined,
		{
			message: "Discount percentage is required when checkbox is checked",
			path: ["discountPercentage"],
		}
	)
	.refine(
		(data) => !data.isFinalPriceChecked || data.finalPrice !== undefined,
		{
			message: "Final price is required when checkbox is checked",
			path: ["finalPrice"],
		}
	)

export type AddProductFormValues = z.infer<typeof addProductSchema>

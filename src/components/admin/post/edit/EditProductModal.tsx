import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/Dialog/dialog"
import { Plus } from "lucide-react"
import { useState } from "react"
import EditProductForm from "./EditProductForm"
import { Product } from "@/types"
import ConfirmationModal from "@/components/ui/Dialog/ConfirmationModal"
import { toast } from "sonner"

interface EditProductModalProps {
	triggerButtonText?: string
	triggerButtonClass?: string
	triggerButtonSize?: "default" | "sm" | "lg"
	product: Product
	finalPrice: number
}

export default function EditProductModal({
	triggerButtonText = "Edit",
	triggerButtonClass = "px-4 py-2 !h-12 min-w-[180px]",
	triggerButtonSize,
	product,
	finalPrice,
}: EditProductModalProps) {
	const [isOpen, setIsOpen] = useState(false)

	const [showConfirm, setShowConfirm] = useState(false)

	return (
		<>
			<Button
				size={triggerButtonSize}
				className={triggerButtonClass}
				onClick={() => setIsOpen(true)}>
				{triggerButtonText}
			</Button>

			<Dialog
				open={isOpen}
				onOpenChange={(open) => {
					setIsOpen(open)
				}}>
				<DialogContent>
					<DialogHeader
						options={[
							{
								label: "Mark Product as Sold",
								onClick: () => setIsOpen(false),
							},
							{
								label: "Remove",
								onClick: () => setShowConfirm(true),
								className: "text-red-500",
							},
						]}>
						<DialogTitle>Edit Product</DialogTitle>
					</DialogHeader>
					<EditProductForm
						product={product}
						finalPrice={finalPrice}
					/>
				</DialogContent>
			</Dialog>

			<ConfirmationModal
				open={showConfirm}
				onOpenChange={setShowConfirm}
				title="Remove Product"
				message="Are you sure you want to remove this product? This action cannot be undone."
				confirmText="Yes, remove"
				cancelText="Cancel"
				onConfirm={() => {
					console.log("Product removed!") // delete logic here
					setShowConfirm(false) // close confirm
					setIsOpen(false) // close edit modal
					toast.success("Product removed successfully!")
				}}
			/>
		</>
	)
}

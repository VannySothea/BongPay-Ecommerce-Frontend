import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/Dialog/dialog"
import { Plus } from "lucide-react"
import { useState } from "react"
import CreateProductForm from "./CreateProductForm"

interface AddProductModalProps {
	triggerButtonText?: string
	triggerButtonClass?: string
	triggerButtonSize?: "default" | "sm" | "lg"
}

export default function AddProductModal({
	triggerButtonText = "Add Product",
	triggerButtonClass,
	triggerButtonSize = "lg",
}: AddProductModalProps) {
	
	const [isOpen, setIsOpen] = useState(false)

	return (
		<>
			<Button
				variant="secondary"
				size={triggerButtonSize}
				className={triggerButtonClass}
				onClick={() => setIsOpen(true)}>
				<Plus />
				{triggerButtonText}
			</Button>

			<Dialog
				open={isOpen}
				onOpenChange={(open) => {
					setIsOpen(open)
				}}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Add Product</DialogTitle>
					</DialogHeader>
					<CreateProductForm />
				</DialogContent>
			</Dialog>
		</>
	)
}

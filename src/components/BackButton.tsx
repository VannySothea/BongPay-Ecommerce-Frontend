"use client"

import { ArrowLeft } from "lucide-react"
import { Button } from "./ui/button"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface BackButtonProps {
	className?: string
	onClick?: () => void
}

export default function BackButton({ className, onClick }: BackButtonProps) {
	const router = useRouter()

	const handleClick = () => {
		if (onClick) {
			onClick()
		} else {
			router.back()
		}
	}

	return (
		<Button
			className={cn("text-body hover:text-primary", className)}
			variant={"iconButton"}
			onClick={handleClick}>
			<ArrowLeft className="!w-8 !h-auto"/>
		</Button>
	)
}

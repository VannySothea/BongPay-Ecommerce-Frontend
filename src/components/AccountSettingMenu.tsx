"use client"

import Image from "next/image"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { assets } from "../../public/assets"
import { useAuthStore } from "@/app/stores/authStore"
import { useRouter } from "next/navigation"
import { useState } from "react"
import ConfirmationModal from "./ui/Dialog/ConfirmationModal"
import { toast } from "sonner"

export default function AccountSettingMenu() {
	const { user } = useAuthStore()
	const router = useRouter()
	const [showConfirm, setShowConfirm] = useState(false)
	const [isLoading, setIsLoading] = useState(false)
	const { logout } = useAuthStore()

	const onLogoutSubmit = async () => {
		setIsLoading(true)
		try {
			const result = await logout()
			if (result.success) {
				router.push("/auth/login")
				toast.success("Logged out successfully!")
			} else {
				toast.error(result.message)
			}
		} catch (err) {
			toast.error("An unexpected error occurred")
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div>
			<DropdownMenu>
				<DropdownMenuTrigger asChild className="cursor-pointer">
					<Image
						className="w-10 h-10 rounded-full object-cover"
						src={assets.defaultProfile}
						alt="User Profile"></Image>
				</DropdownMenuTrigger>

				<DropdownMenuContent
					className="w-56"
					align="end">
					<DropdownMenuLabel>Settings</DropdownMenuLabel>
					{user?.role === "ADMIN" && (
						<DropdownMenuItem onClick={() => router.push("/admin/dashboard")}>
							Admin Dashboard
						</DropdownMenuItem>
					)}
					<DropdownMenuItem
						onClick={() => onLogoutSubmit()}
						className="text-destructive">
						Logout
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<ConfirmationModal
				open={showConfirm}
				onOpenChange={setShowConfirm}
				title="Logout Confirmation"
				message="Are you sure you want to logout? This action cannot be undone."
				confirmText="Yes, logout"
				cancelText="Cancel"
				onConfirm={() => {
					console.log("User logged out!") // logout logic here
					setShowConfirm(false) // close confirm
					toast.success("Logged out successfully!")
				}}
			/>
		</div>
	)
}

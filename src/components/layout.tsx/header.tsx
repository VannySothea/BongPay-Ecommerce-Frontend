"use client"
import Image from "next/image"
import { assets } from "../../../public/assets"

import Link from "next/link"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import ThemeToggle from "../theme/theme-toggle"
import { ShoppingCart } from "lucide-react"
import { useCartStore } from "@/app/stores/productStore"
import { useAuthStore } from "@/app/stores/authStore"
import AddProductModal from "../admin/post/create/CreateProductModal"
import AccountSettingMenu from "../AccountSettingMenu"

export default function Header() {
	const router = useRouter()
	const { isAuth, user } = useAuthStore()
	const cartCount = useCartStore((state) => state.items.length)

	return (
		<header className="w-full py-4 section-margin">
			<nav className="flex w-full justify-between items-center">
				<Link href={`/`}>
					<Image
						className="h-10 w-auto"
						src={assets.BongPay}
						alt="BongPay Logo"
					/>
				</Link>
				<div className="flex gap-4 items-center">
					{isAuth ? (
						<>
							{user?.role === "ADMIN" ? (
								<>
									<AddProductModal />
								</>
							) : (
								<Button
									variant={`iconButton`}
									size={"lg"}
									className="relative"
									onClick={() => router.push(`/user/cart`)}>
									<ShoppingCart />

									{cartCount > 0 && (
										<span className="text-sm bg-secondary text-white rounded-full px-2 absolute top-0 right-0">
											{cartCount}
										</span>
									)}
								</Button>
							)}
							<AccountSettingMenu />
						</>
					) : (
						<Button
							variant={`default`}
							onClick={() => router.push(`/auth/login`)}>
							Login
						</Button>
					)}
					<ThemeToggle />
				</div>
			</nav>
		</header>
	)
}

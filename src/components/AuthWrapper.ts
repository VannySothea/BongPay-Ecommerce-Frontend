"use client"

import { useAuthStore } from "@/app/stores/authStore"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

export default function AuthChecker() {
	const pathname = usePathname()
	const verifiedAuth = useAuthStore((state) => state.checkAuth)

	useEffect(() => {
		verifiedAuth()
	}, [pathname, verifiedAuth])
	return null
}

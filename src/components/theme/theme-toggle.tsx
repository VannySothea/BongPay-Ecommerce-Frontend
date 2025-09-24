"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "../ui/button"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function ThemeToggle() {
	const {theme, setTheme} = useTheme()
	const [_mounted, setMounted] = useState(false)

	useEffect(() => setMounted(true), [])

	const handleToggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }

	return (
		<Button
			variant={'iconButton'}
			size={"lg"}
			onClick={handleToggleTheme}>
			<Sun className="rotate-0 scale-100 transition-all dark:-rotate-90 dark:-scale-0" />
			<Moon className="absolute rotate-90 scale-0 transition-all dark:-rotate-0 dark:-scale-100" />
		</Button>
	)
}

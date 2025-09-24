import * as React from "react"
import { Button } from "../button"
import { Ellipsis } from "lucide-react"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "../dropdown-menu"
import { cn } from "@/lib/utils"

interface DialogOptionsProps {
	options?: { label: string; onClick: () => void; className?: string }[]
}

export function DialogOptions({ options = [] }: DialogOptionsProps) {
	if (!options.length) return null

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant={"iconButton"}
					size={"lg"}>
					<Ellipsis />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="end"
				className="w-50 border-none customize_shadow bg-background rounded-none p-0">
				{options.map((opt, i) => (
					<DropdownMenuItem
						key={i}
						onClick={opt.onClick}
						className={cn("rounded-none py-2 data-[highlighted]:text-secondary", opt.className)}>
						{opt.label}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

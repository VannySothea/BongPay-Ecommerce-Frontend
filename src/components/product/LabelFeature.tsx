import { SlidersHorizontal } from "lucide-react"
import { Button } from "../ui/button"
import { useState } from "react"

export default function LabelFeature({ openSearch }: { openSearch: () => void }) {
	const buttons = ["Today's Deals", "Great Deals", "Best Offer", "More"]
	const [activeButtons, setActiveButtons] = useState<string[]>([
		"Today's Deals",
	])

	const toggleButton = (btn: string) => {
		if (btn === "Today's Deals") return
		if (btn === "More") {
			openSearch()
			return
		}

		setActiveButtons((prev) =>
			prev.includes(btn) ? prev.filter((b) => b !== btn) : [...prev, btn]
		)
	}

	const clearFilters = () => {
		setActiveButtons(["Today's Deals"])
	}

	const showClearFilter = activeButtons.some((b) => b !== "Today's Deals")
	return (
		<div className="flex justify-between w-full">
			<div className="flex gap-4">
				{buttons.map((btn) => (
					<Button
						key={btn}
						variant={"labelButton"}
						onClick={() => toggleButton(btn)}
						className={
							activeButtons.includes(btn) ? "bg-body text-background" : ""
						}>
						{btn}
					</Button>
				))}
			</div>
			{showClearFilter && (
				<Button
					variant={"labelButton"}
					className="bg-body text-background"
					onClick={clearFilters}>
					<SlidersHorizontal className="!w-5 !h-5" />
					Clear Filter
				</Button>
			)}
		</div>
	)
}

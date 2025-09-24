'use client'

import { useState } from "react"
import LabelFeature from "./LabelFeature"
import ProductsList from "./ProductsList"
import SearchOverlay from "../Search/SearchOverlay"

export default function HomePageProducts() {
	const [isSearchOpen, setIsSearchOpen] = useState(false)
	return (
		<div className="flex flex-col gap-12 items-center">
			<LabelFeature openSearch={() => setIsSearchOpen(true)} />
			<ProductsList />
			{isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} />}
		</div>
	)
}

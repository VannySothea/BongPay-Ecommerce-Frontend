'use client'

import { useState } from "react";
import SearchBar from "./Search/SearchBar";
import SlideShow from "./SlideShow";
import SearchOverlay from "./Search/SearchOverlay";

export default function HomePageHero() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  return (
    <div className="flex flex-col gap-8">
      <SearchBar openSearch={() => setIsSearchOpen(true)} />
      <SlideShow />
      {isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} />}
    </div>
  );
}
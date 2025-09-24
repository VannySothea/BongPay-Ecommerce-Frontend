"use client"

import { Star, StarHalf } from "lucide-react"

export default function RatingStars({ average, totalStars = 5 } : {average: number; totalStars?: number}) {

	return (
    <div className="flex space-x-1">
      {Array.from({ length: totalStars }, (_, i) => {
        const starValue = i + 1

        if (average >= starValue) {
          return <Star key={starValue} className="w-6 h-6 fill-state-warning text-state-warning" />
        } else if (average >= starValue - 0.5) {
          return <StarHalf key={starValue} className="w-6 h-6 fill-state-warning text-state-warning" />
        } else {
          return <Star key={starValue} className="w-6 h-6 text-gray-300" />
        }
      })}
      <span className="text-base text-caption">({average.toFixed(1)})</span>
    </div>
  )
}

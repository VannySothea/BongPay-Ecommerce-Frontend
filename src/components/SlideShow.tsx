"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { dummyProducts } from "../../public/assets"


export default function SlideShow() {
	const router = useRouter()
	const slides = dummyProducts.filter((p) => p.onPromote)

	return (
		<div>
			<Swiper	
				modules={[Autoplay, Pagination]}
				loop={true}
				autoplay={{ delay: 3000, disableOnInteraction: false }}
				pagination={{ clickable: true }}
				className="overflow-hidden">
				{slides.map((product) => (
					<SwiperSlide key={product.id}>
						<div className="relative w-full aspect-[3/1]">
							<Button onClick={() => router.push(`/product/${product.id}`)}>
								<Image
									src={product.onPromote!.src}
									alt={product.title}
									fill
									className="object-cover"
									priority={true}
								/>
							</Button>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	)
}

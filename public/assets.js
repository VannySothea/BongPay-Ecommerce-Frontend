import BongPay from "./BongPay.webp"
import defaultProfile from "./no_profile.webp"
import UserProfile from "./motivation_speech.png"
import TSIODFO_1 from "./TSIODFO_1.jpg"

export const assets = {
	BongPay,
	defaultProfile,
	UserProfile,
	TSIODFO_1,
}

export const dummyProducts = [
	{
		id: "1",
		title: "TSIODFO",
		short_description: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		img: "/TSIODFO_1.jpg",
		rate: 4.9,
		original_price: 250.0,
		stock_quantity: 100,
		discount: {
			percentage: 0.5,
			discount_price: 125.0,
		},
		full_description:
			"Step into luxury and performance with the new NIKE Shoes for Rich — where high-end fashion meets cutting-edge athletic technology. Crafted with premium materials, exclusive detailing, and an unmistakable air of prestige, these limited-edition sneakers are designed for those who demand the best. Whether you're hitting the streets or making a bold statement, these shoes deliver superior comfort, elite style, and the iconic NIKE innovation you expect. Elevate your collection — because greatness deserves greatness.",
		property: {
			property_name: "Available Size",
			property_value: ["43", "44", "45"]
		},
		variants: [
			{
				name: "TSIODFO Black",
				img: "/TSIODFO_1.jpg",
				property_value: ["43", "44", "45"],
			},
			{
				name: "TSIODFO Red",
				img: "/TSIODFO_2.jpg",
				property_value: ["43", "44"],
			},
			{
				name: "TSIODFO Grey",
				img: "/TSIODFO_3.jpg",
				property_value: ["43", "44"],
			},
			{
				name: "TSIODFO Blue",
				img: "/TSIODFO_4.jpg",
				property_value: ["44", "45"],
			},
		],
	},
	{
		id: "2",
		title: "AeroBeat",
		short_description: "Wireless Noise-Cancelling Headphones",
		img: "/Headphone.webp",
		rate: 4.2,
		stock_quantity: 100,
		original_price: 199.99,
		full_description:
			"Experience crystal-clear sound and immersive bass with the AeroBeat Wireless Headphones. Engineered for comfort and long listening sessions, these headphones feature advanced noise-cancellation technology, intuitive touch controls, and a sleek, modern design. Whether you're working, traveling, or relaxing at home, AeroBeat delivers premium audio quality and unparalleled comfort for all-day enjoyment.",
		onPromote: {
			src: "/slide_1.jpg",
			alt: "",
		},
	},
	{
		id: "3",
		title: "ChronoLux Classic Stainless Steel Watch",
		short_description: "ChronoLux Classic Stainless Steel Watch",
		img: "/Watch.png",
		rate: 3.5,
		stock_quantity: 100,
		original_price: 349.0,
		full_description:
			"Discover elegance and precision with the ChronoLux Classic Watch. Crafted with premium stainless steel and a scratch-resistant sapphire crystal, this timepiece combines timeless design with modern functionality. Featuring chronograph capabilities, water resistance up to 50 meters, and a comfortable adjustable strap, ChronoLux is perfect for both formal occasions and everyday wear. Elevate your style and punctuality with this luxury watch.",
		onPromote: {
			src: "/slide_4.jpg",
			alt: "",
		},
	},
	{
		id: "4",
		title: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		short_description: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		img: "/TSIODFO.jpg",
		rate: 4.9,
		stock_quantity: 100,
		original_price: 125.0,
		full_description:
			"Step into luxury and performance with the new NIKE Shoes for Rich — where high-end fashion meets cutting-edge athletic technology. Crafted with premium materials, exclusive detailing, and an unmistakable air of prestige, these limited-edition sneakers are designed for those who demand the best. Whether you're hitting the streets or making a bold statement, these shoes deliver superior comfort, elite style, and the iconic NIKE innovation you expect. Elevate your collection — because greatness deserves greatness.",
	},
	{
		id: "5",
		title: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		short_description: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		img: "/TSIODFO.jpg",
		rate: 4.9,
		stock_quantity: 100,
		original_price: 125.0,
		full_description:
			"Step into luxury and performance with the new NIKE Shoes for Rich — where high-end fashion meets cutting-edge athletic technology. Crafted with premium materials, exclusive detailing, and an unmistakable air of prestige, these limited-edition sneakers are designed for those who demand the best. Whether you're hitting the streets or making a bold statement, these shoes deliver superior comfort, elite style, and the iconic NIKE innovation you expect. Elevate your collection — because greatness deserves greatness.",
	},
	{
		id: "6",
		title: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		short_description: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		img: "/TSIODFO.jpg",
		rate: 4.9,
		stock_quantity: 100,
		original_price: 125.0,
		full_description:
			"Step into luxury and performance with the new NIKE Shoes for Rich — where high-end fashion meets cutting-edge athletic technology. Crafted with premium materials, exclusive detailing, and an unmistakable air of prestige, these limited-edition sneakers are designed for those who demand the best. Whether you're hitting the streets or making a bold statement, these shoes deliver superior comfort, elite style, and the iconic NIKE innovation you expect. Elevate your collection — because greatness deserves greatness.",
	},
	{
		id: "7",
		title: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		short_description: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		img: "/TSIODFO.jpg",
		rate: 4.9,
		stock_quantity: 100,
		original_price: 125.0,
		full_description:
			"Step into luxury and performance with the new NIKE Shoes for Rich — where high-end fashion meets cutting-edge athletic technology. Crafted with premium materials, exclusive detailing, and an unmistakable air of prestige, these limited-edition sneakers are designed for those who demand the best. Whether you're hitting the streets or making a bold statement, these shoes deliver superior comfort, elite style, and the iconic NIKE innovation you expect. Elevate your collection — because greatness deserves greatness.",
	},
	{
		id: "8",
		title: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		short_description: "TSIODFO Men's Sneakers Sport Running Athletic Tennis Walking Shoes",
		img: "/TSIODFO.jpg",
		rate: 4.9,
		stock_quantity: 100,
		original_price: 125.0,
		full_description:
			"Step into luxury and performance with the new NIKE Shoes for Rich — where high-end fashion meets cutting-edge athletic technology. Crafted with premium materials, exclusive detailing, and an unmistakable air of prestige, these limited-edition sneakers are designed for those who demand the best. Whether you're hitting the streets or making a bold statement, these shoes deliver superior comfort, elite style, and the iconic NIKE innovation you expect. Elevate your collection — because greatness deserves greatness.",
	},
]

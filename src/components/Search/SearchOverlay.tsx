"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import z from "zod"
import { Search } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import BackButton from "../BackButton"
import { Form, FormControl, FormField, FormItem } from "../ui/Form/form"
import { Input } from "../ui/Form/input"
import { Button } from "../ui/button"

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
	const [isLoading, setIsLoading] = useState(false)
	const inputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		inputRef.current?.focus()
		const originalStyle = window.getComputedStyle(document.body).overflow
		document.body.style.overflow = "hidden"

		return () => {
			document.body.style.overflow = originalStyle
		}
	}, [])

	const searchSchema = z.object({
		input: z.string(),
	})

	type SearchFormvalues = z.infer<typeof searchSchema>

	const form = useForm<SearchFormvalues>({
		resolver: zodResolver(searchSchema),
		defaultValues: {
			input: "",
		},
	})

	const onSearchSubmit = async (values: SearchFormvalues) => {
		setIsLoading(true)
		try {
			console.log(values)
		} catch {}
	}

	const overlayVariants = {
		hidden: { opacity: 0 },
		visible: { opacity: 1 },
		exit: { opacity: 0 },
	}

	const modalVariants = {
		hidden: { y: "-20%", opacity: 0 },
		visible: { y: "0%", opacity: 1 },
		exit: { y: "-20%", opacity: 0 },
	}

	return (
		<AnimatePresence>
			<motion.div
				className="fixed inset-0 z-50"
				variants={overlayVariants}
				initial="hidden"
				animate="visible"
				exit="exit"
				transition={{ duration: 0.3 }}>
				<motion.div
					className="fixed inset-0 bg-black/70 backdrop-blur-md flex flex-col justify-start items-center pt-16 gap-8"
					variants={modalVariants}
					initial="hidden"
					animate="visible"
					exit="exit"
					transition={{ duration: 0.3, ease: "easeOut" }}>
					<BackButton
						className="absolute top-4 left-4 text-background-secondary hover:text-white"
						onClick={onClose}
					/>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit(onSearchSubmit)}
							className="w-full max-w-[800px]">
							<FormField
								control={form.control}
								name="input"
								render={({ field }) => (
									<FormItem>
										<div className="relative">
											<FormControl>
												<Input
													variant={"search"}
													className="pr-10 placeholder:text-background-secondary text-white"
													placeholder="e.g., Trending shoes"
													{...field}
													ref={inputRef}
												/>
											</FormControl>
											<Button
												variant={"iconButton"}
												onClick={() => onSearchSubmit}
												className="absolute right-2 top-1/2 -translate-y-1/2 p-1 cursor-pointer">
												<Search
													className="text-white"
													size={20}
												/>
											</Button>
										</div>
									</FormItem>
								)}
							/>
						</form>
					</Form>
					<div className="w-full max-w-[800px] flex flex-col gap-4">
						<strong className="text-white font-medium">Suggestions</strong>
						<Link
							className="text-background-secondary font-normal hover:text-white"
							href={"/testing"}>
							Testing 1
						</Link>
						<Link
							className="text-background-secondary font-normal hover:text-white"
							href={"/testing"}>
							Testing 1
						</Link>
						<Link
							className="text-background-secondary font-normal hover:text-white"
							href={"/testing"}>
							Testing 1
						</Link>
					</div>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	)
}

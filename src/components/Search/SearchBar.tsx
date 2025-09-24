"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z from "zod"
import { Form, FormControl, FormField, FormItem } from "../ui/Form/form"
import { Input } from "../ui/Form/input"
import { Search } from "lucide-react"
import { Button } from "../ui/button"

export default function SearchBar({ openSearch }: { openSearch: () => void }) {
	const [isLoading, setIsLoading] = useState(false)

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

	return (
			<div className="flex justify-center">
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
												className="pr-10 cursor-pointer hover:border-ring-focus transition-colors duration-200 ease-out"
												onFocus={openSearch}
												placeholder="e.g., Trending shoes"
												{...field}
												readOnly
											/>
										</FormControl>
										<Button
											variant={"iconButton"}
											onClick={() => onSearchSubmit}
											className="absolute right-2 top-1/2 -translate-y-1/2 p-1 cursor-pointer">
											<Search size={20} />
										</Button>
									</div>
								</FormItem>
							)}
						/>
					</form>
				</Form>
			</div>
	)
}

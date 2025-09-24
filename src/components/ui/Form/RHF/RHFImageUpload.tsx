"use client"

import React, { useState, useEffect } from "react"
import { useDropzone, FileWithPath } from "react-dropzone"
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormDescription,
	FormMessage,
} from "@/components/ui/Form/form"
import { UploadCloud } from "lucide-react"
import { cn } from "@/lib/utils"

interface RHFImageUploadProps<TFormValues> {
	name: keyof TFormValues
	control: any
	label?: string
	description?: string
	accept?: Record<string, string[]>
	setValue: (name: keyof TFormValues, value: any, config?: any) => void
	trigger: (name?: keyof TFormValues) => Promise<boolean>
}

const RHFImageUpload = <TFormValues,>({
	name,
	control,
	label,
	description,
	accept = { "image/*": [".jpeg", ".png", ".gif", ".webp"] },
	setValue,
	trigger,
}: RHFImageUploadProps<TFormValues>) => {
	const [file, setFile] = useState<FileWithPath | null>(null)
	const [touched, setTouched] = useState(false)

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		multiple: false,
		accept: accept as Record<string, string[]>,
		onDrop: (acceptedFiles: FileWithPath[]) => {
			const selectedFile = acceptedFiles[0]
			setFile(selectedFile)
			setTouched(true)
		},
	})

	const [previewUrl, setPreviewUrl] = useState<string | null>(null)

	// Update RHF value for Zod
	useEffect(() => {
		setValue(name, file as any)
		if (touched) {
			trigger(name) // only trigger validation if user has interacted
		}
	}, [file, name, setValue, trigger, touched])

	// Update preview URL
	useEffect(() => {
		if (file) {
			const url = URL.createObjectURL(file)
			setPreviewUrl(url)
			return () => URL.revokeObjectURL(url)
		} else {
			setPreviewUrl(null)
		}
	}, [file])

	return (
		<FormField
			control={control}
			name={name as string}
			render={({ field }) => (
				<FormItem className="flex flex-col h-full w-full">
					{label && <FormLabel>{label}</FormLabel>}
					<FormControl className="!h-full !w-full aspect-square">
						<div
							{...getRootProps({
								className: cn(
									"relative flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 h-full overflow-hidden",
									isDragActive
										? "border-primary bg-muted"
										: "border-input bg-background",
									file?.type.startsWith("image/") && "border-solid"
								),
							})}
							style={{
								backgroundImage: previewUrl
									? isDragActive
										? undefined
										: `url(${previewUrl})`
									: undefined,
								backgroundSize: "cover",
								backgroundPosition: "center",
							}}>
							<input
								{...(getInputProps() as React.InputHTMLAttributes<HTMLInputElement>)}
							/>

							{/* Overlay for hover */}
							{file && (
								<div className="flex flex-col items-center justify-center text-center opacity-0 transition-opacity duration-200 hover:bg-background hover:opacity-100 h-full w-full p-1 z-30">
									<UploadCloud className="w-8 h-8 text-muted-foreground" />
									<p className="mt-2 text-sm text-muted-foreground">
										<span className="font-medium text-primary">
											Click to upload
										</span>{" "}
										or drag and drop
									</p>
									<p className="text-xs text-muted-foreground mt-1">
										Single file only
									</p>
								</div>
							)}

							{/* Default content if no file */}
							{!file && (
								<div className="flex flex-col items-center justify-center text-center h-full w-full p-1 z-10">
									<UploadCloud className="w-8 h-8 text-muted-foreground" />
									<p className="mt-2 text-sm text-muted-foreground">
										<span className="font-medium text-primary">
											Click to upload
										</span>{" "}
										or drag and drop
									</p>
									<p className="text-xs text-muted-foreground mt-1">
										Single file only
									</p>
								</div>
							)}
						</div>
					</FormControl>
					{description && <FormDescription>{description}</FormDescription>}
					<FormMessage />
				</FormItem>
			)}
		/>
	)
}

export default RHFImageUpload

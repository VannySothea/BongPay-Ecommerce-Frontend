import Image from "next/image"

interface CoverProps {
	title: string
	coverBackgroundImage: string
	image: string
	paragraph: string
}

export default function Cover({
	title,
	coverBackgroundImage,
	image,
	paragraph,
}: CoverProps) {
	return (
		<div
			style={{
				backgroundImage: `linear-gradient(0deg, rgba(0,75,68,0.7), rgba(0,75,68,0.7)), url(${coverBackgroundImage})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
			}}
			className="h-full flex flex-col items-center justify-between py-[128px] px-[64px] bg-lightgray">
			<h1 className="text-background text-6xl font-medium">{title}</h1>
			<div className="w-4/5 max-w-lg">
				<Image
					src={image}
					alt="Cover"
					width={400}
					height={400}
					className="w-full h-auto object-contain"
				/>
			</div>
			<p className="text-background-tertiary">{paragraph}</p>
		</div>
	)
}

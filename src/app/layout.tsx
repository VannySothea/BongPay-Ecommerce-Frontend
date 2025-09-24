import type { Metadata } from "next"
import { Roboto } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme/theme-provider"
import { Toaster } from "sonner"
import AuthChecker from "@/components/AuthWrapper"

const roboto = Roboto({
	subsets: ["latin"],
	weight: ["400", "500", "700"],
	variable: "--font-sans",
})

export const metadata: Metadata = {
	title: "BongPay",
	description: "Best quality and modern ecommerce website in Cambodia",
}

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning>
			<head>
				<link
					rel="icon"
					type="image/png"
					href="/BongPayIcon.png"
				/>
			</head>
			<body className={`${roboto.variable} antialiased flex flex-col gap-16`}>
				<ThemeProvider
					attribute={"class"}
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange>
					<AuthChecker />
					{children}
					<Toaster
						position="top-center"
						richColors
						visibleToasts={1}
						closeButton
						className="!w-full !max-w-[500px]"
						toastOptions={{
							classNames: {
								toast:
									" !grid grid-cols-[auto_1fr_auto] !items-center !w-full !py-4 !px-4 !pr-8 gap-3 gap-3",
								closeButton:
									"!col-start-3  !top-1/2 !-translate-y-1/2 !transform !border-none !w-6 !h-6",
								title: "!text-sm !font-semibold !text-base",
							},
						}}
					/>
				</ThemeProvider>
			</body>
		</html>
	)
}

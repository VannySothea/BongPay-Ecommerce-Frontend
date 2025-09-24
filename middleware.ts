// import { NextResponse } from "next/server"
// import type { NextRequest } from "next/server"

// export function middleware(req: NextRequest) {
// 	const accessToken = req.cookies.get("accessToken")?.value
// 	if (accessToken && req.nextUrl.pathname.startsWith("/auth")) {
// 		return NextResponse.redirect(new URL("/", req.url))
// 	}

// 	return NextResponse.next()
// }

// export const config = {
// 	matcher: ["/auth/:path*"],
// }

import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
	// 🔎 Debug log: see what cookies Next.js middleware can actually read
	console.log("Cookies seen by Next middleware:", req.cookies.getAll())
	console.log("Pathname:", req.nextUrl.pathname)

	const accessToken = req.cookies.get("accessToken")?.value

	if (accessToken && req.nextUrl.pathname.startsWith("/auth")) {
		console.log("✅ Found accessToken, redirecting to /")
		return NextResponse.redirect(new URL("/", req.url))
	}

	console.log("➡️ No redirect, continuing to page")
	return NextResponse.next()
}

export const config = {
	matcher: "/:path*",
}

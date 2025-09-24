import { Suspense } from "react"
import Cover from "@/components/auth/Cover"
import LoginForm from "@/components/auth/login-form"

export default function Login() {
	return (
		<div className="border h-screen grid grid-cols-2 items-center">
			<Suspense fallback={<div>Loading login form...</div>}>
				<LoginForm />
			</Suspense>
			<Cover
				title="LOGIN"
				coverBackgroundImage="/auth/login/cover.jpg"
				image="/auth/login/icons.png"
				paragraph="Welcome back! We’re glad to see you again. Logging in gives you access
          to your personalized shopping experience. From saved items and order
          history to exclusive deals made just for you. Whether you're browsing
          for inspiration or ready to check out, everything is right where you
          left it."
			/>
		</div>
	)
}

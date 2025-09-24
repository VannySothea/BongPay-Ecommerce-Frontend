import Cover from "@/components/auth/Cover"
import SignupForm from "@/components/auth/signup-form"

export default function Signup() {
	return (
		<div className="border h-screen grid grid-cols-2 items-center">
			<SignupForm />
			<Cover
				title="SIGNUP"
				coverBackgroundImage="/auth/signup/cover.jpg"
				image="/auth/signup/icons.png"
        paragraph="First time here? You’re in for a treat! Create your free account to unlock exclusive offers, faster checkout, order tracking, and a personalized shopping experience tailored to your style. It only takes a minute to join, and every click brings you closer to something amazing."
			/>
		</div>
	)
}

import Cover from "@/components/auth/Cover"
import ForgotPasswordForm from "@/components/auth/forgot-password-form"

export default function ForgotPassword() {
	return (
		<div className="border h-screen grid grid-cols-2 items-center">
			<ForgotPasswordForm />
			<Cover
				title="FORGOT PASSWORD"
				coverBackgroundImage="/auth/forgot_password/cover.jpg"
				image="/auth/forgot_password/icons.png"
				paragraph="Can’t remember your password? Don’t worry, it happens to the best of us. Just enter your email, and we’ll send you a secure link to reset your password. You’ll be back to browsing and shopping in no time."
			/>
		</div>
	)
}

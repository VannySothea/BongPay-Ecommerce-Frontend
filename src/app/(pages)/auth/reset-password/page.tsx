import Cover from "@/components/auth/Cover"
import ResetPasswordForm from "@/components/auth/reset-password-form"

export default function ResetPassword() {
	return (
		<div className="border h-screen grid grid-cols-2 items-center">
			<ResetPasswordForm />
			<Cover
				title="NEW PASSWORD"
				coverBackgroundImage="/auth/reset_password/cover.jpg"
				image="/auth/reset_password/icons.png"
				paragraph="Let’s reset your password and get you back on track. We recommend choosing something secure that you haven’t used before. Once updated, your account will be just as safe, and your wishlist and cart will be waiting for you."
			/>
		</div>
	)
}

import Cover from "@/components/auth/Cover"
import PasswordResetRequestVerifyForm from "@/components/auth/verify-reset-password-form"
import { Suspense } from "react"

export default function Verify() {
	return (
		<div className="border h-screen grid grid-cols-2 items-center">
			<Suspense fallback={<div>Loading verification...</div>}>
				<PasswordResetRequestVerifyForm />
			</Suspense>
			<Cover
				title="VERIFY"
				coverBackgroundImage="/auth/verify/cover.jpg"
				image="/auth/verify/icons.png"
				paragraph="Security is our top priority. That’s why we use two-step verification, to ensure it’s really you accessing your account. Just enter the code sent to your device and enjoy peace of mind while shopping safely and securely."
			/>
		</div>
	)
}

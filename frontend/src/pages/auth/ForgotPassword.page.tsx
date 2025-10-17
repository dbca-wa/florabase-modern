import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const ForgotPasswordPage = () => {
	const [email, setEmail] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!email.trim()) {
			setError("Please enter your email address.");
			return;
		}

		if (!email.includes("@")) {
			setError("Please enter a valid email address.");
			return;
		}

		setIsLoading(true);
		setError(null);

		try {
			// Simulate API call - in real app this would send reset email
			await new Promise((resolve) => setTimeout(resolve, 1500));

			// Mock successful request
			setSuccess(true);
		} catch (err) {
			setError(
				"An error occurred while sending the reset email. Please try again."
			);
		} finally {
			setIsLoading(false);
		}
	};

	if (success) {
		return (
			<div className="container mt-5">
				<main className="col">
					<div className="col-12 col-md-6 mx-auto">
						<Alert className="alert-success">
							<div className="flex items-start gap-3">
								<i className="fa-solid fa-envelope-circle-check fa-2x text-green-600"></i>
								<div>
									<h3 className="alert-heading font-semibold mb-2">
										Reset Email Sent!
									</h3>
									<AlertDescription>
										<p className="mb-3">
											We have sent password reset
											instructions to{" "}
											<strong>{email}</strong>.
										</p>
										<p className="mb-3">
											Please check your email (including
											your spam folder) and follow the
											instructions to reset your password.
										</p>
										<p className="mb-0">
											If you don't receive the email
											within a few minutes, please try
											again or contact support.
										</p>
									</AlertDescription>
								</div>
							</div>
						</Alert>

						<div className="text-center mt-4 space-x-3">
							<a
								href="/auth/login"
								className="btn btn-primary min-h-[44px] touch-manipulation me-2"
							>
								Return to Sign In
							</a>
							<Button
								variant="outline"
								className="min-h-[44px] touch-manipulation"
								onClick={() => {
									setSuccess(false);
									setEmail("");
									setError(null);
								}}
							>
								Send Another Email
							</Button>
						</div>
					</div>
				</main>
			</div>
		);
	}

	return (
		<div className="container mt-5">
			<main className="col">
				{/* Error Messages */}
				{error && (
					<Alert className="mb-4 max-w-md mx-auto">
						<AlertDescription className="text-red-600">
							{error}
						</AlertDescription>
					</Alert>
				)}

				{/* Password Reset Form */}
				<form onSubmit={handleSubmit} className="row">
					<div className="col-12 col-md-6 mx-auto">
						<Card className="bg-light">
							<CardContent className="p-4">
								<fieldset className="mb-3">
									<legend className="h3 mb-4">
										Reset Password
									</legend>

									<p className="text-muted mb-4">
										Enter your email address and we'll send
										you instructions to reset your password.
									</p>

									{/* Email Field */}
									<div className="mb-4">
										<label
											htmlFor="email"
											className="form-label"
										>
											Email Address
										</label>
										<Input
											id="email"
											type="email"
											className="min-h-[44px]"
											placeholder="Enter your email address"
											value={email}
											onChange={(e) => {
												setEmail(e.target.value);
												if (error) setError(null);
											}}
											required
											autoComplete="email"
											autoFocus
										/>
										<div className="form-text">
											This should be the email address you
											used to register your account.
										</div>
									</div>

									{/* Submit Button */}
									<Button
										type="submit"
										size="lg"
										className="w-100 min-h-[44px] touch-manipulation mb-3"
										disabled={isLoading}
									>
										{isLoading
											? "Sending Reset Email..."
											: "Send Reset Email"}
									</Button>
								</fieldset>

								{/* Back to Sign In */}
								<div className="text-center mt-3 pt-3 border-top">
									<p className="mb-2 text-muted">
										Remember your password?
									</p>
									<a
										href="/auth/login"
										className="btn btn-outline-primary min-h-[44px] touch-manipulation"
									>
										Back to Sign In
									</a>
								</div>
							</CardContent>
						</Card>
					</div>
				</form>

				{/* Help Information */}
				<div className="col-12 col-md-6 mx-auto mt-4">
					<Card className="border-info">
						<CardContent className="p-3">
							<h6 className="text-info mb-2">
								<i className="fa-solid fa-info-circle me-2"></i>
								Need Help?
							</h6>
							<div className="small text-muted">
								<p className="mb-2">
									If you're having trouble accessing your
									account, please contact our support team:
								</p>
								<div className="mb-1">
									<strong>Email:</strong>{" "}
									<a
										href="mailto:support@florabase.dbca.wa.gov.au"
										className="text-blue-600"
									>
										support@florabase.dbca.wa.gov.au
									</a>
								</div>
								<div>
									<strong>Phone:</strong> +61 8 9219 8000
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</main>
		</div>
	);
};

export default ForgotPasswordPage;

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface SignUpFormData {
	givenName: string;
	surname: string;
	email: string;
	password: string;
	confirmPassword: string;
	organization: string;
	accessType: "basic" | "full";
	agreeToTerms: boolean;
}

const SignUpPage = () => {
	const [formData, setFormData] = useState<SignUpFormData>({
		givenName: "",
		surname: "",
		email: "",
		password: "",
		confirmPassword: "",
		organization: "",
		accessType: "basic",
		agreeToTerms: false,
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	const handleInputChange = (
		field: keyof SignUpFormData,
		value: string | boolean
	) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
		// Clear error when user starts typing
		if (error) setError(null);
	};

	const validateForm = (): string | null => {
		if (!formData.givenName.trim()) return "Given name is required.";
		if (!formData.surname.trim()) return "Surname is required.";
		if (!formData.email.trim()) return "Email address is required.";
		if (!formData.email.includes("@"))
			return "Please enter a valid email address.";
		if (!formData.password) return "Password is required.";
		if (formData.password.length < 8)
			return "Password must be at least 8 characters long.";
		if (formData.password !== formData.confirmPassword)
			return "Passwords do not match.";
		if (!formData.organization.trim()) return "Organization is required.";
		if (!formData.agreeToTerms)
			return "You must agree to the terms and conditions.";
		return null;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		const validationError = validateForm();
		if (validationError) {
			setError(validationError);
			return;
		}

		setIsLoading(true);
		setError(null);

		try {
			// Simulate API call - in real app this would create the account
			await new Promise((resolve) => setTimeout(resolve, 2000));

			// Mock successful registration
			setSuccess(true);
		} catch (err) {
			setError(
				"An error occurred during registration. Please try again."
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
								<i className="fa-solid fa-check-circle fa-2x text-green-600"></i>
								<div>
									<h3 className="alert-heading font-semibold mb-2">
										Registration Successful!
									</h3>
									<AlertDescription>
										<p className="mb-3">
											Thank you for registering with
											FloraBase. We have sent a
											confirmation email to{" "}
											<strong>{formData.email}</strong>.
										</p>
										<p className="mb-3">
											Please check your email and click
											the confirmation link to activate
											your account. Once confirmed, your
											request for{" "}
											{formData.accessType === "full"
												? "Full"
												: "Basic"}{" "}
											Specimen Access will be reviewed by
											our team.
										</p>
										<p className="mb-0">
											You will receive another email once
											your access has been approved.
										</p>
									</AlertDescription>
								</div>
							</div>
						</Alert>

						<div className="text-center mt-4">
							<a
								href="/auth/login"
								className="btn btn-primary min-h-[44px] touch-manipulation"
							>
								Return to Sign In
							</a>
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
					<Alert className="mb-4 max-w-2xl mx-auto">
						<AlertDescription className="text-red-600">
							{error}
						</AlertDescription>
					</Alert>
				)}

				{/* Registration Form */}
				<form onSubmit={handleSubmit} className="row">
					<div className="col-12 col-lg-8 mx-auto">
						<Card className="bg-light">
							<CardContent className="p-4">
								<fieldset className="mb-3">
									<legend className="h3 mb-4">
										Create Account
									</legend>

									<p className="text-muted mb-4">
										Register for access to FloraBase
										specimen data and advanced features.
									</p>

									{/* Personal Information */}
									<h4 className="h5 mb-3">
										Personal Information
									</h4>
									<div className="row g-3 mb-4">
										<div className="col-12 col-md-6">
											<label
												htmlFor="givenName"
												className="form-label"
											>
												Given Name *
											</label>
											<Input
												id="givenName"
												type="text"
												className="min-h-[44px]"
												placeholder="Enter your given name"
												value={formData.givenName}
												onChange={(e) =>
													handleInputChange(
														"givenName",
														e.target.value
													)
												}
												required
												autoComplete="given-name"
											/>
										</div>
										<div className="col-12 col-md-6">
											<label
												htmlFor="surname"
												className="form-label"
											>
												Surname *
											</label>
											<Input
												id="surname"
												type="text"
												className="min-h-[44px]"
												placeholder="Enter your surname"
												value={formData.surname}
												onChange={(e) =>
													handleInputChange(
														"surname",
														e.target.value
													)
												}
												required
												autoComplete="family-name"
											/>
										</div>
									</div>

									{/* Contact Information */}
									<h4 className="h5 mb-3">
										Contact Information
									</h4>
									<div className="mb-3">
										<label
											htmlFor="email"
											className="form-label"
										>
											Email Address *
										</label>
										<Input
											id="email"
											type="email"
											className="min-h-[44px]"
											placeholder="Enter your email address"
											value={formData.email}
											onChange={(e) =>
												handleInputChange(
													"email",
													e.target.value
												)
											}
											required
											autoComplete="email"
										/>
										<div className="form-text">
											This will be your username for
											signing in.
										</div>
									</div>

									<div className="mb-4">
										<label
											htmlFor="organization"
											className="form-label"
										>
											Organization *
										</label>
										<Input
											id="organization"
											type="text"
											className="min-h-[44px]"
											placeholder="Enter your organization or institution"
											value={formData.organization}
											onChange={(e) =>
												handleInputChange(
													"organization",
													e.target.value
												)
											}
											required
											autoComplete="organization"
										/>
									</div>

									{/* Password */}
									<h4 className="h5 mb-3">Password</h4>
									<div className="row g-3 mb-4">
										<div className="col-12 col-md-6">
											<label
												htmlFor="password"
												className="form-label"
											>
												Password *
											</label>
											<Input
												id="password"
												type="password"
												className="min-h-[44px]"
												placeholder="Enter your password"
												value={formData.password}
												onChange={(e) =>
													handleInputChange(
														"password",
														e.target.value
													)
												}
												required
												autoComplete="new-password"
											/>
											<div className="form-text">
												Must be at least 8 characters
												long.
											</div>
										</div>
										<div className="col-12 col-md-6">
											<label
												htmlFor="confirmPassword"
												className="form-label"
											>
												Confirm Password *
											</label>
											<Input
												id="confirmPassword"
												type="password"
												className="min-h-[44px]"
												placeholder="Confirm your password"
												value={formData.confirmPassword}
												onChange={(e) =>
													handleInputChange(
														"confirmPassword",
														e.target.value
													)
												}
												required
												autoComplete="new-password"
											/>
										</div>
									</div>

									{/* Access Type */}
									<h4 className="h5 mb-3">Access Type</h4>
									<div className="mb-4">
										<div className="form-check mb-2">
											<input
												className="form-check-input"
												type="radio"
												name="accessType"
												id="basicAccess"
												value="basic"
												checked={
													formData.accessType ===
													"basic"
												}
												onChange={(e) =>
													handleInputChange(
														"accessType",
														e.target.value
													)
												}
											/>
											<label
												className="form-check-label"
												htmlFor="basicAccess"
											>
												<strong>
													Basic Specimen Access
												</strong>
												<div className="text-muted small">
													Access to basic specimen
													information and search
													functionality.
												</div>
											</label>
										</div>
										<div className="form-check">
											<input
												className="form-check-input"
												type="radio"
												name="accessType"
												id="fullAccess"
												value="full"
												checked={
													formData.accessType ===
													"full"
												}
												onChange={(e) =>
													handleInputChange(
														"accessType",
														e.target.value
													)
												}
											/>
											<label
												className="form-check-label"
												htmlFor="fullAccess"
											>
												<strong>
													Full Specimen Access
												</strong>
												<div className="text-muted small">
													Complete access to all
													specimen data, including
													detailed location
													information.
												</div>
											</label>
										</div>
									</div>

									{/* Terms and Conditions */}
									<div className="mb-4">
										<div className="form-check">
											<input
												className="form-check-input"
												type="checkbox"
												id="agreeToTerms"
												checked={formData.agreeToTerms}
												onChange={(e) =>
													handleInputChange(
														"agreeToTerms",
														e.target.checked
													)
												}
												required
											/>
											<label
												className="form-check-label"
												htmlFor="agreeToTerms"
											>
												I agree to the{" "}
												<a
													href="/help/copyright"
													className="text-blue-600 underline"
												>
													Terms and Conditions
												</a>{" "}
												and{" "}
												<a
													href="/help/copyright"
													className="text-blue-600 underline"
												>
													Privacy Policy
												</a>{" "}
												*
											</label>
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
											? "Creating Account..."
											: "Create Account"}
									</Button>
								</fieldset>

								{/* Sign In Link */}
								<div className="text-center mt-3 pt-3 border-top">
									<p className="mb-2 text-muted">
										Already have an account?
									</p>
									<a
										href="/auth/login"
										className="btn btn-outline-primary min-h-[44px] touch-manipulation"
									>
										Sign In
									</a>
								</div>
							</CardContent>
						</Card>
					</div>
				</form>
			</main>
		</div>
	);
};

export default SignUpPage;

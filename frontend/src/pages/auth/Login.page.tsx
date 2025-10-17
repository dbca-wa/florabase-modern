import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const LoginPage = () => {
	const [formData, setFormData] = useState({
		username: "",
		password: "",
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// Get redirect URL from query params
	const urlParams = new URLSearchParams(window.location.search);
	const redirectUrl = urlParams.get("returnTo") || "/";

	const handleInputChange = (field: keyof typeof formData, value: string) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
		// Clear error when user starts typing
		if (error) setError(null);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!formData.username || !formData.password) {
			setError("Please enter both username and password.");
			return;
		}

		setIsLoading(true);
		setError(null);

		try {
			// Simulate API call - in real app this would be actual authentication
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Mock authentication logic
			if (
				formData.username === "admin@florabase.com" &&
				formData.password === "password"
			) {
				// Successful login - redirect
				window.location.href = redirectUrl;
			} else {
				setError("Invalid username or password. Please try again.");
			}
		} catch (err) {
			setError("An error occurred during sign in. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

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

				{/* Login Form */}
				<form onSubmit={handleSubmit} className="row">
					{redirectUrl !== "/" && (
						<input
							type="hidden"
							name="redirect"
							value={redirectUrl}
						/>
					)}

					<div className="col-12 col-md-6 mx-auto">
						<Card className="bg-light">
							<CardContent className="p-4">
								<fieldset className="mb-3">
									<legend className="h3 mb-4">Sign In</legend>

									{/* Username Field */}
									<div className="mb-3">
										<label
											htmlFor="username"
											className="form-label"
										>
											Username or Email
										</label>
										<Input
											id="username"
											type="email"
											className="min-h-[44px]"
											placeholder="Enter your email address"
											value={formData.username}
											onChange={(e) =>
												handleInputChange(
													"username",
													e.target.value
												)
											}
											required
											autoComplete="username"
										/>
									</div>

									{/* Password Field */}
									<div className="mb-4">
										<label
											htmlFor="password"
											className="form-label"
										>
											Password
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
											autoComplete="current-password"
										/>
									</div>

									{/* Submit Button */}
									<Button
										type="submit"
										size="lg"
										className="w-100 min-h-[44px] touch-manipulation mb-3"
										disabled={isLoading}
									>
										{isLoading
											? "Signing In..."
											: "Sign In"}
									</Button>
								</fieldset>

								{/* Forgot Password Link */}
								<p className="card-text text-center">
									<a
										href="/auth/forgot-password"
										className="text-danger text-decoration-none hover:underline min-h-[44px] inline-block py-2"
									>
										Forgotten your password?
									</a>
								</p>

								{/* Sign Up Link */}
								<div className="text-center mt-3 pt-3 border-top">
									<p className="mb-2 text-muted">
										Don't have an account?
									</p>
									<a
										href="/auth/sign-up"
										className="btn btn-outline-primary min-h-[44px] touch-manipulation"
									>
										Create Account
									</a>
								</div>
							</CardContent>
						</Card>
					</div>
				</form>

				{/* Demo Credentials (Development Only) */}
				{process.env.NODE_ENV === "development" && (
					<div className="col-12 col-md-6 mx-auto mt-4">
						<Card className="border-warning">
							<CardContent className="p-3">
								<h6 className="text-warning mb-2">
									<i className="fa-solid fa-code me-2"></i>
									Development Mode
								</h6>
								<p className="small mb-2">
									Demo credentials for testing:
								</p>
								<div className="small text-muted">
									<div>
										<strong>Email:</strong>{" "}
										admin@florabase.com
									</div>
									<div>
										<strong>Password:</strong> password
									</div>
								</div>
							</CardContent>
						</Card>
					</div>
				)}
			</main>
		</div>
	);
};

export default LoginPage;

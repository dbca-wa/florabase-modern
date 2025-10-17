import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

interface PasswordFormData {
	oldPassword: string;
	newPassword: string;
	newPasswordConfirmation: string;
}

const AccountPasswordPage = () => {
	const [formData, setFormData] = useState<PasswordFormData>({
		oldPassword: "",
		newPassword: "",
		newPasswordConfirmation: "",
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);
	const [showPasswords, setShowPasswords] = useState({
		old: false,
		new: false,
		confirm: false,
	});

	const handleInputChange = (
		field: keyof PasswordFormData,
		value: string
	) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
		// Clear error when user starts typing
		if (error) setError(null);
	};

	const togglePasswordVisibility = (field: "old" | "new" | "confirm") => {
		setShowPasswords((prev) => ({
			...prev,
			[field]: !prev[field],
		}));
	};

	const validateForm = (): string | null => {
		if (!formData.oldPassword) return "Current password is required.";
		if (!formData.newPassword) return "New password is required.";
		if (formData.newPassword.length < 8)
			return "New password must be at least 8 characters long.";
		if (!formData.newPasswordConfirmation)
			return "Password confirmation is required.";
		if (formData.newPassword !== formData.newPasswordConfirmation) {
			return "New passwords do not match.";
		}
		if (formData.oldPassword === formData.newPassword) {
			return "New password must be different from your current password.";
		}
		return null;
	};

	const getPasswordStrength = (
		password: string
	): { strength: string; color: string; score: number } => {
		let score = 0;
		if (password.length >= 8) score++;
		if (/[a-z]/.test(password)) score++;
		if (/[A-Z]/.test(password)) score++;
		if (/[0-9]/.test(password)) score++;
		if (/[^A-Za-z0-9]/.test(password)) score++;

		if (score < 2) return { strength: "Weak", color: "text-danger", score };
		if (score < 4)
			return { strength: "Fair", color: "text-warning", score };
		return { strength: "Strong", color: "text-success", score };
	};

	const passwordStrength = getPasswordStrength(formData.newPassword);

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
			// Simulate API call - in real app this would update the password
			await new Promise((resolve) => setTimeout(resolve, 1500));

			// Mock successful update
			setSuccess(true);
		} catch (err) {
			setError(
				"An error occurred while updating your password. Please try again."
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
								<i className="fa-solid fa-shield-check fa-2x text-green-600"></i>
								<div>
									<h3 className="alert-heading font-semibold mb-2">
										Password Updated!
									</h3>
									<AlertDescription>
										<p className="mb-3">
											Your password has been successfully
											updated.
										</p>
										<p className="mb-3">
											For security reasons, you may be
											asked to sign in again on some
											devices.
										</p>
										<p className="mb-0">
											Make sure to store your new password
											in a secure location.
										</p>
									</AlertDescription>
								</div>
							</div>
						</Alert>

						<div className="text-center mt-4">
							<a
								href="/account"
								className="btn btn-primary min-h-[44px] touch-manipulation"
							>
								Return to Account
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

				{/* Password Change Form */}
				<form onSubmit={handleSubmit} className="row">
					<div className="col-12 col-lg-8 mx-auto">
						<Card className="bg-light">
							<CardHeader>
								<CardTitle>Change Password</CardTitle>
							</CardHeader>
							<CardContent className="p-4">
								<p className="text-muted mb-4">
									Update your account password. Make sure to
									choose a strong password that you haven't
									used before.
								</p>

								{/* Current Password */}
								<div className="mb-4">
									<label
										htmlFor="oldPassword"
										className="form-label"
									>
										Current Password *
									</label>
									<div className="input-group">
										<Input
											id="oldPassword"
											type={
												showPasswords.old
													? "text"
													: "password"
											}
											className="min-h-[44px]"
											placeholder="Enter your current password"
											value={formData.oldPassword}
											onChange={(e) =>
												handleInputChange(
													"oldPassword",
													e.target.value
												)
											}
											required
											autoComplete="current-password"
										/>
										<button
											type="button"
											className="btn btn-outline-secondary min-h-[44px] min-w-[44px] touch-manipulation"
											onClick={() =>
												togglePasswordVisibility("old")
											}
										>
											<i
												className={`fa-solid ${
													showPasswords.old
														? "fa-eye-slash"
														: "fa-eye"
												}`}
											></i>
										</button>
									</div>
									<div className="form-text">
										Please enter your current password to
										confirm this change.
									</div>
								</div>

								{/* New Password */}
								<div className="mb-4">
									<label
										htmlFor="newPassword"
										className="form-label"
									>
										New Password *
									</label>
									<div className="input-group">
										<Input
											id="newPassword"
											type={
												showPasswords.new
													? "text"
													: "password"
											}
											className="min-h-[44px]"
											placeholder="Enter your new password"
											value={formData.newPassword}
											onChange={(e) =>
												handleInputChange(
													"newPassword",
													e.target.value
												)
											}
											required
											autoComplete="new-password"
										/>
										<button
											type="button"
											className="btn btn-outline-secondary min-h-[44px] min-w-[44px] touch-manipulation"
											onClick={() =>
												togglePasswordVisibility("new")
											}
										>
											<i
												className={`fa-solid ${
													showPasswords.new
														? "fa-eye-slash"
														: "fa-eye"
												}`}
											></i>
										</button>
									</div>
									{formData.newPassword && (
										<div className="form-text">
											Password strength:{" "}
											<span
												className={
													passwordStrength.color
												}
											>
												{passwordStrength.strength}
											</span>
											<div
												className="progress mt-1"
												style={{ height: "4px" }}
											>
												<div
													className={`progress-bar ${
														passwordStrength.score <
														2
															? "bg-danger"
															: passwordStrength.score <
															  4
															? "bg-warning"
															: "bg-success"
													}`}
													style={{
														width: `${
															(passwordStrength.score /
																5) *
															100
														}%`,
													}}
												></div>
											</div>
										</div>
									)}
								</div>

								{/* Confirm New Password */}
								<div className="mb-4">
									<label
										htmlFor="newPasswordConfirmation"
										className="form-label"
									>
										Confirm New Password *
									</label>
									<div className="input-group">
										<Input
											id="newPasswordConfirmation"
											type={
												showPasswords.confirm
													? "text"
													: "password"
											}
											className="min-h-[44px]"
											placeholder="Confirm your new password"
											value={
												formData.newPasswordConfirmation
											}
											onChange={(e) =>
												handleInputChange(
													"newPasswordConfirmation",
													e.target.value
												)
											}
											required
											autoComplete="new-password"
										/>
										<button
											type="button"
											className="btn btn-outline-secondary min-h-[44px] min-w-[44px] touch-manipulation"
											onClick={() =>
												togglePasswordVisibility(
													"confirm"
												)
											}
										>
											<i
												className={`fa-solid ${
													showPasswords.confirm
														? "fa-eye-slash"
														: "fa-eye"
												}`}
											></i>
										</button>
									</div>
									<div className="form-text">
										Please re-enter your new password to
										confirm.
									</div>
								</div>

								{/* Action Buttons */}
								<div className="d-flex flex-column flex-sm-row gap-3">
									<Button
										type="submit"
										className="min-h-[44px] touch-manipulation flex-grow-1"
										disabled={isLoading}
									>
										{isLoading
											? "Updating Password..."
											: "Update Password"}
									</Button>
									<Button
										type="button"
										variant="outline"
										className="min-h-[44px] touch-manipulation"
										onClick={() =>
											(window.location.href = "/account")
										}
									>
										Cancel
									</Button>
								</div>
							</CardContent>
						</Card>
					</div>
				</form>

				{/* Password Requirements */}
				<div className="col-12 col-lg-8 mx-auto mt-4">
					<Card className="border-info">
						<CardContent className="p-3">
							<h6 className="text-info mb-2">
								<i className="fa-solid fa-shield-halved me-2"></i>
								Password Requirements
							</h6>
							<div className="small text-muted">
								<p className="mb-2">Your password should:</p>
								<ul className="mb-0 ps-3">
									<li className="mb-1">
										Be at least 8 characters long
									</li>
									<li className="mb-1">
										Include both uppercase and lowercase
										letters
									</li>
									<li className="mb-1">
										Include at least one number
									</li>
									<li className="mb-1">
										Include at least one special character
										(!@#$%^&*)
									</li>
									<li className="mb-0">
										Be different from your current password
									</li>
								</ul>
							</div>
						</CardContent>
					</Card>
				</div>
			</main>
		</div>
	);
};

export default AccountPasswordPage;

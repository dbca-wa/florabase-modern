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

interface EmailFormData {
	password: string;
	newEmailAddress: string;
	newEmailAddressConfirmation: string;
}

const AccountEmailPage = () => {
	const [formData, setFormData] = useState<EmailFormData>({
		password: "",
		newEmailAddress: "",
		newEmailAddressConfirmation: "",
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	const handleInputChange = (field: keyof EmailFormData, value: string) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
		// Clear error when user starts typing
		if (error) setError(null);
	};

	const validateForm = (): string | null => {
		if (!formData.password) return "Current password is required.";
		if (!formData.newEmailAddress.trim())
			return "New email address is required.";
		if (!formData.newEmailAddress.includes("@"))
			return "Please enter a valid email address.";
		if (!formData.newEmailAddressConfirmation.trim())
			return "Email confirmation is required.";
		if (formData.newEmailAddress !== formData.newEmailAddressConfirmation) {
			return "Email addresses do not match.";
		}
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
			// Simulate API call - in real app this would update the email
			await new Promise((resolve) => setTimeout(resolve, 1500));

			// Mock successful update
			setSuccess(true);
		} catch (err) {
			setError(
				"An error occurred while updating your email address. Please try again."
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
										Email Address Added!
									</h3>
									<AlertDescription>
										<p className="mb-3">
											We have added{" "}
											<strong>
												{formData.newEmailAddress}
											</strong>{" "}
											to your account.
										</p>
										<p className="mb-3">
											A confirmation email has been sent
											to this address. Please check your
											email and click the confirmation
											link to verify this email address.
										</p>
										<p className="mb-0">
											Once confirmed, you can set this as
											your primary email address if
											desired.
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

				{/* Email Management Form */}
				<form onSubmit={handleSubmit} className="row">
					<div className="col-12 col-lg-8 mx-auto">
						<Card className="bg-light">
							<CardHeader>
								<CardTitle>Add Email Address</CardTitle>
							</CardHeader>
							<CardContent className="p-4">
								<p className="text-muted mb-4">
									Add a new email address to your account. You
									will need to confirm the new address before
									it can be used.
								</p>

								{/* Current Password */}
								<div className="mb-4">
									<label
										htmlFor="password"
										className="form-label"
									>
										Current Password *
									</label>
									<Input
										id="password"
										type="password"
										className="min-h-[44px]"
										placeholder="Enter your current password"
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
									<div className="form-text">
										Please enter your current password to
										confirm this change.
									</div>
								</div>

								{/* New Email Address */}
								<div className="mb-4">
									<label
										htmlFor="newEmailAddress"
										className="form-label"
									>
										New Email Address *
									</label>
									<Input
										id="newEmailAddress"
										type="email"
										className="min-h-[44px]"
										placeholder="Enter your new email address"
										value={formData.newEmailAddress}
										onChange={(e) =>
											handleInputChange(
												"newEmailAddress",
												e.target.value
											)
										}
										required
										autoComplete="email"
									/>
								</div>

								{/* Confirm New Email Address */}
								<div className="mb-4">
									<label
										htmlFor="newEmailAddressConfirmation"
										className="form-label"
									>
										Confirm New Email Address *
									</label>
									<Input
										id="newEmailAddressConfirmation"
										type="email"
										className="min-h-[44px]"
										placeholder="Confirm your new email address"
										value={
											formData.newEmailAddressConfirmation
										}
										onChange={(e) =>
											handleInputChange(
												"newEmailAddressConfirmation",
												e.target.value
											)
										}
										required
										autoComplete="email"
									/>
									<div className="form-text">
										Please re-enter your new email address
										to confirm.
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
											? "Adding Email Address..."
											: "Add Email Address"}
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

				{/* Help Information */}
				<div className="col-12 col-lg-8 mx-auto mt-4">
					<Card className="border-info">
						<CardContent className="p-3">
							<h6 className="text-info mb-2">
								<i className="fa-solid fa-info-circle me-2"></i>
								About Email Addresses
							</h6>
							<div className="small text-muted">
								<ul className="mb-0 ps-3">
									<li className="mb-1">
										You can have multiple email addresses
										associated with your account.
									</li>
									<li className="mb-1">
										Each email address must be confirmed
										before it can be used.
									</li>
									<li className="mb-1">
										You can set any confirmed email address
										as your primary address.
									</li>
									<li className="mb-0">
										Your primary email address is used for
										password resets and important
										notifications.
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

export default AccountEmailPage;

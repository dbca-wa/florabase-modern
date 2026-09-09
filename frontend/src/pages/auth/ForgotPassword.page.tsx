import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	forgotPasswordSchema,
	useForgotPassword,
	type ForgotPasswordValues,
} from "@/features/auth";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const ForgotPasswordPage = () => {
	const forgotPassword = useForgotPassword();
	const [sentTo, setSentTo] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ForgotPasswordValues>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: { email: "" },
	});

	const onSubmit = async (values: ForgotPasswordValues) => {
		try {
			await forgotPassword.mutateAsync(values);
			setSentTo(values.email);
		} catch {
			// Error surfaced by the mutation's toast.
		}
	};

	if (sentTo) {
		return (
			<div className="container mx-auto px-4 py-10">
				<main className="max-w-md mx-auto">
					<Alert>
						<AlertDescription>
							<h2 className="font-semibold mb-2">Reset email sent</h2>
							<p className="mb-3">
								We have sent password reset instructions to{" "}
								<strong>{sentTo}</strong>. Check your email (including spam) and
								follow the instructions.
							</p>
						</AlertDescription>
					</Alert>
					<div className="text-center mt-4">
						<Button asChild className="min-h-[44px]">
							<Link to="/auth/login">Return to Sign In</Link>
						</Button>
					</div>
				</main>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-10">
			<main className="max-w-md mx-auto">
				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					<Card>
						<CardContent className="p-6">
							<h1 className="text-2xl font-bold mb-4">Reset Password</h1>
							<p className="text-gray-600 mb-4">
								Enter your email address and we'll send instructions to reset
								your password.
							</p>

							<div className="mb-6">
								<label htmlFor="email" className="block mb-1 font-medium">
									Email Address
								</label>
								<Input
									id="email"
									type="email"
									autoComplete="email"
									aria-invalid={!!errors.email}
									aria-describedby={errors.email ? "email-error" : undefined}
									{...register("email")}
								/>
								{errors.email && (
									<p
										id="email-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.email.message}
									</p>
								)}
							</div>

							<Button
								type="submit"
								size="lg"
								className="w-full min-h-[44px]"
								disabled={forgotPassword.isPending}
							>
								{forgotPassword.isPending ? "Sending..." : "Send Reset Email"}
							</Button>

							<div className="text-center mt-4 pt-4 border-t">
								<Button asChild variant="outline" className="min-h-[44px]">
									<Link to="/auth/login">Back to Sign In</Link>
								</Button>
							</div>
						</CardContent>
					</Card>
				</form>
			</main>
		</div>
	);
};

export default ForgotPasswordPage;

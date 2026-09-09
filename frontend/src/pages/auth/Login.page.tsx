import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router";
import { observer } from "mobx-react-lite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@/app/providers/store.provider";
import { loginSchema, type LoginValues } from "@/features/auth";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const LoginPage = observer(() => {
	const authStore = useAuthStore();
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const returnTo = searchParams.get("returnTo") || "/";
	const [error, setError] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: { username: "", password: "" },
	});

	const onSubmit = async (values: LoginValues) => {
		setError(null);
		const result = await authStore.login(values);
		if (result.success) {
			navigate(returnTo, { replace: true });
		} else {
			setError(result.error || "Invalid username or password.");
		}
	};

	return (
		<div className="container mx-auto px-4 py-10">
			<main className="max-w-md mx-auto">
				{error && (
					<Alert className="mb-4">
						<AlertDescription className="text-red-600" role="alert">
							{error}
						</AlertDescription>
					</Alert>
				)}

				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					<Card>
						<CardContent className="p-6">
							<h1 className="text-2xl font-bold mb-6">Sign In</h1>

							<div className="mb-4">
								<label htmlFor="username" className="block mb-1 font-medium">
									Username or Email
								</label>
								<Input
									id="username"
									type="text"
									autoComplete="username"
									aria-invalid={!!errors.username}
									aria-describedby={
										errors.username ? "username-error" : undefined
									}
									{...register("username")}
								/>
								{errors.username && (
									<p
										id="username-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.username.message}
									</p>
								)}
							</div>

							<div className="mb-6">
								<label htmlFor="password" className="block mb-1 font-medium">
									Password
								</label>
								<Input
									id="password"
									type="password"
									autoComplete="current-password"
									aria-invalid={!!errors.password}
									aria-describedby={
										errors.password ? "password-error" : undefined
									}
									{...register("password")}
								/>
								{errors.password && (
									<p
										id="password-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.password.message}
									</p>
								)}
							</div>

							<Button
								type="submit"
								size="lg"
								className="w-full min-h-[44px]"
								disabled={isSubmitting}
							>
								{isSubmitting ? "Signing in..." : "Sign In"}
							</Button>

							<p className="text-center mt-4">
								<Link
									to="/auth/forgot-password"
									className="text-blue-600 underline"
								>
									Forgotten your password?
								</Link>
							</p>

							<div className="text-center mt-4 pt-4 border-t">
								<p className="mb-2 text-gray-600">Don't have an account?</p>
								<Button asChild variant="outline" className="min-h-[44px]">
									<Link to="/auth/sign-up">Create Account</Link>
								</Button>
							</div>
						</CardContent>
					</Card>
				</form>
			</main>
		</div>
	);
});

export default LoginPage;

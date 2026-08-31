import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, useSignUp, type SignUpValues } from "@/features/auth";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

const SignUpPage = () => {
	const signUp = useSignUp();
	const [done, setDone] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<SignUpValues>({
		resolver: zodResolver(signUpSchema),
		defaultValues: {
			username: "",
			email: "",
			password: "",
			passwordConfirmation: "",
			first_name: "",
			last_name: "",
		},
	});

	const onSubmit = async (values: SignUpValues) => {
		try {
			await signUp.mutateAsync({
				username: values.username,
				email: values.email,
				password: values.password,
				first_name: values.first_name,
				last_name: values.last_name,
			});
			setDone(values.email);
		} catch {
			// Error surfaced by the mutation's toast.
		}
	};

	if (done) {
		return (
			<div className="container mx-auto px-4 py-10">
				<main className="max-w-xl mx-auto">
					<Alert>
						<AlertDescription>
							<h2 className="font-semibold mb-2">Registration received</h2>
							<p className="mb-3">
								We have sent a confirmation email to{" "}
								<strong>{done}</strong>. Follow the link in the email to
								activate your account.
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

	const field = (
		id: keyof SignUpValues,
		label: string,
		type = "text",
		autoComplete?: string
	) => (
		<div className="mb-4">
			<label htmlFor={id} className="block mb-1 font-medium">
				{label}
			</label>
			<Input
				id={id}
				type={type}
				autoComplete={autoComplete}
				aria-invalid={!!errors[id]}
				aria-describedby={errors[id] ? `${id}-error` : undefined}
				{...register(id)}
			/>
			{errors[id] && (
				<p id={`${id}-error`} role="alert" className="text-red-600 text-sm mt-1">
					{errors[id]?.message}
				</p>
			)}
		</div>
	);

	return (
		<div className="container mx-auto px-4 py-10">
			<main className="max-w-xl mx-auto">
				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					<Card>
						<CardContent className="p-6">
							<h1 className="text-2xl font-bold mb-6">Create Account</h1>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
								{field("first_name", "Given Name", "text", "given-name")}
								{field("last_name", "Surname", "text", "family-name")}
							</div>
							{field("username", "Username", "text", "username")}
							{field("email", "Email Address", "email", "email")}
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
								{field("password", "Password", "password", "new-password")}
								{field(
									"passwordConfirmation",
									"Confirm Password",
									"password",
									"new-password"
								)}
							</div>

							<Button
								type="submit"
								size="lg"
								className="w-full min-h-[44px] mt-2"
								disabled={signUp.isPending}
							>
								{signUp.isPending ? "Creating account..." : "Create Account"}
							</Button>

							<div className="text-center mt-4 pt-4 border-t">
								<p className="mb-2 text-gray-600">
									Already have an account?
								</p>
								<Button asChild variant="outline" className="min-h-[44px]">
									<Link to="/auth/login">Sign In</Link>
								</Button>
							</div>
						</CardContent>
					</Card>
				</form>
			</main>
		</div>
	);
};

export default SignUpPage;

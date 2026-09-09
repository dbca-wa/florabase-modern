import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import {
	addEmailSchema,
	useAddEmail,
	type AddEmailValues,
} from "@/features/account";

const AccountEmailPage = () => {
	const navigate = useNavigate();
	const addEmail = useAddEmail();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<AddEmailValues>({
		resolver: zodResolver(addEmailSchema),
		defaultValues: { password: "", email: "", emailConfirmation: "" },
	});

	const onSubmit = async (values: AddEmailValues) => {
		try {
			await addEmail.mutateAsync({
				password: values.password,
				email: values.email,
			});
			navigate("/account");
		} catch {
			// Error surfaced by the mutation's toast.
		}
	};

	return (
		<div className="container mt-5">
			<main className="col">
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="max-w-2xl mx-auto"
					noValidate
				>
					<Card>
						<CardHeader>
							<CardTitle>Add Email Address</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<p className="text-muted-foreground">
								Add a new email address to your account. You will need to
								confirm the new address before it can be used.
							</p>

							<div>
								<label htmlFor="password" className="block mb-1 font-medium">
									Current Password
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

							<div>
								<label htmlFor="email" className="block mb-1 font-medium">
									New Email Address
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

							<div>
								<label
									htmlFor="emailConfirmation"
									className="block mb-1 font-medium"
								>
									Confirm New Email Address
								</label>
								<Input
									id="emailConfirmation"
									type="email"
									autoComplete="email"
									aria-invalid={!!errors.emailConfirmation}
									aria-describedby={
										errors.emailConfirmation ? "email-confirm-error" : undefined
									}
									{...register("emailConfirmation")}
								/>
								{errors.emailConfirmation && (
									<p
										id="email-confirm-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.emailConfirmation.message}
									</p>
								)}
							</div>

							<div className="flex flex-col sm:flex-row gap-3">
								<Button
									type="submit"
									className="min-h-[44px] flex-grow"
									disabled={addEmail.isPending}
								>
									{addEmail.isPending
										? "Adding email address..."
										: "Add Email Address"}
								</Button>
								<Button
									type="button"
									variant="outline"
									className="min-h-[44px]"
									onClick={() => navigate("/account")}
								>
									Cancel
								</Button>
							</div>
						</CardContent>
					</Card>
				</form>
			</main>
		</div>
	);
};

export default AccountEmailPage;

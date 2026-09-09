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
	changePasswordSchema,
	useChangePassword,
	type ChangePasswordValues,
} from "@/features/account";

const AccountPasswordPage = () => {
	const navigate = useNavigate();
	const changePassword = useChangePassword();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ChangePasswordValues>({
		resolver: zodResolver(changePasswordSchema),
		defaultValues: {
			oldPassword: "",
			newPassword: "",
			newPasswordConfirmation: "",
		},
	});

	const onSubmit = async (values: ChangePasswordValues) => {
		try {
			await changePassword.mutateAsync({
				old_password: values.oldPassword,
				new_password: values.newPassword,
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
							<CardTitle>Change Password</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<p className="text-muted-foreground">
								Update your account password. Choose a strong password that you
								haven't used before.
							</p>

							<div>
								<label htmlFor="oldPassword" className="block mb-1 font-medium">
									Current Password
								</label>
								<Input
									id="oldPassword"
									type="password"
									autoComplete="current-password"
									aria-invalid={!!errors.oldPassword}
									aria-describedby={
										errors.oldPassword ? "old-password-error" : undefined
									}
									{...register("oldPassword")}
								/>
								{errors.oldPassword && (
									<p
										id="old-password-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.oldPassword.message}
									</p>
								)}
							</div>

							<div>
								<label htmlFor="newPassword" className="block mb-1 font-medium">
									New Password
								</label>
								<Input
									id="newPassword"
									type="password"
									autoComplete="new-password"
									aria-invalid={!!errors.newPassword}
									aria-describedby={
										errors.newPassword ? "new-password-error" : undefined
									}
									{...register("newPassword")}
								/>
								{errors.newPassword && (
									<p
										id="new-password-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.newPassword.message}
									</p>
								)}
							</div>

							<div>
								<label
									htmlFor="newPasswordConfirmation"
									className="block mb-1 font-medium"
								>
									Confirm New Password
								</label>
								<Input
									id="newPasswordConfirmation"
									type="password"
									autoComplete="new-password"
									aria-invalid={!!errors.newPasswordConfirmation}
									aria-describedby={
										errors.newPasswordConfirmation
											? "confirm-password-error"
											: undefined
									}
									{...register("newPasswordConfirmation")}
								/>
								{errors.newPasswordConfirmation && (
									<p
										id="confirm-password-error"
										role="alert"
										className="text-red-600 text-sm mt-1"
									>
										{errors.newPasswordConfirmation.message}
									</p>
								)}
							</div>

							<div className="flex flex-col sm:flex-row gap-3">
								<Button
									type="submit"
									className="min-h-[44px] flex-grow"
									disabled={changePassword.isPending}
								>
									{changePassword.isPending
										? "Updating password..."
										: "Update Password"}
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

export default AccountPasswordPage;

import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@/app/providers/store.provider";
import {
	changePasswordDefaults,
	changePasswordSchema,
	useChangePassword,
	type ChangePasswordValues,
} from "@/features/account";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { StackedInput } from "@/shared/components/form/FormFields";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { applyFieldErrors } from "@/shared/utils/form.utils";

const FIELDS = Object.keys(
	changePasswordDefaults
) as (keyof ChangePasswordValues)[];

/** Changes the signed-in account's password, then signs the account out. */
const AccountPasswordPage = () => {
	const navigate = useNavigate();
	const authStore = useAuthStore();
	const changePassword = useChangePassword();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<ChangePasswordValues>({
		resolver: zodResolver(changePasswordSchema),
		defaultValues: changePasswordDefaults,
	});

	const onSubmit = async (values: ChangePasswordValues) => {
		try {
			await changePassword.mutateAsync(values);
			await authStore.logout();
			navigate("/", { replace: true });
		} catch (error) {
			applyFieldErrors(error, FIELDS, setError);
		}
	};

	const field = (key: keyof ChangePasswordValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Change your Account Password</PageTitle>
				</Preamble>
			}
		>
			{Object.keys(errors).length > 0 && (
				<WarningAlert variant="danger" title="Error" dismissible>
					<p>
						We were not able to process your form. Please correct the problems
						identified below and try again.
					</p>
				</WarningAlert>
			)}
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				<StackedInput
					id="oldPassword"
					label="Old Password"
					type="password"
					required
					{...field("oldPassword")}
				/>
				<StackedInput
					id="newPassword"
					label="New Password"
					type="password"
					required
					minLength={8}
					maxLength={255}
					{...field("newPassword")}
				/>
				<StackedInput
					id="newPasswordConfirmation"
					label="Confirm New Password"
					type="password"
					required
					minLength={8}
					maxLength={255}
					{...field("newPasswordConfirmation")}
				/>
				<div className="mb-4">
					<button
						type="submit"
						disabled={changePassword.isPending}
						className={fbButton("primary")}
					>
						Submit
					</button>{" "}
					<Link className={fbButton("secondary")} to="/account">
						Cancel
					</Link>
				</div>
			</form>
		</PageLayout>
	);
};

export default AccountPasswordPage;

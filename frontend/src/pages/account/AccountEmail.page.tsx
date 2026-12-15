import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	addEmailDefaults,
	addEmailSchema,
	useAddEmail,
	type AddEmailValues,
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

const FIELDS = Object.keys(addEmailDefaults) as (keyof AddEmailValues)[];

/** Adds another email address to the signed-in account. */
const AccountEmailPage = () => {
	const navigate = useNavigate();
	const addEmail = useAddEmail();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<AddEmailValues>({
		resolver: zodResolver(addEmailSchema),
		defaultValues: addEmailDefaults,
	});

	const onSubmit = async (values: AddEmailValues) => {
		try {
			await addEmail.mutateAsync(values);
			navigate("/account");
		} catch (error) {
			applyFieldErrors(error, FIELDS, setError);
		}
	};

	const field = (key: keyof AddEmailValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Add Another Email Address</PageTitle>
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
					id="password"
					label="Password"
					type="password"
					required
					minLength={8}
					maxLength={255}
					help="Your password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one number and one punctuation character."
					{...field("password")}
				/>
				<StackedInput
					id="newEmailAddress"
					label="New Email Address"
					type="email"
					required
					minLength={4}
					maxLength={128}
					{...field("newEmailAddress")}
				/>
				<StackedInput
					id="newEmailAddressConfirmation"
					label="Confirm New Email Address"
					type="email"
					required
					minLength={4}
					maxLength={128}
					{...field("newEmailAddressConfirmation")}
				/>
				<div className="mb-4">
					<button
						type="submit"
						disabled={addEmail.isPending}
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

export default AccountEmailPage;

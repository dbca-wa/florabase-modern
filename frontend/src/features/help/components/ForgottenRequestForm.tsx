import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { useRequestPasswordReset } from "../hooks/useHelp";
import {
	forgottenDefaults,
	forgottenSchema,
	type ForgottenValues,
} from "../schemas/help.schemas";
import { applyFieldErrors } from "@/shared/utils/form.utils";
import {
	StackedInput,
	StackedTextarea,
} from "@/shared/components/form/FormFields";

const FIELDS = Object.keys(forgottenDefaults) as (keyof ForgottenValues)[];

/** The problems shown above the form when a request cannot be carried out. */
export type ForgottenNotice = "missing-code";

const NOTICES = {
	"missing-code":
		"We could not find important data that allows us to complete your request.",
	"no-account":
		"We could not find important user data that allows us to complete your request.",
};

/** Step one of a forgotten password: identify the account and answer its security question. */
export const ForgottenRequestForm = ({
	notice,
}: {
	notice?: ForgottenNotice;
}) => {
	const navigate = useNavigate();
	const request = useRequestPasswordReset();
	const [accountMissing, setAccountMissing] = useState(false);
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<ForgottenValues>({
		resolver: zodResolver(forgottenSchema),
		defaultValues: forgottenDefaults,
	});

	const onSubmit = async (values: ForgottenValues) => {
		setAccountMissing(false);
		try {
			const response = await request.mutateAsync(values);
			navigate("/help/forgotten/requested", { state: response });
		} catch (error) {
			if (!applyFieldErrors(error, FIELDS, setError)) setAccountMissing(true);
		}
	};

	const field = (key: keyof ForgottenValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	const problem = accountMissing
		? NOTICES["no-account"]
		: notice
			? NOTICES[notice]
			: null;

	return (
		<>
			{Object.keys(errors).length > 0 && (
				<WarningAlert variant="danger" title="Error" dismissible>
					<p>
						We were not able to process your form. Please correct the problems
						identified below and try again.
					</p>
				</WarningAlert>
			)}
			{problem && (
				<WarningAlert variant="danger" title="Error" titleAs="h3">
					<p className="lead">The data for your request could not be found.</p>
					<p>
						{problem}{" "}
						<Link to="/help/mail?id=error">
							Please contact us to resolve this
						</Link>
						.
					</p>
				</WarningAlert>
			)}
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				<StackedInput
					id="username"
					label="Your account username"
					required
					{...field("username")}
				/>
				<StackedInput
					id="emailAddress"
					label="Your email address"
					type="email"
					required
					minLength={4}
					maxLength={128}
					{...field("emailAddress")}
				/>
				<StackedInput
					id="street1"
					label="First line of your street address"
					required
					minLength={1}
					maxLength={128}
					{...field("street1")}
				/>
				<StackedTextarea
					id="securityQuestion"
					label="Question"
					required
					{...field("securityQuestion")}
				/>
				<StackedTextarea
					id="securityAnswer"
					label="Answer"
					required
					{...field("securityAnswer")}
				/>
				<button
					type="submit"
					disabled={request.isPending}
					className={fbButton("primary")}
				>
					Submit
				</button>
			</form>
		</>
	);
};

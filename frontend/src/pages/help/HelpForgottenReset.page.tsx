import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	ForgottenRequestForm,
	StackedInput,
	applyFieldErrors,
	resetPasswordDefaults,
	resetPasswordSchema,
	useResetPassword,
	type ResetPasswordValues,
} from "@/features/help";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";

const FIELDS = Object.keys(
	resetPasswordDefaults
) as (keyof ResetPasswordValues)[];

const ResetForm = ({ hash }: { hash: string }) => {
	const navigate = useNavigate();
	const reset = useResetPassword();
	const [expired, setExpired] = useState(false);
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<ResetPasswordValues>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: resetPasswordDefaults,
	});

	const onSubmit = async (values: ResetPasswordValues) => {
		setExpired(false);
		try {
			await reset.mutateAsync({ ...values, hash });
			navigate("/help/forgotten/completed", {
				state: {
					message:
						"Your password has been successfully reset, you may now sign in and continue using Florabase!",
				},
			});
		} catch (error) {
			if (!applyFieldErrors(error, FIELDS, setError)) setExpired(true);
		}
	};

	const field = (key: keyof ResetPasswordValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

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
			{expired && (
				<WarningAlert variant="danger" title="Error" titleAs="h3">
					<p className="lead">The data for your request could not be found.</p>
					<p>
						We could not find important user data that allows us to complete
						your request. Your request may have expired, so please start again.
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
					{...field("password")}
				/>
				<StackedInput
					id="passwordConfirmation"
					label="Confirm Password"
					type="password"
					required
					minLength={8}
					maxLength={255}
					{...field("passwordConfirmation")}
				/>
				<button
					type="submit"
					disabled={reset.isPending}
					className={fbButton("primary")}
				>
					Submit
				</button>
			</form>
		</>
	);
};

/** Step three of a forgotten password: choose a new password using the code from the email. */
const HelpForgottenResetPage = () => {
	const [params] = useSearchParams();
	const hash = params.get("h");
	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle subtitle={hash ? "Reset your Password" : undefined}>
						Forgotten your Password?
					</PageTitle>
				</Preamble>
			}
		>
			{hash ? (
				<ResetForm hash={hash} />
			) : (
				<ForgottenRequestForm notice="missing-code" />
			)}
		</PageLayout>
	);
};

export default HelpForgottenResetPage;

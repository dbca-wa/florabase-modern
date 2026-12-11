import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	GROUP_OPTIONS,
	REQUESTED_ROLES,
	SignUpNotice,
	signUpDefaults,
	signUpSchema,
	useSignUp,
	type SignUpValues,
} from "@/features/auth";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	FormLegend,
	HorizontalInput,
	HorizontalRadios,
	HorizontalTextarea,
} from "@/shared/components/form/FormFields";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { FbCard, FbCardBody } from "@/shared/components/layout/FbCard";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";
import { applyFieldErrors } from "@/shared/utils/form.utils";

const FIELDS = Object.keys(signUpDefaults) as (keyof SignUpValues)[];
const GROUP = "[&>legend+*]:clear-left";

/** Asks for the details of a new account. */
const SignUpPage = () => {
	const navigate = useNavigate();
	const signUp = useSignUp();
	const [showExtras, setShowExtras] = useState(false);
	const [failed, setFailed] = useState(false);
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<SignUpValues>({
		resolver: zodResolver(signUpSchema),
		defaultValues: signUpDefaults,
	});

	const onSubmit = async (values: SignUpValues) => {
		setFailed(false);
		try {
			await signUp.mutateAsync(values);
			navigate("/auth/sign-up/complete?success=yes");
		} catch (error) {
			if (!applyFieldErrors(error, FIELDS, setError)) setFailed(true);
		}
	};

	const field = (key: keyof SignUpValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Sign Up</PageTitle>
				</Preamble>
			}
		>
			<p className="mb-6 text-xl font-light">
				Sign up for Florabase by filling in this form. You don’t need an account
				to use Florabase, but it is necessary if you wish to access specimen
				data. Asterisked fields must be filled in.
			</p>
			{(Object.keys(errors).length > 0 || failed) && (
				<WarningAlert variant="danger" title="Error" dismissible>
					<p>
						{failed
							? "There was an error processing your request, please contact us through our feedback form."
							: "We were not able to process your form. Please correct the problems identified below and try again."}
					</p>
				</WarningAlert>
			)}
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				<fieldset className={GROUP}>
					<FormLegend>Credentials</FormLegend>
					<HorizontalInput
						id="username"
						label="Username"
						required
						minLength={4}
						maxLength={64}
						{...field("username")}
					/>
					<HorizontalInput
						id="password"
						label="Password"
						type="password"
						required
						minLength={8}
						maxLength={255}
						help="Your password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one number and one punctuation character."
						{...field("password")}
					/>
					<HorizontalInput
						id="passwordConfirmation"
						label="Confirm Password"
						type="password"
						required
						minLength={8}
						maxLength={255}
						{...field("passwordConfirmation")}
					/>
					<HorizontalRadios
						name="requestedRole"
						label="Requested Access"
						options={[...REQUESTED_ROLES]}
						required
						flush
						{...field("requestedRole")}
					/>
					<div className="mb-4 pl-2 md:ml-[25%] md:w-3/4">
						<p className="mt-0 mb-2 text-[0.875em] text-fb-muted">
							Please note that Specimen access costs AU$2,000 per year with
							certain exceptions.
							<button
								type="button"
								className={fbButton("outline-secondary", "sm", "ml-1")}
								aria-expanded={showExtras}
								aria-controls="specimen-access-extras"
								onClick={() => setShowExtras((shown) => !shown)}
							>
								More
							</button>
						</p>
						{showExtras && (
							<FbCard className="bg-fb-light">
								<FbCardBody>
									<p
										id="specimen-access-extras"
										className="mb-0 text-[0.875em] text-fb-muted"
									>
										Free access to specimen data will be granted—subject to
										approval—to: (a) Biodiversity, Conservation and Attractions
										staff and volunteers, (b) students, (c) academics and
										researchers, and (d) collaborative projects. If there is no
										demonstrable need for your access to specimen data, your
										request will be refused. Applicants with a genuine need for
										accurate specimen point data will be given full access to
										this data. Applicants with no need for this will be given
										specimen point data that is accurate to the nearest 0.1
										degrees.
									</p>
								</FbCardBody>
							</FbCard>
						)}
					</div>
				</fieldset>
				<fieldset className={GROUP}>
					<FormLegend>Name</FormLegend>
					<p className="mt-0 mb-4 text-fb-muted">
						Given Name and Surname must be provided for standard accounts, while
						Company or Group Name must be provided for group accounts.
					</p>
					<HorizontalRadios
						name="isGroup"
						label="Account is a shared or group account?"
						options={[...GROUP_OPTIONS]}
						required
						{...field("isGroup")}
					/>
					<HorizontalInput
						id="givenName"
						label="Given Name"
						maxLength={64}
						{...field("givenName")}
					/>
					<HorizontalInput
						id="surname"
						label="Surname"
						maxLength={128}
						{...field("surname")}
					/>
					<HorizontalInput
						id="companyOrGroupName"
						label="Company or Group Name"
						maxLength={128}
						{...field("companyOrGroupName")}
					/>
				</fieldset>
				<fieldset className={GROUP}>
					<FormLegend>Contact</FormLegend>
					<HorizontalInput
						id="emailAddress"
						label="Email Address"
						type="email"
						required
						minLength={4}
						maxLength={128}
						{...field("emailAddress")}
					/>
					<HorizontalInput
						id="telephone"
						label="Telephone"
						type="tel"
						required
						minLength={1}
						maxLength={32}
						{...field("telephone")}
					/>
					<HorizontalInput
						id="street1"
						label="Street 1"
						required
						minLength={1}
						maxLength={128}
						{...field("street1")}
					/>
					<HorizontalInput
						id="street2"
						label="Street 2"
						maxLength={128}
						{...field("street2")}
					/>
					<HorizontalInput
						id="suburb"
						label="Suburb"
						required
						minLength={1}
						maxLength={64}
						{...field("suburb")}
					/>
					<HorizontalInput
						id="state"
						label="State"
						required
						minLength={1}
						maxLength={8}
						help="Your jurisdiction’s state, province or postal town abbreviation."
						{...field("state")}
					/>
					<HorizontalInput
						id="postalCode"
						label="Postal Code"
						required
						minLength={1}
						maxLength={8}
						{...field("postalCode")}
					/>
					<HorizontalInput
						id="country"
						label="Country"
						required
						minLength={1}
						maxLength={128}
						{...field("country")}
					/>
				</fieldset>
				<fieldset className={GROUP}>
					<FormLegend>Security Question</FormLegend>
					<p className="mt-0 mb-4 text-fb-muted">
						We’ll use this to help you recover your account if you forget your
						password. Both the question and the answer are stored on our servers
						in an encrypted state for your protection.
					</p>
					<HorizontalTextarea
						id="securityQuestion"
						label="Question"
						required
						{...field("securityQuestion")}
					/>
					<HorizontalTextarea
						id="securityAnswer"
						label="Answer"
						required
						{...field("securityAnswer")}
					/>
				</fieldset>
				<SignUpNotice />
				<div className="mt-4">
					<button
						type="submit"
						disabled={signUp.isPending}
						className={fbButton("primary")}
					>
						Sign Up
					</button>
				</div>
			</form>
		</PageLayout>
	);
};

export default SignUpPage;

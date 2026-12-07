import { Navigate, useNavigate, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	CollectionNotice,
	FormLegend,
	HelpSidebar,
	MAIL_TOPICS,
	StackedInput,
	StackedTextarea,
	applyFieldErrors,
	isMailTopic,
	mailDefaults,
	mailSchema,
	useSubmitMail,
	type MailValues,
} from "@/features/help";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";

const FIELDS = Object.keys(mailDefaults) as (keyof MailValues)[];

/** A feedback form on one of the site's topics, chosen by the `id` in the address. */
const HelpMailPage = () => {
	const [params] = useSearchParams();
	const topic = params.get("id");
	const navigate = useNavigate();
	const submit = useSubmitMail();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<MailValues>({
		resolver: zodResolver(mailSchema),
		defaultValues: mailDefaults,
	});

	if (!isMailTopic(topic)) return <Navigate to="/404" replace />;

	const onSubmit = async (values: MailValues) => {
		try {
			await submit.mutateAsync({ ...values, id: topic });
			navigate("/help/mail/complete");
		} catch (error) {
			if (!applyFieldErrors(error, FIELDS, setError)) {
				navigate("/help/mail/complete?success=no");
			}
		}
	};

	const field = (key: keyof MailValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>{MAIL_TOPICS[topic].title}</PageTitle>
				</Preamble>
			}
			mainClassName="lg:w-9/12 lg:flex-none"
			sidebar={<HelpSidebar />}
		>
			{Object.keys(errors).length > 0 && (
				<WarningAlert variant="danger" title="Error" dismissible>
					<p>
						We were not able to process your form. Please correct the problems
						identified below and try again.
					</p>
				</WarningAlert>
			)}
			<p>{MAIL_TOPICS[topic].blurb}</p>
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				<fieldset>
					<FormLegend>Message Details</FormLegend>
					<StackedInput
						id="realName"
						label="Your Name"
						required
						{...field("realName")}
					/>
					<StackedInput
						id="email"
						label="Your Email"
						type="email"
						required
						{...field("email")}
					/>
					<StackedTextarea
						id="message"
						label="Your Message"
						required
						{...field("message")}
					/>
				</fieldset>
				<CollectionNotice />
				<fieldset>
					<button
						type="submit"
						disabled={submit.isPending}
						className={fbButton("primary")}
					>
						Submit
					</button>
				</fieldset>
			</form>
		</PageLayout>
	);
};

export default HelpMailPage;

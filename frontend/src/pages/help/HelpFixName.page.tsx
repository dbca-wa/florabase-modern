import { Navigate, useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	CollectionNotice,
	FIX_NAME_ACTIONS,
	FIX_NAME_REASONS,
	INFRASPECIFIC_RANKS,
	FloatingInput,
	FloatingSelect,
	FloatingTextarea,
	FormLegend,
	HelpSidebar,
	RadioRow,
	fixNameDefaults,
	fixNameSchema,
	useSubmitFixName,
	type FixNameValues,
} from "@/features/help";
import { applyFieldErrors } from "@/features/help/utils/form.utils";
import { CensusName, useName } from "@/features/taxa";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";

const FIELDS = Object.keys(fixNameDefaults) as (keyof FixNameValues)[];
const REASONS = FIX_NAME_REASONS.map((reason) => ({
	value: reason,
	label: reason,
}));
const YES_NO = [
	{ value: "yes", label: "Yes" },
	{ value: "no", label: "No" },
];

/** The form for suggesting a correction to one name. */
const HelpFixNamePage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { data: name, isError } = useName(id);
	const submit = useSubmitFixName();
	const {
		register,
		handleSubmit,
		setError,
		formState: { errors, isSubmitted },
	} = useForm<FixNameValues>({
		resolver: zodResolver(fixNameSchema),
		defaultValues: fixNameDefaults,
	});

	if (isError) return <Navigate to="/404" replace />;

	const onSubmit = async (values: FixNameValues) => {
		try {
			await submit.mutateAsync({ ...values, name_id: Number(id) });
			navigate("/help/fixname/complete");
		} catch (error) {
			if (!applyFieldErrors(error, FIELDS, setError)) {
				navigate("/help/fixname/complete?success=no");
			}
		}
	};

	const field = (key: keyof FixNameValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle subtitle={name ? <CensusName name={name} /> : undefined}>
						Correction Form
					</PageTitle>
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
			<p className="lead">
				To help the Western Australian Herbarium as best you can, please fill
				out as many fields as possible.
			</p>
			<form onSubmit={handleSubmit(onSubmit)} noValidate>
				<fieldset className="mb-4">
					<FormLegend>Correction Details</FormLegend>
					<FloatingInput
						id="realName"
						label="Your Name"
						required
						minLength={8}
						maxLength={128}
						{...field("realName")}
					/>
					<FloatingInput
						id="email"
						label="Your Email"
						type="email"
						required
						{...field("email")}
					/>
					<FloatingSelect
						id="action"
						label="Action"
						required
						options={[...FIX_NAME_ACTIONS]}
						help="Whether this correction is for a new name or an existing one."
						{...field("action")}
					/>
					<FloatingSelect
						id="reason"
						label="Reason for correction"
						required
						options={REASONS}
						{...field("reason")}
					/>
				</fieldset>
				<fieldset className="mb-4">
					<FormLegend>Suggested Correction</FormLegend>
					<FloatingInput
						id="newNameId"
						label="New NameId"
						type="number"
						min={1}
						max={100000}
						{...field("newNameId")}
					/>
					<RadioRow
						name="newNaturalised"
						label="Alien to Western Australia?"
						options={YES_NO}
						{...field("newNaturalised")}
					/>
					<FloatingInput
						id="newFamilyOrGenus"
						label="New Family or Genus"
						{...field("newFamilyOrGenus")}
					/>
					<FloatingInput
						id="newSpecies"
						label="New Species"
						{...field("newSpecies")}
					/>
					<RadioRow
						name="newInfraspecificRank"
						label="New Infraspecific Rank"
						options={[...INFRASPECIFIC_RANKS]}
						{...field("newInfraspecificRank")}
					/>
					<FloatingInput
						id="newInfraspecies"
						label="New Infraspecies"
						{...field("newInfraspecies")}
					/>
					<FloatingInput
						id="newAuthor"
						label="New Author"
						{...field("newAuthor")}
					/>
					<FloatingTextarea
						id="additionalInformation"
						label="Additional Information"
						{...field("additionalInformation")}
					/>
				</fieldset>
				<CollectionNotice />
				<fieldset>
					<button
						type="submit"
						disabled={submit.isPending}
						className={fbButton("primary", "lg")}
					>
						Submit
					</button>
				</fieldset>
			</form>
		</PageLayout>
	);
};

export default HelpFixNamePage;

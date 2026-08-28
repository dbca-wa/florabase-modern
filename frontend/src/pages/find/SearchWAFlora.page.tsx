import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Separator } from "@/shared/components/ui/separator";
import {
	advancedSearchSchema,
	advancedSearchDefaults,
	searchValuesToParams,
	type AdvancedSearchInput,
	type AdvancedSearchOutput,
} from "@/features/taxa";

const FormFieldset = ({
	legend,
	children,
	className,
}: {
	legend: string;
	children: React.ReactNode;
	className?: string;
}) => (
	<fieldset className={cn("space-y-4", className)}>
		<legend className="text-lg font-semibold text-gray-900 mb-4">
			{legend}
		</legend>
		{children}
	</fieldset>
);

const TextField = ({
	label,
	id,
	placeholder,
	registration,
	className,
}: {
	label: string;
	id: string;
	placeholder?: string;
	registration: UseFormRegisterReturn;
	className?: string;
}) => (
	<div className={cn("space-y-2", className)}>
		<label htmlFor={id} className="text-sm font-medium text-gray-700">
			{label}
		</label>
		<Input
			id={id}
			type="text"
			placeholder={placeholder}
			className="min-h-[44px] touch-manipulation"
			{...registration}
		/>
	</div>
);

const CheckboxField = ({
	label,
	id,
	registration,
	className,
}: {
	label: string;
	id: string;
	registration: UseFormRegisterReturn;
	className?: string;
}) => (
	<div className={cn("space-y-2", className)}>
		<div className="flex items-center space-x-2">
			<input
				type="checkbox"
				id={id}
				className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded touch-manipulation"
				style={{ minHeight: "44px", minWidth: "44px" }}
				{...registration}
			/>
			<label htmlFor={id} className="text-sm text-gray-700 cursor-pointer">
				{label}
			</label>
		</div>
	</div>
);

const SearchWAFloraPage = () => {
	const navigate = useNavigate();
	const { register, handleSubmit, reset } = useForm<
		AdvancedSearchInput,
		unknown,
		AdvancedSearchOutput
	>({
		resolver: zodResolver(advancedSearchSchema),
		defaultValues: advancedSearchDefaults,
	});

	const onSubmit = (values: AdvancedSearchOutput) => {
		const params = searchValuesToParams(values);
		navigate(`/search/name?${params.toString()}`);
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div>
					<p className="text-lg font-light leading-relaxed">
						Search the Flora of Western Australia using extra name
						and descriptive fields not available through Search
						Names. The database contains over 50,000 records of name
						and descriptive information on the state's flora,
						including many lichens, bryophytes, algae and fungi.
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Advanced Search</CardTitle>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={handleSubmit(onSubmit)}
							className="space-y-8"
						>
							<FormFieldset legend="Name">
								<div
									className={cn(
										"grid grid-cols-1 gap-4",
										"sm:grid-cols-2",
										"lg:grid-cols-3"
									)}
								>
									<TextField
										label="Search Terms"
										id="search"
										placeholder="Name or common name"
										registration={register("search")}
									/>
									<TextField
										label="Family Name"
										id="family"
										placeholder="Enter family name"
										registration={register("family")}
									/>
									<TextField
										label="Genus"
										id="genus"
										placeholder="Enter genus"
										registration={register("genus")}
									/>
									<TextField
										label="Species"
										id="species"
										placeholder="Enter species"
										registration={register("species")}
									/>
									<TextField
										label="Infraspecies"
										id="infraspecies"
										placeholder="Enter infraspecies"
										registration={register("infraspecies")}
									/>
									<TextField
										label="Author"
										id="author"
										placeholder="Enter author"
										registration={register("author")}
									/>
									<TextField
										label="Vernacular Name"
										id="vernacular"
										placeholder="Enter common name"
										registration={register("vernacular")}
										className="sm:col-span-2 lg:col-span-3"
									/>
								</div>
							</FormFieldset>

							<Separator />

							<FormFieldset legend="Status">
								<div
									className={cn(
										"grid grid-cols-1 gap-4",
										"sm:grid-cols-2",
										"lg:grid-cols-3"
									)}
								>
									<TextField
										label="Conservation Code"
										id="conservation_code"
										placeholder="e.g. T, P1, P2"
										registration={register(
											"conservation_code"
										)}
									/>
									<CheckboxField
										label="Current Names Only"
										id="current_only"
										registration={register("current_only")}
									/>
								</div>
							</FormFieldset>

							<Separator />

							<div
								className={cn(
									"flex flex-col gap-3",
									"sm:flex-row sm:gap-4"
								)}
							>
								<Button
									type="submit"
									className="min-h-[44px] touch-manipulation"
								>
									Search
								</Button>
								<Button
									type="button"
									variant="secondary"
									onClick={() => reset(advancedSearchDefaults)}
									className="min-h-[44px] touch-manipulation"
								>
									Reset
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				<Card className="bg-gray-50">
					<CardContent className="py-6">
						<p className="text-gray-700">
							Alternatively, you can{" "}
							<Button
								variant="link"
								onClick={() => navigate("/browse/family")}
								className="p-0 h-auto text-blue-600 underline touch-manipulation"
							>
								browse the taxonomic hierarchy
							</Button>{" "}
							for information on plant families, genera and
							species.
						</p>
					</CardContent>
				</Card>
			</main>
		</div>
	);
};

export default SearchWAFloraPage;

import { useState } from "react";
import { observer } from "mobx-react-lite";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { useNavigate } from "react-router";
import { cn, resolveCoordinates } from "@/shared/utils";
import { useAuthStore } from "@/app/providers/store.provider";
import { Button } from "@/shared/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Separator } from "@/shared/components/ui/separator";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import type { Specimen, SpecimenSearchParams } from "@/shared/types";
import { useSpecimenSearch } from "@/features/taxa";

interface SpecimenFormValues {
	search: string;
	collector: string;
}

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

const CoordinateCell = observer(({ specimen }: { specimen: Specimen }) => {
	const authStore = useAuthStore();
	const coords = resolveCoordinates(specimen, authStore.canViewFullSpecimen);

	if (!coords.visible) {
		return <span className="text-gray-400 text-sm">Not recorded</span>;
	}

	return (
		<span
			className={coords.restricted ? "text-amber-700 text-sm" : "text-gray-700 text-sm"}
		>
			{coords.latitude?.toFixed(coords.restricted ? 1 : 4)},{" "}
			{coords.longitude?.toFixed(coords.restricted ? 1 : 4)}
			{coords.restricted && (
				<span className="ml-1">(approximate — restricted taxon)</span>
			)}
		</span>
	);
});

const SpecimenCard = ({ specimen }: { specimen: Specimen }) => (
	<Card>
		<CardContent className="p-4 space-y-2">
			<h3 className="text-lg font-semibold text-gray-900">
				{specimen.name}
			</h3>
			<dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm">
				{specimen.collector && (
					<>
						<dt className="font-medium text-gray-700">Collector</dt>
						<dd className="text-gray-600">
							{specimen.collector}
							{specimen.collector_number
								? ` ${specimen.collector_number}`
								: ""}
						</dd>
					</>
				)}
				{specimen.locality && (
					<>
						<dt className="font-medium text-gray-700">Locality</dt>
						<dd className="text-gray-600">{specimen.locality}</dd>
					</>
				)}
				{specimen.gathering_date && (
					<>
						<dt className="font-medium text-gray-700">Collected</dt>
						<dd className="text-gray-600">
							{specimen.gathering_date}
						</dd>
					</>
				)}
				<dt className="font-medium text-gray-700">Coordinates</dt>
				<dd>
					<CoordinateCell specimen={specimen} />
				</dd>
			</dl>
		</CardContent>
	</Card>
);

const SearchResults = ({ params }: { params: SpecimenSearchParams }) => {
	const { data, isPending, isError, error } = useSpecimenSearch(params);

	if (isPending) {
		return (
			<p className="text-gray-600 py-4" role="status">
				Searching specimens…
			</p>
		);
	}

	if (isError) {
		return (
			<Alert className="border-red-300 bg-red-50">
				<AlertDescription className="text-red-800">
					{error.message || "Something went wrong running the search."}
				</AlertDescription>
			</Alert>
		);
	}

	if (data.results.length === 0) {
		return (
			<p className="text-gray-600 py-4">
				No specimens matched your search.
			</p>
		);
	}

	return (
		<div className="space-y-4">
			<p className="text-sm text-gray-500">
				{data.count} specimen{data.count !== 1 ? "s" : ""} found
			</p>
			{data.results.map((specimen) => (
				<SpecimenCard key={specimen.id} specimen={specimen} />
			))}
		</div>
	);
};

const SearchHerbariumPage = () => {
	const navigate = useNavigate();
	const [submitted, setSubmitted] = useState<SpecimenSearchParams | null>(
		null
	);

	const { register, handleSubmit, reset } = useForm<SpecimenFormValues>({
		defaultValues: { search: "", collector: "" },
	});

	const onSubmit = (values: SpecimenFormValues) => {
		const params: SpecimenSearchParams = {};
		if (values.search.trim()) params.search = values.search.trim();
		if (values.collector.trim())
			params.collector = values.collector.trim();
		setSubmitted(params);
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<Alert>
					<AlertDescription>
						<h4 className="font-semibold mb-2">
							Herbarium Specimen Access
						</h4>
						<p className="mb-2">
							Access to detailed herbarium specimen data requires
							authentication. This search provides access to
							specimen records held by the Western Australian
							Herbarium.
						</p>
						<p className="text-sm text-gray-600">
							Records marked as restricted hide precise
							coordinates.
						</p>
					</AlertDescription>
				</Alert>

				<div>
					<p className="text-lg font-light leading-relaxed">
						Search the Western Australian Herbarium specimen
						database. This database contains detailed information
						about preserved plant specimens including collection
						data, location information, and taxonomic
						determinations.
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Specimen Search</CardTitle>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={handleSubmit(onSubmit)}
							className="space-y-8"
						>
							<FormFieldset legend="Search">
								<div
									className={cn(
										"grid grid-cols-1 gap-4",
										"sm:grid-cols-2"
									)}
								>
									<TextField
										label="Name or Locality"
										id="search"
										placeholder="e.g. Acacia, York"
										registration={register("search")}
									/>
									<TextField
										label="Collector"
										id="collector"
										placeholder="Enter collector name"
										registration={register("collector")}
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
									className="min-h-[44px] touch-manipulation flex-1"
								>
									Search Specimens
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={() => {
										reset();
										setSubmitted(null);
									}}
									className="min-h-[44px] touch-manipulation flex-1"
								>
									Reset Form
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				{submitted && (
					<Card>
						<CardHeader>
							<CardTitle>Results</CardTitle>
						</CardHeader>
						<CardContent>
							<SearchResults params={submitted} />
						</CardContent>
					</Card>
				)}

				<Alert>
					<AlertDescription>
						<p>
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
					</AlertDescription>
				</Alert>
			</main>
		</div>
	);
};

export default SearchHerbariumPage;

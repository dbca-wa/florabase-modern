import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

// Mock form data - in production this would come from API
const mockFormData = {
	supraCode: "",
	familyName: "",
	genus: "",
	species: "",
	infraspecies: "",
	author: "",
	vernacularName: "",
	origin: "",
	conservationCode: "",
	isCurrent: false,
	informal: false,
	nameId: "",
	reference: "",
	photoExists: false,
	flowerColour: "",
	phenology: "",
	habitat: "",
	habit: "",
	soilType: "",
	features: "",
	op: "",
};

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

const FormField = ({
	label,
	id,
	type = "text",
	placeholder,
	value,
	onChange,
	className,
}: {
	label: string;
	id: string;
	type?: string;
	placeholder?: string;
	value: string | boolean;
	onChange: (value: string | boolean) => void;
	className?: string;
}) => (
	<div className={cn("space-y-2", className)}>
		<label htmlFor={id} className="text-sm font-medium text-gray-700">
			{label}
		</label>
		{type === "checkbox" ? (
			<div className="flex items-center space-x-2">
				<input
					type="checkbox"
					id={id}
					checked={value as boolean}
					onChange={(e) => onChange(e.target.checked)}
					className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded touch-manipulation"
					style={{ minHeight: "44px", minWidth: "44px" }}
				/>
				<label
					htmlFor={id}
					className="text-sm text-gray-700 cursor-pointer"
				>
					{label}
				</label>
			</div>
		) : (
			<Input
				id={id}
				type={type}
				placeholder={placeholder}
				value={value as string}
				onChange={(e) => onChange(e.target.value)}
				className="min-h-[44px] touch-manipulation"
			/>
		)}
	</div>
);

const SearchWAFloraPage = () => {
	const [formData, setFormData] = useState(mockFormData);
	const navigate = useNavigate();

	const handleFieldChange = (field: string) => (value: string | boolean) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// In production, this would submit to the search API
		console.log("Search submitted:", formData);
		// Navigate to results page (placeholder)
		navigate("/search/results");
	};

	const handleReset = () => {
		setFormData(mockFormData);
	};

	const handleClear = () => {
		setFormData(mockFormData);
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				{/* Introduction */}
				<div>
					<p className="text-lg font-light leading-relaxed">
						Search the Flora of Western Australia using extra name
						and descriptive fields not available through Search
						Names. The database contains over 50,000 records of name
						and descriptive information on the state's flora,
						including many lichens, bryophytes, algae and fungi.
					</p>
				</div>

				{/* Search Form */}
				<Card>
					<CardHeader>
						<CardTitle>Advanced Search</CardTitle>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-8">
							{/* Name Section */}
							<FormFieldset legend="Name">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Supra Code"
										id="supraCode"
										placeholder="Enter supra code"
										value={formData.supraCode}
										onChange={handleFieldChange(
											"supraCode"
										)}
									/>
									<FormField
										label="Family Name"
										id="familyName"
										placeholder="Enter family name"
										value={formData.familyName}
										onChange={handleFieldChange(
											"familyName"
										)}
									/>
									<FormField
										label="Genus"
										id="genus"
										placeholder="Enter genus"
										value={formData.genus}
										onChange={handleFieldChange("genus")}
									/>
									<FormField
										label="Species"
										id="species"
										placeholder="Enter species"
										value={formData.species}
										onChange={handleFieldChange("species")}
									/>
									<FormField
										label="Infraspecies"
										id="infraspecies"
										placeholder="Enter infraspecies"
										value={formData.infraspecies}
										onChange={handleFieldChange(
											"infraspecies"
										)}
									/>
									<FormField
										label="Author"
										id="author"
										placeholder="Enter author"
										value={formData.author}
										onChange={handleFieldChange("author")}
									/>
									<FormField
										label="Vernacular Name"
										id="vernacularName"
										placeholder="Enter common name"
										value={formData.vernacularName}
										onChange={handleFieldChange(
											"vernacularName"
										)}
										className="sm:col-span-2 lg:col-span-3"
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Status Section */}
							<FormFieldset legend="Status">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Origin"
										id="origin"
										placeholder="Enter origin"
										value={formData.origin}
										onChange={handleFieldChange("origin")}
									/>
									<FormField
										label="Conservation Code"
										id="conservationCode"
										placeholder="Enter conservation code"
										value={formData.conservationCode}
										onChange={handleFieldChange(
											"conservationCode"
										)}
									/>
									<FormField
										label="Name ID"
										id="nameId"
										placeholder="Enter name ID"
										value={formData.nameId}
										onChange={handleFieldChange("nameId")}
									/>
									<FormField
										label="Reference"
										id="reference"
										placeholder="Enter reference"
										value={formData.reference}
										onChange={handleFieldChange(
											"reference"
										)}
									/>
									<FormField
										label="Current Names Only"
										id="isCurrent"
										type="checkbox"
										value={formData.isCurrent}
										onChange={handleFieldChange(
											"isCurrent"
										)}
									/>
									<FormField
										label="Include Informal Names"
										id="informal"
										type="checkbox"
										value={formData.informal}
										onChange={handleFieldChange("informal")}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Descriptive Information Section */}
							<FormFieldset legend="Descriptive Information">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Flower Colour"
										id="flowerColour"
										placeholder="Enter flower colour"
										value={formData.flowerColour}
										onChange={handleFieldChange(
											"flowerColour"
										)}
									/>
									<FormField
										label="Phenology"
										id="phenology"
										placeholder="Enter phenology"
										value={formData.phenology}
										onChange={handleFieldChange(
											"phenology"
										)}
									/>
									<FormField
										label="Habitat"
										id="habitat"
										placeholder="Enter habitat"
										value={formData.habitat}
										onChange={handleFieldChange("habitat")}
									/>
									<FormField
										label="Habit"
										id="habit"
										placeholder="Enter habit"
										value={formData.habit}
										onChange={handleFieldChange("habit")}
									/>
									<FormField
										label="Soil Type"
										id="soilType"
										placeholder="Enter soil type"
										value={formData.soilType}
										onChange={handleFieldChange("soilType")}
									/>
									<FormField
										label="Photos Available"
										id="photoExists"
										type="checkbox"
										value={formData.photoExists}
										onChange={handleFieldChange(
											"photoExists"
										)}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Distribution Section */}
							<FormFieldset legend="Distribution">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2" // Tablet: 2 columns
									)}
								>
									<FormField
										label="Features"
										id="features"
										placeholder="Enter distribution features"
										value={formData.features}
										onChange={handleFieldChange("features")}
									/>
									<FormField
										label="Operation"
										id="op"
										placeholder="Enter operation"
										value={formData.op}
										onChange={handleFieldChange("op")}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Action Buttons */}
							<div
								className={cn(
									"flex flex-col gap-3", // Mobile: stacked buttons
									"sm:flex-row sm:gap-4" // Desktop: horizontal buttons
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
									onClick={handleReset}
									className="min-h-[44px] touch-manipulation"
								>
									Reset
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={handleClear}
									className="min-h-[44px] touch-manipulation"
								>
									Clear
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				{/* Alternative Options */}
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

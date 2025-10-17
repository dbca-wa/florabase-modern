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
import { Alert, AlertDescription } from "@/shared/components/ui/alert";

// Mock form data for specimen search
const mockFormData = {
	familyName: "",
	genus: "",
	species: "",
	infraspecies: "",
	author: "",
	vernacularName: "",
	collector: "",
	collectorNumber: "",
	collectionDate: "",
	location: "",
	latitude: "",
	longitude: "",
	altitude: "",
	habitat: "",
	substrate: "",
	associatedTaxa: "",
	notes: "",
	herbariumCode: "",
	accessionNumber: "",
	determiner: "",
	determinationDate: "",
	determinationNotes: "",
	typeStatus: "",
	imageAvailable: false,
	geocodedOnly: false,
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
		) : type === "textarea" ? (
			<textarea
				id={id}
				placeholder={placeholder}
				value={value as string}
				onChange={(e) => onChange(e.target.value)}
				rows={3}
				className="min-h-[88px] w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 touch-manipulation"
			/>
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

const SearchHerbariumPage = () => {
	const [formData, setFormData] = useState(mockFormData);
	const navigate = useNavigate();

	const handleFieldChange = (field: string) => (value: string | boolean) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// In production, this would submit to the specimen search API
		console.log("Specimen search submitted:", formData);
		// Navigate to results page (placeholder)
		navigate("/search/specimen/results");
	};

	const handleReset = () => {
		setFormData(mockFormData);
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				{/* Access Notice */}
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
							For research access or to request specimen loans,
							please contact the herbarium directly.
						</p>
					</AlertDescription>
				</Alert>

				{/* Introduction */}
				<div>
					<p className="text-lg font-light leading-relaxed">
						Search the Western Australian Herbarium specimen
						database. This database contains detailed information
						about preserved plant specimens including collection
						data, location information, and taxonomic
						determinations.
					</p>
				</div>

				{/* Search Form */}
				<Card>
					<CardHeader>
						<CardTitle>Specimen Search</CardTitle>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-8">
							{/* Taxonomic Information */}
							<FormFieldset legend="Taxonomic Information">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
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
										label="Common Name"
										id="vernacularName"
										placeholder="Enter common name"
										value={formData.vernacularName}
										onChange={handleFieldChange(
											"vernacularName"
										)}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Collection Information */}
							<FormFieldset legend="Collection Information">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Collector"
										id="collector"
										placeholder="Enter collector name"
										value={formData.collector}
										onChange={handleFieldChange(
											"collector"
										)}
									/>
									<FormField
										label="Collector Number"
										id="collectorNumber"
										placeholder="Enter collector number"
										value={formData.collectorNumber}
										onChange={handleFieldChange(
											"collectorNumber"
										)}
									/>
									<FormField
										label="Collection Date"
										id="collectionDate"
										type="date"
										value={formData.collectionDate}
										onChange={handleFieldChange(
											"collectionDate"
										)}
									/>
									<FormField
										label="Location"
										id="location"
										placeholder="Enter collection location"
										value={formData.location}
										onChange={handleFieldChange("location")}
										className="sm:col-span-2 lg:col-span-3"
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Geographic Coordinates */}
							<FormFieldset legend="Geographic Coordinates">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Latitude"
										id="latitude"
										type="number"
										placeholder="Enter latitude"
										value={formData.latitude}
										onChange={handleFieldChange("latitude")}
									/>
									<FormField
										label="Longitude"
										id="longitude"
										type="number"
										placeholder="Enter longitude"
										value={formData.longitude}
										onChange={handleFieldChange(
											"longitude"
										)}
									/>
									<FormField
										label="Altitude (m)"
										id="altitude"
										type="number"
										placeholder="Enter altitude"
										value={formData.altitude}
										onChange={handleFieldChange("altitude")}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Ecological Information */}
							<FormFieldset legend="Ecological Information">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2" // Tablet: 2 columns
									)}
								>
									<FormField
										label="Habitat"
										id="habitat"
										type="textarea"
										placeholder="Describe the habitat"
										value={formData.habitat}
										onChange={handleFieldChange("habitat")}
									/>
									<FormField
										label="Substrate"
										id="substrate"
										placeholder="Enter substrate type"
										value={formData.substrate}
										onChange={handleFieldChange(
											"substrate"
										)}
									/>
									<FormField
										label="Associated Taxa"
										id="associatedTaxa"
										type="textarea"
										placeholder="List associated species"
										value={formData.associatedTaxa}
										onChange={handleFieldChange(
											"associatedTaxa"
										)}
									/>
									<FormField
										label="Notes"
										id="notes"
										type="textarea"
										placeholder="Additional notes"
										value={formData.notes}
										onChange={handleFieldChange("notes")}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Herbarium Information */}
							<FormFieldset legend="Herbarium Information">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Herbarium Code"
										id="herbariumCode"
										placeholder="Enter herbarium code"
										value={formData.herbariumCode}
										onChange={handleFieldChange(
											"herbariumCode"
										)}
									/>
									<FormField
										label="Accession Number"
										id="accessionNumber"
										placeholder="Enter accession number"
										value={formData.accessionNumber}
										onChange={handleFieldChange(
											"accessionNumber"
										)}
									/>
									<FormField
										label="Type Status"
										id="typeStatus"
										placeholder="Enter type status"
										value={formData.typeStatus}
										onChange={handleFieldChange(
											"typeStatus"
										)}
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Determination Information */}
							<FormFieldset legend="Determination Information">
								<div
									className={cn(
										"grid grid-cols-1 gap-4", // Mobile: 1 column
										"sm:grid-cols-2", // Tablet: 2 columns
										"lg:grid-cols-3" // Desktop: 3 columns
									)}
								>
									<FormField
										label="Determiner"
										id="determiner"
										placeholder="Enter determiner name"
										value={formData.determiner}
										onChange={handleFieldChange(
											"determiner"
										)}
									/>
									<FormField
										label="Determination Date"
										id="determinationDate"
										type="date"
										value={formData.determinationDate}
										onChange={handleFieldChange(
											"determinationDate"
										)}
									/>
									<FormField
										label="Determination Notes"
										id="determinationNotes"
										type="textarea"
										placeholder="Enter determination notes"
										value={formData.determinationNotes}
										onChange={handleFieldChange(
											"determinationNotes"
										)}
										className="sm:col-span-2 lg:col-span-3"
									/>
								</div>
							</FormFieldset>

							<Separator />

							{/* Search Options */}
							<FormFieldset legend="Search Options">
								<div className="space-y-4">
									<FormField
										label="Only show specimens with images"
										id="imageAvailable"
										type="checkbox"
										value={formData.imageAvailable}
										onChange={handleFieldChange(
											"imageAvailable"
										)}
									/>
									<FormField
										label="Only show geocoded specimens"
										id="geocodedOnly"
										type="checkbox"
										value={formData.geocodedOnly}
										onChange={handleFieldChange(
											"geocodedOnly"
										)}
									/>
								</div>
							</FormFieldset>

							{/* Form Actions */}
							<div
								className={cn(
									"flex flex-col gap-3", // Mobile: stacked buttons
									"sm:flex-row sm:gap-4" // Desktop: horizontal buttons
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
									onClick={handleReset}
									className="min-h-[44px] touch-manipulation flex-1"
								>
									Reset Form
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				{/* Alternative Browse Option */}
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

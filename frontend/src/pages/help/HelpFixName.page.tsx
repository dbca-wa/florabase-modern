import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/shared/components/ui/select";

const helpNavItems = [
	{
		id: "help-introduction",
		title: "Introduction to FloraBase",
		href: "/help",
	},
	{
		id: "help-glossary",
		title: "Botanical Glossary",
		href: "/help/glossary",
	},
	{
		id: "help-conservation-codes",
		title: "Conservation Codes",
		href: "/help/conservation-codes",
	},
	{
		id: "help-contact-us",
		title: "Contact",
		href: "/help/contact",
	},
	{
		id: "help-copyright",
		title: "Copyright and Conditions of Use",
		href: "/help/copyright",
	},
	{ id: "help-keys", title: "Interactive Keys", href: "/help/keys" },
	{ id: "help-maps", title: "Maps", href: "/help/maps" },
	{ id: "help-photos", title: "Photographs", href: "/help/photos" },
	{ id: "help-names", title: "Plant Names", href: "/help/names" },
	{
		id: "help-docs",
		title: "Publication Guidelines and Tutorials",
		href: "/help/docs",
	},
	{
		id: "help-resources",
		title: "Resources",
		subtitle: "Downloads and Links",
		href: "/help/resources",
	},
	{
		id: "help-icons",
		title: "About the Search Icons",
		href: "/help/searchicons",
	},
	{ id: "help-search", title: "Searching FloraBase", href: "/help/searches" },
];

const HelpNavigation = ({ className }: { className?: string }) => {
	const navigate = useNavigate();

	return (
		<Card className={className}>
			<CardHeader>
				<CardTitle>Help</CardTitle>
			</CardHeader>
			<CardContent className="p-0">
				<div className="space-y-1">
					{helpNavItems.map((item) => (
						<Button
							key={item.id}
							variant="ghost"
							onClick={() => navigate(item.href)}
							className={cn(
								"w-full justify-start min-h-[44px] touch-manipulation text-left",
								"px-4 py-3 rounded-none border-0"
							)}
						>
							<div className="flex flex-col items-start">
								<span className="font-medium">
									{item.title}
								</span>
								{item.subtitle && (
									<span className="text-xs text-gray-500 mt-1">
										{item.subtitle}
									</span>
								)}
							</div>
						</Button>
					))}
				</div>
			</CardContent>
		</Card>
	);
};

interface FormData {
	realName: string;
	email: string;
	action: string;
	reason: string;
	newNameId: string;
	newNaturalised: string;
	newFamilyOrGenus: string;
	newSpecies: string;
	newInfraspecificRank: string;
	newInfraspecies: string;
	newAuthor: string;
	additionalInformation: string;
}

const HelpFixNamePage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formData, setFormData] = useState<FormData>({
		realName: "",
		email: "",
		action: "",
		reason: "",
		newNameId: "",
		newNaturalised: "",
		newFamilyOrGenus: "",
		newSpecies: "",
		newInfraspecificRank: "",
		newInfraspecies: "",
		newAuthor: "",
		additionalInformation: "",
	});

	const handleInputChange = (field: keyof FormData, value: string) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);

		try {
			// TODO: Implement actual form submission
			console.log("Form submission:", { id, ...formData });

			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Navigate to success page or show success message
			alert(
				"Your name correction form has been sent. We appreciate the time you have taken to inform us of a problem with FloraBase."
			);
			navigate("/help");
		} catch (error) {
			console.error("Form submission error:", error);
			alert(
				"Unfortunately, we're having trouble sending the form right now. Please try again later."
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	// If no ID is provided, show the information message
	if (!id) {
		return (
			<div className="container mx-auto px-4 py-6">
				<main id="main-content" className="space-y-8">
					<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
						{/* Main content */}
						<div className="lg:col-span-3">
							<div className="space-y-6">
								<div className="prose max-w-none">
									<p>
										Corrections to name information can be
										made using the{" "}
										<Button
											variant="link"
											onClick={() =>
												navigate("/help/searchicons")
											}
											className="p-0 h-auto text-blue-600 underline touch-manipulation"
										>
											Correction icon
										</Button>{" "}
										available after performing a{" "}
										<Button
											variant="link"
											onClick={() =>
												navigate("/search/advanced")
											}
											className="p-0 h-auto text-blue-600 underline touch-manipulation"
										>
											search
										</Button>
										.
									</p>
								</div>
							</div>
						</div>

						{/* Sidebar - Help Navigation */}
						<div className="lg:col-span-1">
							<HelpNavigation className="sticky top-6" />
						</div>
					</div>
				</main>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
					<div className="lg:col-span-3">
						<div className="space-y-6">
							<p className="lead text-lg font-light">
								To help the Western Australian Herbarium as best
								you can, please fill out as many fields as
								possible.
							</p>

							<form
								onSubmit={handleSubmit}
								className="space-y-6"
								noValidate
							>
								<input type="hidden" name="process" value="1" />

								{/* Correction Details Fieldset */}
								<fieldset className="mb-3">
									<legend className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
										Correction Details
									</legend>

									<div className="space-y-4">
										{/* Real Name */}
										<div className="space-y-2">
											<label
												htmlFor="realName"
												className="block text-sm font-medium text-gray-700"
											>
												Your Name{" "}
												<span className="text-red-500">
													*
												</span>
											</label>
											<Input
												id="realName"
												name="realName"
												type="text"
												required
												value={formData.realName}
												onChange={(e) =>
													handleInputChange(
														"realName",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter your full name"
											/>
										</div>

										{/* Email */}
										<div className="space-y-2">
											<label
												htmlFor="email"
												className="block text-sm font-medium text-gray-700"
											>
												Email Address{" "}
												<span className="text-red-500">
													*
												</span>
											</label>
											<Input
												id="email"
												name="email"
												type="email"
												required
												value={formData.email}
												onChange={(e) =>
													handleInputChange(
														"email",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter your email address"
											/>
										</div>

										{/* Action */}
										<div className="space-y-2">
											<label
												htmlFor="action"
												className="block text-sm font-medium text-gray-700"
											>
												Action Required{" "}
												<span className="text-red-500">
													*
												</span>
											</label>
											<Select
												value={formData.action}
												onValueChange={(value) =>
													handleInputChange(
														"action",
														value
													)
												}
											>
												<SelectTrigger className="min-h-[44px] touch-manipulation">
													<SelectValue placeholder="Select the type of correction needed" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="update">
														Update existing
														information
													</SelectItem>
													<SelectItem value="correct">
														Correct incorrect
														information
													</SelectItem>
													<SelectItem value="add">
														Add missing information
													</SelectItem>
													<SelectItem value="remove">
														Remove incorrect
														information
													</SelectItem>
													<SelectItem value="other">
														Other (please specify in
														reason)
													</SelectItem>
												</SelectContent>
											</Select>
										</div>

										{/* Reason */}
										<div className="space-y-2">
											<label
												htmlFor="reason"
												className="block text-sm font-medium text-gray-700"
											>
												Reason for Correction{" "}
												<span className="text-red-500">
													*
												</span>
											</label>
											<textarea
												id="reason"
												name="reason"
												required
												rows={4}
												value={formData.reason}
												onChange={(e) =>
													handleInputChange(
														"reason",
														e.target.value
													)
												}
												className={cn(
													"w-full min-h-[88px] touch-manipulation px-3 py-2 border border-gray-300 rounded-md",
													"focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
													"resize-vertical"
												)}
												placeholder="Please explain why this correction is needed and provide any supporting information"
											/>
										</div>
									</div>
								</fieldset>

								{/* Suggested Correction Fieldset */}
								<fieldset className="mb-3">
									<legend className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
										Suggested Correction
									</legend>

									<div className="space-y-4">
										{/* New Name ID */}
										<div className="space-y-2">
											<label
												htmlFor="newNameId"
												className="block text-sm font-medium text-gray-700"
											>
												Name ID
											</label>
											<Input
												id="newNameId"
												name="newNameId"
												type="text"
												value={formData.newNameId}
												onChange={(e) =>
													handleInputChange(
														"newNameId",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the name ID if known"
											/>
										</div>

										{/* New Naturalised Status */}
										<div className="space-y-2">
											<label
												htmlFor="newNaturalised"
												className="block text-sm font-medium text-gray-700"
											>
												Naturalised Status
											</label>
											<Select
												value={formData.newNaturalised}
												onValueChange={(value) =>
													handleInputChange(
														"newNaturalised",
														value
													)
												}
											>
												<SelectTrigger className="min-h-[44px] touch-manipulation">
													<SelectValue placeholder="Select naturalised status" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="native">
														Native
													</SelectItem>
													<SelectItem value="naturalised">
														Naturalised
													</SelectItem>
													<SelectItem value="cultivated">
														Cultivated
													</SelectItem>
													<SelectItem value="unknown">
														Unknown
													</SelectItem>
												</SelectContent>
											</Select>
										</div>

										{/* New Family or Genus */}
										<div className="space-y-2">
											<label
												htmlFor="newFamilyOrGenus"
												className="block text-sm font-medium text-gray-700"
											>
												Family or Genus
											</label>
											<Input
												id="newFamilyOrGenus"
												name="newFamilyOrGenus"
												type="text"
												value={
													formData.newFamilyOrGenus
												}
												onChange={(e) =>
													handleInputChange(
														"newFamilyOrGenus",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the correct family or genus name"
											/>
										</div>

										{/* New Species */}
										<div className="space-y-2">
											<label
												htmlFor="newSpecies"
												className="block text-sm font-medium text-gray-700"
											>
												Species
											</label>
											<Input
												id="newSpecies"
												name="newSpecies"
												type="text"
												value={formData.newSpecies}
												onChange={(e) =>
													handleInputChange(
														"newSpecies",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the correct species name"
											/>
										</div>

										{/* New Infraspecific Rank */}
										<div className="space-y-2">
											<label
												htmlFor="newInfraspecificRank"
												className="block text-sm font-medium text-gray-700"
											>
												Infraspecific Rank
											</label>
											<Select
												value={
													formData.newInfraspecificRank
												}
												onValueChange={(value) =>
													handleInputChange(
														"newInfraspecificRank",
														value
													)
												}
											>
												<SelectTrigger className="min-h-[44px] touch-manipulation">
													<SelectValue placeholder="Select infraspecific rank" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="">
														None
													</SelectItem>
													<SelectItem value="subsp.">
														subsp. (subspecies)
													</SelectItem>
													<SelectItem value="var.">
														var. (variety)
													</SelectItem>
													<SelectItem value="f.">
														f. (form)
													</SelectItem>
													<SelectItem value="cv.">
														cv. (cultivar)
													</SelectItem>
												</SelectContent>
											</Select>
										</div>

										{/* New Infraspecies */}
										<div className="space-y-2">
											<label
												htmlFor="newInfraspecies"
												className="block text-sm font-medium text-gray-700"
											>
												Infraspecies
											</label>
											<Input
												id="newInfraspecies"
												name="newInfraspecies"
												type="text"
												value={formData.newInfraspecies}
												onChange={(e) =>
													handleInputChange(
														"newInfraspecies",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the infraspecies name if applicable"
											/>
										</div>

										{/* New Author */}
										<div className="space-y-2">
											<label
												htmlFor="newAuthor"
												className="block text-sm font-medium text-gray-700"
											>
												Author
											</label>
											<Input
												id="newAuthor"
												name="newAuthor"
												type="text"
												value={formData.newAuthor}
												onChange={(e) =>
													handleInputChange(
														"newAuthor",
														e.target.value
													)
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the correct author citation"
											/>
										</div>

										{/* Additional Information */}
										<div className="space-y-2">
											<label
												htmlFor="additionalInformation"
												className="block text-sm font-medium text-gray-700"
											>
												Additional Information
											</label>
											<textarea
												id="additionalInformation"
												name="additionalInformation"
												rows={4}
												value={
													formData.additionalInformation
												}
												onChange={(e) =>
													handleInputChange(
														"additionalInformation",
														e.target.value
													)
												}
												className={cn(
													"w-full min-h-[88px] touch-manipulation px-3 py-2 border border-gray-300 rounded-md",
													"focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
													"resize-vertical"
												)}
												placeholder="Provide any additional information that may be helpful"
											/>
										</div>
									</div>
								</fieldset>

								{/* CAPTCHA placeholder - In production, this would be Cloudflare Turnstile */}
								<div className="mb-3 p-4 bg-gray-50 border border-gray-200 rounded-md">
									<p className="text-sm text-gray-600">
										CAPTCHA verification would appear here
										in production
									</p>
								</div>

								{/* Submit Button */}
								<fieldset>
									<Button
										type="submit"
										disabled={isSubmitting}
										className="btn btn-primary btn-lg min-h-[44px] touch-manipulation px-8 py-3"
									>
										{isSubmitting
											? "Submitting..."
											: "Submit"}
									</Button>
								</fieldset>
							</form>
						</div>
					</div>

					{/* Sidebar - Help Navigation */}
					<div className="lg:col-span-1">
						<HelpNavigation className="sticky top-6" />
					</div>
				</div>
			</main>
		</div>
	);
};

export default HelpFixNamePage;

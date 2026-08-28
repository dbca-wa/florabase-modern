import { useParams, useNavigate } from "react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import {
	useSubmitFixName,
	fixNameSchema,
	fixNameDefaults,
	type FixNameInput,
	type FixNameOutput,
} from "@/features/help";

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
								<span className="font-medium">{item.title}</span>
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

const HelpFixNamePage = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const submitFixName = useSubmitFixName();

	const {
		register,
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<FixNameInput, unknown, FixNameOutput>({
		resolver: zodResolver(fixNameSchema),
		defaultValues: fixNameDefaults,
	});

	const onSubmit = (values: FixNameOutput) => {
		submitFixName.mutate(
			{
				realName: values.realName,
				email: values.email,
				action: values.action,
				reason: values.reason,
				nameId: values.nameId || id || "",
				naturalised: values.naturalised,
				familyOrGenus: values.familyOrGenus,
				species: values.species,
				infraspecificRank: values.infraspecificRank,
				infraspecies: values.infraspecies,
				author: values.author,
				additionalInformation: values.additionalInformation,
			},
			{
				onSuccess: () => navigate("/help"),
			}
		);
	};

	// Without a target name id, direct visitors to the correction icon flow.
	if (!id) {
		return (
			<div className="container mx-auto px-4 py-6">
				<main id="main-content" className="space-y-8">
					<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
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
					<div className="lg:col-span-3">
						<div className="space-y-6">
							<p className="lead text-lg font-light">
								To help the Western Australian Herbarium as best
								you can, please fill out as many fields as
								possible.
							</p>

							<form
								onSubmit={handleSubmit(onSubmit)}
								className="space-y-6"
								noValidate
							>
								<fieldset className="mb-3">
									<legend className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
										Correction Details
									</legend>

									<div className="space-y-4">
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
												type="text"
												aria-invalid={!!errors.realName}
												aria-describedby={
													errors.realName
														? "realName-error"
														: undefined
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter your full name"
												{...register("realName")}
											/>
											{errors.realName && (
												<p
													id="realName-error"
													role="alert"
													className="text-sm text-red-600"
												>
													{errors.realName.message}
												</p>
											)}
										</div>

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
												type="email"
												aria-invalid={!!errors.email}
												aria-describedby={
													errors.email
														? "email-error"
														: undefined
												}
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter your email address"
												{...register("email")}
											/>
											{errors.email && (
												<p
													id="email-error"
													role="alert"
													className="text-sm text-red-600"
												>
													{errors.email.message}
												</p>
											)}
										</div>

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
											<Controller
												name="action"
												control={control}
												render={({ field }) => (
													<Select
														value={field.value}
														onValueChange={
															field.onChange
														}
													>
														<SelectTrigger
															id="action"
															aria-invalid={
																!!errors.action
															}
															aria-describedby={
																errors.action
																	? "action-error"
																	: undefined
															}
															className="min-h-[44px] touch-manipulation"
														>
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
																Add missing
																information
															</SelectItem>
															<SelectItem value="remove">
																Remove incorrect
																information
															</SelectItem>
															<SelectItem value="other">
																Other (please
																specify in
																reason)
															</SelectItem>
														</SelectContent>
													</Select>
												)}
											/>
											{errors.action && (
												<p
													id="action-error"
													role="alert"
													className="text-sm text-red-600"
												>
													{errors.action.message}
												</p>
											)}
										</div>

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
												rows={4}
												aria-invalid={!!errors.reason}
												aria-describedby={
													errors.reason
														? "reason-error"
														: undefined
												}
												className={cn(
													"w-full min-h-[88px] touch-manipulation px-3 py-2 border border-gray-300 rounded-md",
													"focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
													"resize-vertical"
												)}
												placeholder="Please explain why this correction is needed and provide any supporting information"
												{...register("reason")}
											/>
											{errors.reason && (
												<p
													id="reason-error"
													role="alert"
													className="text-sm text-red-600"
												>
													{errors.reason.message}
												</p>
											)}
										</div>
									</div>
								</fieldset>

								<fieldset className="mb-3">
									<legend className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
										Suggested Correction
									</legend>

									<div className="space-y-4">
										<div className="space-y-2">
											<label
												htmlFor="nameId"
												className="block text-sm font-medium text-gray-700"
											>
												Name ID
											</label>
											<Input
												id="nameId"
												type="text"
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the name ID if known"
												{...register("nameId")}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="naturalised"
												className="block text-sm font-medium text-gray-700"
											>
												Naturalised Status
											</label>
											<Controller
												name="naturalised"
												control={control}
												render={({ field }) => (
													<Select
														value={field.value}
														onValueChange={
															field.onChange
														}
													>
														<SelectTrigger
															id="naturalised"
															className="min-h-[44px] touch-manipulation"
														>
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
												)}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="familyOrGenus"
												className="block text-sm font-medium text-gray-700"
											>
												Family or Genus
											</label>
											<Input
												id="familyOrGenus"
												type="text"
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the correct family or genus name"
												{...register("familyOrGenus")}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="species"
												className="block text-sm font-medium text-gray-700"
											>
												Species
											</label>
											<Input
												id="species"
												type="text"
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the correct species name"
												{...register("species")}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="infraspecificRank"
												className="block text-sm font-medium text-gray-700"
											>
												Infraspecific Rank
											</label>
											<Controller
												name="infraspecificRank"
												control={control}
												render={({ field }) => (
													<Select
														value={field.value}
														onValueChange={
															field.onChange
														}
													>
														<SelectTrigger
															id="infraspecificRank"
															className="min-h-[44px] touch-manipulation"
														>
															<SelectValue placeholder="Select infraspecific rank" />
														</SelectTrigger>
														<SelectContent>
															<SelectItem value="subsp.">
																subsp.
																(subspecies)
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
												)}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="infraspecies"
												className="block text-sm font-medium text-gray-700"
											>
												Infraspecies
											</label>
											<Input
												id="infraspecies"
												type="text"
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the infraspecies name if applicable"
												{...register("infraspecies")}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="author"
												className="block text-sm font-medium text-gray-700"
											>
												Author
											</label>
											<Input
												id="author"
												type="text"
												className="min-h-[44px] touch-manipulation"
												placeholder="Enter the correct author citation"
												{...register("author")}
											/>
										</div>

										<div className="space-y-2">
											<label
												htmlFor="additionalInformation"
												className="block text-sm font-medium text-gray-700"
											>
												Additional Information
											</label>
											<textarea
												id="additionalInformation"
												rows={4}
												className={cn(
													"w-full min-h-[88px] touch-manipulation px-3 py-2 border border-gray-300 rounded-md",
													"focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
													"resize-vertical"
												)}
												placeholder="Provide any additional information that may be helpful"
												{...register(
													"additionalInformation"
												)}
											/>
										</div>
									</div>
								</fieldset>

								<fieldset>
									<Button
										type="submit"
										disabled={submitFixName.isPending}
										className="btn btn-primary btn-lg min-h-[44px] touch-manipulation px-8 py-3"
									>
										{submitFixName.isPending
											? "Submitting..."
											: "Submit"}
									</Button>
								</fieldset>
							</form>
						</div>
					</div>

					<div className="lg:col-span-1">
						<HelpNavigation className="sticky top-6" />
					</div>
				</div>
			</main>
		</div>
	);
};

export default HelpFixNamePage;

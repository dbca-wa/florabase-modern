import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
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
	useSubmitContact,
	contactSchema,
	contactDefaults,
	type ContactInput,
	type ContactOutput,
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

const HelpMailPage = () => {
	const navigate = useNavigate();
	const submitContact = useSubmitContact();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ContactInput, unknown, ContactOutput>({
		resolver: zodResolver(contactSchema),
		defaultValues: contactDefaults,
	});

	const onSubmit = (values: ContactOutput) => {
		submitContact.mutate(values, {
			onSuccess: () => navigate("/help"),
		});
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					<div className="lg:col-span-3">
						<div className="space-y-6">
							<div className="prose max-w-none">
								<p>
									Use this form to send general inquiries,
									feedback, or comments about FloraBase. For
									specific corrections to plant names or data,
									please use the correction tools available on
									search result pages.
								</p>
							</div>

							<form
								onSubmit={handleSubmit(onSubmit)}
								className="space-y-6"
								noValidate
							>
								<fieldset className="mb-3">
									<legend className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
										Message Details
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
												htmlFor="message"
												className="block text-sm font-medium text-gray-700"
											>
												Message{" "}
												<span className="text-red-500">
													*
												</span>
											</label>
											<textarea
												id="message"
												rows={8}
												aria-invalid={!!errors.message}
												aria-describedby={
													errors.message
														? "message-error"
														: undefined
												}
												className={cn(
													"w-full min-h-[176px] touch-manipulation px-3 py-2 border border-gray-300 rounded-md",
													"focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
													"resize-vertical"
												)}
												placeholder="Please enter your message, inquiry, or feedback about FloraBase"
												{...register("message")}
											/>
											{errors.message && (
												<p
													id="message-error"
													role="alert"
													className="text-sm text-red-600"
												>
													{errors.message.message}
												</p>
											)}
										</div>
									</div>
								</fieldset>

								<fieldset className="submit">
									<div className="form-group">
										<Button
											type="submit"
											disabled={submitContact.isPending}
											className="btn btn-primary min-h-[44px] touch-manipulation px-8 py-3"
										>
											{submitContact.isPending
												? "Submitting..."
												: "Submit"}
										</Button>
									</div>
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

export default HelpMailPage;

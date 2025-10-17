import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/shared/utils";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/shared/components/ui/card";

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
	message: string;
}

const HelpMailPage = () => {
	const navigate = useNavigate();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formData, setFormData] = useState<FormData>({
		realName: "",
		email: "",
		message: "",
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
			console.log("Form submission:", formData);

			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Navigate to success page or show success message
			alert(
				"Your message has been sent. We appreciate that you have taken the time to contribute to FloraBase."
			);
			navigate("/help");
		} catch (error) {
			console.error("Form submission error:", error);
			alert(
				"Unfortunately, we're having trouble sending email right now. We were unable to send the message as an email for an unknown reason. We will attend to this fault as soon as we can."
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="container mx-auto px-4 py-6">
			<main id="main-content" className="space-y-8">
				<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main content */}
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
								onSubmit={handleSubmit}
								className="space-y-6"
								noValidate
							>
								<input
									type="hidden"
									name="id"
									value="general"
								/>

								{/* Message Details Fieldset */}
								<fieldset className="mb-3">
									<legend className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
										Message Details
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

										{/* Message */}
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
												name="message"
												required
												rows={8}
												value={formData.message}
												onChange={(e) =>
													handleInputChange(
														"message",
														e.target.value
													)
												}
												className={cn(
													"w-full min-h-[176px] touch-manipulation px-3 py-2 border border-gray-300 rounded-md",
													"focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
													"resize-vertical"
												)}
												placeholder="Please enter your message, inquiry, or feedback about FloraBase"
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
								<fieldset className="submit">
									<div className="form-group">
										<Button
											type="submit"
											disabled={isSubmitting}
											className="btn btn-primary min-h-[44px] touch-manipulation px-8 py-3"
										>
											{isSubmitting
												? "Submitting..."
												: "Submit"}
										</Button>
									</div>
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

export default HelpMailPage;

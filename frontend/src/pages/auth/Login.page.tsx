import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { observer } from "mobx-react-lite";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@/app/providers/store.provider";
import { loginDefaults, loginSchema, type LoginValues } from "@/features/auth";
import { FormLegend, StackedInput } from "@/shared/components/form/FormFields";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { FbCard, FbCardBody } from "@/shared/components/layout/FbCard";
import { PageTitle } from "@/shared/components/layout/PageTitle";
import { fbButton } from "@/shared/components/ui/custom/fb-button";

/** Where to go after signing in: a path on this site, or the home page. */
const safeReturnTo = (value: string | null): string =>
	value && value.startsWith("/") && !value.startsWith("//") ? value : "/";

const LoginPage = observer(function LoginPage() {
	const authStore = useAuthStore();
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const [failed, setFailed] = useState(false);
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitted, isSubmitting },
	} = useForm<LoginValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: loginDefaults,
	});

	const onSubmit = async (values: LoginValues) => {
		setFailed(false);
		const result = await authStore.login(values);
		if (result.success) {
			navigate(safeReturnTo(searchParams.get("returnTo")), { replace: true });
		} else {
			setFailed(true);
		}
	};

	const field = (key: keyof LoginValues) => ({
		register: register(key),
		error: errors[key]?.message,
		submitted: isSubmitted,
	});

	return (
		<PageLayout
			preamble={
				<Preamble>
					<PageTitle>Sign In</PageTitle>
				</Preamble>
			}
		>
			{failed && (
				<WarningAlert variant="danger" title="Error" dismissible>
					<p>
						Authentication failed. Please check that your credentials are
						correct before trying again. If you have just signed up to
						Florabase,{" "}
						<strong>check that you have confirmed your email address</strong>.
					</p>
				</WarningAlert>
			)}
			<form onSubmit={handleSubmit(onSubmit)} noValidate className="-mx-3 flex">
				<div className="mx-auto w-full px-3 md:w-1/2">
					<FbCard className="bg-fb-light">
						<FbCardBody>
							<fieldset className="mb-4">
								<FormLegend>Sign In</FormLegend>
								<StackedInput
									id="username"
									label="Username"
									required
									minLength={4}
									maxLength={64}
									large
									{...field("username")}
								/>
								<StackedInput
									id="password"
									label="Password"
									type="password"
									required
									minLength={8}
									maxLength={255}
									large
									{...field("password")}
								/>
								<button
									type="submit"
									disabled={isSubmitting}
									className={fbButton("primary", "lg")}
								>
									Sign In
								</button>
							</fieldset>
							<p className="mb-0">
								<Link to="/help/forgotten" className="text-fb-danger">
									Forgotten your password?
								</Link>
							</p>
						</FbCardBody>
					</FbCard>
				</div>
			</form>
		</PageLayout>
	);
});

export default LoginPage;

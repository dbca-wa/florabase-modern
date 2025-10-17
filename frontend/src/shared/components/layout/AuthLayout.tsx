import { Outlet } from "react-router-dom";
import ContentContainer from "./ContentContainer";

const AuthLayout = () => {
	return (
		<div className="min-h-screen">
			<div>Auth Layout</div>

			{/* Content */}
			<ContentContainer>
				<Outlet />
			</ContentContainer>
		</div>
	);
};

export default AuthLayout;

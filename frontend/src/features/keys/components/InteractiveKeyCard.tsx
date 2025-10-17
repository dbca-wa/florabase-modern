import { Button } from "@/shared/components/ui";
// import { useNavigate } from "react-router-dom";

interface IInteractiveKeyCard {
	keyName: string;
	keyDescription: string;
	keyLink: string;
}

const InteractiveKeyCard = ({
	keyName,
	keyDescription,
	keyLink,
}: IInteractiveKeyCard) => {
	// const navigate = useNavigate();

	return (
		<div className="flex flex-col">
			{/* Title */}
			<div className="bg-gray-200">{keyName}</div>
			{/* Description */}
			<div>{keyDescription}</div>
			{/* Link */}
			<div className="bg-gray-200">
				<Button
					onClick={
						// () => navigate(keyLink)
						() => window.open(keyLink, "_blank")
					}
				>
					<span>Open</span>
				</Button>
			</div>
		</div>
	);
};

export default InteractiveKeyCard;

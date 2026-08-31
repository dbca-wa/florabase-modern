import { LoaderProps } from "@/shared/types/loader.types";
import { useEffect, useRef, useState } from "react";

export const BaseLoader = ({
	progress = 0,
	message,
	isComplete,
	onComplete,
}: LoaderProps) => {
	const [animatedProgress, setAnimatedProgress] = useState(0);
	const onCompleteRef = useRef(onComplete);

	// Keep the latest callback without making it an effect dependency.
	useEffect(() => {
		onCompleteRef.current = onComplete;
	}, [onComplete]);

	// The displayed target: 100 once complete, otherwise the reported progress.
	const target = isComplete ? 100 : progress;

	// Ease the displayed value towards the target.
	useEffect(() => {
		const interval = setInterval(() => {
			setAnimatedProgress((prev) => {
				const diff = target - prev;
				if (Math.abs(diff) < 1) return target;
				const speed = Math.abs(diff) > 20 ? 0.3 : 0.15;
				return prev + diff * speed;
			});
		}, 30);
		return () => clearInterval(interval);
	}, [target]);

	// Notify the caller shortly after completion.
	useEffect(() => {
		if (!isComplete) return;
		const timeout = setTimeout(() => onCompleteRef.current?.(), 800);
		return () => clearTimeout(timeout);
	}, [isComplete]);

	const rounded = Math.round(animatedProgress);

	return (
		<div className="flex flex-col items-center justify-center">
			{/* Spinner */}
			<div
				className="w-12 h-12 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin"
				role="status"
				aria-label={message || "Loading"}
			/>

			{/* Text */}
			<div className="mt-6 text-center">
				<p className="text-emerald-700 font-medium">
					{isComplete ? "Ready" : "Loading"}
				</p>
				{message && (
					<p className="text-xs text-gray-500 mt-1">{message}</p>
				)}
				<p className="text-xs text-gray-400 mt-1">{rounded}%</p>
			</div>

			{/* Progress bar */}
			<div className="mt-4 w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
				<div
					className="h-full bg-emerald-600 rounded-full transition-all duration-300 ease-out"
					style={{ width: `${animatedProgress}%` }}
				/>
			</div>
		</div>
	);
};

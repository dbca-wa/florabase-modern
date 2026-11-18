import { useId, type SVGProps } from "react";

/*
 * Icons the original site drew from a Font Awesome Pro kit. They are built
 * from the free Font Awesome square, exclamation and question shapes so they
 * look the same without the kit.
 */

const SQUARE =
	"M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64z";
const EXCLAMATION =
	"M64 64c0-17.7-14.3-32-32-32S0 46.3 0 64V320c0 17.7 14.3 32 32 32s32-14.3 32-32V64zM32 480a40 40 0 1 0 0-80 40 40 0 1 0 0 80z";
const QUESTION =
	"M80 160c0-35.3 28.7-64 64-64h32c35.3 0 64 28.7 64 64v3.6c0 21.8-11.1 42.1-29.4 53.8l-42.2 27.1c-25.2 16.2-40.4 44.1-40.4 74V320c0 17.7 14.3 32 32 32s32-14.3 32-32v-1.4c0-8.2 4.2-15.8 11-20.2l42.2-27.1c36.6-23.6 58.8-64.1 58.8-107.7V160c0-70.7-57.3-128-128-128H144C73.3 32 16 89.3 16 160c0 17.7 14.3 32 32 32s32-14.3 32-32zm80 320a40 40 0 1 0 0-80 40 40 0 1 0 0 80z";

type IconProps = SVGProps<SVGSVGElement>;

/** A square with an exclamation mark, the square drawn at 40% opacity. */
export const SquareExclamationIcon = (props: IconProps) => (
	<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden {...props}>
		<path d={SQUARE} opacity={0.4} />
		<path d={EXCLAMATION} transform="translate(206 115) scale(0.55)" />
	</svg>
);

/** A solid square with a question mark cut out of it. */
export const SquareQuestionIcon = (props: IconProps) => {
	const maskId = useId();
	return (
		<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden {...props}>
			<mask id={maskId}>
				<path d={SQUARE} fill="white" />
				<path
					d={QUESTION}
					fill="black"
					transform="translate(128 128) scale(0.6)"
				/>
			</mask>
			<path d={SQUARE} mask={`url(#${maskId})`} />
		</svg>
	);
};

/** The outline of a square drawn as dashes, for "nothing to show" buttons. */
export const SquareDashedIcon = (props: IconProps) => (
	<svg viewBox="0 0 448 512" fill="none" aria-hidden {...props}>
		<rect
			x="40"
			y="72"
			width="368"
			height="368"
			rx="40"
			stroke="currentColor"
			strokeWidth="48"
			strokeDasharray="72 52"
		/>
	</svg>
);

/** A solid square with a conservation code, such as T or P1, cut out of it. */
export const SquareCodeIcon = ({
	code,
	...props
}: IconProps & { code: string }) => {
	const maskId = useId();
	return (
		<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden {...props}>
			<mask id={maskId}>
				<path d={SQUARE} fill="white" />
				<text
					x="224"
					y="340"
					fill="black"
					fontFamily="sans-serif"
					fontSize={code.length > 1 ? 200 : 260}
					fontWeight="700"
					textAnchor="middle"
				>
					{code}
				</text>
			</mask>
			<path d={SQUARE} mask={`url(#${maskId})`} />
		</svg>
	);
};

const INFO =
	"M48 80a48 48 0 1 1 96 0 48 48 0 1 1-96 0zM0 224c0-17.7 14.3-32 32-32H96c17.7 0 32 14.3 32 32V448h32c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H64V256H32c-17.7 0-32-14.3-32-32z";

/** A square with an "i", the square drawn at 40% opacity. */
export const SquareInfoIcon = (props: IconProps) => (
	<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden {...props}>
		<path d={SQUARE} opacity={0.4} />
		<path d={INFO} transform="translate(176 100) scale(0.5)" />
	</svg>
);

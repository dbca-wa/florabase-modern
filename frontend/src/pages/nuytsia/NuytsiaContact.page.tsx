import {
	NuytsiaHeading,
	NuytsiaLayout,
	SectionHeading,
} from "@/features/nuytsia";
import { staffProfileUrl } from "@/features/keys/utils/key-links";
const COMMITTEE = [
	{ id: 1142, name: "Kelly Shepherd", role: "Managing Editor" },
	{ id: 641, name: "John Huisman", role: "Copy Editor" },
	{ id: 184, name: "Benjamin Anderson" },
	{ id: 860, name: "Terry Macfarlane" },
	{ id: 1041, name: "Juliet Wege" },
];
/** How to reach the journal and who sits on its editorial committee. */
const NuytsiaContactPage = () => (
	<NuytsiaLayout page="contact">
		<NuytsiaHeading>Contact</NuytsiaHeading>
		<SectionHeading className="mt-0">
			Enquiries and electronic submissions
		</SectionHeading>
		<p>Contributions and enquiries should be addressed to:</p>
		<p>
			Email: <a href="mailto:nuytsia@dbca.wa.gov.au">nuytsia@dbca.wa.gov.au</a>
			<br /> Telephone: +61 8 9219 8000
		</p>
		<SectionHeading id="committee" className="mb-4">
			Nuytsia Editorial Committee
		</SectionHeading>
		<ul className="mb-4 list-disc pl-8">
			{COMMITTEE.map((member) => (
				<li key={member.id}>
					<a href={staffProfileUrl(member.id)}>{member.name}</a>
					{member.role && ` (${member.role})`}
				</li>
			))}
		</ul>
	</NuytsiaLayout>
);
export default NuytsiaContactPage;

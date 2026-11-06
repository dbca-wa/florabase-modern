/** The note on how conservation status carries over to replaced names. */
export const RareStatusNote = () => (
	<div className="flex min-w-0 flex-col rounded-fb-lg border border-black/[0.176] bg-white break-words text-fb-body">
		<div className="rounded-t-[calc(0.2rem-1px)] border-b border-black/[0.176] bg-[rgba(33,37,41,0.03)] px-4 py-2">
			Note
		</div>
		<div className="p-4">
			<p className="mb-0">
				A taxon name that is no longer current will retain its ‘Threatened’,
				‘Extinct’, or ‘Extinct in the Wild’ status until a new name has been
				published in a{" "}
				<a href="https://www.dbca.wa.gov.au/management/threatened-species-and-communities/nominations-listing">
					Biodiversity Conservation Order
				</a>
				.
			</p>
		</div>
	</div>
);

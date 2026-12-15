/** "There were 3 matches for your search term", worded for the counts. */
export const searchPrelude = (matches: number, q: string): string => {
	const terms = q.trim().split(/\s+/).filter(Boolean).length;
	const one = matches === 1;
	return `There ${one ? "was" : "were"} ${matches} ${one ? "match" : "matches"} for your search ${terms === 1 ? "term" : "terms"}`;
};

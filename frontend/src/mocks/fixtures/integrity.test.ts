import { describe, expect, it } from "vitest";
import type { Name } from "@/shared/types";
import {
	curatedKeys,
	descriptions,
	distributions,
	inFocusPosts,
	keys,
	mockUsers,
	names,
	nuytsiaArticles,
	nuytsiaAuthors,
	nuytsiaIssues,
	nuytsiaVolumes,
	photos,
	siteNotices,
	specimenRecords,
	weedNotes,
	xrefRows,
} from ".";

const KINGDOM_RANK_ID = 10;

/** Names whose parent chain breaks, loops or stops short of a kingdom. */
const brokenChains = (items: Name[]): number[] => {
	const byId = new Map(items.map((name) => [name.id, name]));
	return items
		.filter((name) => {
			const seen = new Set<number>();
			let current: Name | undefined = name;
			while (current && current.rank_id !== KINGDOM_RANK_ID) {
				if (seen.has(current.id)) return true;
				seen.add(current.id);
				current = current.parent_id ? byId.get(current.parent_id) : undefined;
			}
			return !current;
		})
		.map((name) => name.id);
};

const duplicates = (ids: number[]): number[] =>
	ids.filter((id, index) => ids.indexOf(id) !== index);

const nameIds = new Set(names.map((name) => name.id));

describe("fixture integrity", () => {
	describe("name hierarchy", () => {
		it("reaches a kingdom from every name without cycles", () => {
			expect(brokenChains(names)).toEqual([]);
		});

		it("detects a missing parent", () => {
			const broken = names.map((name) =>
				name.id === 22735 ? { ...name, parent_id: 999999999 } : name
			);
			expect(brokenChains(broken)).toContain(22735);
		});

		it("detects a cycle", () => {
			const broken = names.map((name) =>
				name.id === 22735 ? { ...name, parent_id: 85 } : name
			);
			const found = brokenChains(broken);
			expect(found).toContain(22735);
			expect(found).toContain(85);
		});

		it("detects a chain that stops below a kingdom", () => {
			const broken = names.map((name) =>
				name.id === 22735 ? { ...name, parent_id: null } : name
			);
			expect(brokenChains(broken)).toContain(85);
		});
	});

	describe("references", () => {
		it("points every photo, description, key, note and distribution at a name", () => {
			const owners = [
				...photos.map((p) => p.name_id),
				...descriptions.map((d) => d.name_id),
				...keys.map((k) => k.name_id),
				...weedNotes.map((n) => n.name_id),
				...distributions.map((d) => d.name_id),
				...specimenRecords.map((s) => s.name_id),
			];
			expect(owners.filter((id) => id !== null && !nameIds.has(id))).toEqual(
				[]
			);
		});

		it("points every cross-reference at names in the sample", () => {
			const referenced = xrefRows.flatMap((x) =>
				x.new_name_id ? [x.old_name_id, x.new_name_id] : [x.old_name_id]
			);
			expect(referenced.filter((id) => !nameIds.has(id))).toEqual([]);
		});

		it("points every Nuytsia article at an issue and volume", () => {
			const issueIds = new Set(nuytsiaIssues.map((i) => i.id));
			const volumeIds = new Set(nuytsiaVolumes.map((v) => v.id));
			expect(nuytsiaArticles.filter((a) => !issueIds.has(a.issue_id))).toEqual(
				[]
			);
			expect(nuytsiaIssues.filter((i) => !volumeIds.has(i.volume_id))).toEqual(
				[]
			);
		});

		it("lists every author an article names", () => {
			const authorIds = new Set(nuytsiaAuthors.map((a) => a.id));
			const missing = nuytsiaArticles.flatMap((a) =>
				a.author_ids.filter((id) => !authorIds.has(id))
			);
			expect(missing).toEqual([]);
		});
	});

	describe("identifiers", () => {
		it("keeps ids unique within each fixture", () => {
			expect(duplicates(names.map((n) => n.id))).toEqual([]);
			expect(duplicates(specimenRecords.map((s) => s.id))).toEqual([]);
			expect(duplicates(nuytsiaVolumes.map((v) => v.id))).toEqual([]);
			expect(duplicates(nuytsiaIssues.map((i) => i.id))).toEqual([]);
			expect(duplicates(nuytsiaArticles.map((a) => a.id))).toEqual([]);
			expect(duplicates(nuytsiaAuthors.map((a) => a.id))).toEqual([]);
			expect(duplicates(photos.map((p) => p.id))).toEqual([]);
			expect(duplicates(keys.map((k) => k.id))).toEqual([]);
			expect(duplicates(mockUsers.map((u) => u.id))).toEqual([]);
		});
	});

	describe("account audit fields", () => {
		it("covers accounts added by an administrator and without a security question", () => {
			expect(mockUsers.some((u) => u.added_by && u.added_on)).toBe(true);
			expect(mockUsers.some((u) => u.updated_by && u.updated_on)).toBe(true);
			expect(mockUsers.some((u) => !u.has_security_question)).toBe(true);
			expect(mockUsers.some((u) => u.has_security_question)).toBe(true);
		});
	});
	describe("personal data", () => {
		const EMAIL = /[\w.+-]+@([\w-]+\.)+[a-z]{2,}/gi;
		const PHONE = /(\+61|\(0\d\)|\b0[2-478])[\s-]?\d{4}[\s-]?\d{4}\b/g;
		const SAFE_DOMAIN = /@(example\.(org|com))$/i;
		const sources: Record<string, unknown> = {
			curatedKeys,
			descriptions,
			inFocusPosts,
			mockUsers,
			nuytsiaArticles,
			nuytsiaAuthors,
			photos,
			siteNotices,
			specimenRecords,
			weedNotes,
		};

		it.each(Object.keys(sources))(
			"has no real contact details in %s",
			(key) => {
				const text = JSON.stringify(sources[key]);
				const emails = (text.match(EMAIL) ?? []).filter(
					(address) => !SAFE_DOMAIN.test(address)
				);
				expect(emails).toEqual([]);
				expect(text.match(PHONE) ?? []).toEqual([]);
			}
		);
	});
});

# Florabase API contract

This document describes the HTTP API the Florabase frontend calls. It is written from the endpoint constants (`frontend/src/shared/services/api/endpoints.ts`), the typed shapes (`frontend/src/shared/types`) and the mock handlers (`frontend/src/mocks/handlers`). The mock handlers are the executable reference: where this document and a handler disagree, fix the document.

## Conventions

- **Base URL.** Every path below is relative to `/api/v1`. In development the frontend calls `VITE_DEV_BACKEND_API_URL` (default `http://127.0.0.1:8000/api/v1`). In production it calls `{origin}/api/v1`.
- **URLs have no trailing slash.** Do not redirect `/names/1/` to `/names/1`; an unknown path is a 404.
- **Format.** Requests and responses are JSON (`Content-Type: application/json`). Field names are `snake_case`, except the form payloads listed under "Form submissions", which keep the camelCase names the original forms used.
- **Identifiers.** Names, specimens, users and Nuytsia records use integer `id`. In Focus posts use a string `id`. Serialisers expose `id`, never `pk`.
- **Dates.** Calendar dates are `YYYY-MM-DD`. Timestamps are ISO 8601 with an offset.
- **HTML fields.** Fields documented as "may contain HTML" are sanitised by the frontend before display, but the backend should still only emit inline markup (`<i>`, `<em>`, `<strong>`, `<a>`, `<sup>`, `<sub>`) for titles and short text.

## Pagination

List endpoints marked "paged" accept `page` (from 1, default 1) and `page_size` (default 20) and return:

```json
{ "count": 135, "page": 1, "page_size": 20, "results": [] }
```

`count` is the total across all pages. A `page` beyond the last page returns `404` with `{"detail": "Invalid page."}`. Page 1 of an empty result is valid and returns `results: []`.

## Errors

| Status | Body | When |
| --- | --- | --- |
| 400 | `{"field": ["message"]}` | Validation failure. Keys are the payload field names; a failure not tied to a field uses `non_field_errors`. |
| 400 | `{"detail": "message"}` | A malformed request, such as a bad `letter` parameter. |
| 401 | `{"detail": "Authentication credentials were not provided."}` | No signed-in account. |
| 403 | `{"detail": "You do not have permission to perform this action."}` | Signed in without a sufficient role. |
| 404 | `{"detail": "<Thing> not found."}` | Unknown record or route. |

Field messages are shown to the visitor as written, so they must read as sentences. The frontend validates with the original form rules first, so the backend must apply the same rules and return the same wording for the messages listed under "Validation messages".

## Authentication and roles

Authentication is a server-side session held in a cookie; the frontend sends credentials on every request (`withCredentials`). A bearer token is also sent when one is stored, so the backend may accept either. `GET /auth/me` is the session probe: it returns `401` for an anonymous visitor, and the frontend treats that as "signed out" rather than as an error.

Roles, lowest to highest privilege:

| Role | Meaning |
| --- | --- |
| `guest` | Anonymous visitor. Never returned in `roles`. |
| `user` | Standard account. Can manage their own account. |
| `potm_editor`, `potm_viewer` | Plant of the Month roles. Carried on the account; no endpoint here depends on them. |
| `specimen_basic` | Basic specimen access. Can search specimens; locality and coordinates are withheld for taxa with a conservation code. |
| `specimen` | Full specimen access. Sees every locality and precise coordinates. |
| `manager` | Administration pages: users, pending registrations, renewals. |
| `admin` | Everything a manager can do, plus the developer documentation link. |

An account holds a list of roles (for example `["user", "specimen"]`). An endpoint allows a request when the account holds any of the listed roles.

## Endpoints

"Used" means the frontend calls the endpoint today. Endpoints marked "Reserved" are defined in `endpoints.ts` so the URL surface is complete, but no page calls them and the mock does not implement them; the backend may leave them until a page needs them.

### Authentication

| Method and path | Access | Request | Response |
| --- | --- | --- | --- |
| `GET /auth/me` | Public | None | `200` `AccountUser`, or `401` when anonymous. |
| `POST /auth/login` | Public | `{username, password}` | `200` `AccountUser` and a session cookie. `401` `{"detail": "Invalid username or password"}` for a bad pair. |
| `POST /auth/logout` | Signed in | None | `204`. Ends the session. |
| `POST /auth/sign-up` | Public | `SignUpRequest` (see "Form submissions") | `201` `{"detail": "Confirmation email sent"}`. `400` field errors; an address or username already held returns `{"emailAddress": ["This email address is unavailable."]}`. Sends the confirmation email. |
| `POST /auth/sign-up/confirm` | Public | `{token}` | `200` `{detail, wants_specimen_access}`. `404` when the token is unknown or has timed out. `wants_specimen_access` is true when the person asked for specimen access, so the frontend can show the follow-up notice. |
| `POST /auth/reset-password` | Public | Not specified | Reserved. |

`AccountUser`:

```json
{
  "id": 1, "username": "string", "email": "string",
  "first_name": "string|null", "last_name": "string|null",
  "roles": ["user", "specimen"],
  "subscription": {"is_active": true, "expires_at": "YYYY-MM-DD|null"},
  "is_enabled": true, "is_group": false, "group_name": "string|null",
  "requested_role": "specimen|specimen_basic|user|null",
  "signed_up_on": "timestamp|null", "last_seen_on": "timestamp|null",
  "role_reviewed_on": "timestamp|null",
  "telephone": "string|null",
  "has_security_question": true,
  "added_by": "full name|null", "added_on": "timestamp|null",
  "updated_by": "full name|null", "updated_on": "timestamp|null",
  "address": {"street1": "", "street2": "", "suburb": "", "state": "", "postal_code": "", "country": ""},
  "emails": [{"id": 1, "email_address": "", "is_primary": true, "confirmed_on": "timestamp|null"}],
  "renew_on": "YYYY-MM-DD|null", "renew_amount": 0
}
```

`email` is the primary address. `group_name` replaces the surname for group accounts. `address` may be null. `has_security_question` says only whether a question and answer are recorded; the question and answer are never returned. `added_by` and `updated_by` are the full names of the administrators who created and last changed the account, null for accounts that signed themselves up or have not been changed. The admin user detail shows them as "Added By" and "Updated By" rows. `has_security_question` says only whether a question and answer are recorded; the question and answer are never returned. `added_by` and `updated_by` are the full names of the administrators who created and last changed the account, null for accounts that signed themselves up or have not been changed. The admin user detail shows them as "Added By" and "Updated By" rows.

### Account

All account endpoints need one of `user`, `specimen_basic` or `specimen`.

| Method and path | Request | Response |
| --- | --- | --- |
| `GET /account` | None | `200` `AccountUser` for the session. |
| `DELETE /account` | None | `204`. Deletes the signed-in account. |
| `POST /account/email` | `{password, newEmailAddress, newEmailAddressConfirmation}` | `201` `{detail}`; sends a confirmation link to the new address. `400` `{newEmailAddress: [...]}` when the address is taken ("This email address is unavailable.") or already on this account ("You have already associated this address with your account."). |
| `POST /account/password` | `{oldPassword, newPassword, newPasswordConfirmation}` | `200` `{"detail": "Password successfully changed"}`. `400` field errors, including a wrong `oldPassword`. |
| `PATCH /account` | Not specified | Reserved. |
| `GET /account/email/confirm/{token}` | None | Reserved. |

### Names

`Name` is the central record:

```json
{
  "id": 1, "full_name": "string", "rank": "family|genus|species|infraspecies|...",
  "rank_id": 220, "rank_name": "Species",
  "family": "string|null", "family_id": 1, "genus": "string|null",
  "species": "string|null", "infraspecies": "string|null",
  "name1": "string|null", "name2": "string|null",
  "rank3": "string|null", "name3": "string|null",
  "rank4": "string|null", "name4": "string|null",
  "author": "string|null", "vernacular_name": "string|null",
  "informal": "string|null", "reference": "string|null", "published_year": 1870,
  "is_current": true, "is_naturalised": false, "naturalised_status": "A|N|U|M|null",
  "conservation_code": "T|P1|P2|P3|P4|X|null", "epbc_code": "string|null", "iucn_code": "string|null",
  "supra_code": "DICOT|MONOCOT|FERN|...|null", "parent_id": 1,
  "has_key": false, "has_map": true, "has_photo": false
}
```

`name1` to `name4` and `rank3`/`rank4` are the census parts of the name (genus, species, infraspecific rank and epithet, and a second rank and epithet). The frontend builds the italicised display name from them, so they must be present even where `full_name` is.

| Method and path | Access | Response |
| --- | --- | --- |
| `GET /names/search` | Public | Paged `Name` with `parents`. See "Name search". |
| `GET /names/current` | Public | Paged `Name`, current names only, in census order. |
| `GET /names/family-letters` | Public | `string[]`: the letters to show in the family browse navigation. The mock returns A to Z. |
| `GET /names/families?letter=a` | Public | `Name[]`: family-rank names (`rank_id` 140) whose family starts with the letter, in census order. `400` `{detail}` unless `letter` is one letter. |
| `GET /names/conservation-codes` | Public | `CodeOption[]`. |
| `GET /names/supra-codes` | Public | `CodeOption[]`. |
| `GET /names/areas` | Public | `CodeOption[]` for the advanced search area picker, sorted by label. `code` is `{layer}_{area}` (for example `IBRA_AVW`); `group` is the layer (`IBRA`, `IBRA_SUB`, `IMCRA`, `LGA`, or `BEARD`). |
| `GET /names/{id}` | Public | `Name`. |
| `GET /names/{id}/profile` | Public | `TaxonProfile`. |
| `GET /names/{id}/children` | Public | `{name, children}`: the names directly beneath, in census order. |
| `GET /names/{id}/currency` | Public | `{name, comments, cross_references}`. |
| `GET /names/{id}/photos` | Public | `{name, photos}`. |
| `GET /names/{id}/keys` | Public | `{name, keys}`. `404` when the name has no keys. |

`CodeOption` is `{code, label, group?}`. Conservation options are `*` (any), `T`, `X`, `1`, `2`, `3`, `4`. Supra options are `ALGA`, `DICOT`, `FERN`, `FUNGUS`, `GYMNO`, `LICHEN`, `LIVERWORT`, `MONOCOT`, `MOSS`, `SLIMEMOULD`.

`TaxonProfile`:

```json
{
  "name": "Name", "description": "Description|null",
  "distribution": "Distribution[]", "specimen_count": 0,
  "breadcrumbs": "Name[] (highest rank first)", "photos": "ProfilePhoto[]",
  "keys": "ProfileKey[]", "cross_references": "XRef[]", "weed_note": "HTML string|null",
  "weed_note_compiler": "string|null", "weed_note_modified_on": "YYYY-MM-DD|null"
}
```

`Description`: `name_id`, `perennation`, `life_form`, `comments`, `phenology_full`, `references` (may contain HTML), `habit`, `habitat`, `height`, `flower_colour`, `phenology`, `soil_type`, `body`, `updated_by`, `updated_on`, `compiler`, `modified_on`. Each is a string or null. `updated_by` and `updated_on` credit who last compiled the short description. `compiler` and `modified_on` (ISO date) credit the scientific description (`body`) and are shown in its footer. `weed_note_compiler` and `weed_note_modified_on` do the same for the management note and are null when `weed_note` is null.

`breadcrumbs` holds every ancestor from kingdom down to the name's parent (kingdom, division, class, order, family, genus and any species above an infraspecific name), in census tree order, excluding the name itself.
`Distribution`: `{name_id, area_code, area_name, layer_code, entry_count}`.
`layer_code` is `IBRA`, `IBRA_SUB`, `IMCRA` or `LGA`. For `LGA` rows `area_code` is the census label (for example `ALBANY, CITY OF`) and `area_name` the short name (`ALBANY`).

`XRef`: `{id, xref_type, comments, old_name: Name, new_name: Name|null}`. Types are `ISY`, `TSY`, `NSY`, `OGV`, `CON`, `ERR`, `MIS`, `EXC`, `FOR`. A profile and a currency response list every cross-reference where the name is either the old or the new name.

`ProfilePhoto`: `{id, name_id, title, url, credit}`. `ProfileKey`: `{id, name_id, project_code, title, filename, compiler}`.

Reserved: `GET /names/{id}/description` and `GET /names/{id}/distribution`. Both are already inside `/profile`.

### Name search

`GET /names/search` serves both the quick search in the page header and the advanced search form. The response is a paged `Name` list plus `parents`: the ancestors with a `rank_id` from 140 (family) to 180 (genus) of the names on the current page, in tree order. The frontend uses `parents` to print the family and genus headings above each group of results.

Results are in census order: family (or `name1` where there is no family), then `name1`, `name2`, `name3`, `name4`, `rank3`, `rank4` and `author`. Nulls sort first and comparison is case-insensitive in the `en-AU` locale.

**Quick search.** `q` (or `search`) takes whitespace-separated terms. Every term must match at least one of: name id, family, `name1`, `name2`, `rank3`, `name3`, `rank4`, `name4`, author, vernacular name.

**Advanced search.** Without `q`, each supplied parameter narrows the result. Free-text parameters follow the same matching rules as quick search but apply to one field (or the fields shown):

| Parameter | Field |
| --- | --- |
| `family`, `genus`, `species`, `author`, `informal`, `reference`, `vernacular` | The matching name field (`genus` is `name1`, `species` is `name2`). |
| `infraspecies` | `name3` or `name4`. |
| `name_id` | Exact integer match on the id. |
| `habit`, `habitat`, `soil_type`, `flower_colour` | The taxon's description. |
| `phenology` | Month number 1 to 12; matches names whose `phenology_full` contains the month name. |
| `conservation_code` | `*` or `any` for every name with a code; otherwise the census code `1` to `4`, `T` or `X`. The API shows priorities as `P1` to `P4` on `Name` but searches with the census digit. |
| `is_current` | `yes` or `no`. |
| `origin` | Comma-separated naturalised status codes (`A`, `N`, `U`, `M`). |
| `photo_exists` | `yes` or `no`. |
| `supra_code` | One code from `/names/supra-codes`; `ANGIO` means `DICOT` or `MONOCOT`. |
| `features` | Comma-separated area codes (`{layer}_{area}`). `op=union` (the default) keeps taxa occurring in any listed area; `op=intersection` keeps taxa occurring in all of them. |

**Matching rules.** These reproduce the original site and the frontend relies on them.

1. Input is split on whitespace. Every term must match (AND across terms).
2. `*`, `.*` and runs of `%` all mean "any run of characters". A term that is only wildcards is ignored.
3. A term made of letters, digits, `%`, `_` and `-` matches whole words, case-insensitively, with `%` as the wildcard. `acac` does not match `Acacia`; `acac*` does.
4. A term containing any other punctuation matches anywhere in the value, with `_` as a single-character wildcard.
5. A numeric column (the name id) matches only an all-digit term and only exactly.

**Business rules shown to visitors.**

- A name is **current** when `is_current` is true; otherwise it is a synonym or old name and links to its current name through `cross_references`.
- **Naturalised status** `A` (alien), `N` (native), `U` (uncertain), `M` (mixed). `is_naturalised` is true for `A`.
- **Conservation codes.** `T` Threatened, `X` Presumed Extinct, `P1` to `P4` Priority One to Four. A null code means no listing.

### Specimens

Specimen endpoints need `specimen` or `specimen_basic`. Anonymous requests return `401`; other accounts return `403`.

| Method and path | Response |
| --- | --- |
| `GET /specimens/search` | Paged `Specimen`. Parameters: `genus`, `species`, `infraspecies`, `collector`, `collector_number`, `specimen_id`, `locality`, `state`, `acquired_from`, `duplicates_to`, `name_id`. Same term matching as name search. Ordered by `name1`, `name2`, `name4` (or `name3`), then `gathering_date` newest first. |
| `GET /specimens/{id}` | `Specimen`. |
| `GET /names/{id}/specimens` | Paged `Specimen` identified as that name. |

`Specimen` fields: `id`, `name_id`, `name`, `collector`, `collector_number`, `gathering_date`, `gathering_date_end`, `text_gathering_date`, `locality`, `near_named_place`, `state`, `country_name`, `latitude`, `longitude`, `datum`, `sensitivity` (`public` or `restricted`), `type_status`, `project_code`, `record_basis`, `higher_taxon`, `vegetation`, `biotope_text`, `frequency`, `notes`, `conservation_code`, `is_alien`, `identifier`, `identifier_role` (`det.`, `conf.`, `cit.`, `upg.` or `tss.`), `identification_date`, `acquired_from`, `duplicates_distributed_to`, `can_see_detailed_locality`.

**Locality obfuscation by role.** A viewer with `specimen` sees every record in full. A viewer with only `specimen_basic` sees full detail for taxa whose `conservation_code` is null. For taxa with a code, the response sets `locality`, `latitude`, `longitude` and `datum` to null and `can_see_detailed_locality` to false; `near_named_place` still carries the nearest named place. The backend must withhold these values in the payload, not rely on the frontend to hide them.

### Maps

Map data is public, but coordinates are obfuscated unless the viewer holds `specimen`.

| Method and path | Response |
| --- | --- |
| `GET /names/{id}/map/polygons` | `MapPoint[]`: `{lat, lng, count}`, one entry per distinct location, for the name and every name beneath it. Coordinates are rounded (obfuscated) unless the viewer has `specimen`. |
| `GET /names/{id}/map/features` | GeoJSON `FeatureCollection` of points, `properties.id` is the zero-padded eight-digit specimen id and `geometry.coordinates` is `[longitude, latitude]`. Same obfuscation rule. |
| `GET /map/regions/{layer}` | `layer` is `IBRA` or `IMCRA` (case-insensitive); any other value is a 404. GeoJSON `FeatureCollection` of the areas that intersect the state boundary, simplified to about 0.02 degrees with coordinates rounded to three places. Each feature has `properties` `{layer, code, name}` and a `Polygon` or `MultiPolygon` geometry in `[longitude, latitude]` order. Public, identical for every viewer and cacheable. The outlines are drawn beneath the specimen layer on taxon maps and the maps help page. |

Records without coordinates are omitted. Reserved: `GET /names/{id}/distribution` (the distribution list is returned inside `/profile`).

### Identification keys

| Method and path | Response |
| --- | --- |
| `GET /keys` | `CuratedKeyList`: `{keys, wagenera_families}`. |
| `GET /keys/taxon/{taxon}` | `KeyListItem[]`: `{id, title, taxon, description?, category?}` for a taxon name or id. |
| `GET /keys/wa-genera` | `{id, title, leads: [{id, text}]}`. |
| `GET /keys/wagenera/references` | Reserved. |

`keys` entries are `{id, title (may contain HTML), abstract (string[], each may contain HTML), authors (HTML|null), type ("lucid"|"delta"|null), start_links: [{url, text}], wide}`. `wide` makes the card span the full row. `wagenera_families` is `[{id, name}]`, ordered by name, for the families that have a WAGenera key.

### Nuytsia

`Volume`: `{id, number, year, title, published_date, is_completed, is_special, doi, cover_url, pdf_url}`.
`cover_url` is the volume cover image and `pdf_url` the whole volume as one PDF; both are null when the volume has none (the original site has covers from volume 23 and one volume PDF). Both are media paths resolved against the media base URL.
`Issue`: `{id, volume_id, volume, number, part, pages, published_date, doi}`. `part` is a label such as `2` or `1&2`, or null for a volume without parts.
`Article`: `{id, issue_id, volume, part, title, title_html, authors, author_ids, author_orcids, page_start, page_end, article_type, abstract, published_date, doi, bhl_url, file_size, pdf_url, name_ids, received_date, accepted_date, corrigendum_id, corrigendum_reference_id}`. `corrigendum_id` is the corrigendum that amends the article; `corrigendum_reference_id` is the article a corrigendum amends. `author_orcids` holds one ORCID iD URL (or null) per entry of `authors`, in the same order; a linked icon follows the author name in references.
`Author`: `{id, name, article_count}`.

| Method and path | Response |
| --- | --- |
| `GET /nuytsia` | `{current_issue: Issue|null, volumes: Volume[]}`, volumes newest first. |
| `GET /nuytsia/current` | The current `Issue`, or `404`. The current issue is the latest one with a `published_date` on or before today. |
| `GET /nuytsia/issues` | Paged `Issue`, newest first (by date, then volume, then number). |
| `GET /nuytsia/issues/{id}` | `{issue, volume, articles}`. |
| `GET /nuytsia/volumes` | `Volume[]`, newest first. |
| `GET /nuytsia/volumes/{id}` | `{volume, issues: [{issue, volume, articles}]}`, issues oldest first. `404` when the volume has no issues. |
| `GET /nuytsia/articles/{id}` | `{article, issue, volume}`. |
| `GET /nuytsia/authors` | `Author[]` ordered by name: `{id, name, article_count, orcid}` where `orcid` is an ORCID iD URL or null. |
| `GET /nuytsia/search` | Paged `Article`, ordered by volume then id. Parameters: `search` (title or abstract), `title`, `abstract`, `author` (any author), `volume` (number), `part` (`1-2` is matched as `1&2`), `year` (prefix of `published_date`), `type` (`article_type`). Same term matching as name search. |
| `GET /nuytsia/resources` | Reserved. |

### In Focus

`InFocusPost`: `{id (string), title, subtitle, excerpt, html, feature_image, published_at, updated_at, tags: [{slug, name}]}`. Titles, subtitles and excerpts may contain HTML. `html` is the full body and is null in list responses. `feature_image` is an absolute URL.

| Method and path | Response |
| --- | --- |
| `GET /in-focus` | Paged `InFocusPost`, newest first, `html` null. Optional `tag` (slug). |
| `GET /in-focus/tags` | `[{slug, name, description, count}]`. `description` is the label shown in the tag list and `count` the number of posts. |
| `GET /in-focus/{id}` | `InFocusPost` with `html`. `404` `{"detail": "Post not found"}`. |

### Statistics

| Method and path | Response |
| --- | --- |
| `GET /statistics` | `{total_names, current_names, families, genera, species, naturalised, conservation_taxa}`. |
| `GET /statistics/years` | `number[]` of the years with published tables, oldest first. |
| `GET /statistics/{year}` | `{year, types, categories, data}`. `types` is `[{id, name, description, order}]`, `categories` is `[{id, name, code, order}]` (`code` is the short column heading) and `data` is `[{id, entries: [{cid, value}]}]`, one row per type. `value` is null where no count was calculated. `404` for an unpublished year. |

### Projects

| Method and path | Response |
| --- | --- |
| `GET /projects` | `Project[]`: `{slug, title, subtitle?, description?, body?}`. The list needs only `slug` and `title`. |
| `GET /projects/{slug}` | `Project`. |

### Site notices

`GET /site/notices` returns `SiteNotice[]`: `{title, content, start, end}`, in configured order. The backend decides which notices are in effect, so the frontend shows whatever it receives. A notice is shown from 12 hours before `start` (as a warning) until 2 hours after `end`; a notice with a null `end` is shown from its warning period onward.

### Site metrics

`GET /site/metrics` returns `{specimen_count, census_count}`. The specimen count is the number of herbarium specimen records. The census count is the number of plant and fungus names at species rank and below, including lichens, bryophytes and algae. The search introductions quote both.

### Help and feedback

Each of these validates the payload, sends an email and acknowledges with `{detail}`.

| Method and path | Request | Response |
| --- | --- | --- |
| `POST /help/fix-name` | `FixNamePayload` plus `name_id` | `201` `{detail}`. `404` for an unknown `name_id`. |
| `POST /help/mail` | `{id, realName, email, message}` | `201` `{detail}`. `id` is the topic: `catalogue`, `copyright`, `error`, `feedback` or `interactive-keys`. An unknown topic is `404`. |
| `POST /help/forgotten` | `{username, emailAddress, street1, securityQuestion, securityAnswer}` | `200` `{detail, timeout_minutes, expires_at}`. `404` when no account matches. Sends the reset email; `expires_at` is when the link stops working. |
| `POST /help/forgotten/reset` | `{hash, password, passwordConfirmation}` | `200` `{"detail": "Password reset"}`. `404` when `hash` is unknown or expired. |
| `POST /help/contact` | Not specified | Reserved. |

### Administration

All administration endpoints need `manager` or `admin`.

| Method and path | Response |
| --- | --- |
| `GET /admin/users` | Paged `AccountUser`, ordered by surname (group name for groups) then given name. Optional `letter` filters by first letter of that sort name, case-insensitively. |
| `GET /admin/users/letters` | `string[]`: the first letters present, sorted. |
| `GET /admin/users/search?q=` | Paged `AccountUser`. Every term must appear in at least one of username, given name, surname, group name, telephone, suburb, state, postal code, country or any email address. |
| `GET /admin/users/{id}` | `AccountUser`. |
| `DELETE /admin/users/{id}` | `204`. |
| `POST /admin/users/{id}/toggle-disabled` | `AccountUser` with `is_enabled` flipped. |
| `GET /admin/pending-registrations` | Paged `AccountUser` for accounts that asked for specimen access (`requested_role` of `specimen` or `specimen_basic`), have `role_reviewed_on` null and have at least one confirmed email. |
| `POST /admin/pending-registrations/{id}` | Body `{task}`; returns the updated `AccountUser`. |
| `GET /admin/renewals` | Paged `AccountUser` for enabled accounts with a `renew_on` and a `renew_amount` where `renew_on` falls within the next month, soonest first. |
| `POST /admin/renewals/{id}/{action}` | `action` is `send-notice`, `renew` or `cancel`. Returns the updated `AccountUser`. |

Pending-registration `task` values: `full-with-fee`, `full-free`, `basic-with-fee`, `basic-free`, `not-accepted-datafile`, `not-accepted`. The `full-*` tasks grant `["user", "specimen"]`, the `basic-*` tasks grant `["user", "specimen_basic"]`, and every task sets `role_reviewed_on`.

Renewal actions: `renew` moves `renew_on` forward one year; `cancel` clears `renew_on` and `renew_amount` and removes the `specimen` role; `send-notice` emails the holder and changes nothing else.

## Form submissions

Form payloads keep the field names and validation wording of the original forms, so they are camelCase. Fields are trimmed strings; an optional field is sent as `""` when empty.

`SignUpRequest`: `username` (4 to 64), `password`, `passwordConfirmation`, `requestedRole` (`specimen` or `user`), `isGroup` (`yes` or `no`), `givenName` (up to 64), `surname` (up to 128), `companyOrGroupName` (up to 128), `emailAddress` (4 to 128), `telephone` (1 to 32), `street1` (1 to 128), `street2`, `suburb` (1 to 64), `state` (1 to 8), `postalCode` (1 to 8), `country` (1 to 128), `securityQuestion` and `securityAnswer` (10 to 1024 each). Personal accounts need `givenName` and `surname`; group accounts need `companyOrGroupName`.

`FixNamePayload`: `name_id`, `realName` (8 to 128), `email`, `action` (`new` or `change`), `reason` (one of the reasons in the form), `newNameId` (1 to 100000 when given), `newNaturalised` (`yes` or `no`), `newFamilyOrGenus`, `newSpecies`, `newInfraspecificRank` (`cv`, `subforma`, `subsp`, `subvar`, `var`), `newInfraspecies`, `newAuthor`, `additionalInformation`.

### Validation messages

The frontend shows the backend's field messages unchanged, and the mock returns these. The backend should return the same wording.

| Rule | Message |
| --- | --- |
| Required field empty | Please provide a value for this field. |
| Length out of range | You must provide a value between {min} and {max} characters long. |
| Invalid email address | This value does not seem to be a valid email address. |
| Unexpected characters | This value may only contain letters, numbers and basic punctuation. |
| Password confirmation differs | The confirmation password must match the password. |
| Email confirmation differs | The confirmation email address must match your chosen email address. |
| Personal account without names | Your given name must be provided for personal accounts. / Your surname must be provided for personal accounts. |
| Group account without a name | Your company or group name must be provided for group accounts. |

New passwords must be 8 to 255 characters and include the character classes the original form required; the message begins "at least 1" followed by the missing class. An existing password being changed (`oldPassword`) has no length limit so that very old passwords still work.

## Behaviour the frontend assumes

- Anonymous visitors can use names, maps, keys, Nuytsia, In Focus, statistics, projects, site notices and help. Specimens need a specimen role and account pages need a signed-in account.
- Every list that can be empty returns `results: []`, never a `404`, for page 1.
- Unknown ids return `404` with `{"detail": "<Thing> not found."}`, and the frontend shows its 404 page.
- A `401` on any call other than `GET /auth/me` clears the session in the frontend and sends the visitor to the sign in page.
- Mutations return the updated record where the table above says so, so the frontend can refresh without a second request.

## Not covered by this contract

- The `/signout` address in the menu is a frontend route. It calls `POST /auth/logout` and then shows the home page.
- The admin menu links to `/docs` (Developer Documentation). The original served generated documentation of its own PHP controllers there. The modern frontend has no such page, so the link currently shows the 404 page. This document replaces it for the backend.

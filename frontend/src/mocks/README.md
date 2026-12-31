# Mock API

An in-browser Mock Service Worker (MSW) layer that serves the API contract in
`docs/api-contract.md`. It is enabled with `VITE_USE_MOCK=true` and is also the
server for the test suite. Response types come from
`src/shared/types/contract.types.ts`.

## Layout

| Path                      | Purpose                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `fixtures/`               | Curated sample data as TypeScript. Import from `fixtures/index.ts`.                               |
| `handlers/`               | One file per area of the API. `handlers/index.ts` registers them.                                 |
| `helpers.ts`              | Pagination (`{count, page, page_size, results}`, 20 per page), `{detail}` errors and role checks. |
| `search.ts`               | The legacy search semantics: token matching, wildcards and sort order.                            |
| `browser.ts`, `server.ts` | Worker setup for the browser and for vitest.                                                      |
| `mocks.test.ts`           | Contract-level tests through `apiClient`.                                                         |

## Fixtures

| File                                       | Holds                                                                                                           | Served by                                    |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `names.ts`                                 | Census names: kingdom to order ancestors, 27 families, their genera and a selection of species                  | `names.handlers.ts`                          |
| `profiles.ts`                              | Descriptions, photographs, keys, weed notes, distributions (IBRA, IBRA_SUB, IMCRA and LGA) and cross-references | `names.handlers.ts`                          |
| `specimens.ts`                             | Specimen records with precise and obfuscated coordinates                                                        | `specimens.handlers.ts`, `names.handlers.ts` |
| `nuytsia.ts`                               | Volumes, issues, articles and authors                                                                           | `nuytsia.handlers.ts`                        |
| `keys.ts`                                  | The interactive key catalogue                                                                                   | `misc.handlers.ts`                           |
| `in-focus.ts`, `flora.ts`, `statistics.ts` | In Focus posts, flora statistics, census statistics                                                             | `flora.handlers.ts`                          |
| `site.ts`                                  | Site metrics and notices                                                                                        | `site.handlers.ts`                           |
| `users.ts`                                 | Mock accounts, one per role                                                                                     | `auth.handlers.ts`, `misc.handlers.ts`       |

The position of a name in `names.ts` is its position in the taxonomic tree.
`fixtures/integrity.test.ts` checks that every parent chain reaches a kingdom,
that references resolve and that no real contact details are present.

## Personal data

Fixtures hold public taxonomic data only. Collector names and numbers,
account details and contact addresses are invented. Use `example.org` or
`example.com` for any address.

## Regenerating fixtures

The large arrays are written by local scripts against a copy of the test
database and are kept on single lines (`// prettier-ignore`). To change one,
parse the array, edit it and write it back with `JSON.stringify`, leaving the
surrounding module untouched. Keep ids from the database so that links and
photographs keep working, and keep the arrays typed, splitting very large
literals into chunks if the type checker reports an overly complex union.

import { Link } from "react-router";
import { WarningAlert } from "@/shared/components/feedback/WarningAlert";
import {
	PageLayout,
	Preamble,
} from "@/shared/components/layout/ContentContainer";
import { PageTitle } from "@/shared/components/layout/PageTitle";

const EXAMPLE = "mb-4 rounded-fb border border-fb-border p-4";
const CODE = "mb-4 overflow-x-auto rounded-fb bg-fb-light p-4 text-sm";

const TITLE_CODE = `<h1>A Basic Page Title</h1>`;
const SUBTITLE_CODE = `<h1 class="display-4 mt-0">
    Title<br>
    <small>A Longer Thing Representing a Subtitle</small>
</h1>`;
const LONG_TITLE_CODE = `<h1 class="display-6 mt-0">
    A Longer Title for some page that has long values for title elements<br>
    <small>Some subtitley thing</small>
</h1>`;

const QUERY_INPUT = `author=
title=foo+bar+baz
material=book`;

const QUERY_TERMS = `array(
'title' => array('foo', 'bar', 'baz'),
'material' => 'book',
);`;

const QUERY_CLAUSES = `array(
'title0' => array(
0 => '\`CAT_TITLE\` LIKE :title0',
1 => '\`CAT_ALTERNATE_TITLE LIKE :title0',
),
'title1' => array(
0 => '\`CAT_TITLE\` LIKE :title1',
1 => '\`CAT_ALTERNATE_TITLE LIKE :title1',
),
'title2' => array(
0 => '\`CAT_TITLE\` LIKE :title2',
1 => '\`CAT_ALTERNATE_TITLE LIKE :title2',
),
'material' => '\`CAT_RECORD_TYPE\` LIKE :material',
);`;

const QUERY_SQL = `SELECT ..
FROM ..
WHERE
(\`CAT_TITLE\` LIKE :title0 OR \`CAT_ALTERNATE_TITLE\` LIKE :title0)
AND (\`CAT_TITLE\` LIKE :title1 OR \`CAT_ALTERNATE_TITLE\` LIKE :title1)
AND (\`CAT_TITLE\` LIKE :title2 OR \`CAT_ALTERNATE_TITLE\` LIKE :title2)
AND (\`CAT_RECORD_TYPE\` LIKE :material)
ORDER BY ..
LIMIT ..`;

const QUERY_FINAL = `SELECT ..
FROM ..
WHERE
(\`CAT_TITLE\` LIKE '%foo%' OR \`CAT_ALTERNATE_TITLE\` LIKE '%foo%')
AND (\`CAT_TITLE\` LIKE '%bar%' OR \`CAT_ALTERNATE_TITLE\` LIKE '%bar%')
AND (\`CAT_TITLE\` LIKE '%baz%' OR \`CAT_ALTERNATE_TITLE\` LIKE '%baz%')
AND (\`CAT_RECORD_TYPE\` LIKE '%book%')
ORDER BY ..
LIMIT ..`;

const CodeSample = ({ children }: { children: string }) => (
	<pre className={CODE}>
		<code>{children}</code>
	</pre>
);

const Plain = ({ children }: { children: string }) => (
	<pre className="mb-4 overflow-x-auto">{children}</pre>
);

/** Developer notes carried over from the original site: page titles, alerts, forms and query building. */
const AdminDocsPage = () => (
	<PageLayout
		preamble={
			<Preamble>
				<PageTitle>Developer Documentation</PageTitle>
			</Preamble>
		}
	>
		<WarningAlert variant="info" title="Example Server Outage" titleAs="h2">
			<p>
				Due to a server performance issue, the site you are viewing has been
				unavailable at times this morning while we correct the problem. We
				apologise for any inconvenience caused. The outage began at 10:40 on
				Tuesday, 22 July 2014 (AWST) and continued until 12:00 on Tuesday, 22
				July 2014 (AWST).
			</p>
		</WarningAlert>
		<p>
			Florabase uses Bootstrap for its UI and customises it using the project’s
			official method: by building the CSS from the Sass source.
		</p>
		<p>
			All pages begin with a <code>h1</code> tag, as above. However, several
			variants are provided.
		</p>
		<div className={EXAMPLE} role="img" aria-label="A basic page title">
			<div className="mt-0 mb-2 text-[2rem] leading-[1.2] font-medium">
				A Basic Page Title
			</div>
		</div>
		<CodeSample>{TITLE_CODE}</CodeSample>
		<div className={EXAMPLE} role="img" aria-label="A title with a subtitle">
			<div className="mt-0 text-[3.5rem] leading-[1.2] font-light">
				Title
				<br />
				<small className="text-[0.666667em] text-fb-secondary">
					A Longer Thing Representing a Subtitle
				</small>
			</div>
		</div>
		<CodeSample>{SUBTITLE_CODE}</CodeSample>
		<div className={EXAMPLE} role="img" aria-label="A longer title">
			<div className="mt-0 text-[2.5rem] leading-[1.2] font-light">
				A Longer Title for some page that has long values for title elements
				<br />
				<small className="text-[0.666667em] text-fb-secondary">
					Some subtitley thing
				</small>
			</div>
		</div>
		<CodeSample>{LONG_TITLE_CODE}</CodeSample>

		<h2 id="alerts">Alerts</h2>
		<WarningAlert variant="info" title="Conservation Codes for WA Flora">
			<p>This is a primary message.</p>
		</WarningAlert>
		<WarningAlert variant="info" title="Conservation Codes for WA Flora">
			<p>This is a secondary message.</p>
		</WarningAlert>
		<WarningAlert variant="success" title="Conservation Codes for WA Flora">
			<p>
				This is a message indicating some action was successful.{" "}
				<strong>Well done!</strong>
			</p>
		</WarningAlert>
		<WarningAlert variant="danger" title="Conservation Codes for WA Flora">
			<p>
				This is a danger message, you should{" "}
				<a href="#alerts">do something about it</a> before it is too late!
			</p>
		</WarningAlert>
		<WarningAlert variant="warning" title="Conservation Codes for WA Flora">
			<p>
				This is a warning message, doing{" "}
				<a href="#alerts">something about this</a> at some point is a good idea.
			</p>
		</WarningAlert>
		<WarningAlert variant="info" title="Conservation Codes for WA Flora">
			<p>This is an info message.</p>
		</WarningAlert>

		<h2 id="forms">Forms</h2>
		<p>Forms in Florabase are wholly defined by Bootstrap, see the examples:</p>
		<ul>
			<li>
				<Link to="/search/advanced">Advanced Search</Link>
			</li>
			<li>Search Names (in the header, above)</li>
			<li>
				<Link to="/nuytsia/search">
					<i>Nuytsia</i> Search
				</Link>
			</li>
		</ul>

		<h2>Querying</h2>
		<h3>QueryTerms/QueryTerm</h3>
		<p>
			The <code>QueryTerms</code> and <code>QueryTerm</code> objects convert
		</p>
		<Plain>{QUERY_INPUT}</Plain>
		<p>into</p>
		<Plain>{QUERY_TERMS}</Plain>
		<p>then into</p>
		<Plain>{QUERY_CLAUSES}</Plain>
		<p>then into</p>
		<Plain>{QUERY_SQL}</Plain>
		<p>and finally</p>
		<Plain>{QUERY_FINAL}</Plain>
		<h4>Alternatives</h4>
		<p>
			I could write a new class that models a queryable portion of a table, e.g.
			the 4 author columns, the title column, etc.
		</p>
		<h5>What would it do?</h5>
		<p>
			There could be several styles of parsing available, e.g. a word-based
			queryable, a query-as-is queryable, a suffix-patterned queryable etc. The
			class would know what columns it was modelling, whether it was to do a
			LIKE or an exact match query, etc. The class could emit a chunk of SQL
			with or without aliases.
		</p>
	</PageLayout>
);

export default AdminDocsPage;

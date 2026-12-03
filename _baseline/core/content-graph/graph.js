import { parseHTML } from 'linkedom';

import { extractGraph } from './extractors.js';
import { buildBacklinkIndex } from './backlinks.js';
import { buildSectionLabelIndex, relabelBreadcrumbs } from './section-labels.js';

/**
 * Content graph (runtime substrate)
 *
 * Turns rendered HTML into the `{ nodes, edges, backlinks }` graph that
 * templates query through the cascade. Node shape carries identity
 * (from page-context) merged with extracted fields (excerpt, headings,
 * images). Edges are flat anchor records. Backlinks is the target-keyed
 * inverse index, pre-enriched with the source page's title and excerpt.
 *
 * Architecture layer:
 *   runtime substrate
 *
 * System role:
 *   The transformation between rendered output and the queryable
 *   per-page records the cascade exposes. Backlink index is built here
 *   so a lookup by target URL stays O(1).
 *
 * Lifecycle:
 *   build-time → buildGraph runs once over the pre-pass output
 *   cascade-time → the entry point binds `_node`, `_backlinks` and
 *   `_outgoing` by reading `runtime.contentGraph` directly
 *
 *   `createAccessors` below is exported but nothing calls it.
 *
 * Why this exists:
 *   Eleventy's cascade can't see across pages or into rendered bodies.
 *   This is the layer that lets it.
 *
 * Scope:
 *   Owns the per-page record shape and the backlink index.
 *   Does not own the synthetic Eleventy run (prepass.js) or the
 *   per-page extraction logic (extractors.js).
 *
 * Data flow:
 *   pre-pass pages → linkedom parse → extractors → records + backlinks
 */

/**
 * @param {Array<{ url: string, content?: string, data?: object }>} pages
 * @param {{ log?: { warn: (...args: unknown[]) => void } }} [options] - `log` routes dev-mode extraction warnings through the scoped logger.
 * @returns {{ nodes: Record<string, object>, edges: Array<{ internal: boolean, from: string, to: string, text: string, rel: string[] }>, backlinks: Record<string, Array<{ url: string, title?: string, excerpt?: string }>> }}
 */
export function buildGraph(pages, options = {}) {
	const { log } = options;
	const nodes = {};
	const edges = [];
	const sourceMeta = {};

	// `toJSON()` promises no order, and node, edge and backlink order all inherit
	// it. Sorting by url makes the build reproducible.
	const ordered = [...pages].sort((a, b) => String(a?.url ?? '').localeCompare(String(b?.url ?? '')));

	for (const page of ordered) {
		if (!page?.url || typeof page.content !== 'string') continue;
		if (!page.outputPath?.endsWith('.html')) continue;
		// Honour the same opt-out 404s, drafts and internal templates already use.
		if (page.data?._internal === true) continue;
		if (page.data?.baselineExcludeFromGraph === true) continue;

		try {
			// linkedom leaves `document.body` empty when <baseline-head> stands in for the <head>, so parse it as one.
			const html = page.content.replace(/<(\/?)baseline-head\b/g, '<$1head');
			const { document } = parseHTML(html);
			const ctx = page.data?._pageContext ?? {};
			const url = ctx.page?.url ?? page.url;

			const graph = extractGraph(document, { ...options, url });

			const nodeIdentity = {
				title: ctx.entry?.title,
				slug: ctx.entry?.slug,
				description: ctx.entry?.description,
				section: ctx.entry?.section,
				breadcrumbs: ctx.entry?.breadcrumbs,
				type: ctx.entry?.type,
				lang: ctx.page?.lang,
				locale: ctx.page?.locale,
				translationKey: ctx.page?.translationKey,
				isDefaultLang: ctx.page?.isDefaultLang,
				// Undefined unless split on a marker; the translation index groups on it.
				part: ctx.page?.part,
				datePublished: ctx.page?.datePublished,
				dateModified: ctx.page?.dateModified,
				url
			};

			nodes[url] = {
				...nodeIdentity,
				...graph.node
			};

			edges.push(...graph.edges);

			sourceMeta[url] = { title: nodeIdentity.title };
		} catch (err) {
			if (process.env.NODE_ENV !== 'production') {
				log?.warn(`Graph extraction failed for ${page.url}`, err);
			}
			continue;
		}
	}

	// Ancestor crumb labels come from each section index page's own title, which
	// is a cross-page read no single page can do while its own trail is built.
	// Here the node set is complete, and this is the last moment before anything
	// consumes it: the seo adapter reads the trail off the node, so correcting
	// it here is what keeps the BreadcrumbList and the visible nav agreeing.
	relabelBreadcrumbs(nodes, buildSectionLabelIndex(nodes));

	const backlinks = buildBacklinkIndex(edges, nodes, sourceMeta);

	return { nodes: nodes, edges: edges, backlinks };
}

/**
 * Build the accessor surface templates see through the cascade. Closes
 * over a getter so the underlying graph reference can be swapped (e.g.
 * on serve-mode rebuilds) without re-registering global data.
 *
 * @param {() => ({ nodes: Record<string, object>, edges: Array<object>, backlinks: Record<string, Array<{ url: string, title?: string, excerpt?: string }>> } | null)} getGraph
 */
export function createAccessors(getGraph) {
	return {
		isReady: () => getGraph() !== null,
		getPage: (url) => getGraph()?.nodes[url],
		getHeadings: (url) => getGraph()?.nodes[url]?.headings ?? [],
		getOutgoingLinks: (url) => getGraph()?.nodes[url]?.links ?? [],
		getImages: (url) => getGraph()?.nodes[url]?.images ?? [],
		getText: (url) => getGraph()?.nodes[url]?.text,
		getExcerpt: (url) => getGraph()?.nodes[url]?.excerpt,
		getBacklinks: (url) => getGraph()?.backlinks[url] ?? [],
		all: () => getGraph()?.nodes ?? {}
	};
}

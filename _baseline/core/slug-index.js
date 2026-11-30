import { getScope, setEntry, getEntry } from './registry.js';

const SCOPE_NAME = 'core:slug-index';

/**
 * Slug index (runtime substrate)
 *
 * Maps wikilink-friendly slugs to canonical page URLs. Populated by the
 * page-context builder as each page resolves; read by the wikilinks
 * markdown-it plugin during body render.
 *
 * Architecture layer:
 *   runtime substrate
 *
 * System role:
 *   Forward-link index for the wikilinks plugin. In multilingual sites
 *   only defaultLanguage pages register; the wikilinks plugin uses the
 *   translation map to hop to other languages.
 *
 * Lifecycle:
 *   cascade-time   → page-context registers slugs as templates compute
 *   transform-time → wikilinks plugin resolves slugs during body render
 *
 * Why this exists:
 *   Eleventy's data cascade resolves all eleventyComputed values before any
 *   body renders, so the index is complete by the time wikilinks need it.
 *   A dedicated scope keeps slug→url out of the page-context values map
 *   (which holds url→pageContext).
 *
 * Scope:
 *   Owns slug registration with collision detection and slug-keyed lookup.
 *   Does not own slug derivation (page-context) or link rendering (wikilinks).
 *
 * Data flow:
 *   page-context.buildPageContext → set() → registry scope → wikilinks getBySlug()
 *
 * @param {import('@11ty/eleventy').UserConfig} eleventyConfig
 * @returns {{set: (slug: string, url: string, inputPath?: string, options?: {segmented?: boolean, inherited?: boolean}) => void, getBySlug: (slug: string) => string | undefined, snapshot: () => Record<string, {url: string, inputPath?: string}>}}
 */
export function createSlugIndex(eleventyConfig) {
	const scope = getScope(eleventyConfig, SCOPE_NAME);

	return {
		/**
		 * @param {string} slug
		 * @param {string} url
		 * @param {string} [inputPath]
		 * @param {{segmented?: boolean, inherited?: boolean}} [options] - `segmented`
		 *   marks a page split into parts by a content marker. `inherited` marks a
		 *   slug nobody wrote, taken from the file name. Either way, later pages of
		 *   the same source file keep the first page's registration instead of
		 *   colliding with it.
		 */
		set(slug, url, inputPath, options = {}) {
			if (!slug || !url) return;
			const existing = getEntry(scope, slug);
			if (existing && existing.url !== url) {
				// One source file fanned into parts is not two pages claiming one
				// slug. The first part wins, so [[slug]] lands on part one. The same
				// holds for a paginated template's pages when the slug is the file
				// name nobody wrote. A slug someone did write, shared by every page a
				// template generates, is a real authoring error and keeps failing loudly.
				const sameFile = existing.inputPath && existing.inputPath === inputPath;
				if (sameFile && (options.segmented || options.inherited)) return;
				throw new Error(
					sameFile
						? `Wikilink slug collision: "${slug}" is claimed by every page ${inputPath} generates. Give each page its own, for example with eleventyComputed.slug.`
						: `Wikilink slug collision: "${slug}" used by both ${existing.inputPath ?? existing.url} and ${inputPath ?? url}`
				);
			}
			setEntry(scope, slug, { url, inputPath });
		},
		getBySlug(slug) {
			return getEntry(scope, slug)?.url;
		},
		snapshot() {
			return Object.fromEntries(scope.values);
		}
	};
}

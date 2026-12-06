/**
 * Docs site config.
 *
 * This is the documentation site for @apleasantview/eleventy-plugin-baseline.
 * It uses the plugin it documents — the live demo is the docs themselves.
 * Site-specific additions (syntax highlighting, docs collection, alert shortcode)
 * live here; everything else comes from the plugin's config.
 */
import 'dotenv/config';

import baseline, { config as baselineConfig } from '@apleasantview/eleventy-plugin-baseline';
import syntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';

import settings from './src/_data/settings.js';

/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
export default async function (eleventyConfig) {
	// --- Baseline plugin ---
	await eleventyConfig.addPlugin(
		baseline(settings, {
			verbose: true,
			multilingual: true,
			sitemap: true,
			navigator: true,
			head: {
				titleSeparator: ' | ',
				showGenerator: true
			},
			assets: {
				esbuild: {}
			}
		})
	);

	// --- Site-specific plugins ---
	eleventyConfig.addPlugin(syntaxHighlight, { preAttributes: { tabindex: 0 } });

	// Code bar with the language; code-copy.js adds the button.
	eleventyConfig.amendLibrary('md', (md) => {
		const fence = md.renderer.rules.fence;

		md.renderer.rules.fence = (tokens, idx, options, env, self) => {
			const html = fence(tokens, idx, options, env, self);
			const lang = md.utils.escapeHtml(tokens[idx].info.trim().split(/\s+/)[0]);

			return `<div class="c-code"><div class="c-code__bar"><span class="c-code__lang">${lang}</span></div>${html}</div>\n`;
		};
	});

	// --- Collections ---
	// Docs collection: all markdown under src/content/docs/, sorted by path
	// so section numbering (01.tutorial/, 02.concepts/) determines order.
	eleventyConfig.addCollection('docs', function (collectionApi) {
		const docs = collectionApi.getFilteredByGlob('src/content/docs/**/*.md');
		return docs.sort(function (a, b) {
			return a.inputPath.localeCompare(b.inputPath);
		});
	});

	// Releases collection: one page per published version, newest first.
	// An entry written before it shipping should have `draft: true`.
	eleventyConfig.addCollection('releases', function (collectionApi) {
		const releases = collectionApi.getFilteredByGlob('src/content/release-notes/*.md');
		return releases
			.filter(function (item) {
				return item.data.version;
			})
			.sort(function (a, b) {
				return a.data.version.localeCompare(b.data.version, undefined, { numeric: true });
			});
	});

	eleventyConfig.addCollection('faq', function (collectionApi) {
		const faq = collectionApi.getFilteredByGlob('src/content/faq/**/*.md');
		return faq.sort(function (a, b) {
			return a.data.order - b.data.order;
		});
	});

	// --- Content blocks are dressed in shortcodes ---
	// Alert block: wraps content in a styled alert component (info, warning, etc.).
	eleventyConfig.addPairedNunjucksShortcode('alertBlock', function (content, alert = 'info') {
		const res = this.env.render('blocks/alert.njk', {
			content: content,
			type: alert
		});
		return res;
	});

	// Steps Block: wraps lists in a styled list component.
	eleventyConfig.addPairedNunjucksShortcode('stepsBlock', function (content, steps = 'default') {
		const res = this.env.render('blocks/steps.njk', {
			content: content,
			type: steps
		});
		return res;
	});

	// Table block: does something with tables.
	eleventyConfig.addPairedNunjucksShortcode('tableBlock', function (content, responsive = 'false') {
		const res = this.env.render('blocks/table.njk', {
			content: content,
			responsive: responsive
		});
		return res;
	});

	// Deck block: nice editorial summaries.
	eleventyConfig.addPairedNunjucksShortcode('deckBlock', function (content) {
		const res = this.env.render('blocks/deck.njk', {
			content: content
		});
		return res;
	});

	// Details block: unclutter the page a little.
	eleventyConfig.addPairedNunjucksShortcode('detailsBlock', function (content, summary = 'Summary') {
		const res = this.env.render('blocks/details.njk', {
			content: content,
			summary: summary
		});
		return res;
	});

	// ---- Filters ---

	// Neighbours in a collection, by url.
	//
	// Replaces getPreviousCollectionItem / getNextCollectionItem, which take a
	// locale path whenever `page.lang` is set and resolve the current page
	// through the I18n plugin's url map first. That map keeps one url per input
	// path, so a template that paginates resolves to its last page and matches
	// nothing, and the nav renders empty. Found 2026-08-24 on the first page
	// split with <!--pagebreak-->; reproducible without Baseline.
	//
	// Nothing under /docs/ carries a translationKey, so the locale resolution was
	// only ever overhead here.
	eleventyConfig.addFilter('siblings', (collection, url) => {
		if (!Array.isArray(collection) || !url) return {};

		const index = collection.findIndex((item) => item.url === url);
		if (index === -1) return {};

		return { previous: collection[index - 1], next: collection[index + 1] };
	});

	eleventyConfig.addFilter('unique', (array, key) => {
		if (!Array.isArray(array)) return [];

		if (!key) {
			return [...new Set(array)];
		}

		const seen = new Set();

		return array.filter((item) => {
			const value = item?.[key];

			if (seen.has(value)) return false;

			seen.add(value);
			return true;
		});
	});
}

// Re-export directory config from the plugin so Eleventy picks it up.
export const config = baselineConfig;

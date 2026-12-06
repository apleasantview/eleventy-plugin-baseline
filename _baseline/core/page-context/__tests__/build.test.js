import { describe, expect, it } from 'vitest';
import { createPageContext, applyTitleTemplate, resolveTitle, buildBreadcrumbs, languageBase } from '../build.js';

// Drive the public builder and read the merged `head` it produces. These guard
// the dedupe regression: distinct tags must survive the settings + front-matter
// merge (links were keyed by href-only, metas by name-only, both lossy).
function buildHead({ settingsHead, pageHead } = {}) {
	const build = createPageContext({
		scope: { values: new Map() },
		slugIndex: null,
		settings: { url: 'https://www.example.com', head: settingsHead },
		runtime: {},
		options: {}
	});
	const context = build({
		page: { url: '/p/', fileSlug: 'p' },
		title: 'P',
		description: 'd',
		head: pageHead
	});
	return context.head;
}

describe('buildHead dedupe', () => {
	it('keeps links that share a host but differ in rel', () => {
		const head = buildHead({
			settingsHead: {
				link: [
					{ rel: 'preconnect', href: 'https://fonts.gstatic.com' },
					{ rel: 'dns-prefetch', href: 'https://fonts.gstatic.com' }
				]
			}
		});
		expect(head.link).toHaveLength(2);
	});

	it('collapses metas sharing a property, last value winning', () => {
		const head = buildHead({
			settingsHead: { meta: [{ property: 'og:title', content: 'site' }] },
			pageHead: { meta: [{ property: 'og:title', content: 'page' }] }
		});
		expect(head.meta).toHaveLength(1);
		expect(head.meta[0].content).toBe('page');
	});

	it('still collapses a genuine duplicate, front matter winning over settings', () => {
		const head = buildHead({
			settingsHead: { meta: [{ name: 'description', content: 'site' }] },
			pageHead: { meta: [{ name: 'description', content: 'page' }] }
		});
		expect(head.meta).toHaveLength(1);
		expect(head.meta[0].content).toBe('page');
	});

	// This pass runs before the head driver's own dedupe, so anything it folds
	// away never reaches the pass that scopes correctly. Testing the driver's
	// helper passed while this one dropped the tag, which is why the fix was
	// recorded as landed and was not.
	it('keeps two theme-colors that differ only by media query', () => {
		const head = buildHead({
			settingsHead: {
				meta: [
					{ name: 'theme-color', content: '#fff', media: '(prefers-color-scheme: light)' },
					{ name: 'theme-color', content: '#000', media: '(prefers-color-scheme: dark)' }
				]
			}
		});
		expect(head.meta).toHaveLength(2);
		expect(head.meta.map((m) => m.content)).toEqual(['#fff', '#000']);
	});

	it('scopes property and http-equiv metas on media too', () => {
		const head = buildHead({
			settingsHead: {
				meta: [
					{ property: 'og:image', content: 'a.png', media: '(min-width: 40em)' },
					{ property: 'og:image', content: 'b.png' }
				]
			}
		});
		expect(head.meta).toHaveLength(2);
	});

	it('still collapses two media-scoped metas sharing the same query', () => {
		const head = buildHead({
			settingsHead: {
				meta: [
					{ name: 'theme-color', content: '#fff', media: '(prefers-color-scheme: dark)' },
					{ name: 'theme-color', content: '#000', media: '(prefers-color-scheme: dark)' }
				]
			}
		});
		expect(head.meta).toHaveLength(1);
		expect(head.meta[0].content).toBe('#000');
	});

	it('still collapses an unscoped meta against another unscoped one', () => {
		const head = buildHead({
			settingsHead: { meta: [{ name: 'theme-color', content: '#fff' }] },
			pageHead: { meta: [{ name: 'theme-color', content: '#000' }] }
		});
		expect(head.meta).toHaveLength(1);
		expect(head.meta[0].content).toBe('#000');
	});

	it('still collapses a genuinely duplicated link (same rel + href)', () => {
		const head = buildHead({
			settingsHead: {
				link: [
					{ rel: 'preconnect', href: 'https://fonts.gstatic.com' },
					{ rel: 'preconnect', href: 'https://fonts.gstatic.com' }
				]
			}
		});
		expect(head.link).toHaveLength(1);
	});
});

// Drive the public builder and capture what it registers in the slug index.
// This guards the monolingual wikilink regression: registration was gated on
// `isDefaultLang === true`, but that flag is set only by the multilang module,
// so a single-language site registered nothing and every wikilink missed.
function registeredSlugs(pageInput) {
	const calls = [];
	const build = createPageContext({
		scope: { values: new Map() },
		slugIndex: { set: (slug, url, inputPath) => calls.push({ slug, url, inputPath }) },
		settings: { url: 'https://www.example.com' },
		runtime: {},
		options: {}
	});
	build({ page: pageInput, title: 'About' });
	return calls;
}

describe('slug index registration', () => {
	it('registers a slug on a monolingual page (isDefaultLang undefined)', () => {
		const calls = registeredSlugs({ url: '/about/', fileSlug: 'about', inputPath: './about.md' });
		expect(calls).toEqual([{ slug: 'about', url: '/about/', inputPath: './about.md' }]);
	});

	it('registers the default-language slug in a multilingual site', () => {
		const calls = registeredSlugs({ url: '/en/about/', fileSlug: 'about', isDefaultLang: true });
		expect(calls).toHaveLength(1);
		expect(calls[0].url).toBe('/en/about/');
	});

	it('skips a genuine non-default translation', () => {
		const calls = registeredSlugs({ url: '/nl/over/', fileSlug: 'over', isDefaultLang: false });
		expect(calls).toEqual([]);
	});
});

describe('entry titles', () => {
	it('gives the breadcrumb the title and leaves seo.title to the entry', () => {
		const build = createPageContext({
			scope: { values: new Map() },
			slugIndex: null,
			settings: { url: 'https://www.example.com' },
			runtime: {},
			options: {}
		});
		const { entry } = build({
			page: { url: '/docs/', fileSlug: 'docs' },
			section: ['docs'],
			title: 'Docs',
			seo: { title: 'Documentation' }
		});

		expect(entry.title).toBe('Documentation');
		expect(entry.breadcrumbs.at(-1)).toMatchObject({ label: 'Docs', current: true });
	});
});

describe('applyTitleTemplate', () => {
	it('replaces %s with the page title', () => {
		expect(applyTitleTemplate('%s', { title: 'About' })).toBe('About');
	});

	it('replaces %siteTitle% and %tagline%', () => {
		expect(applyTitleTemplate('%siteTitle% — %tagline%', { siteTitle: 'Site', tagline: 'Tag' })).toBe('Site — Tag');
	});

	it('does not let %s corrupt the %s inside %siteTitle%', () => {
		expect(applyTitleTemplate('%s | %siteTitle%', { title: 'About', siteTitle: 'Site' })).toBe('About | Site');
	});

	it('resolves an absent token to an empty string, literally', () => {
		expect(applyTitleTemplate('%s — %tagline%', { title: 'About' })).toBe('About — ');
	});
});

describe('resolveTitle', () => {
	const separator = ' – ';
	const siteTitle = 'Baseline';
	const tagline = 'Skip the setup';

	it('returns a bare page title when the page opts out with null', () => {
		const out = resolveTitle({
			data: { title: 'About', titleTemplate: null },
			isHome: false,
			pageTitle: 'About',
			siteTitle,
			tagline,
			separator
		});
		expect(out).toBe('About');
	});

	it('applies a per-page template above everything else', () => {
		const out = resolveTitle({
			data: { title: 'About', titleTemplate: '%s :: %siteTitle%' },
			isHome: false,
			pageTitle: 'About',
			siteTitle,
			tagline,
			separator,
			globalTemplate: '%s | %siteTitle%'
		});
		expect(out).toBe('About :: Baseline');
	});

	it('keeps the titleless home baked-in, ignoring a global template', () => {
		const out = resolveTitle({
			data: {},
			isHome: true,
			pageTitle: siteTitle,
			siteTitle,
			tagline,
			separator,
			globalTemplate: '%s | %siteTitle%'
		});
		expect(out).toBe('Baseline – Skip the setup');
	});

	it('applies the global template on a non-home page', () => {
		const out = resolveTitle({
			data: { title: 'About' },
			isHome: false,
			pageTitle: 'About',
			siteTitle,
			tagline,
			separator,
			globalTemplate: '%s | %siteTitle%'
		});
		expect(out).toBe('About | Baseline');
	});

	it('falls back to the legacy page–site composition with no template', () => {
		const out = resolveTitle({
			data: { title: 'About' },
			isHome: false,
			pageTitle: 'About',
			siteTitle,
			tagline,
			separator
		});
		expect(out).toBe('About – Baseline');
	});

	it('stays bare when the page title equals the site title', () => {
		const out = resolveTitle({
			data: { title: 'Baseline' },
			isHome: false,
			pageTitle: 'Baseline',
			siteTitle,
			tagline,
			separator
		});
		expect(out).toBe('Baseline');
	});

	it('composes the legacy home title with no template', () => {
		const out = resolveTitle({
			data: {},
			isHome: true,
			pageTitle: siteTitle,
			siteTitle,
			tagline,
			separator
		});
		expect(out).toBe('Baseline – Skip the setup');
	});

	it('gives a home without a tagline the site title, not the page title', () => {
		const out = resolveTitle({
			data: { title: 'Hello' },
			isHome: true,
			pageTitle: 'Hello',
			siteTitle,
			tagline: '',
			separator
		});
		expect(out).toBe('Baseline');
	});

	it('falls back to the page title on a home with no site title or tagline', () => {
		const out = resolveTitle({
			data: { title: 'Hello' },
			isHome: true,
			pageTitle: 'Hello',
			siteTitle: '',
			tagline: '',
			separator
		});
		expect(out).toBe('Hello');
	});

	it('keeps a home seo.title bare', () => {
		const out = resolveTitle({
			data: { title: 'Hello', seo: { title: 'Hello there' } },
			isHome: true,
			pageTitle: 'Hello there',
			siteTitle,
			tagline,
			separator
		});
		expect(out).toBe('Hello there');
	});
});

describe('buildBreadcrumbs', () => {
	it('returns nothing without a section or url', () => {
		expect(buildBreadcrumbs({ section: [], url: '/docs/' })).toEqual([]);
		expect(buildBreadcrumbs({ section: ['docs'], url: undefined })).toEqual([]);
	});

	it('returns nothing for the site root itself', () => {
		expect(buildBreadcrumbs({ section: ['root'], url: '/', title: 'Eleventy Baseline' })).toEqual([]);
		expect(
			buildBreadcrumbs({
				section: ['root'],
				url: '/fr/',
				title: 'Eleventy Baseline',
				lang: 'fr',
				isDefaultLang: false
			})
		).toEqual([]);
	});

	it('gives a top-level page a Home crumb, no crumb for the root segment', () => {
		expect(buildBreadcrumbs({ section: ['root'], url: '/about/', title: 'About' })).toEqual([
			{ label: 'Home', url: '/' },
			{ label: 'About', url: '/about/', current: true }
		]);
	});

	it('appends a leaf page as its own crumb, ancestors title-cased', () => {
		const crumbs = buildBreadcrumbs({
			section: ['docs', 'module'],
			url: '/docs/module/head/',
			title: 'head'
		});
		expect(crumbs).toEqual([
			{ label: 'Home', url: '/' },
			{ label: 'Docs', url: '/docs/' },
			{ label: 'Module', url: '/docs/module/' },
			{ label: 'head', url: '/docs/module/head/', current: true }
		]);
	});

	// Rule: an ancestor crumb reads as its section index page titles itself,
	// not as the folder is spelled. The index is keyed by crumb url, so a
	// section with no index page keeps the slug-derived label.
	it('takes ancestor labels from the section label index when it has them', () => {
		const crumbs = buildBreadcrumbs({
			section: ['docs', 'module'],
			url: '/docs/module/head/',
			title: 'head',
			sectionLabels: { '/docs/': 'Documentation' }
		});
		expect(crumbs.map((c) => c.label)).toEqual(['Home', 'Documentation', 'Module', 'head']);
	});

	// The current crumb carries the page's own title and the index must not
	// reach it: a section index page would otherwise be relabelled from itself,
	// which is harmless here but wrong the moment the two ever differ.
	it('leaves the current crumb alone even when the index holds its url', () => {
		const crumbs = buildBreadcrumbs({
			section: ['docs'],
			url: '/docs/',
			title: 'Documentation',
			sectionLabels: { '/docs/': 'Something else' }
		});
		expect(crumbs.at(-1)).toEqual({ label: 'Documentation', url: '/docs/', current: true });
	});

	it('relabels the last segment when the page IS its section index', () => {
		const crumbs = buildBreadcrumbs({
			section: ['docs', 'module'],
			url: '/docs/module/',
			title: 'Modules'
		});
		expect(crumbs).toEqual([
			{ label: 'Home', url: '/' },
			{ label: 'Docs', url: '/docs/' },
			{ label: 'Modules', url: '/docs/module/', current: true }
		]);
	});

	it('prefixes every url with the language for a non-default language', () => {
		const crumbs = buildBreadcrumbs({
			section: ['docs', 'module'],
			url: '/nl/docs/module/head/',
			title: 'head',
			lang: 'nl',
			isDefaultLang: false
		});
		expect(crumbs[0]).toEqual({ label: 'Home', url: '/nl/' });
		expect(crumbs[2]).toEqual({ label: 'Module', url: '/nl/docs/module/' });
		expect(crumbs[3]).toEqual({ label: 'head', url: '/nl/docs/module/head/', current: true });
	});

	it('translates the first crumb with homeLabel, falling back to Home', () => {
		const fr = buildBreadcrumbs({
			section: ['root'],
			url: '/fr/about/',
			title: 'À propos',
			lang: 'fr',
			isDefaultLang: false,
			homeLabel: 'Accueil'
		});
		expect(fr[0]).toEqual({ label: 'Accueil', url: '/fr/' });

		const unset = buildBreadcrumbs({ section: ['root'], url: '/about/', title: 'About' });
		expect(unset[0].label).toBe('Home');
	});

	it('does not prefix when the language is absent or default', () => {
		const def = buildBreadcrumbs({ section: ['docs'], url: '/docs/', title: 'Docs', lang: 'en', isDefaultLang: true });
		expect(def[0].url).toBe('/');
		const none = buildBreadcrumbs({ section: ['docs'], url: '/docs/', title: 'Docs', lang: 'en' });
		expect(none[0].url).toBe('/');
	});
});

// `isHome` compared page.url against a literal '/', so on a multilingual site
// exactly one page was ever home. Every other language's front page took the
// interior branch of resolveTitle and kept the site-name suffix, from front
// matter identical to the default language's.
describe('languageBase', () => {
	it('prefixes only a deliberately non-default language', () => {
		expect(languageBase({ lang: 'nl', isDefaultLang: false })).toBe('/nl');
		expect(languageBase({ lang: 'en', isDefaultLang: true })).toBe('');
	});

	it('stays empty when multilang is off, so no page gains a spurious prefix', () => {
		expect(languageBase({ lang: 'nl' })).toBe('');
		expect(languageBase({})).toBe('');
		expect(languageBase()).toBe('');
	});
});

describe('query.isHome', () => {
	const contextFor = (page) => {
		const build = createPageContext({
			scope: { values: new Map() },
			slugIndex: null,
			settings: { url: 'https://www.example.com', title: 'Demo' },
			runtime: {},
			options: {}
		});
		return build({ page, title: 'T' });
	};

	it('is true at the site root on a single-language site', () => {
		expect(contextFor({ url: '/' }).query.isHome).toBe(true);
		expect(contextFor({ url: '/about/' }).query.isHome).toBe(false);
	});

	it('is true at a non-default language root', () => {
		expect(contextFor({ url: '/nl/', lang: 'nl', isDefaultLang: false }).query.isHome).toBe(true);
	});

	it('is false for an interior page in that language', () => {
		expect(contextFor({ url: '/nl/about/', lang: 'nl', isDefaultLang: false }).query.isHome).toBe(false);
	});

	it('does not treat the site root as home for a non-default language', () => {
		expect(contextFor({ url: '/', lang: 'nl', isDefaultLang: false }).query.isHome).toBe(false);
	});
});

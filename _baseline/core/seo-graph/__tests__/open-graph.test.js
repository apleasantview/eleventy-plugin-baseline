import { describe, expect, it } from 'vitest';
import { buildSocialProjections } from '../open-graph.js';

const siteUrl = 'https://www.example.com/';
const canonical = 'https://www.example.com/about/';

// Minimal cascade bag. Tests override only the keys whose rule they exercise,
// so each expected value traces to one decision and nothing is incidental. The
// second argument is the resolved canonical build.js hands in.
function bag(overrides = {}) {
	return {
		settings: { url: siteUrl, title: 'Demo Site', defaultLanguage: 'en' },
		page: { url: '/about/' },
		...overrides
	};
}

describe('dependency-discovery guard', () => {
	// Contract: the proxy pass calls the namespace with siblings still
	// undefined; the projections must be empty rather than half-built.
	it('returns empty projections when settings.url is missing', () => {
		expect(buildSocialProjections({ settings: {}, page: { url: '/x/' } })).toEqual({ openGraph: {}, twitter: {} });
	});

	it('returns empty projections when page.url is missing', () => {
		expect(buildSocialProjections({ settings: { url: siteUrl }, page: {} })).toEqual({ openGraph: {}, twitter: {} });
	});
});

describe('defaults', () => {
	// Rule: a site that configures nothing still gets valid tags.
	it('defaults og:type to website and twitter:card to summary', () => {
		const { openGraph, twitter } = buildSocialProjections(bag({ title: 'About' }), canonical);
		expect(openGraph.type).toBe('website');
		expect(twitter.card).toBe('summary');
	});

	// Rule: the large card only when there is an image to show.
	it('defaults twitter:card to summary_large_image when there is an og:image', () => {
		const { twitter } = buildSocialProjections(
			bag({ settings: { url: siteUrl, title: 'Demo', seo: { ogImage: { url: 'https://www.example.com/og.jpg' } } } }),
			canonical
		);
		expect(twitter.card).toBe('summary_large_image');
	});

	it('defaults twitter:card to summary_large_image when only twitterImage is set', () => {
		const { twitter } = buildSocialProjections(bag({ seo: { twitterImage: 'https://www.example.com/card.jpg' } }), canonical);
		expect(twitter.card).toBe('summary_large_image');
	});

	it('honours site-level openGraph.type and twitter.card defaults', () => {
		const { openGraph, twitter } = buildSocialProjections(
			bag({ settings: { url: siteUrl, title: 'Demo', seo: { openGraph: { type: 'profile' }, twitter: { card: 'summary' } } } }),
			canonical
		);
		expect(openGraph.type).toBe('profile');
		expect(twitter.card).toBe('summary');
	});
});

describe('base fields (ported from buildSeoMeta)', () => {
	it('projects site_name, title, description, url and locale', () => {
		const { openGraph } = buildSocialProjections(
			bag({ title: 'About', description: 'About us', page: { url: '/about/', lang: 'en' } }),
			canonical
		);
		expect(openGraph.siteName).toBe('Demo Site');
		expect(openGraph.title).toBe('About');
		expect(openGraph.description).toBe('About us');
		expect(openGraph.url).toBe(canonical);
		expect(openGraph.locale).toBe('en');
	});

	// Rule: og:locale carries the OG underscore form, not BCP-47 hyphens.
	it('converts the locale to OG underscore form', () => {
		const { openGraph } = buildSocialProjections(bag({ page: { url: '/about/', locale: 'en-US' } }), canonical);
		expect(openGraph.locale).toBe('en_US');
	});

	// Rule: page-level seo overrides win over the resolved title/description.
	it('lets seo.ogTitle and seo.ogDescription override', () => {
		const { openGraph } = buildSocialProjections(
			bag({ title: 'About', description: 'Plain', seo: { ogTitle: 'Share title', ogDescription: 'Share blurb' } }),
			canonical
		);
		expect(openGraph.title).toBe('Share title');
		expect(openGraph.description).toBe('Share blurb');
	});
});

describe('og:url fallback', () => {
	// Rule: og:url uses the canonical when present.
	it('uses the resolved canonical', () => {
		expect(buildSocialProjections(bag(), canonical).openGraph.url).toBe(canonical);
	});

	// Rule: when canonical is omitted (noindex), og:url falls back to the
	// absolute page URL so share previews stay stable.
	it('falls back to the absolute page URL when canonical is undefined', () => {
		expect(buildSocialProjections(bag({ page: { url: '/about/' } }), undefined).openGraph.url).toBe(
			'https://www.example.com/about/'
		);
	});
});

describe('og:type follows the editorial type', () => {
	it('projects article for an editorial article', () => {
		const { openGraph } = buildSocialProjections(bag({ type: 'article', title: 'Post' }), canonical);
		expect(openGraph.type).toBe('article');
	});

	// Symmetry: an explicit seo.ogType still wins over the editorial type.
	it('lets seo.ogType override the editorial type', () => {
		const { openGraph } = buildSocialProjections(bag({ type: 'article', seo: { ogType: 'website' } }), canonical);
		expect(openGraph.type).toBe('website');
	});
});

describe('image degrade (two-tier)', () => {
	// Rule: full dimensions and alt ride the projection when known.
	it('emits image url, dimensions and alt when known', () => {
		const { openGraph } = buildSocialProjections(
			bag({ settings: { url: siteUrl, title: 'Demo', seo: { ogImage: { url: '/og.png', width: 1200, height: 630, alt: 'Card' } } } }),
			canonical
		);
		expect(openGraph.image).toBe('/og.png');
		expect(openGraph.imageWidth).toBe(1200);
		expect(openGraph.imageHeight).toBe(630);
		expect(openGraph.imageAlt).toBe('Card');
	});

	// Rule: a bare-path image yields a url-only og:image, no dimension keys.
	it('emits a url-only image when dimensions are absent', () => {
		const { openGraph } = buildSocialProjections(
			bag({ settings: { url: siteUrl, title: 'Demo', seo: { ogImage: '/og.png' } } }),
			canonical
		);
		expect(openGraph.image).toBe('/og.png');
		expect(openGraph.imageWidth).toBeUndefined();
		expect(openGraph.imageHeight).toBeUndefined();
		expect(openGraph.imageAlt).toBeUndefined();
	});

	it('omits the image entirely when no share image is configured', () => {
		expect(buildSocialProjections(bag(), canonical).openGraph.image).toBeUndefined();
	});
});

describe('og:locale:alternate', () => {
	// Rule: alternates come from navigator siblings sharing a translationKey,
	// in underscore form, excluding self and the primary locale.
	it('derives alternates from sibling translations', () => {
		const { openGraph } = buildSocialProjections(
			bag({
				page: { url: '/about/', locale: 'en-US' },
				_navigator: {
					nodes: {
						'/about/': { url: '/about/', translationKey: 'about', locale: 'en-US' },
						'/nl/over/': { url: '/nl/over/', translationKey: 'about', locale: 'nl-NL' },
						'/contact/': { url: '/contact/', translationKey: 'contact', locale: 'fr-FR' }
					}
				}
			}),
			canonical
		);
		expect(openGraph.localeAlternate).toEqual(['nl_NL']);
	});

	it('omits localeAlternate when the page has no siblings', () => {
		expect(buildSocialProjections(bag(), canonical).openGraph.localeAlternate).toBeUndefined();
	});
});

describe('article:* gating', () => {
	const articleBag = (overrides = {}) =>
		bag({
			type: 'article',
			title: 'Post',
			sectionLabel: 'Blog',
			page: { url: '/blog/hello/', date: new Date('2026-01-02') },
			...overrides
		});

	// Rule: article:* only appears when the page projects as an article.
	it('omits article metadata for a non-article page', () => {
		expect(buildSocialProjections(bag({ title: 'About' }), canonical).openGraph.article).toBeUndefined();
	});

	// Dates arrive resolved rather than being derived here, so the kind is
	// already decided and this emits the value as it stands: a calendar date
	// stays a day, an instant stays a timestamp.
	const resolved = {
		datePublished: { kind: 'date', value: '2026-01-02', source: 'date' },
		dateModified: { kind: 'instant', value: '2026-03-04T09:00:00Z', source: ':git-modified' }
	};

	it('emits published time, section and author for an article', () => {
		const { openGraph } = buildSocialProjections(
			articleBag({ schema: { person: { name: 'Jane' } } }),
			'https://www.example.com/blog/hello/',
			resolved
		);
		expect(openGraph.article.publishedTime).toBe('2026-01-02');
		expect(openGraph.article.modifiedTime).toBe('2026-03-04T09:00:00Z');
		expect(openGraph.article.section).toBe('Blog');
		expect(openGraph.article.authors).toEqual(['Jane']);
	});

	// No date resolved means no claim made, where the old chain floored to
	// `page.date` and published the file's birthtime.
	it('omits the times when nothing resolved', () => {
		const { openGraph } = buildSocialProjections(articleBag(), canonical);

		expect(openGraph.article.publishedTime).toBeUndefined();
		expect(openGraph.article.modifiedTime).toBeUndefined();
	});

	// Author chain: Person preferred, else the primary entity (Organization).
	it('falls the author back to the Organization when no Person is set', () => {
		const { openGraph } = buildSocialProjections(
			articleBag({ schema: { organization: { name: 'Acme' } } }),
			'https://www.example.com/blog/hello/'
		);
		expect(openGraph.article.authors).toEqual(['Acme']);
	});

	// The JSON-LD floor org is for validity only; OG names no author it was not given.
	it('names no author when no Person or Organization is configured', () => {
		const { openGraph } = buildSocialProjections(articleBag(), canonical);
		expect(openGraph.article.authors).toBeUndefined();
	});

	// Rule: article:tag mirrors the `topics` convention, always as an array.
	it('projects topics as article tags', () => {
		const { openGraph } = buildSocialProjections(
			articleBag({ topics: ['eleventy', 'seo'] }),
			'https://www.example.com/blog/hello/'
		);
		expect(openGraph.article.tags).toEqual(['eleventy', 'seo']);
	});

	it('coerces a single string topic to a one-element tag array', () => {
		const { openGraph } = buildSocialProjections(
			articleBag({ topics: 'eleventy' }),
			'https://www.example.com/blog/hello/'
		);
		expect(openGraph.article.tags).toEqual(['eleventy']);
	});

	it('omits article tags when no topics are set', () => {
		expect(buildSocialProjections(articleBag(), 'https://www.example.com/blog/hello/').openGraph.article.tags).toBeUndefined();
	});
});

describe('twitter duplicate suppression', () => {
	// Rule: Twitter inherits from OG, so an override equal to its OG counterpart
	// is dropped rather than emitted as noise.
	it('drops twitter overrides that equal their OG counterpart', () => {
		const { twitter } = buildSocialProjections(
			bag({
				title: 'About',
				description: 'About us',
				settings: { url: siteUrl, title: 'Demo', seo: { ogImage: '/og.png' } },
				seo: { twitterTitle: 'About', twitterDescription: 'About us', twitterImage: '/og.png' }
			}),
			canonical
		);
		expect(twitter.title).toBeUndefined();
		expect(twitter.description).toBeUndefined();
		expect(twitter.image).toBeUndefined();
	});

	it('keeps twitter overrides that differ from OG', () => {
		const { twitter } = buildSocialProjections(
			bag({
				title: 'About',
				description: 'About us',
				settings: { url: siteUrl, title: 'Demo', seo: { ogImage: '/og.png' } },
				seo: { twitterTitle: 'Different', twitterDescription: 'Also different', twitterImage: '/twitter.png' }
			}),
			canonical
		);
		expect(twitter.title).toBe('Different');
		expect(twitter.description).toBe('Also different');
		expect(twitter.image).toBe('/twitter.png');
	});

	it('carries twitter:site from page or site settings', () => {
		const { twitter } = buildSocialProjections(bag({ seo: { twitterSite: '@demo' } }), canonical);
		expect(twitter.site).toBe('@demo');
	});
});

// `defaultLocale` and `defaultLanguage` are documented as aliases, but this
// projection read the raw `defaultLanguage` key, so a site that set only
// `defaultLocale` shipped no og:locale on any page.
describe('the default-locale alias', () => {
	it('emits og:locale when the site sets defaultLocale alone', () => {
		const { openGraph } = buildSocialProjections(
			{
				settings: { url: siteUrl, title: 'Demo Site', defaultLocale: 'en-GB' },
				page: { url: '/about/' },
				title: 'About'
			},
			canonical
		);

		expect(openGraph.locale).toBe('en_GB');
	});

	it('emits og:locale when the site sets defaultLanguage alone', () => {
		const { openGraph } = buildSocialProjections(bag({ title: 'About' }), canonical);

		expect(openGraph.locale).toBe('en');
	});

	it('lets a page override the site default', () => {
		const { openGraph } = buildSocialProjections(
			{
				settings: { url: siteUrl, title: 'Demo Site', defaultLocale: 'en-GB' },
				page: { url: '/over/', locale: 'nl-BE' },
				title: 'Over'
			},
			canonical
		);

		expect(openGraph.locale).toBe('nl_BE');
	});
});

// The og:image chain used `??`, which only falls through on nullish, so a page
// carrying anything else unusable got no image at all rather than the site
// default. `false` is now the way to say "no share card for this page".
describe('the og:image fallback chain', () => {
	const withImages = ({ page, site }) =>
		buildSocialProjections(
			{
				settings: { url: siteUrl, title: 'Demo Site', defaultLanguage: 'en', seo: { ogImage: site } },
				page: { url: '/about/' },
				title: 'About',
				ogImage: page
			},
			canonical
		).openGraph;

	it('falls back to the site default when the page value is unusable', () => {
		const unresolvedComputed = () => '/never.jpg';

		expect(withImages({ page: unresolvedComputed, site: '/site.jpg' }).image).toBe('/site.jpg');
		expect(withImages({ page: '', site: '/site.jpg' }).image).toBe('/site.jpg');
	});

	it('lets the page win when it has a real image', () => {
		expect(withImages({ page: '/page.jpg', site: '/site.jpg' }).image).toBe('/page.jpg');
	});

	it('emits no image at all when the page opts out with false', () => {
		expect(withImages({ page: false, site: '/site.jpg' }).image).toBeUndefined();
	});

	it('carries alt and dimensions when they are known', () => {
		const og = withImages({ page: { url: '/p.jpg', alt: 'P', width: 1200, height: 630 } });

		expect(og.image).toBe('/p.jpg');
		expect(og.imageAlt).toBe('P');
		expect(og.imageWidth).toBe(1200);
		expect(og.imageHeight).toBe(630);
	});
});

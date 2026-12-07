import { describe, it, expect } from 'vitest';
import { deriveBaselineState, etcZoneOffset, resolveMode } from '../state.js';

const derive = (settings) => deriveBaselineState(settings, {}, {}).settings;
const deriveOptions = (options) => deriveBaselineState({}, options, {}).options;

describe('resolveMode', () => {
	it('takes options.mode first', () => {
		expect(resolveMode({ mode: 'staging' }, { ELEVENTY_ENV: 'production', ELEVENTY_RUN_MODE: 'build' })).toBe(
			'staging'
		);
	});

	it('skips an options.mode that is not a string', () => {
		expect(resolveMode({ mode: true }, { ELEVENTY_RUN_MODE: 'build' })).toBe('production');
	});

	it('falls back to ELEVENTY_ENV', () => {
		expect(resolveMode({}, { ELEVENTY_ENV: 'development', ELEVENTY_RUN_MODE: 'build' })).toBe('development');
	});

	it('falls back to the run mode: a build is production, the rest development', () => {
		expect(resolveMode({}, { ELEVENTY_RUN_MODE: 'build' })).toBe('production');
		expect(resolveMode({}, { ELEVENTY_RUN_MODE: 'serve' })).toBe('development');
		expect(resolveMode({}, { ELEVENTY_RUN_MODE: 'watch' })).toBe('development');
		expect(resolveMode({}, {})).toBe('development');
	});
});

describe('deriveBaselineState — options.mode', () => {
	const derived = (options, mode) => deriveBaselineState({}, options, { mode }).options;

	it('carries the resolved mode', () => {
		expect(derived({}, 'staging').mode).toBe('staging');
	});

	it('turns the navigator on unless the mode is production', () => {
		expect(derived({}, 'development').navigator).toBe(true);
		expect(derived({}, 'staging').navigator).toBe(true);
		expect(derived({}, 'production').navigator).toBe(false);
	});

	it('lets an explicit navigator win over the mode', () => {
		expect(derived({ navigator: false }, 'development').navigator).toBe(false);
		expect(derived({ navigator: true }, 'production').navigator).toBe(true);
	});

	it('resolves the page default inside the object form', () => {
		expect(derived({ navigator: { inspectorDepth: 2 } }, 'development').navigator).toEqual({
			inspectorDepth: 2,
			template: true
		});
		expect(derived({ navigator: { inspectorDepth: 2 } }, 'production').navigator.template).toBe(false);
		expect(derived({ navigator: { template: false } }, 'development').navigator.template).toBe(false);
	});
});

describe('deriveBaselineState — settings.url', () => {
	it('keeps an absolute http(s) URL', () => {
		expect(derive({ url: 'https://www.example.com/' }).url).toBe('https://www.example.com/');
		expect(derive({ url: 'http://localhost:8080/' }).url).toBe('http://localhost:8080/');
	});

	// Returned as authored: the docs ask for an origin with no trailing slash,
	// so the screen rejects, it does not rewrite.
	it('leaves a valid url exactly as authored', () => {
		expect(derive({ url: 'https://www.example.com' }).url).toBe('https://www.example.com');
	});

	// A relative value is truthy, so every downstream `!settings.url` guard passes
	// and the schema graph ships relative @ids. Dropping it here is the fix.
	it('drops a relative URL so it behaves like an absent one', () => {
		expect(derive({ url: '/' }).url).toBeUndefined();
		expect(derive({ url: '/subpath/' }).url).toBeUndefined();
		expect(derive({ url: '' }).url).toBeUndefined();
	});

	it('drops a value that parses but is not http(s)', () => {
		expect(derive({ url: 'localhost:8080' }).url).toBeUndefined();
		expect(derive({ url: 'ftp://www.example.com/' }).url).toBeUndefined();
	});

	it('drops a non-string, and leaves an absent url absent', () => {
		expect(derive({ url: 42 }).url).toBeUndefined();
		expect(derive({}).url).toBeUndefined();
	});
});

// `description` is documented in site-settings and was missing here, so it
// reached page context only on sites that also exposed a `settings` global.
// Where it did not, every page without its own description shipped none.
describe('deriveBaselineState — the identity keys page context reads', () => {
	it('carries title, tagline and description through', () => {
		const settings = derive({
			title: 'My Site',
			tagline: 'A tagline',
			description: 'The site-wide description.'
		});

		expect(settings.title).toBe('My Site');
		expect(settings.tagline).toBe('A tagline');
		expect(settings.description).toBe('The site-wide description.');
	});

	it('leaves an absent description absent rather than inventing one', () => {
		expect(derive({}).description).toBeUndefined();
	});
});

// Saying nothing and saying `false` are different requests. Unset means "the
// default is fine" and still prints the banner, the version line and one module
// summary; an explicit false means "be quiet" and drops all three.
describe('deriveBaselineState — verbosity', () => {
	it('is quiet by default, without being silent', () => {
		expect(deriveOptions({})).toMatchObject({ verbose: false, silent: false });
	});

	it('opts into the narrative on true', () => {
		expect(deriveOptions({ verbose: true })).toMatchObject({ verbose: true, silent: false });
	});

	it('treats an explicit false as a request for silence', () => {
		expect(deriveOptions({ verbose: false })).toMatchObject({ verbose: false, silent: true });
	});
});

// The head slice is rebuilt key by key, so a key left off the list never reaches
// page context. titleTemplate was lost that way once.
describe('deriveBaselineState — options.head', () => {
	it('carries the three head keys through', () => {
		const head = { titleSeparator: ' | ', titleTemplate: '%s | Docs', showGenerator: true };
		expect(deriveOptions({ head }).head).toEqual(head);
	});
});

// The image defaults live here rather than in the shortcode, because this is
// where every other default is applied. `media` rather than `image` as the
// namespace: it is the word already used for the output directory.
describe('deriveBaselineState — media.image', () => {
	const image = (options) => deriveOptions(options).media.image;

	it('applies cheap and safe defaults', () => {
		const defaults = image({});

		// `'auto'` re-encodes the full-size original, the most expensive
		// rendition in the set. It is opt-in.
		expect(defaults.widths).not.toContain('auto');
		// Modern formats first for negotiation, one every client can read last,
		// so the `<img>` fallback is readable by whoever took it.
		expect(defaults.formats).toEqual(['avif', 'webp', 'jpeg']);
		expect(defaults.sizes).toMatch(/max-width/);
	});

	it('lets a project replace any one of them', () => {
		expect(image({ media: { image: { widths: [640, 1280] } } }).widths).toEqual([640, 1280]);
	});

	it('leaves the keys a project did not set alone', () => {
		const resolved = image({ media: { image: { widths: [640] } } });

		expect(resolved.formats).toEqual(['avif', 'webp', 'jpeg']);
		expect(resolved.sizes).toBe(image({}).sizes);
	});

	// `auto` is prepended to Baseline's guess and never to somebody's answer, so
	// whether the value was authored has to travel with it rather than be
	// deduced at the call site.
	it('records whether sizes was authored', () => {
		expect(image({}).sizesAuthored).toBe(false);
		expect(image({ media: { image: { sizes: '50vw' } } }).sizesAuthored).toBe(true);
	});
});

describe('deriveBaselineState — options.assets', () => {
	const assets = (options) => deriveOptions(options).assets;

	it('resolves esbuild options', () => {
		expect(assets({ assets: { esbuild: { minify: false } } }).esbuild).toEqual({ minify: false });
		expect(assets({}).esbuild).toEqual({});
	});

	// This slice is validated by the module that reads it, and rebuilding it here
	// dropped every key not named: `postcss`, `fingerprint` and anything later.
	// The module's own tests passed throughout, because they bypass this.
	it('passes through the keys it does not resolve itself', () => {
		const resolved = assets({
			assets: {
				fingerprint: true,
				postcss: { entryPoints: ['index.css'] },
				esbuild: { entryPoints: ['index.js'] }
			}
		});

		expect(resolved.fingerprint).toBe(true);
		expect(resolved.postcss).toEqual({ entryPoints: ['index.css'] });
		expect(resolved.esbuild.entryPoints).toEqual(['index.js']);
	});
});

describe('deriveBaselineState — settings.timeZone', () => {
	it('stores the canonical name, however it was typed', () => {
		expect(derive({ timeZone: 'europe/amsterdam' }).timeZone).toBe('Europe/Amsterdam');
		expect(derive({ timeZone: 'Etc/UTC' }).timeZone).toBe('UTC');
		expect(derive({}).timeZone).toBe('UTC');
	});

	// `Intl` takes a fixed offset since ES2024 and the schema refuses it. Before,
	// the schema warned and the build then ran on the offset anyway.
	it('falls back to UTC for a fixed offset, as for a non-zone', () => {
		expect(derive({ timeZone: '+02:00' }).timeZone).toBe('UTC');
		expect(derive({ timeZone: 'Mars/Olympus' }).timeZone).toBe('UTC');
	});

	// A valid zone, so it is kept; index.js warns about it.
	it('keeps an Etc/GMT zone', () => {
		expect(derive({ timeZone: 'Etc/GMT+5' }).timeZone).toBe('Etc/GMT+5');
	});
});

describe('etcZoneOffset', () => {
	it('gives the real offset, sign turned the right way round', () => {
		expect(etcZoneOffset('Etc/GMT+5')).toBe('UTC-5');
		expect(etcZoneOffset('Etc/GMT-14')).toBe('UTC+14');
	});

	it('is undefined for every other zone', () => {
		expect(etcZoneOffset('UTC')).toBeUndefined();
		expect(etcZoneOffset('Europe/Amsterdam')).toBeUndefined();
	});
});

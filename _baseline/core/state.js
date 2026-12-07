/**
 * State derivation (composition root helper)
 *
 * Pure normalisation of user-supplied `settings` and `options` into the
 * resolved `state` shape modules read from. No eleventyConfig, no
 * environment reads beyond the `mode` argument, no side effects.
 *
 * Architecture layer:
 *   composition root (pure helper)
 *
 * System role:
 *   The single place that applies defaults, fallbacks, and feature
 *   inference. Extracted from the entry point so it can be reasoned
 *   about — and tested — without booting Eleventy.
 *
 * Why this exists:
 *   Keeping defaults and feature derivation tangled with eleventyConfig
 *   wiring made the entry point hard to scan. Pulling the pure half out
 *   leaves the composition root as a list of registration steps.
 *
 * Scope:
 *   Owns settings/options normalisation and the derived `features` map.
 *   Does not own validation (see core/schema.js) or any runtime wiring.
 *
 * Data flow:
 *   settings + options + { mode } → { settings, options, features }
 *
 * @param {import('./types.js').BaselineSettings} settings
 * @param {import('./types.js').BaselineOptions} options
 * @param {{ mode?: string }} [env]
 * @returns {import('./types.js').BaselineState & { features: Readonly<Record<string, boolean>> }}
 */
/**
 * Resolve `settings.url` to an absolute http(s) origin, or nothing.
 *
 * Consumers guard on presence rather than validity, so a relative value like
 * `/` passes every check and reaches the schema graph as a relative `@id`.
 * Dropping it here makes the malformed case behave like the absent one.
 *
 * @param {unknown} url - User-supplied `settings.url`.
 * @returns {string | undefined} Absolute href, or undefined if unusable.
 */
// Image defaults live here rather than in the shortcode, because this file is
// where every other default is applied. Cheap and safe: no `'auto'` width, which
// re-encodes the full-size original.
//
// `jpeg` is last in IMAGE_FORMATS and costs a third encode per width. It buys
// the one thing avif and webp cannot: a format every client can read. Without
// it the `<img>` fallback is a webp, so a client that took the fallback because
// it understood neither `<source>` was handed a third format it also may not
// understand. Order is `<source>` negotiation order, so nothing reaches jpeg
// that could use something better.
//
// IMAGE_SIZES is a fallback rather than a chosen value. The shortcode puts
// `auto` in front of it on lazy images, so it is only read where `auto` cannot
// resolve, and there a bounded guess beats `100vw`, which would send every such
// browser after the largest candidate under the viewport. The number itself is
// inherited and unexamined; nothing should present it as a considered default.
import { DEFAULT_SOURCES } from './dates/resolve.js';
import { isUsableTimeZone } from './schema.js';
import { resolveSiteUrl } from './utils/site-url.js';

const IMAGE_WIDTHS = [320, 640, 960, 1280, 1920];
const IMAGE_FORMATS = ['avif', 'webp', 'jpeg'];
const IMAGE_SIZES = '(max-width: 768px) 100vw, 768px';

/**
 * Canonicalise a time zone, so `utc`, `GMT` and `Etc/UTC` all become `UTC` and
 * output is stable however it was typed. Unusable values fall back to UTC; the
 * schema is what reports them. Same check as the schema, so a fixed offset it
 * refuses is not then used anyway because `Intl` takes it.
 *
 * @param {unknown} zone
 * @returns {string}
 */
function resolveTimeZone(zone) {
	if (typeof zone !== 'string' || !zone.trim() || !isUsableTimeZone(zone)) return 'UTC';
	try {
		return new Intl.DateTimeFormat('en', { timeZone: zone.trim() }).resolvedOptions().timeZone;
	} catch {
		return 'UTC';
	}
}

/**
 * The real offset of an `Etc/GMT±N` zone. These count the sign backwards, the
 * POSIX way, so `Etc/GMT+5` is five hours behind UTC. Undefined for any other zone.
 *
 * @param {string} zone - A canonical time zone.
 * @returns {string | undefined}
 */
export function etcZoneOffset(zone) {
	const match = /^Etc\/GMT([+-])(\d{1,2})$/.exec(zone);
	if (!match) return undefined;
	return `UTC${match[1] === '+' ? '-' : '+'}${match[2]}`;
}

/**
 * Expand `:default` in a source list, which lets a caller prepend a key and
 * keep the rest rather than restating the whole chain.
 *
 * @param {string[] | undefined} list
 * @param {string[]} defaults
 * @returns {string[]}
 */
function resolveDateSources(list, defaults) {
	if (!Array.isArray(list)) return defaults;
	return list.flatMap((token) => (token === ':default' ? defaults : token));
}

/**
 * Resolve the mode: `options.mode`, then ELEVENTY_ENV, then the run mode.
 * Eleventy sets ELEVENTY_RUN_MODE before it loads the config file.
 *
 * @param {{ mode?: string }} options
 * @param {Record<string, string | undefined>} env - Pass `process.env`.
 * @returns {string}
 */
export function resolveMode(options, env) {
	const optionMode = typeof options.mode === 'string' ? options.mode : undefined;
	return optionMode || env.ELEVENTY_ENV || (env.ELEVENTY_RUN_MODE === 'build' ? 'production' : 'development');
}

export function deriveBaselineState(settings, options, { mode } = {}) {
	const isDev = mode !== 'production';
	const navigator = options.navigator ?? isDev;

	const resolvedSettings = {
		title: settings.title,
		tagline: settings.tagline,
		description: settings.description,
		url: resolveSiteUrl(settings.url),
		noindex: settings.noindex ?? false,
		defaultLanguage: settings.defaultLanguage,
		defaultLocale: settings.defaultLocale,
		timeZone: resolveTimeZone(settings.timeZone),
		languages: settings.languages,
		head: settings.head,
		seo: settings.seo
	};

	const resolvedOptions = {
		// Quiet by default: the banner, the version line and one module summary,
		// and nothing else. `verbose: true` opts into the full narrative.
		mode,
		verbose: options.verbose ?? false,
		// `verbose: false` is a stronger statement than saying nothing. Absent
		// means "the default is fine"; an explicit false means "be quiet", and
		// that includes the three lines the default still prints.
		silent: options.verbose === false,
		multilang: options.multilingual ?? false,
		sitemap: options.sitemap ?? true,
		navigator:
			navigator && typeof navigator === 'object' ? { ...navigator, template: navigator.template ?? isDev } : navigator,
		head: {
			titleSeparator: options.head?.titleSeparator,
			titleTemplate: options.head?.titleTemplate,
			showGenerator: options.head?.showGenerator
		},
		// Spread first: this slice is validated by the module, which is where its
		// keys are read, so rebuilding it here dropped every one not named.
		assets: {
			...(options.assets ?? {}),
			esbuild: options.assets?.esbuild ?? {}
		},
		dates: {
			datePublished: resolveDateSources(options.dates?.datePublished, DEFAULT_SOURCES.datePublished),
			dateModified: resolveDateSources(options.dates?.dateModified, DEFAULT_SOURCES.dateModified)
		},
		media: {
			image: {
				widths: options.media?.image?.widths ?? IMAGE_WIDTHS,
				formats: options.media?.image?.formats ?? IMAGE_FORMATS,
				sizes: options.media?.image?.sizes ?? IMAGE_SIZES,
				// `auto` is prepended to Baseline's own guess and never to an answer
				// somebody gave. Resolution happens here, so the fact that it was a
				// guess has to travel with the value rather than be deduced later.
				sizesAuthored: options.media?.image?.sizes !== undefined
			}
		}
	};

	const features = Object.freeze({
		multilang: Boolean(resolvedOptions.multilang),
		sitemap: Boolean(resolvedOptions.sitemap),
		navigator: Boolean(resolvedOptions.navigator),
		head: true,
		assets: true
	});

	return Object.freeze({
		settings: Object.freeze(resolvedSettings),
		options: Object.freeze(resolvedOptions),
		features
	});
}

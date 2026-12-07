import fs from 'fs/promises';
import postcss from 'postcss';
import loadPostCSSConfig from 'postcss-load-config';
import buildFallbackPostCSSConfig from '../configs/postcss.config.js';
import { createLogger } from '../../../core/logging/index.js';

/**
 * PostCSS processor (processor)
 *
 * Processes a single CSS entrypoint through PostCSS and returns the text.
 * Used both by the `css` template format compile guard and by the
 * `inlinePostCSS` filter in the assets module.
 *
 * Architecture layer:
 *   module
 *
 * System role:
 *   Stateless processor called by `modules/assets/index.js`. Resolves the
 *   user's PostCSS config from the project root, falling back to the
 *   bundled Baseline config when none is found. Cached for the lifetime
 *   of the process.
 *
 * Lifecycle:
 *   build-time → invoked per matching entrypoint during template compile,
 *                or per-call from the inline filter
 *
 * Why this exists:
 *   Eleventy has no PostCSS hook of its own. A dedicated processor lets
 *   user configs win when present and keeps the bundled fallback out of
 *   the consumer's `node_modules` resolution path.
 *
 * Scope:
 *   Owns config resolution, caching, and the PostCSS call. Does not own
 *   the compile guard, the watch target, or markup wrapping; the assets
 *   module owns those.
 *
 * Data flow:
 *   entrypoint path → PostCSS pipeline → processed CSS text
 */

const log = createLogger('assets-postcss');

// Resolve user PostCSS config from the project root (cwd), not the Eleventy input dir.
const configRoot = process.cwd();
let cachedConfig = null;

async function getPostCSSConfig(mode) {
	if (cachedConfig) return cachedConfig;

	try {
		// Prefer the consuming project's PostCSS config (postcss.config.* or package.json#postcss).
		cachedConfig = await loadPostCSSConfig({}, configRoot);
	} catch {
		// If none is found, fall back to the bundled Baseline config to keep builds working.
		const { plugins, ...options } = buildFallbackPostCSSConfig(mode);
		cachedConfig = { plugins, options };
	}
	return cachedConfig;
}

/**
 * Process a CSS file through PostCSS.
 * Reads from disk, uses project postcss.config.js or bundled fallback.
 * Config is cached for the lifetime of the process.
 *
 * @param {string} cssFilePath - Absolute path to the entry file.
 * @param {string} [mode] - The resolved `options.mode`.
 * @returns {Promise<string>} Processed CSS text, or an error comment on failure.
 */
export default async function assetsPostCSS(cssFilePath, mode) {
	try {
		const cssContent = await fs.readFile(cssFilePath, 'utf8');
		const { plugins, options } = await getPostCSSConfig(mode);

		const result = await postcss(plugins).process(cssContent, {
			...options,
			from: cssFilePath
		});

		// Return raw CSS; markup wrapping is handled in the plugin registration.
		return result.css;
	} catch (error) {
		// A build must not ship a page whose stylesheet did not compile: there is
		// no useful site on the other side of it. The dev server is the exception,
		// where a dead watch loop is worse than an unstyled reload.
		if (process.env.ELEVENTY_RUN_MODE === 'build') {
			throw new Error(`[baseline/assets-postcss] PostCSS failed for ${cssFilePath}: ${error?.message || error}`, {
				cause: error
			});
		}

		log.error('PostCSS failed.', error);
		// Serve mode: surface a safe CSS string so the page still reloads.
		return '/* Error processing CSS */';
	}
}

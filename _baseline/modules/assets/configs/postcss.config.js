import postcssImportExtGlob from 'postcss-import-ext-glob';
import postcssImport from 'postcss-import';
import postcssPresetEnv from 'postcss-preset-env';
import cssnano from 'cssnano'; // Import cssnano for minification

/**
 * Build the bundled fallback PostCSS config.
 *
 * Built on call rather than on import: the mode is resolved by the plugin,
 * after this module is imported.
 *
 * @param {string} [mode] - The resolved `options.mode`.
 * @returns {{ map: boolean, plugins: import('postcss').AcceptedPlugin[] }}
 */
export default function buildFallbackPostCSSConfig(mode) {
	const isProd = mode === 'production';
	const plugins = [
		postcssImportExtGlob,
		postcssImport,
		postcssPresetEnv({
			browsers: ['baseline widely available with downstream'],
			preserve: true
		})
	];

	if (isProd) {
		plugins.push(cssnano);
	}

	return {
		map: !isProd,
		plugins
	};
}

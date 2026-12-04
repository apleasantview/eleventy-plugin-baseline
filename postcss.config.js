import postcssImportExtGlob from 'postcss-import-ext-glob';
import postcssImport from 'postcss-import';
import postcssPresetEnv from 'postcss-preset-env';
import cssnano from 'cssnano';
import utopia from 'postcss-utopia';

const isProd = process.env.ELEVENTY_ENV === 'production';

const plugins = [
	postcssImportExtGlob(),
	postcssImport(),
	utopia(),
	postcssPresetEnv({
		browsers: ['baseline widely available with downstream'],
		preserve: true
	})
];

if (isProd) {
	plugins.push(cssnano({ preset: 'default' }));
}

const config = {
	map: isProd ? false : { inline: true },
	plugins
};

export default config;

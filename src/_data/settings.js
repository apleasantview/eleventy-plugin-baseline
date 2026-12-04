// Loaded here so the file reads its own environment, whatever imported it first.
import 'dotenv/config';

// Parse and scheme-check. Anything that is not an http(s) URL resolves to undefined.
const baseUrl = URL.parse(process.env.BASELINE_URL ?? '');
const siteUrl = baseUrl?.protocol === 'https:' || baseUrl?.protocol === 'http:' ? baseUrl.href : undefined;
const absolute = (path) => (siteUrl ? new URL(path, siteUrl).href : undefined);

export default {
	title: 'Eleventy Baseline',
	tagline: 'Start building your site and skip the setup work.',
	url: siteUrl,
	noindex: false,

	defaultLanguage: 'en',
	languages: {
		en: {
			contentDir: 'content/en/',
			locale: 'en',
			languageName: 'English',
			title: 'Eleventy Baseline',
			tagline: 'Start building your site and skip the setup work.',
			homeLabel: 'Home'
		},
		nl: {
			contentDir: 'content/nl/',
			locale: 'nl',
			languageName: 'Nederlands',
			title: 'Eleventy Baseline',
			tagline: 'Start met het bouwen aan je site en sla de setup over.',
			homeLabel: 'Home'
		},
		fr: {
			contentDir: 'content/fr/',
			locale: 'fr',
			languageName: 'Français',
			title: 'Eleventy Baseline',
			tagline: 'Commencez à construire votre site sans vous occuper de la configuration.',
			homeLabel: 'Accueil'
		}
	},

	head: {
		link: [
			{ rel: 'stylesheet', href: '/assets/css/index.css' },
			{ rel: 'me', href: 'https://mastodon.social/@crisverstraeten' },
			{ rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
			{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
			{ rel: 'shortcut icon', href: '/favicon.ico' },
			{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
			{ rel: 'manifest', href: '/site.webmanifest' }
		],
		script: [
			// Sets color-scheme inline as well as the theme: capo sorts the
			// color-scheme meta below the stylesheet, where it comes too late to
			// paint the canvas on a cold load. The inline style outranks the
			// stylesheet for good, so theme-switcher.js keeps it in step.
			// localStorage can throw when site data is blocked; the system theme
			// applies then.
			{
				content:
					"var r=document.documentElement;var t;try{t=localStorage.getItem('theme')}catch(e){}if(t==='light'||t==='dark'){r.dataset.theme=t;r.style.colorScheme=t}else{r.style.colorScheme='light dark'}"
			},
			{ src: '/assets/js/index.js', defer: true },
			{ src: '/assets/js/vendor/index.js', defer: true }
		],
		meta: [
			{ name: 'color-scheme', content: 'light dark' },
			{ name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
			{ name: 'theme-color', content: '#22272e', media: '(prefers-color-scheme: dark)' }
		]
	},

	seo: {
		preserveQueryParams: false,
		ogImage: siteUrl ? { url: absolute('/og.jpg'), width: 1200, height: 630, alt: 'Eleventy Baseline' } : null,
		openGraph: { type: 'website' },
		twitter: { card: 'summary_large_image' }
	}
};

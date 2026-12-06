// Font Awesome Free 7, solid "circle-half-stroke", "sun" and "moon" (CC BY 4.0).
function icon(viewBox, d) {
	return '<svg aria-hidden="true" focusable="false" viewBox="' + viewBox + '" fill="currentColor" width="16" height="16"><path d="' + d + '"/></svg>';
}

var ICONS = {
	system: icon('0 0 512 512', 'M448 256c0-106-86-192-192-192l0 384c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z'),
	light: icon('0 -32 576 576', 'M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20.6 11.7s-16.3-4.4-20.6-11.7L211.9 439.7 107.2 466c-8.2 2-16.8-.4-22.8-6.3S76 445 78 436.8l26.2-104.7-92.6-55.5C4.4 272.2 0 264.4 0 256s4.4-16.3 11.7-20.6L104.3 179.9 78 75.1c-2-8.2 .3-16.8 6.3-22.8S99 44 107.2 46l104.7 26.2 55.5-92.6 1.8-2.6c4.5-5.7 11.4-9.1 18.8-9.1zm0 144a144 144 0 1 0 0 288 144 144 0 1 0 0-288z'),
	dark: icon('0 0 512 512', 'M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 0z')
};

export function themeSwitcher() {
	var root = document.documentElement;

	/* The base of an theme is an absence rather than a value: following the
	 * system means holding no opinion, so it removes the attribute instead of
	 * setting one. */
	var themes = [{ name: 'theme', base: 'system', values: ['system', 'light', 'dark'] }];

	/* Storage can throw when site data is blocked. The theme still applies for
	 * this page; it just isn't remembered. */
	function read(key) {
		try {
			return localStorage.getItem(key);
		} catch {
			return null;
		}
	}

	function store(key, value) {
		try {
			if (value) localStorage.setItem(key, value);
			else localStorage.removeItem(key);
		} catch {
			/* Not remembered; nothing else to do. */
		}
	}

	function current(theme) {
		return read(theme.name) || root.dataset[theme.name] || theme.base;
	}

	function toggle(theme) {
		return document.querySelector('[data-' + theme.name + '-toggle]');
	}

	function cap(word) {
		return word.charAt(0).toUpperCase() + word.slice(1);
	}

	/* color-scheme is inline (head script, see settings.js), so it moves with
	 * the theme or form controls and scrollbars stay on the old one. */
	function apply(theme, value) {
		if (value === theme.base) {
			delete root.dataset[theme.name];
			root.style.colorScheme = 'light dark';
			store(theme.name, null);
		} else {
			root.dataset[theme.name] = value;
			root.style.colorScheme = value;
			store(theme.name, value);
		}
		paint();
	}

	/* Every control repaints on every change, so two controls for the same theme
	 * can never disagree about what is applied. Painting never applies, so they
	 * cannot chase each other. */
	function paint() {
		themes.forEach(function (theme) {
			var button = toggle(theme);
			var value = current(theme);
			if (button) button.innerHTML = ICONS[value] + '<span class="sr-only">' + cap(theme.name) + ': ' + cap(value) + '</span>';
		});
	}

	themes.forEach(function (theme) {
		var button = toggle(theme);
		if (!button) return;

		button.addEventListener('click', function () {
			var next = theme.values[(theme.values.indexOf(current(theme)) + 1) % theme.values.length];
			apply(theme, next);
		});
	});

	paint();
}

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
			if (button) button.textContent = cap(theme.name) + ': ' + cap(current(theme));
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

// Copy button for each code bar. The status span is the screen reader feedback too.

// Font Awesome Free 7, regular "copy" (CC BY 4.0).
const ICON =
	'<svg aria-hidden="true" viewBox="0 0 448 512" fill="currentColor" width="14" height="16"><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>';

export function codeCopy() {
	document.querySelectorAll('.c-code').forEach((block) => {
		const bar = block.querySelector('.c-code__bar');
		const code = block.querySelector('pre > code');
		if (!bar || !code) return;

		const lang = bar.querySelector('.c-code__lang')?.textContent;

		const status = document.createElement('span');
		status.className = 'c-code__status';
		status.setAttribute('role', 'status');

		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'c-code__copy';
		button.setAttribute('aria-label', lang ? `Copy ${lang} code` : 'Copy code');
		button.innerHTML = `${ICON}<span class="c-code__copy-text">Copy</span>`;

		let timer;
		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(code.innerText.trim());
				status.textContent = 'Copied';
			} catch {
				status.textContent = 'Copy failed';
			}
			clearTimeout(timer);
			timer = setTimeout(() => (status.textContent = ''), 2000);
		});

		bar.append(status, button);
	});
}

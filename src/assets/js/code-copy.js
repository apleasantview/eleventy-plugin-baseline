// Copy button for each code bar. The status span is the screen reader feedback too.

// Font Awesome Free 7, regular "copy" and solid "check" (CC BY 4.0).
const ICON =
	'<svg class="c-code__icon" aria-hidden="true" viewBox="0 0 448 512" fill="currentColor" width="14" height="16"><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>';
const CHECK =
	'<svg class="c-code__icon c-code__icon--done" aria-hidden="true" viewBox="0 0 448 512" fill="currentColor" width="14" height="16"><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>';

// VoiceOver skips a message identical to the last one; a trailing no-break space makes it new.
let lastMessage = '';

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
		button.innerHTML = `${ICON}${CHECK}<span class="c-code__copy-text">Copy</span><span class="sr-only">${lang ? ` ${lang}` : ''} code</span>`;

		let timer;
		const report = (ok) => {
			let message = ok ? 'Copied' : 'Copy failed';
			if (message === lastMessage) message += String.fromCharCode(160);
			lastMessage = message;

			button.toggleAttribute('data-copied', ok);
			status.textContent = message;
			clearTimeout(timer);
			timer = setTimeout(() => {
				button.removeAttribute('data-copied');
				status.textContent = '';
			}, 2000);
		};

		button.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(code.innerText.trim());
				report(true);
			} catch {
				report(false);
			}
		});

		bar.append(status, button);
	});
}

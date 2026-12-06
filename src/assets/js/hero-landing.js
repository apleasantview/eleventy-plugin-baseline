// The hero logos drop into place one by one on a spring, then stay still.
// The tokens only exist without a reduced-motion preference: no tokens, no motion.
export function heroLanding() {
	const logos = document.querySelectorAll('.hero-illustration .hero-logo');
	const tokens = getComputedStyle(document.documentElement);
	const token = (name) => tokens.getPropertyValue(name).trim();
	const duration = parseFloat(token('--anim-land-duration'));
	if (!logos.length || !duration) return;

	const delay = parseFloat(token('--anim-land-delay'));
	const stagger = parseFloat(token('--anim-land-stagger'));
	const from = `0 calc(${token('--anim-land-distance')} * -1)`;

	logos.forEach((logo, i) => {
		const timing = { delay: delay + i * stagger, fill: 'backwards' };
		logo.animate({ translate: [from, '0 0'] }, { ...timing, duration, easing: token('--anim-spring-ease') });
		// Its own ease: the spring would push opacity past 1 and back, a flicker.
		logo.animate({ opacity: [0, 1] }, { ...timing, duration: duration / 2, easing: 'ease-out' });
	});
}

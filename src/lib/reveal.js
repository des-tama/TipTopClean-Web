// Scroll animations that work in every browser.
// Elements are fully visible without JavaScript; with JavaScript they start hidden
// (see `html.js` rules in app.css) and get the `in` class when they scroll into view.

const reduced = () =>
	typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Svelte action: adds `in` when the element enters the viewport.
 * @param {HTMLElement} node
 * @param {{ delay?: number }} [opts]
 */
export function reveal(node, opts = {}) {
	if (opts.delay) node.style.setProperty('--d', `${opts.delay}ms`);
	if (reduced() || !('IntersectionObserver' in window)) {
		node.classList.add('in');
		return {};
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					node.classList.add('in');
					io.disconnect();
				}
			}
		},
		{ threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);
	return { destroy: () => io.disconnect() };
}

/**
 * Svelte action: sets `--p` (0 → 1) on the element as the page scrolls through `distance` px.
 * @param {HTMLElement} node
 * @param {{ distance?: number }} [opts]
 */
export function scrollProgress(node, opts = {}) {
	if (reduced()) return {};
	const distance = opts.distance ?? 900;
	let frame = 0;
	const update = () => {
		frame = 0;
		const p = Math.min(1, Math.max(0, window.scrollY / distance));
		node.style.setProperty('--p', p.toFixed(3));
	};
	const onScroll = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};
	window.addEventListener('scroll', onScroll, { passive: true });
	update();
	return {
		destroy() {
			window.removeEventListener('scroll', onScroll);
			if (frame) cancelAnimationFrame(frame);
		}
	};
}

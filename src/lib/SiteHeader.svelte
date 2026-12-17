<script>
	import { base } from '$app/paths';
	import Logo from '$lib/Logo.svelte';
	import { site } from '$lib/config.js';
	let { home = true } = $props();
	const h = (id) => (home ? `#${id}` : `${base}/#${id}`);
</script>

<header>
	<nav class="wrap">
		<a class="brand" href="{base}/" aria-label="{site.gameName} — Beranda">
			<Logo size={40} />
			<span>TipTop <span class="g">Clean</span></span>
		</a>
		<div class="links">
			<a href={h('cara-main')}>Cara Main</a>
			<a href={h('wilayah')}>Wilayah</a>
			<a href={h('multiplayer')}>Multiplayer</a>
			<a href="{base}/privacy-policy/">Privasi</a>
			<a class="cta" href={site.playStoreUrl} target="_blank" rel="noopener">Main Sekarang</a>
		</div>
	</nav>
</header>

<style>
	header {
		position: sticky; top: 0; z-index: 20;
		background: rgba(11, 22, 56, 0.82);
		backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}
	nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; padding-top: 14px; padding-bottom: 14px; }
	.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink); font-weight: 700; font-size: 22px; }
	.brand .g { color: var(--leaf); }
	.links { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; font-weight: 500; }
	.links a { color: var(--ink); text-decoration: none; }
	.links a:hover { color: var(--leaf); }
	.links .cta { background: var(--leaf); color: var(--leaf-ink); font-weight: 600; padding: 10px 20px; border-radius: 999px; transition: transform 0.25s var(--spring); }
	.links .cta:hover { color: var(--leaf-ink); transform: translateY(-2px); }
	@media (max-width: 720px) {
		.links { gap: 6px 16px; font-size: 15px; }
		.links .cta { padding: 8px 14px; }
	}
</style>

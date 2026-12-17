<script>
	import { base } from '$app/paths';
	import { site } from '$lib/config.js';
</script>

<footer>
	<div class="wrap row">
		<span class="brand">TipTop <span class="g">Clean</span></span>
		<div class="links">
			<a href="{base}/privacy-policy/">Kebijakan Privasi</a>
			<a href="mailto:{site.contactEmail}">{site.contactEmail}</a>
		</div>
		<span>© {site.copyrightYear} {site.developerName}</span>
	</div>
</footer>

<style>
	footer { border-top: 1px solid rgba(255, 255, 255, 0.1); padding: 40px 0; color: var(--muted); font-size: 15px; }
	.row { display: flex; flex-wrap: wrap; gap: 16px 24px; justify-content: space-between; align-items: center; }
	.brand { font-weight: 700; font-size: 20px; color: var(--ink); }
	.g { color: var(--leaf); }
	.links { display: flex; flex-wrap: wrap; gap: 8px 24px; }
</style>

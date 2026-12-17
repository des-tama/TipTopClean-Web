<script>
	import { site } from '$lib/config.js';
	let { showNote = true } = $props();
</script>

<div class="play">
	<a class="play-btn" href={site.playStoreUrl} target="_blank" rel="noopener">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.5v17l14-8.5z" /></svg>
		{site.playButtonLabel}
	</a>
	{#if showNote && site.playButtonNote}
		<p class="note">{site.playButtonNote}</p>
	{/if}
</div>

<style>
	.play { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
	.play-btn {
		display: inline-flex; align-items: center; gap: 12px;
		min-height: 64px; padding: 0 32px; border-radius: 20px;
		background: var(--warm); color: var(--warm-ink);
		font: 700 22px/1 Fredoka, system-ui, sans-serif; letter-spacing: -0.01em; text-decoration: none;
		box-shadow: 0 7px 0 #c48f1f, 0 14px 30px rgba(255, 207, 92, 0.22);
		transition: transform 0.15s var(--spring), box-shadow 0.15s;
	}
	.play-btn:hover { color: var(--warm-ink); transform: translateY(-2px); box-shadow: 0 9px 0 #c48f1f, 0 18px 36px rgba(255, 207, 92, 0.3); }
	.play-btn:active { transform: translateY(6px); box-shadow: 0 1px 0 #c48f1f, 0 6px 14px rgba(255, 207, 92, 0.2); }
	.note { margin: 0; font-size: 16px; color: var(--muted); }
</style>

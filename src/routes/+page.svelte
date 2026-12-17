<script>
	import SiteHeader from '$lib/SiteHeader.svelte';
	import SiteFooter from '$lib/SiteFooter.svelte';
	import PlayButton from '$lib/PlayButton.svelte';
	import { site } from '$lib/config.js';
	import { reveal, scrollProgress } from '$lib/reveal.js';
	import { base } from '$app/paths';

	const trash = [
		'botol plastik', 'kaleng', 'kantong kresek', 'kardus', 'kulit pisang', 'ban bekas',
		'gelas plastik', 'botol kaca', 'koran', 'kotak susu', 'sandal jepit', 'wadah styrofoam',
		'bungkus keripik', 'botol sampo', 'masker', 'sepatu bekas', 'ponsel rusak', 'bola lampu'
	];

	const steps = [
		{ n: 1, c: 'var(--leaf)', ink: 'var(--leaf-ink)', h: 'Ketuk sampah', p: 'Putar Bumi dan ketuk sampah untuk mengambilnya. Sampah masuk ke nampan.' },
		{ n: 2, c: 'var(--warm)', ink: 'var(--warm-ink)', h: 'Kumpulkan tiga', p: 'Tiga sampah yang sama otomatis didaur ulang. Jangan sampai 7 kotak penuh!' },
		{ n: 3, c: 'var(--sky)', ink: '#04203F', h: 'Bumi kembali bersih', p: 'Daur ulang semua sampah di wilayah itu, lalu lanjut ke wilayah berikutnya.' }
	];

	const regions = [
		{ n: 1, c: '#5FD38A', ink: '#06321A', name: 'Indonesia', sub: 'Mulai di sini', p: 'Kenali dasar-dasarnya: tiga sampah yang sama, nampan 7 kotak.' },
		{ n: 2, c: '#3FA4EC', ink: '#04203F', name: 'Asia Tenggara', sub: 'Kapal & tumpukan runtuh', p: 'Kapal kargo membuang sampah baru. Ambil dari atas tumpukan dulu.' },
		{ n: 3, c: '#3FA4EC', ink: '#04203F', name: 'Samudra Pasifik', sub: 'Pesawat & kantong terbang', p: 'Sampah jatuh dari langit, kantong kresek melayang terbawa angin.' },
		{ n: 4, c: '#FF6B5A', ink: '#3C0E0A', name: 'Afrika & Eropa', sub: 'Sampah berbahaya', p: 'Amankan baterai dan tong limbah sebelum hitung mundur habis.' },
		{ n: 5, c: '#FFCF5C', ink: '#2A1D00', name: 'Seluruh Dunia', sub: 'Siang & malam', p: 'Semua tantangan sekaligus. Sisi malam hanya diterangi lampu kota.' }
	];

	const tilts = [-3, 0, 3];
	const shots = site.screenshots.map((s, i) => ({
		label: s.label,
		tilt: tilts[i % 3],
		src: s.file ? `${base}/screenshots/${s.file}` : ''
	}));
</script>

<svelte:head>
	<title>{site.gameName}: {site.edition} — Game puzzle bersihkan Bumi</title>
	<meta name="description" content="Bumi tertutup sampah. Ketuk tiga sampah yang sama untuk mendaur ulangnya. Jelajahi 5 wilayah atau main multiplayer sampai 10 pemain." />
	<meta property="og:title" content="{site.gameName}: {site.edition}" />
	<meta property="og:description" content="Game puzzle santai 3D: bersihkan Bumi dengan mengetuk tiga sampah yang sama." />
</svelte:head>

<SiteHeader />

<main>
	<!-- HERO -->
	<section id="top" class="hero stars">
		<div class="wrap hero-row">
			<div class="hero-copy">
				{#if site.closedTesting}
					<p class="badge">
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
						Uji coba tertutup di Google Play
					</p>
				{/if}
				<h1 class="title" aria-label="TipTop Clean">
					<span class="word" aria-hidden="true">{#each 'TipTop'.split('') as ch, i}<span class="ch" style="--i:{i}">{ch}</span>{/each}</span>
					<span class="word" aria-hidden="true">{#each 'Clean'.split('') as ch, i}<span class="ch g" style="--i:{i + 7}">{ch}</span>{/each}</span>
				</h1>
				<p class="edition">EARTH EDITION</p>
				<p class="lead">Bumi tertutup sampah. Ketuk tiga sampah yang sama untuk mendaur ulangnya, sampai Bumi kembali biru dan hijau.</p>
				<div class="hero-cta">
					<PlayButton />
				</div>
			</div>

			<div class="hero-art">
				<div class="globe" use:scrollProgress={{ distance: 900 }}>
					<div class="glow" aria-hidden="true"></div>
					<svg role="img" aria-label="Bumi yang tertutup sampah" viewBox="0 0 200 200" class="earth">
						<defs>
							<radialGradient id="oc" cx="38%" cy="32%" r="80%"><stop offset="0" stop-color="#3FA4EC" /><stop offset=".6" stop-color="#145CB0" /><stop offset="1" stop-color="#07275E" /></radialGradient>
							<radialGradient id="sh" cx="34%" cy="30%" r="85%"><stop offset=".45" stop-color="#000814" stop-opacity="0" /><stop offset="1" stop-color="#000814" stop-opacity=".75" /></radialGradient>
						</defs>
						<circle cx="100" cy="100" r="74" fill="url(#oc)" />
						<g class="land">
							<path d="M58,70c10,-14 34,-14 40,-3c6,10 -3,19 -13,22c-8,3 -5,16 -16,19c-11,3 -19,-8 -19,-18c-2,-8 3,-14 8,-20z" fill="#4EA85F" />
							<path d="M108,104c11,-5 28,-3 30,8c3,11 -5,22 -14,27c-8,5 -16,3 -19,-8c-3,-8 -5,-22 3,-27z" fill="#4EA85F" />
							<path d="M112,58c8,-3 19,0 22,5c3,6 -5,11 -14,11c-6,0 -11,-3 -11,-8c0,-3 1,-6 3,-8z" fill="#4EA85F" />
						</g>
						<circle cx="100" cy="100" r="74" fill="url(#sh)" />
						<g class="litter">
							<rect x="74" y="78" width="7" height="14" rx="2.5" fill="#7FD3F7" transform="rotate(-20 77 85)" />
							<rect x="122" y="120" width="8" height="10" rx="1.5" fill="#FF6B5A" />
							<circle cx="94" cy="132" r="4" fill="#FFCF5C" />
							<rect x="128" y="70" width="9" height="8" rx="1" fill="#C89B6D" transform="rotate(15 132 74)" />
							<rect x="62" y="110" width="6" height="12" rx="2" fill="#E9EDF5" transform="rotate(25 65 116)" />
							<circle cx="112" cy="92" r="3.5" fill="#B18CFF" />
						</g>
					</svg>
					<svg class="ring spin" aria-hidden="true" viewBox="18 18 72 72">
						<path d="M57.6,27.2A27,27 0,0 1,77.4 67.5M74.6,71.2A27,27 0,0 1,30.8 67.9M28.6,63.7A27,27 0,0 1,50.4 27.2" fill="none" stroke="#5FD38A" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1 4" />
						<path d="M80.5,64.6l-1.2,7.6l-6.6,-3.9zM27.9,72.0l-1.6,-7.5l7.4,0.6zM51.1,22.9l4.8,6.0l-7.2,2.0z" fill="#5FD38A" />
					</svg>
					<svg class="float bob f1" aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="4" rx="1" fill="#E9EDF5" /><rect x="6" y="6" width="12" height="16" rx="4" fill="#7FD3F7" /><rect x="6" y="11" width="12" height="4" fill="#3FA4EC" /></svg>
					<svg class="float bob f2" aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2" fill="#FF6B5A" /><rect x="5" y="9" width="14" height="5" fill="#FFCF5C" /><ellipse cx="12" cy="4" rx="7" ry="1.6" fill="#C9D0DD" /></svg>
					<svg class="float bob f3" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 8h14l-1.5 13h-11z" fill="#E9EDF5" opacity=".9" /><path d="M8 8c0-3 1.5-5 4-5s4 2 4 5" fill="none" stroke="#E9EDF5" stroke-width="1.6" /></svg>
					<svg class="float bob f4" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 18c3-9 9-14 15-14-1 7-6 13-15 14z" fill="#FFCF5C" /></svg>
				</div>
			</div>
		</div>
	</section>

	<!-- TRASH TICKER -->
	<div class="ticker" aria-label="18 jenis sampah di dalam game">
		<div class="track">
			{#each [0, 1] as k}
				<span aria-hidden={k === 1}>{#each trash as t}{t} <b>♻</b> {/each}</span>
			{/each}
		</div>
	</div>

	<!-- HOW TO PLAY -->
	<section id="cara-main" class="wrap section">
		<div class="head reveal" use:reveal>
			<p class="eyebrow">CARA MAIN</p>
			<h2>Tiga yang sama, langsung didaur ulang</h2>
			<p class="sub">Main pakai jempol. Geser untuk memutar Bumi, ketuk dua kali untuk zoom.</p>
		</div>

		<div class="tray panel" use:reveal>
			<div class="tray-top"><span>Nampan · 7 kotak</span><span class="ok">3 botol plastik → didaur ulang!</span></div>
			<div class="slots">
				{#each [0, 1, 2] as i}
					<div class="slot match" style="--d:{250 + i * 180}ms">
						<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1" fill="#E9EDF5" /><rect x="6" y="6" width="12" height="16" rx="4" fill="#7FD3F7" /><rect x="6" y="11" width="12" height="4" fill="#3FA4EC" /></svg>
					</div>
				{/each}
				<div class="slot"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2" fill="#FF6B5A" /><rect x="5" y="9" width="14" height="5" fill="#FFCF5C" /></svg></div>
				<div class="slot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18c3-9 9-14 15-14-1 7-6 13-15 14z" fill="#FFCF5C" /></svg></div>
				<div class="slot"></div>
				<div class="slot"></div>
			</div>
		</div>

		<div class="steps">
			{#each steps as s, i}
				<div class="step panel reveal" use:reveal={{ delay: i * 120 }}>
					<span class="num" style="background:{s.c};color:{s.ink}">{s.n}</span>
					<h3>{s.h}</h3>
					<p>{s.p}</p>
				</div>
			{/each}
		</div>

		<div class="tools reveal" use:reveal>
			<div class="tool">
				<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F2F6FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>
				<span><b>Kembalikan</b> <span class="m">· batalkan ambilan terakhir</span></span>
			</div>
			<div class="tool">
				<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFCF5C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 3v9a6 6 0 0 0 12 0V3" /><path d="M6 7h4M14 7h4" /></svg>
				<span><b>Magnet</b> <span class="m">· lengkapi tiga sampah otomatis</span></span>
			</div>
		</div>
	</section>

	<!-- REGIONS -->
	<section id="wilayah" class="regions-sec">
		<div class="wrap section">
			<div class="head reveal" use:reveal>
				<p class="eyebrow">PERJALANAN</p>
				<h2>5 wilayah, makin seru</h2>
				<p class="sub">Mulai dari Indonesia, lalu bersihkan seluruh dunia. Tiap wilayah membawa tantangan baru.</p>
			</div>
			<div class="route" use:reveal>
				<div class="line" aria-hidden="true"></div>
				<ol class="regions">
					{#each regions as r, i}
						<li class="region" style="--d:{i * 140}ms">
							<span class="pin" style="background:{r.c};color:{r.ink};box-shadow:0 0 0 8px {r.c}33">{r.n}</span>
							<div class="rcard panel">
								<h3>{r.name}</h3>
								<p class="rsub" class:first={i === 0}>{r.sub}</p>
								<p>{r.p}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</section>

	<!-- MULTIPLAYER -->
	<section id="multiplayer" class="stars mp">
		<div class="wrap section mp-row">
			<div class="mp-copy">
				<p class="eyebrow reveal" use:reveal>MULTIPLAYER</p>
				<h2 class="reveal" use:reveal>Satu Bumi, sampai 10 pemain</h2>
				<p class="sub left reveal" use:reveal>Berlomba realtime di Bumi yang sama selama 180 detik. Siapa paling banyak mendaur ulang, dia juaranya.</p>
				<ul class="feats">
					<li class="reveal" use:reveal={{ delay: 0 }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5FD38A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h7" /></svg><span>Buat room, bagikan <b>kode</b> atau <b>QR</b> ke teman</span></li>
					<li class="reveal" use:reveal={{ delay: 120 }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5FD38A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg><span>Temukan room <b>Terdekat</b> di sekitarmu</span></li>
					<li class="reveal" use:reveal={{ delay: 240 }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5FD38A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" /><path d="M9 12l2 2 4-4" /></svg><span>Server jadi wasit: yang paling cepat mengetuk, dia yang dapat</span></li>
				</ul>
			</div>
			<div class="board panel reveal" use:reveal>
				<p class="m small">Kode room</p>
				<p class="code">K7P2Q</p>
				<ol class="rank">
					<li class="me"><span class="pos">1</span><span>Kamu</span><b>24</b></li>
					<li><span class="pos">2</span><span>Raka</span><b>21</b></li>
					<li><span class="pos">3</span><span>Nadia</span><b>15</b></li>
				</ol>
				<p class="m small">Contoh papan skor akhir ronde</p>
			</div>
		</div>
	</section>

	<!-- GALLERY -->
	<section id="galeri" class="gallery">
		<div class="wrap section">
			<div class="head reveal" use:reveal>
				<p class="eyebrow">GALERI</p>
				<h2>Intip Bumi yang sedang dibersihkan</h2>
			</div>
			<div class="phones">
				{#each shots as s, i}
					<div class="phone reveal" use:reveal={{ delay: i * 140 }} style="--tilt:{s.tilt}deg">
						<div class="screen">
							{#if s.src}<img src={s.src} alt={s.label} loading="lazy" />{:else}<span>{s.label}</span>{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- CTA -->
	<section id="penguji" class="wrap section">
		<div class="cta reveal" use:reveal>
			<svg class="cta-ring spin" aria-hidden="true" viewBox="18 18 72 72"><path d="M57.6,27.2A27,27 0,0 1,77.4 67.5M74.6,71.2A27,27 0,0 1,30.8 67.9M28.6,63.7A27,27 0,0 1,50.4 27.2" fill="none" stroke="#5FD38A" stroke-width="3.4" stroke-linecap="round" /></svg>
			<div class="cta-copy">
				{#if site.closedTesting}
					<h2>Bantu selamatkan Bumi lebih dulu</h2>
					<p>{site.gameName} sedang uji coba tertutup. Ikuti dua langkah ini dengan akun Gmail yang sama, lalu tetap ikut selama {site.testingDays} hari ya!</p>
					<ol class="join">
						<li>
							<span class="jn">1</span>
							<div><b>Gabung grup penguji</b><small>Klik "Gabung ke grup" di halaman Google Groups.</small></div>
							<a class="btn btn-warm" href={site.testerGroupUrl} target="_blank" rel="noopener">Gabung Grup</a>
						</li>
						<li>
							<span class="jn">2</span>
							<div><b>Jadi penguji di Google Play</b><small>Klik "Jadi penguji", lalu instal game dari Play Store.</small></div>
							{#if site.testerOptInUrl}
								<a class="btn btn-leaf" href={site.testerOptInUrl} target="_blank" rel="noopener">Jadi Penguji</a>
							{:else}
								<span class="soon">Segera tersedia</span>
							{/if}
						</li>
					</ol>
					<p class="small-note">Ada kendala? Email <a href="mailto:{site.contactEmail}">{site.contactEmail}</a></p>
				{:else}
					<h2>Siap menyelamatkan Bumi?</h2>
					<p>Unduh {site.gameName} gratis di Google Play dan mulai bersihkan Bumi sekarang.</p>
				{/if}
			</div>
			{#if !site.closedTesting}
				<div class="cta-actions"><PlayButton showNote={false} /></div>
			{/if}
		</div>
	</section>
</main>

<SiteFooter />

<style>
	.section { padding-top: 120px; padding-bottom: 40px; }
	.head { text-align: center; max-width: 720px; margin: 0 auto; }
	h2 { margin-top: 12px; font-weight: 700; font-size: clamp(36px, 5vw, 54px); }
	.sub { margin: 16px 0 0; font-size: 19px; color: var(--soft); }
	.sub.left { text-align: left; }
	.m { color: var(--muted); }
	.small { margin: 0; font-size: 14px; }

	/* Hero */
	.hero { position: relative; padding: 64px 0 130px; }
	.hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 48px; }
	.hero-copy { flex: 1 1 460px; min-width: 0; position: relative; z-index: 1; }
	.badge { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 22px; background: rgba(255, 207, 92, 0.12); border: 1px solid rgba(255, 207, 92, 0.45); color: #ffe7a8; font-weight: 500; font-size: 15px; padding: 8px 16px; border-radius: 999px; }
	.title { font-weight: 700; font-size: clamp(56px, 8vw, 88px); line-height: 0.98; letter-spacing: -1px; text-shadow: 0 6px 28px rgba(90, 168, 255, 0.45); }
	.title .word { display: inline-block; white-space: nowrap; }
	.title .ch { display: inline-block; animation: drop 0.8s calc(0.15s + var(--i) * 0.06s) var(--spring) both; }
	.title .g { color: var(--leaf); text-shadow: 0 6px 28px rgba(95, 211, 138, 0.45); }
	main { overflow-x: clip; }
	@keyframes drop { from { opacity: 0; transform: translateY(-60px) scale(0.6); } }
	.edition { margin: 14px 0 0; font-weight: 600; font-size: 18px; letter-spacing: 0.42em; color: var(--warm); animation: up 0.8s 0.9s ease both; }
	.lead { margin: 26px 0 0; font-size: 21px; line-height: 1.55; max-width: 520px; color: var(--soft); animation: up 0.8s 1.05s ease both; }
	.hero-cta { margin-top: 36px; animation: up 0.8s 1.2s ease both; }
	@keyframes up { from { opacity: 0; transform: translateY(20px); } }

	.hero-art { flex: 1 1 440px; min-width: 0; display: flex; justify-content: center; }
	.globe { --p: 0; position: relative; width: min(480px, 100%); aspect-ratio: 1; transform: scale(calc(1 + var(--p) * 0.18)) translateY(calc(var(--p) * 60px)); will-change: transform; }
	.glow { position: absolute; inset: 8%; border-radius: 50%; box-shadow: 0 0 120px 30px rgba(63, 164, 236, 0.35); }
	.earth { position: absolute; inset: 0; width: 100%; height: 100%; }
	.litter { opacity: calc(1 - var(--p) * 1.4); transition: opacity 0.2s; }
	.ring { position: absolute; inset: -4%; width: 108%; height: 108%; }
	.float { position: absolute; }
	.f1 { width: 11%; left: -2%; top: 18%; }
	.f2 { width: 9.5%; right: 2%; top: 8%; animation-delay: -1.5s; }
	.f3 { width: 12%; right: 0; bottom: 14%; animation-delay: -3s; }
	.f4 { width: 9%; left: 10%; bottom: 4%; animation-delay: -2.2s; }

	/* Ticker */
	.ticker { background: var(--leaf); color: var(--leaf-ink); padding: 16px 0; overflow: hidden; transform: rotate(-1.5deg); margin: -40px -20px 0; position: relative; z-index: 2; }
	.track { display: flex; width: max-content; font-weight: 600; font-size: 24px; white-space: nowrap; animation: ticker 50s linear infinite; }
	.track span { padding-right: 12px; }
	.track b { font-weight: 600; margin: 0 8px; }

	/* Tray */
	.tray { margin: 64px auto 0; max-width: 760px; border-radius: 28px; padding: 28px; }
	.tray-top { display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; margin-bottom: 16px; font-size: 15px; color: var(--muted); }
	.tray-top .ok { color: var(--leaf); font-weight: 600; }
	.slots { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 10px; }
	.slot { aspect-ratio: 1; border-radius: 16px; background: rgba(255, 255, 255, 0.06); border: 1px solid var(--line); display: flex; align-items: center; justify-content: center; }
	.slot svg { width: 60%; }
	.slot.match { background: rgba(95, 211, 138, 0.16); border: 2px solid var(--leaf); }
	:global(html.js) .tray .slot.match { opacity: 0; transform: translateY(-120px) scale(0.4) rotate(-30deg); transition: opacity 0.5s var(--d), transform 0.8s var(--spring) var(--d); }
	:global(html.js) .tray:global(.in) .slot.match { opacity: 1; transform: none; }
	.tray:global(.in) .ok { animation: up 0.6s 1s ease both; }

	.steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px; margin-top: 48px; }
	.step { border-radius: 26px; padding: 30px; }
	.num { display: inline-flex; width: 48px; height: 48px; border-radius: 50%; font-weight: 700; font-size: 22px; align-items: center; justify-content: center; }
	.step h3 { margin: 18px 0 8px; font-weight: 600; font-size: 24px; }
	.step p { margin: 0; color: var(--muted); }
	.tools { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin-top: 36px; }
	.tool { display: flex; align-items: center; gap: 14px; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--line); border-radius: 18px; padding: 14px 20px; }
	.tool b { font-weight: 600; }

	/* Regions */
	.regions-sec { background: linear-gradient(180deg, var(--bg), var(--bg-2)); padding-bottom: 80px; margin-top: 80px; }
	.route { position: relative; margin-top: 64px; }
	.line { position: absolute; left: 8%; right: 8%; top: 32px; border-top: 3px dashed rgba(95, 211, 138, 0.55); transform-origin: left; }
	:global(html.js) .route .line { transform: scaleX(0); transition: transform 1.4s var(--soft-ease) 0.2s; }
	:global(html.js) .route:global(.in) .line { transform: scaleX(1); }
	.regions { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 18px; }
	.region { display: flex; flex-direction: column; align-items: center; text-align: center; }
	:global(html.js) .route .region { opacity: 0; transform: translateY(40px); transition: opacity 0.6s var(--d), transform 0.8s var(--spring) var(--d); }
	:global(html.js) .route:global(.in) .region { opacity: 1; transform: none; }
	.pin { width: 64px; height: 64px; border-radius: 50%; font-weight: 700; font-size: 26px; display: flex; align-items: center; justify-content: center; }
	.rcard { margin-top: 20px; border-radius: 22px; padding: 22px; align-self: stretch; flex: 1; }
	.rcard h3 { font-weight: 600; font-size: 22px; }
	.rsub { margin: 6px 0 12px; color: var(--warm); font-weight: 500; font-size: 15px; }
	.rsub.first { color: var(--leaf); }
	.rcard p:last-child { margin: 0; font-size: 15px; color: var(--muted); }
	@media (max-width: 1080px) { .line { display: none; } }

	/* Multiplayer */
	.mp { padding-bottom: 80px; }
	.mp-row { display: flex; flex-wrap: wrap; gap: 56px; align-items: center; }
	.mp-copy { flex: 1 1 460px; min-width: 0; }
	.feats { list-style: none; margin: 30px 0 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
	.feats li { display: flex; gap: 14px; align-items: center; }
	.feats svg { flex: none; }
	.feats b { font-weight: 600; }
	.board { flex: 1 1 400px; min-width: 0; border-radius: 30px; padding: 32px; }
	.code { margin: 4px 0 0; font-weight: 700; font-size: 44px; letter-spacing: 0.18em; color: var(--warm); }
	.rank { list-style: none; margin: 24px 0 16px; padding: 0; display: flex; flex-direction: column; gap: 10px; }
	.rank li { display: flex; align-items: center; gap: 14px; background: rgba(255, 255, 255, 0.06); border-radius: 14px; padding: 12px 16px; }
	.rank li.me { outline: 2px solid var(--leaf); }
	.rank .pos { width: 22px; font-weight: 700; color: var(--warm); }
	.rank b { margin-left: auto; font-weight: 600; font-size: 18px; }

	/* Gallery */
	.gallery { background: var(--bg-2); padding-bottom: 100px; }
	.phones { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; margin-top: 56px; justify-items: center; }
	.phone { width: 100%; max-width: 280px; border-radius: 38px; background: #050b1e; border: 1px solid var(--line); padding: 10px; rotate: var(--tilt); }
	.phone:nth-child(2) { margin-top: 40px; }
	.screen { aspect-ratio: 9 / 19; border-radius: 30px; background: #132457; display: flex; align-items: center; justify-content: center; color: var(--muted); overflow: hidden; }
	.screen img { width: 100%; height: 100%; object-fit: cover; }

	/* CTA */
	.cta { position: relative; overflow: hidden; background: linear-gradient(135deg, #145cb0, var(--bg)); border: 1px solid var(--line); border-radius: 40px; padding: 64px 56px; display: flex; flex-wrap: wrap; gap: 32px 40px; align-items: center; justify-content: space-between; margin-bottom: 80px; }
	.cta-ring { position: absolute; right: -60px; top: -60px; width: 260px; height: 260px; opacity: 0.25; }
	.cta-copy { flex: 1 1 440px; min-width: 0; position: relative; }
	.cta-copy h2 { margin: 0; font-size: clamp(32px, 4vw, 48px); }
	.cta-copy p { margin: 18px 0 0; font-size: 19px; color: var(--soft); max-width: 720px; }
	.cta-actions { position: relative; }
	.join { list-style: none; margin: 28px 0 0; padding: 0; display: flex; flex-direction: column; gap: 14px; max-width: 760px; }
	.join li { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 18px; background: rgba(11, 22, 56, 0.55); border: 1px solid var(--line); border-radius: 22px; padding: 18px 20px; }
	.join li div { flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; }
	.join b { font-weight: 600; font-size: 20px; }
	.join small { color: var(--soft); font-size: 15px; }
	.jn { flex: none; width: 40px; height: 40px; border-radius: 50%; background: var(--warm); color: var(--warm-ink); font-weight: 700; display: flex; align-items: center; justify-content: center; }
	.join li:nth-child(2) .jn { background: var(--leaf); color: var(--leaf-ink); }
	.soon { padding: 12px 20px; border-radius: 999px; border: 1px dashed rgba(255, 255, 255, 0.35); color: var(--muted); font-weight: 500; }
	.small-note { font-size: 15px !important; color: var(--muted) !important; }

	@media (max-width: 640px) {
		.hero { padding-top: 40px; }
		.section { padding-top: 90px; }
		.cta { padding: 44px 28px; }
		.slots { gap: 6px; }
		.tray { padding: 18px; }
	}
</style>

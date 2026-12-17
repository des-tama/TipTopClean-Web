<script>
	import SiteHeader from '$lib/SiteHeader.svelte';
	import SiteFooter from '$lib/SiteFooter.svelte';
	import { site } from '$lib/config.js';
	import { reveal } from '$lib/reveal.js';

	const toc = {
		id: ['Ringkasan', 'Main sendiri', 'Multiplayer', 'Iklan (Google AdMob)', 'Analitik (Google Analytics)', 'Izin perangkat', 'Anak-anak', 'Keamanan & penghapusan', 'Hubungi kami'],
		en: ['Summary', 'Single player', 'Multiplayer', 'Ads (Google AdMob)', 'Analytics (Google Analytics)', 'Device permissions', 'Children', 'Security & deletion', 'Contact us']
	};
</script>

<svelte:head>
	<title>Kebijakan Privasi / Privacy Policy — {site.gameName}: {site.edition}</title>
	<meta name="description" content="Kebijakan privasi game {site.gameName}: {site.edition} ({site.packageId})." />
</svelte:head>

<SiteHeader home={false} />

<main>
	<section class="hero stars">
		<svg class="ring spin" aria-hidden="true" viewBox="18 18 72 72"><path d="M57.6,27.2A27,27 0,0 1,77.4 67.5M74.6,71.2A27,27 0,0 1,30.8 67.9M28.6,63.7A27,27 0,0 1,50.4 27.2" fill="none" stroke="#5FD38A" stroke-width="3" stroke-linecap="round" /></svg>
		<div class="wrap">
			<nav class="lang" aria-label="Bahasa / Language">
				<a href="#id">Indonesia</a>
				<a href="#en">English</a>
			</nav>
			<h1>Kebijakan Privasi <span class="m">/ Privacy Policy</span></h1>
			<p class="meta">{site.gameName}: {site.edition} · {site.packageId} · Developer: {site.developerName}</p>
		</div>
	</section>

	<!-- ===================== BAHASA INDONESIA ===================== -->
	<div id="id" class="wrap layout" lang="id">
		<aside class="toc panel">
			<p class="toc-h">DAFTAR ISI</p>
			<ol>{#each toc.id as t, i}<li><a href="#id-{i + 1}">{t}</a></li>{/each}</ol>
		</aside>
		<article class="body">
			<p class="intro reveal" use:reveal>Berlaku sejak <b>{site.privacyEffectiveDate.id}</b>. Kebijakan ini menjelaskan bagaimana game <b>{site.gameName}: {site.edition}</b> ("Game") yang dikembangkan oleh {site.developerName} ("kami") mengumpulkan, menggunakan, dan membagikan informasi.</p>

			<section id="id-1" class="card panel reveal" use:reveal>
				<h2>1. Ringkasan</h2>
				<p>Game tidak memerlukan akun. Kami tidak meminta email, nomor telepon, foto, kontak, atau lokasi presisi (GPS). Kami tidak menjual data Anda dan tidak memiliki database pemain.</p>
			</section>

			<section id="id-2" class="card panel reveal" use:reveal>
				<h2>2. Main sendiri</h2>
				<p>Mode main sendiri berjalan di perangkat dan bisa dimainkan tanpa internet. Pengaturan (suara, getar, bahasa, nama panggilan), progres wilayah, koin, serta koleksi teman dan telur disimpan hanya di perangkat Anda.</p>
				<p>Jika Game tertutup karena galat, laporan teknisnya (versi aplikasi, model perangkat, dan detail galat) disimpan di perangkat dan ditampilkan kepada Anda. Laporan ini tidak dikirim otomatis; Anda bisa menyalin dan mengirimkannya kepada kami jika mau.</p>
			</section>

			<section id="id-3" class="card panel reveal" use:reveal>
				<h2>3. Multiplayer</h2>
				<p>Saat Anda membuka Multiplayer, Game tersambung ke server kami melalui koneksi terenkripsi (WSS/TLS). Server menerima:</p>
				<div class="trio">
					<div class="chip leaf"><h3>Nama panggilan</h3><p>Maks. 16 karakter, terlihat oleh pemain di room yang sama. Jangan gunakan nama asli.</p></div>
					<div class="chip sky"><h3>Data permainan</h3><p>Kode room, ketukan, dan skor untuk menjalankan pertandingan. Alamat IP dipakai untuk koneksi dan batas anti-spam.</p></div>
					<div class="chip warm"><h3>Lokasi perkiraan</h3><p>Hanya saat Anda mengetuk "Terdekat". Dibulatkan ±1 km dan tidak pernah dikirim ke pemain lain (yang terlihat hanya jarak).</p></div>
				</div>
				<p>Room hanya disimpan di memori server dan dihapus otomatis: room yang menunggu setelah 30 menit, room yang selesai setelah 10 menit.</p>
			</section>

			<section id="id-4" class="card panel reveal" use:reveal>
				<h2>4. Iklan (Google AdMob)</h2>
				<p>Game menampilkan iklan banner, iklan layar penuh, dan iklan berhadiah (hanya jika Anda memilih "Tonton iklan" untuk Magnet). Google AdMob dapat mengumpulkan:</p>
				<ul>
					<li>Alamat IP (untuk memperkirakan lokasi umum)</li>
					<li>Interaksi dengan iklan, serta informasi diagnostik dan performa</li>
					<li>Pengenal perangkat seperti ID iklan Android dan app set ID</li>
				</ul>
				<p>Tujuan: menampilkan dan mengukur iklan, analitik, dan pencegahan penipuan.</p>
			</section>

			<section id="id-5" class="card panel reveal" use:reveal>
				<h2>5. Analitik (Google Analytics for Firebase)</h2>
				<p>Kami memakai Google Analytics for Firebase untuk memahami cara Game dimainkan secara agregat, misalnya wilayah mana yang paling sering dimainkan. Google Analytics dapat mengumpulkan:</p>
				<ul>
					<li>Pengenal instans aplikasi dan ID iklan Android</li>
					<li>Peristiwa penggunaan, seperti layar yang dibuka, sesi bermain, dan wilayah yang dimainkan</li>
					<li>Informasi perangkat umum (model, versi sistem operasi, bahasa)</li>
					<li>Lokasi umum yang diperkirakan dari alamat IP</li>
				</ul>
				<p>Data AdMob dan Google Analytics dikelola sesuai <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Kebijakan Privasi Google</a> dan <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">cara Google menggunakan data dari aplikasi partner</a>.</p>
			</section>

			<section id="id-6" class="card panel reveal" use:reveal>
				<h2>6. Izin perangkat</h2>
				<ul>
					<li><b>Lokasi perkiraan</b>: hanya untuk mencari room Terdekat. Boleh ditolak, Game tetap bisa dimainkan.</li>
					<li><b>Kamera (Mode AR)</b>: hanya dipakai saat Anda membuka Mode AR, untuk menampilkan objek 3D di sekitar Anda. Gambar kamera diproses di perangkat dan tidak dikirim ke kami. Foto AR hanya dibuat saat Anda menekan tombol foto, dan hanya dibagikan jika Anda memilihnya.</li>
					<li><b>Scan QR</b>: di Android memakai pemindai Google tanpa izin kamera; di iPhone memakai kamera. Gambar tidak disimpan atau dikirim.</li>
					<li><b>Getar</b>: untuk efek getar saat bermain.</li>
					<li><b>Bagikan</b>: kartu hasil dibuat di perangkat dan hanya dibagikan jika Anda memilihnya.</li>
				</ul>
				<p>Mode AR di Android berjalan di Google Play Services for AR (ARCore), yang disediakan oleh Google dan diatur oleh <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Kebijakan Privasi Google</a>. Di iPhone, Mode AR memakai ARKit dari Apple. Game juga dapat menampilkan permintaan ulasan Google Play; ulasan yang Anda tulis dikirim langsung ke Google.</p>
			</section>

			<section id="id-7" class="card panel reveal warn" use:reveal>
				<h2>7. Anak-anak</h2>
				<p>Game ditujukan untuk pengguna berusia <b>13 tahun ke atas</b> dan tidak ditujukan untuk anak di bawah 13 tahun. Kami tidak dengan sengaja mengumpulkan informasi pribadi dari anak di bawah 13 tahun.</p>
				<p>Jika Anda orang tua atau wali dan mengetahui anak Anda memberikan informasi pribadi kepada kami, misalnya nama panggilan di Multiplayer, hubungi kami lewat email di bawah dan kami akan menghapusnya.</p>
			</section>

			<section id="id-8" class="card panel reveal" use:reveal>
				<h2>8. Keamanan, pilihan, dan penghapusan</h2>
				<ul>
					<li>Semua koneksi dienkripsi saat transit (HTTPS/WSS dengan TLS).</li>
					<li>Setel ulang atau hapus ID iklan di Setelan &gt; Google &gt; Iklan.</li>
					<li>Hapus data di perangkat dengan menghapus data aplikasi atau meng-uninstall Game.</li>
					<li>Kirim permintaan penghapusan data lewat email di bawah.</li>
				</ul>
				<p>Kebijakan ini dapat diperbarui. Perubahan akan tampil di halaman ini dengan tanggal berlaku yang baru.</p>
			</section>

			<section id="id-9" class="contact reveal" use:reveal>
				<div><h2>9. Hubungi kami</h2><p>{site.developerName}</p></div>
				<a class="btn btn-warm" href="mailto:{site.contactEmail}">{site.contactEmail}</a>
			</section>
		</article>
	</div>

	<hr class="split" />

	<!-- ========================= ENGLISH ========================= -->
	<div id="en" class="wrap layout" lang="en">
		<aside class="toc panel">
			<p class="toc-h">CONTENTS</p>
			<ol>{#each toc.en as t, i}<li><a href="#en-{i + 1}">{t}</a></li>{/each}</ol>
		</aside>
		<article class="body">
			<h2 class="en-h">Privacy Policy</h2>
			<p class="intro reveal" use:reveal>Effective <b>{site.privacyEffectiveDate.en}</b>. This policy explains how the game <b>{site.gameName}: {site.edition}</b> (the "Game"), developed by {site.developerName} ("we"), collects, uses, and shares information.</p>

			<section id="en-1" class="card panel reveal" use:reveal>
				<h2>1. Summary</h2>
				<p>The Game does not require an account. We do not ask for your email, phone number, photos, contacts, or precise (GPS) location. We do not sell your data and we have no player database.</p>
			</section>

			<section id="en-2" class="card panel reveal" use:reveal>
				<h2>2. Single player</h2>
				<p>Single player runs on your device and works without internet. Settings (sound, vibration, language, nickname), region progress, coins, and your collection of companions and eggs are stored only on your device.</p>
				<p>If the Game closes because of an error, a technical report (app version, device model, and error details) is stored on your device and shown to you. It is not sent automatically; you can copy it and send it to us if you wish.</p>
			</section>

			<section id="en-3" class="card panel reveal" use:reveal>
				<h2>3. Multiplayer</h2>
				<p>When you open Multiplayer, the Game connects to our server over an encrypted connection (WSS/TLS). The server receives:</p>
				<div class="trio">
					<div class="chip leaf"><h3>Nickname</h3><p>Up to 16 characters, visible to players in the same room. Do not use your real name.</p></div>
					<div class="chip sky"><h3>Game data</h3><p>Room code, taps, and scores to run the match. Your IP address is used for the connection and anti-spam limits.</p></div>
					<div class="chip warm"><h3>Approximate location</h3><p>Only when you tap "Nearby". Rounded to about 1 km and never sent to other players (they only see the distance).</p></div>
				</div>
				<p>Rooms are kept only in server memory and deleted automatically: waiting rooms after 30 minutes, finished rooms after 10 minutes.</p>
			</section>

			<section id="en-4" class="card panel reveal" use:reveal>
				<h2>4. Ads (Google AdMob)</h2>
				<p>The Game shows banner, full-screen, and rewarded ads (rewarded only when you choose "Watch ad" for the Magnet). Google AdMob may collect:</p>
				<ul>
					<li>IP address (to estimate general location)</li>
					<li>Ad interactions, plus diagnostic and performance information</li>
					<li>Device identifiers such as the Android advertising ID and app set ID</li>
				</ul>
				<p>Purpose: serving and measuring ads, analytics, and fraud prevention.</p>
			</section>

			<section id="en-5" class="card panel reveal" use:reveal>
				<h2>5. Analytics (Google Analytics for Firebase)</h2>
				<p>We use Google Analytics for Firebase to understand how the Game is played in aggregate, for example which regions are played most. Google Analytics may collect:</p>
				<ul>
					<li>An app-instance identifier and the Android advertising ID</li>
					<li>Usage events, such as screens viewed, play sessions, and regions played</li>
					<li>General device information (model, OS version, language)</li>
					<li>General location estimated from the IP address</li>
				</ul>
				<p>AdMob and Google Analytics data is handled under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">how Google uses data from partner apps</a>.</p>
			</section>

			<section id="en-6" class="card panel reveal" use:reveal>
				<h2>6. Device permissions</h2>
				<ul>
					<li><b>Approximate location</b>: only to find Nearby rooms. You can decline and still play.</li>
					<li><b>Camera (AR Mode)</b>: used only when you open AR Mode, to show 3D objects around you. Camera images are processed on your device and are not sent to us. AR photos are created only when you tap the photo button, and shared only if you choose to.</li>
					<li><b>QR scan</b>: on Android, Google's scanner is used without camera permission; on iPhone, the camera is used. Images are not stored or sent.</li>
					<li><b>Vibration</b>: for haptic feedback while playing.</li>
					<li><b>Share</b>: result cards are created on your device and shared only if you choose to.</li>
				</ul>
				<p>AR Mode on Android runs on Google Play Services for AR (ARCore), which is provided by Google and governed by the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>. On iPhone, AR Mode uses Apple's ARKit. The Game may also show a Google Play review prompt; any review you write is sent directly to Google.</p>
			</section>

			<section id="en-7" class="card panel reveal warn" use:reveal>
				<h2>7. Children</h2>
				<p>The Game is intended for users aged <b>13 and older</b> and is not directed at children under 13. We do not knowingly collect personal information from children under 13.</p>
				<p>If you are a parent or guardian and learn that your child has given us personal information, such as a Multiplayer nickname, contact us at the email below and we will delete it.</p>
			</section>

			<section id="en-8" class="card panel reveal" use:reveal>
				<h2>8. Security, choices, and deletion</h2>
				<ul>
					<li>All connections are encrypted in transit (HTTPS/WSS with TLS).</li>
					<li>Reset or delete your advertising ID in Settings &gt; Google &gt; Ads.</li>
					<li>Delete on-device data by clearing the app's data or uninstalling the Game.</li>
					<li>Request deletion of your data by emailing us.</li>
				</ul>
				<p>We may update this policy. Changes will be posted on this page with a new effective date.</p>
			</section>

			<section id="en-9" class="contact reveal" use:reveal>
				<div><h2>9. Contact us</h2><p>{site.developerName}</p></div>
				<a class="btn btn-warm" href="mailto:{site.contactEmail}">{site.contactEmail}</a>
			</section>
		</article>
	</div>
</main>

<SiteFooter />

<style>
	.m { color: var(--muted); font-weight: 500; }
	.hero { position: relative; padding: 72px 0 64px; border-bottom: 1px solid rgba(255, 255, 255, 0.1); overflow: hidden; }
	.ring { position: absolute; right: 8%; top: 30px; width: 200px; height: 200px; opacity: 0.3; }
	.lang { display: inline-flex; padding: 4px; gap: 4px; border-radius: 999px; background: var(--panel); border: 1px solid var(--line); font-weight: 500; font-size: 15px; }
	.lang a { text-decoration: none; color: var(--muted); padding: 8px 16px; border-radius: 999px; }
	.lang a:first-child { background: var(--leaf); color: var(--leaf-ink); }
	.lang a:hover { color: var(--ink); }
	.lang a:first-child:hover { color: var(--leaf-ink); }
	h1 { margin-top: 24px; font-weight: 700; font-size: clamp(40px, 6vw, 64px); }
	h1 .m { font-size: 0.55em; }
	.meta { margin: 16px 0 0; color: var(--muted); }

	.layout { display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start; padding-top: 64px; padding-bottom: 72px; }
	.toc { flex: 1 1 240px; max-width: 280px; border-radius: 24px; padding: 24px; position: sticky; top: 96px; }
	.toc-h { margin: 0 0 12px; font-weight: 600; font-size: 13px; letter-spacing: 0.25em; color: var(--warm); }
	.toc ol { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; font-size: 15px; font-weight: 500; }
	.toc a { text-decoration: none; }
	.body { flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 22px; }
	.intro { margin: 0; font-size: 19px; color: var(--soft); }
	.intro b { color: var(--ink); font-weight: 600; }
	.en-h { font-size: 40px; font-weight: 700; }

	.card { border-radius: 24px; padding: 32px; }
	.card.warn { border: 2px solid var(--warm); }
	.card h2 { font-weight: 600; font-size: 28px; margin-bottom: 12px; }
	.card p, .card li { color: var(--soft); }
	.card p { margin: 0 0 12px; }
	.card p:last-child { margin-bottom: 0; }
	.card ul { margin: 0 0 12px; padding-left: 22px; }
	.card ul:last-child { margin-bottom: 0; }
	.card li + li { margin-top: 4px; }
	.card b { color: var(--ink); font-weight: 600; }

	.trio { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin: 18px 0; }
	.chip { border-radius: 18px; padding: 20px; }
	.chip h3 { font-weight: 600; font-size: 19px; margin-bottom: 8px; }
	.chip p { margin: 0; font-size: 15px; }
	.chip.leaf { background: rgba(95, 211, 138, 0.1); border: 1px solid rgba(95, 211, 138, 0.35); }
	.chip.sky { background: rgba(63, 164, 236, 0.1); border: 1px solid rgba(63, 164, 236, 0.35); }
	.chip.warm { background: rgba(255, 207, 92, 0.1); border: 1px solid rgba(255, 207, 92, 0.35); }

	.contact { background: linear-gradient(135deg, #145cb0, #132457); border-radius: 24px; padding: 32px; display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between; }
	.contact h2 { font-weight: 600; font-size: 28px; }
	.contact p { margin: 6px 0 0; color: var(--soft); }
	.split { border: none; border-top: 1px solid rgba(255, 255, 255, 0.1); margin: 0; }

	@media (max-width: 860px) {
		.toc { position: static; max-width: none; }
	}
	@media (max-width: 640px) {
		.card, .contact { padding: 24px; }
	}
</style>

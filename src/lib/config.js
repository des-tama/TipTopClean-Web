// ============================================================================
//  DATA SITUS — ubah di sini saja.
//  Semua link, email, nama developer, dan teks yang sering berubah diambil
//  dari file ini oleh halaman Beranda dan Kebijakan Privasi.
//  Setelah diubah: commit & push ke branch main, situs otomatis ter-deploy.
// ============================================================================

export const site = {
	// Nama game
	gameName: 'TipTop Clean',
	edition: 'Earth Edition',
	packageId: 'com.estawira.tiptopclean',

	// Developer
	developerName: 'Desta Wiji Pratama',
	contactEmail: 'estawiraspace@gmail.com',

	// Link Google Play (tombol "Get it on Google Play").
	// Saat masih closed testing, halaman ini hanya bisa dibuka penguji.
	playStoreUrl: 'https://play.google.com/store/apps/details?id=com.estawira.tiptopclean',
	playButtonLabel: 'Get it on Google Play',
	playButtonNote: 'Gratis dimainkan · Tanpa akun · Main sendiri bisa offline',

	// Uji coba tertutup (closed testing)
	// true = tampilkan lencana & ajakan jadi penguji. Ubah ke false setelah rilis produksi.
	closedTesting: true,
	// Google Group penguji. Penguji wajib bergabung ke grup ini dulu (langkah 1).
	testerGroupEmail: 'tiptopclean-tester@googlegroups.com',
	testerGroupUrl: 'https://groups.google.com/g/tiptopclean-tester',
	// Link opt-in penguji dari Play Console (tab Penguji), langkah 2.
	// Kosongkan '' jika belum ada: website menampilkan "segera tersedia".
	testerOptInUrl: 'https://play.google.com/apps/testing/com.estawira.tiptopclean',
	testerEmailSubject: 'Daftar Penguji TipTop Clean',
	testingDays: 14,

	// Screenshot galeri. Taruh file gambar di folder static/screenshots/,
	// lalu isi `file` dengan nama filenya (misal 'main.png'). Kosong = kotak placeholder.
	screenshots: [
		{ label: 'Bersihkan Bumi', file: '' },
		{ label: 'Pilih wilayah', file: '' },
		{ label: 'Multiplayer', file: '' }
	],

	// Kebijakan privasi
	privacyEffectiveDate: { id: '17 Desember 2026', en: 'December 17, 2026' },

	// Footer
	copyrightYear: 2026
};

/** Link pendaftaran penguji: opt-in Play Console jika ada, kalau tidak email. */
export const testerUrl = site.testerOptInUrl
	? site.testerOptInUrl
	: `mailto:${site.contactEmail}?subject=${encodeURIComponent(site.testerEmailSubject)}`;

# TipTop Clean Web

Situs publik game Android **TipTop Clean: Earth Edition** (`com.estawira.tiptopclean`), dibuat dengan SvelteKit.

- Beranda: https://des-tama.github.io/TipTopClean-Web/
- Kebijakan privasi: https://des-tama.github.io/TipTopClean-Web/privacy-policy/

## Mengubah data situs

Semua data yang sering berubah ada di **satu file**: [`src/lib/config.js`](src/lib/config.js)

| Data | Kunci di `config.js` |
| --- | --- |
| Nama developer | `developerName` |
| Email kontak | `contactEmail` |
| Link Google Play (tombol "Get it on Google Play") | `playStoreUrl` |
| Teks tombol & teks kecil di bawahnya | `playButtonLabel`, `playButtonNote` |
| Mode uji coba tertutup (lencana + ajakan jadi penguji) | `closedTesting` (`true`/`false`) |
| Google Group penguji | `testerGroupEmail`, `testerGroupUrl` |
| Link opt-in penguji dari Play Console | `testerOptInUrl` |
| Tanggal berlaku kebijakan privasi | `privacyEffectiveDate` |
| Screenshot galeri | `screenshots` (file di `static/screenshots/`) |
| Tahun copyright | `copyrightYear` |

Ubah nilainya, commit, lalu push ke `main`. Situs otomatis ter-deploy dalam 1–2 menit.

## Struktur

| Path | Isi |
| --- | --- |
| `src/routes/+page.svelte` | Beranda |
| `src/routes/privacy-policy/+page.svelte` | Kebijakan privasi (Indonesia & English) |
| `src/lib/` | Header, footer, tombol Google Play, logo, animasi scroll, `config.js` |
| `src/app.css` | Warna, font, dan gaya bersama |
| `static/` | File yang disalin apa adanya (favicon, screenshot) |
| `.github/workflows/deploy-pages.yml` | Build & deploy ke GitHub Pages setiap push ke `main` |

## Menjalankan di komputer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # hasil di folder build/
```

Font Fredoka (lisensi SIL OFL, lihat `src/lib/fonts/LICENSE-OFL.txt`) disertakan langsung, tanpa CDN.

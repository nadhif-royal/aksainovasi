# Aksa Inovasi Indonesia - Official Website

Repositori resmi website **Aksa Inovasi Indonesia** (`www.aksainovasi.com`), organisasi non-pemerintah (NGO) berlegalitas resmi pemerintah nasional Indonesia NIB yang berfokus pada pemberdayaan pemuda, inovasi sosial, dan kompetisi ilmiah tingkat nasional bersama **Pusat Bisnis Nasional (Pusbisnas)**.

> **Menyalakan `#LenteraDampak` bagi Negeri.**

## Tautan Resmi
- **Website Utama:** [www.aksainovasi.com](https://www.aksainovasi.com)
- **Pendaftaran Golden Quill 2027:** [s.id/GoldenQuill-Pendaftaran](https://s.id/GoldenQuill-Pendaftaran)
- **Guidebook Resmi:** [s.id/GoldenQuill-Guidebook](https://s.id/GoldenQuill-Guidebook)
- **Template Esai (Acuan Fleksibel):** [s.id/GoldenQuill-TemplateEsai](https://s.id/GoldenQuill-TemplateEsai)

## Program & Rekam Jejak

### Program Aktif
- **GOLDEN QUILL 2027 - National Essay Competition** (8 Desember 2026 - 6 Februari 2027): Kompetisi esai nasional 100% daring (*Full Submission Only*) dengan 12 kluster sub-tema utama + kategori Sub-Tema Lainnya, 12 *Best Paper Awards*, 3 *Special Distinction Awards*, serta paket fasilitas produk digital untuk seluruh peserta.

### Rekam Jejak Sebelumnya (Juli - September 2026)
- **SDGs Essay Indonesia 2026:** 250+ tim, 610+ peserta terdaftar, 150+ instansi terlibat.
- **SDGs Canvas Indonesia (BMCC) 2026:** 200+ tim, 565+ peserta terdaftar, 115+ instansi terlibat.
- **Total Dampak Gabungan:** 1.100+ peserta dan 450+ tim dari sekolah menengah serta perguruan tinggi di seluruh Indonesia (angka resmi guidebook).

## Teknologi

Astro (output statis) + Tailwind CSS v4 + TypeScript vanilla. Tanpa framework JavaScript di sisi klien, sehingga ringan dan cepat dibuka di HP.

| Kebutuhan | Cara |
| --- | --- |
| Menjalankan lokal | `npm install` lalu `npm run dev` (http://localhost:4321) |
| Build produksi | `npm run build` (hasil di `dist/`) |
| Pratinjau hasil build | `npm run preview` |
| Deploy | Hubungkan repo ke Vercel, preset **Astro**, tanpa pengaturan tambahan |

> Catatan hosting: paket Vercel Hobby hanya untuk penggunaan non-komersial. Karena lomba berbiaya, pertimbangkan Vercel Pro atau Cloudflare Pages.

## Cara Mengubah Isi

Semua teks dan angka ada di `src/data/`, bukan di halaman.

- `src/data/site.ts`: nomor WhatsApp, email, media sosial, tautan pendek.
- `src/data/golden-quill.ts`: tanggal tiap fase, biaya per gelombang, sub-tema, rubrik, hadiah, benefit, langkah, FAQ, daftar poster.
- `src/data/aksa.ts`: angka dampak SDGs Competition 2026, program, FAQ Beranda.
- Gambar ada di `src/assets/` (logo transparan hasil olahan di `src/assets/brand/`). Favicon di `public/`.

## Fitur Halaman

- **Berbasis fase:** tombol, badge, hitung mundur, dan tarif aktif berubah otomatis mengikuti tanggal (pra-pendaftaran, Early Bird, Normal, Last Call, pengumpulan, penjurian, selesai). Uji tampilan fase lain dengan `?fase=early`, `normal`, `last`, `upload`, `judging`, `done`.
- **Tab dengan tautan langsung:** `/golden-quill#faq`, `#jadwal`, `#poster`, dan seterusnya membuka tab yang sesuai. Tanpa JavaScript semua panel tampil berurutan.
- **Animasi pembuka** sekali per sesi (lewati dengan klik; `?nosplash` untuk mematikan, `?splash` untuk memaksa). Dihormati `prefers-reduced-motion`.
- Jadwal hidup, kalkulator biaya, pencari sub-tema, daftar periksa format, simpan tanggal (.ics), penampil poster.
- QRIS pembayaran tidak ditampilkan di web; peserta diarahkan ke guidebook, formulir pendaftaran, atau tautan alternatif `/pembayaran`.

## Struktur Direktori

```text
aksainovasi/
├── public/                 favicon, apple-touch-icon, og.jpg, robots.txt
├── src/
│   ├── assets/             logo, poster (3 slide), QR; brand/ = logo transparan
│   ├── components/         Nav, TabBar, PhaseCta, SectionHead, Footer
│   ├── data/               site.ts, golden-quill.ts, aksa.ts
│   ├── layouts/Base.astro  meta, SEO, fase, animasi pembuka
│   ├── pages/              index.astro, golden-quill.astro, 404.astro
│   ├── scripts/            ui.ts (tab, animasi), golden-quill.ts (interaksi lomba)
│   └── styles/global.css   token desain dan gaya
├── astro.config.mjs
├── vercel.json             tautan pendek dan header keamanan
├── LICENSE
└── README.md
```

## Kontak & Media Sosial Resmi

* **Instagram:** [@aksa_inovasi](https://www.instagram.com/aksa_inovasi/) & [@pusbisnas](https://www.instagram.com/pusbisnas/)
* **LinkedIn:** [Aksa Inovasi Indonesia](https://www.linkedin.com/company/aksa-inovasi/) & [Pusat Bisnis Nasional](https://www.linkedin.com/company/pusat-bisnis-nasional/)
* **Email:** aksainovasiindonesia@gmail.com
* **Website Kolaborator:** [www.pusbisnas.com](https://www.pusbisnas.com)

## Lisensi

Didistribusikan di bawah lisensi **MIT**. Lihat file `LICENSE` untuk informasi lebih lanjut.

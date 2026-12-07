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
- **Total Dampak Gabungan:** 1.175+ peserta dan 450+ tim dari sekolah menengah serta perguruan tinggi di seluruh Indonesia.

## Struktur Direktori

Situs statis biasa: tanpa build, tanpa instalasi. Buka `index.html` langsung di browser pun jalan.

```text
aksainovasi/
├── index.html              Beranda Aksa Inovasi (tab: Program, Tentang, Mengapa Bergabung, FAQ)
├── golden-quill.html       Halaman lomba (tab: Ringkasan, Sub-Tema, Biaya, Hadiah, Penilaian, Poster, FAQ)
├── 404.html                Halaman tidak ditemukan
├── daftar.html, guidebook.html, template.html, pembayaran.html   pintasan tautan
├── css/style.css           seluruh gaya
├── js/main.js              animasi pembuka, tab, menu, animasi gulir
├── js/golden-quill.js      hitung mundur, kalkulator biaya, pencari sub-tema, checklist, kalender
├── assets/                 logo, poster, QR (berkas asli) + img/ (versi ringan) + fonts/
├── favicon.ico, favicon.png, apple-touch-icon.png, og.jpg, robots.txt, sitemap-*.xml
├── vercel.json             pintasan tautan dan header keamanan (dipakai Vercel)
├── LICENSE
└── README.md
```

## Cara Memasang

1. Unggah seluruh isi folder ke repo GitHub (drag and drop), lalu commit.
2. Vercel: Add New Project, pilih repo ini, Framework Preset **Other**, kosongkan Build Command dan Output Directory, Deploy.
3. Domain: di Vercel buka Settings, Domains, tambahkan `aksainovasi.com` dan `www.aksainovasi.com`, lalu arahkan DNS di registrar sesuai petunjuk Vercel. Alamat `.vercel.app` tetap aktif.

> Catatan hosting: paket Vercel Hobby hanya untuk penggunaan non-komersial. Karena lomba berbiaya, pertimbangkan Vercel Pro atau Cloudflare Pages.

## Cara Mengubah Isi

- **Teks, harga, FAQ:** buka `golden-quill.html` atau `index.html`, cari kalimatnya (Ctrl+F), ubah, simpan.
- **Tanggal fase pendaftaran:** ada di `js/golden-quill.js` (cari `phaseTable`, `timeline`, `waves`) dan di skrip kecil dalam `<head>` kedua file HTML (cari `phaseTable`). Ubah ketiganya agar konsisten.
- **Nomor WhatsApp:** cari `6283898049886` dan `838-9804-9886` di seluruh berkas.
- **Warna dan gaya:** `css/style.css` dibuat dengan Tailwind sehingga satu baris panjang. Untuk perubahan desain yang besar, lebih aman memakai kode sumber Astro (disimpan terpisah).
- Uji tampilan fase lain dengan `golden-quill.html?fase=early`, `normal`, `last`, `upload`, `judging`, `done`. Animasi pembuka: `?splash` memaksa tampil, `?nosplash` mematikan.

## Kontak & Media Sosial Resmi

* **Instagram:** [@aksa_inovasi](https://www.instagram.com/aksa_inovasi/) & [@pusbisnas](https://www.instagram.com/pusbisnas/)
* **LinkedIn:** [Aksa Inovasi Indonesia](https://www.linkedin.com/company/aksa-inovasi/) & [Pusat Bisnis Nasional](https://www.linkedin.com/company/pusat-bisnis-nasional/)
* **Email:** aksainovasiindonesia@gmail.com
* **Website Kolaborator:** [www.pusbisnas.com](https://www.pusbisnas.com)

## Lisensi

Didistribusikan di bawah lisensi **MIT**. Lihat file `LICENSE` untuk informasi lebih lanjut.

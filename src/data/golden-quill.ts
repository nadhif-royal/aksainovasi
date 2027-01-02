// Data Golden Quill 2027. Sumber: Guidebook terbaru (Early Bird Batch 1 ditutup 26 Des 2026, Batch 2 dibuka 27 Des 2026).
// Semua tanggal memakai zona WIB (+07:00).

export const WIB = '+07:00';
export const at = (iso: string) => new Date(`${iso}${WIB}`).getTime();

export const gq = {
  name: 'GOLDEN QUILL 2027',
  subtitle: 'National Essay Competition',
  tagline: 'Tulis Gagasanmu. Beri Arah bagi Masa Depan.',
  slogan: "Empowering Critical Minds, Writing the Nation's Future.",
  theme: 'Menulis Masa Depan: Nalar Kritis Generasi Muda sebagai Katalis Inovasi dan Transformasi Indonesia',
  deadlineLabel: '31 Januari 2027, 23.59 WIB',
  prizeLabel: 'Total Hadiah Jutaan Rupiah',
  benefitValue: 'Rp1.200.000++',
};

// ---------- Fase pendaftaran (dipakai skrip fase dan tampilan) ----------
export type PhaseId = 'pre' | 'early' | 'normal' | 'last' | 'upload' | 'judging' | 'done';

export interface Phase {
  id: PhaseId;
  from: string; // ISO tanpa zona, WIB
  badge: string;
  countdownLabel: string;
  countdownTo: string | null;
}

export const phases: Phase[] = [
  { id: 'pre', from: '1970-01-01T00:00:00', badge: 'PENDAFTARAN DIBUKA 8 DESEMBER 2026', countdownLabel: 'Pendaftaran dibuka dalam', countdownTo: '2026-12-08T00:00:00' },
  { id: 'early', from: '2026-12-27T00:00:00', badge: 'EARLY BIRD BATCH 2 DIBUKA SAMPAI 10 JANUARI', countdownLabel: 'Early Bird Batch 2 berakhir dalam', countdownTo: '2027-01-11T00:00:00' },
  { id: 'normal', from: '2027-01-11T00:00:00', badge: 'HARGA NORMAL SAMPAI 20 JANUARI', countdownLabel: 'Harga Normal berakhir dalam', countdownTo: '2027-01-21T00:00:00' },
  { id: 'last', from: '2027-01-21T00:00:00', badge: 'LAST CALL, PENDAFTARAN TUTUP 30 JANUARI', countdownLabel: 'Pendaftaran ditutup dalam', countdownTo: '2027-01-31T00:00:00' },
  { id: 'upload', from: '2027-01-31T00:00:00', badge: 'PENDAFTARAN DITUTUP, UNGGAH NASKAH HARI INI', countdownLabel: 'Batas unggah naskah dalam', countdownTo: '2027-02-01T00:00:00' },
  { id: 'judging', from: '2027-02-01T00:00:00', badge: 'PENJURIAN NASKAH BERLANGSUNG', countdownLabel: 'Pengumuman pemenang dalam', countdownTo: '2027-02-06T00:00:00' },
  { id: 'done', from: '2027-02-06T00:00:00', badge: 'PEMENANG DIUMUMKAN 6 FEBRUARI 2027', countdownLabel: '', countdownTo: null },
];

// Versi ringkas untuk skrip di browser.
export const phaseTable = phases.map((p) => ({
  id: p.id,
  from: at(p.from),
  badge: p.badge,
  label: p.countdownLabel,
  to: p.countdownTo ? at(p.countdownTo) : null,
}));

// ---------- Lini masa ----------
export interface Stage {
  name: string;
  date: string;
  start: string;
  end: string;
  note?: string;
  tip?: string;
  closed?: boolean;
}

export const timeline: Stage[] = [
  { name: 'Early Bird Batch 1', tip: 'Kuota Early Bird Batch 1 (Rp15.000 individu, Rp20.000 tim) sudah terpenuhi dan gelombang ini ditutup. Peserta baru mendaftar lewat Early Bird Batch 2.', date: '8 sampai 26 Desember 2026', start: '2026-12-08T00:00:00', end: '2026-12-26T23:59:59', note: 'Kuota terpenuhi', closed: true },
  { name: 'Early Bird Batch 2', tip: 'Rp20.000 per karya untuk individu dan Rp25.000 untuk tim. Kuota terbatas, jadi daftar lebih awal lebih aman.', date: '27 Desember 2026 sampai 10 Januari 2027', start: '2026-12-27T00:00:00', end: '2027-01-10T23:59:59', note: 'Kuota terbatas' },
  { name: 'Gelombang 2: Normal Price', tip: 'Rp25.000 per karya untuk individu dan Rp30.000 untuk tim.', date: '11 sampai 20 Januari 2027', start: '2027-01-11T00:00:00', end: '2027-01-20T23:59:59' },
  { name: 'Gelombang 3: Last Call', tip: 'Rp34.000 per karya untuk individu dan Rp39.000 untuk tim. Siapkan bukti bayar sebelum mengisi formulir.', date: '21 sampai 26 Januari 2027', start: '2027-01-21T00:00:00', end: '2027-01-26T23:59:59' },
  { name: 'Gelombang Extended', tip: 'Kesempatan terakhir mendaftar dengan biaya Last Call. Pastikan naskahmu sudah hampir rampung.', date: '27 sampai 30 Januari 2027', start: '2027-01-27T00:00:00', end: '2027-01-30T23:59:59' },
  { name: 'Batas akhir pengumpulan karya', tip: 'Naskah PDF diunggah lewat formulir pengumpulan karya (tautannya dibagikan di grup WhatsApp resmi) paling lambat pukul 23.59 WIB. Setelah itu sistem tidak menerima karya baru.', date: '31 Januari 2027, pukul 23.59 WIB', start: '2027-01-31T00:00:00', end: '2027-01-31T23:59:59' },
  { name: 'Penjurian naskah', tip: 'Juri independen menilai naskah dengan rubrik lima aspek berbobot setara. Tidak ada babak presentasi.', date: '1 sampai 5 Februari 2027', start: '2027-02-01T00:00:00', end: '2027-02-05T23:59:59' },
  { name: 'Pengumuman pemenang', tip: 'Hasil diumumkan lewat Instagram resmi. Tautan benefit peserta dibagikan setelah pengumuman.', date: '6 Februari 2027', start: '2027-02-06T00:00:00', end: '2027-02-06T23:59:59' },
];

// Acara untuk file kalender (.ics) pada tombol Simpan Tanggal.
export const calendarEvents = [
  { title: 'Golden Quill 2027: pendaftaran dibuka', start: '2026-12-08T08:00:00', hours: 1 },
  { title: 'Golden Quill 2027: Early Bird Batch 2 berakhir hari ini', start: '2027-01-10T08:00:00', hours: 1 },
  { title: 'Golden Quill 2027: harga Normal berakhir hari ini', start: '2027-01-20T08:00:00', hours: 1 },
  { title: 'Golden Quill 2027: pendaftaran ditutup hari ini', start: '2027-01-30T08:00:00', hours: 1 },
  { title: 'Golden Quill 2027: batas unggah naskah 23.59 WIB', start: '2027-01-31T20:00:00', hours: 4 },
  { title: 'Golden Quill 2027: pengumuman pemenang', start: '2027-02-06T09:00:00', hours: 1 },
];

// ---------- Biaya ----------
export type WaveId = 'early' | 'normal' | 'last';
export const waves: { id: WaveId; name: string; period: string; individu: number; tim: number; was?: number }[] = [
  { id: 'early', name: 'Early Bird Batch 2', period: '27 Des sampai 10 Jan', individu: 20000, tim: 25000, was: 25000 },
  { id: 'normal', name: 'Normal', period: '11 sampai 20 Jan', individu: 25000, tim: 30000, was: 30000 },
  { id: 'last', name: 'Last Call dan Extended', period: '21 sampai 30 Jan', individu: 34000, tim: 39000, was: 39000 },
];

// Gelombang yang sudah ditutup (kuota terpenuhi), hanya untuk keterangan.
export const closedWave = { name: 'Early Bird Batch 1', period: '8 sampai 26 Des 2026', individu: 15000, tim: 20000 };

// ---------- Sub-tema ----------
export interface Topic { no: string; name: string; majors: string; focus: string; best: boolean }
export const topics: Topic[] = [
  { no: '1', name: 'Teknologi, AI dan Transformasi Digital', majors: 'Informatika, Sistem Informasi, Teknik Elektro, Sains Data, Robotika', focus: 'AI, robotika, dan IoT di sektor publik, keamanan siber, otomasi industri, sains data, pemerataan infrastruktur digital.', best: true },
  { no: '2', name: 'Sains, Bioteknologi dan Antariksa', majors: 'Biologi, Bioteknologi, Fisika, Kimia, Astronomi, Kedirgantaraan, MIPA', focus: 'Rekayasa genetika, bioteknologi pangan dan biomedis, riset sains dasar, astronomi, teknologi satelit dan antariksa.', best: true },
  { no: '3', name: 'Ekonomi, Bisnis, UMKM dan Keuangan', majors: 'Ekonomi, Manajemen, Bisnis, Akuntansi, Kewirausahaan', focus: 'Digitalisasi UMKM daerah, FinTech untuk inklusi keuangan, kewirausahaan pemuda, literasi investasi berkelanjutan, perluasan lapangan kerja.', best: true },
  { no: '4', name: 'Pendidikan, Literasi dan Pengembangan SDM', majors: 'Pendidikan, Psikologi, Sosiologi, Humaniora', focus: 'EdTech, kurikulum abad ke-21, pemerataan pendidikan daerah 3T, penguatan literasi nasional, kesiapan talenta Gen Z.', best: true },
  { no: '5', name: 'Kesehatan, Gizi dan Kesejahteraan Mental', majors: 'Kedokteran, Kesehatan Masyarakat, Gizi, Farmasi, Keperawatan, Psikologi', focus: 'HealthTech, penurunan stunting, gizi seimbang, kesehatan mental generasi muda, penguatan faskes primer daerah terpencil.', best: true },
  { no: '6', name: 'Lingkungan, Energi Terbarukan dan Ekonomi Sirkular', majors: 'Teknik Lingkungan, Kehutanan, Energi Terbarukan, Sains Alam', focus: 'Transisi energi bersih, ekonomi sirkular, pengelolaan dan daur ulang limbah, penurunan jejak karbon, mitigasi perubahan iklim.', best: true },
  { no: '7', name: 'Pangan, Pertanian dan Kemaritiman', majors: 'Pertanian, Teknologi Pangan, Peternakan, Perikanan, Kelautan', focus: 'Ketahanan pangan nasional, AgriTech, penanganan food waste, optimalisasi perikanan tangkap dan budidaya, ekonomi biru.', best: true },
  { no: '8', name: 'Hukum, Kebijakan Publik dan Pemerintahan', majors: 'Ilmu Hukum, Administrasi Publik, Ilmu Pemerintahan, Ilmu Politik', focus: 'Reformasi tata kelola birokrasi, penegakan hukum yang transparan, pengawasan partisipatif, penguatan demokrasi, HAM, pelayanan publik digital.', best: true },
  { no: '9', name: 'Geopolitik, Diplomasi dan Konflik Global', majors: 'Hubungan Internasional, Studi Keamanan, Ilmu Politik, Kajian Wilayah', focus: 'Dinamika geopolitik, strategi diplomasi Indonesia, mitigasi konflik dan perdamaian, keamanan internasional, pemulihan pascakonflik.', best: true },
  { no: '10', name: 'Sosial, Budaya, Media dan Pemberdayaan', majors: 'Ilmu Komunikasi, Sosiologi, Antropologi, Kesejahteraan Sosial', focus: 'Literasi media dan penangkalan disinformasi, kesetaraan gender dan disabilitas, pemberdayaan komunitas marjinal, ketimpangan sosial.', best: true },
  { no: '11', name: 'Pariwisata, Industri Kreatif dan Kearifan Lokal', majors: 'Pariwisata, Desain, Seni, Sastra, Ekonomi Kreatif', focus: 'Desa wisata berbasis komunitas, produk ekonomi kreatif lokal, pelestarian seni dan budaya adat, narasi lokal untuk pasar global.', best: true },
  { no: '12', name: 'Infrastruktur, Tata Ruang dan Mitigasi Bencana', majors: 'Perencanaan Wilayah Kota, Teknik Sipil, Arsitektur, Geografi', focus: 'Kota cerdas, transportasi publik ramah lingkungan, arsitektur hijau tangguh bencana, tata kelola risiko bencana berbasis komunitas.', best: true },
  { no: '+', name: 'Sub Tema Lainnya', majors: 'Lintas disiplin atau topik visioner di luar 12 kluster', focus: 'Tidak termasuk Best Paper Award, tetapi tetap memperebutkan Juara 1 sampai 3, Harapan, Special Distinction, dan Finalis Top 10, 25, 50.', best: false },
];

// ---------- Penilaian ----------
export const rubric = [
  { title: 'Ketajaman Analisis dan Urgensi Masalah', text: 'Akar masalah nyata, data kuantitatif atau kualitatif yang akurat dan terkini, solusi yang sesuai dengan masalah.' },
  { title: 'Orisinalitas dan Inovasi Solusi', text: 'Kebaruan dan keunikan gagasan serta relevansinya dengan kluster sub-tema yang dipilih.' },
  { title: 'Kelayakan Implementasi dan Dampak', text: 'Realistis diterapkan, pemangku kepentingan jelas, berpotensi diperluas dan berdampak berkelanjutan.' },
  { title: 'Struktur Argumentasi dan Kedalaman Riset', text: 'Alur logis dari Pendahuluan sampai Penutup, literatur bermutu, sitasi Harvard-Anglia tepat.' },
  { title: 'Tata Tulis dan Sistematika Penyajian', text: 'Patuh pada format Bab 4, ejaan Indonesia tertib, dokumen rapi.' },
];

// ---------- Daftar periksa format ----------
export const checklist = [
  'Kertas A4, margin kiri 4 cm, atas 3 cm, kanan 3 cm, bawah 3 cm',
  'Times New Roman 12 pt, judul 14 pt tebal rata tengah, spasi 1,5, rata kiri-kanan',
  'Baris pertama tiap paragraf menjorok 1 sampai 1,5 cm',
  'BAB 1 Pendahuluan, BAB 2 Pembahasan, BAB 3 Penutup ditulis eksplisit',
  'Sitasi dan daftar referensi gaya Harvard-Anglia, urut A sampai Z',
  'Halaman inti maksimal 20, seluruh dokumen maksimal 30',
  'PDF murni (bukan hasil scan), ukuran maksimal 25 MB',
  'Nama berkas: Nama Tim_Judul Esai.pdf (judul maksimal 6 kata pertama)',
];

// ---------- Hadiah dan benefit ----------
export const awards = [
  { title: 'Juara 1', text: 'Uang tunai, E-Sertifikat Nasional Resmi, SK Pemenang Resmi, serta publikasi eksklusif di LinkedIn dan Instagram.', hero: true },
  { title: 'Juara 2 dan Juara 3', text: 'Uang tunai, E-Sertifikat Nasional Resmi, SK Pemenang Resmi, serta publikasi eksklusif di LinkedIn dan Instagram.' },
  { title: 'Juara Harapan 1 sampai 3', text: 'E-Sertifikat Nasional Resmi, SK Pemenang Resmi, serta publikasi eksklusif di LinkedIn dan Instagram.' },
  { title: '12 Golden Quill Best Paper Award', text: 'Satu karya terbaik di tiap kluster utama: E-Sertifikat eksklusif, Surat Pengakuan Karya Terpilih, dan publikasi. Tidak dirangkap oleh peraih Juara dan Harapan.' },
  { title: '12 Special Distinction Awards', text: '10 Best High School Essay Award (khusus pelajar SMA/SMK/MA/sederajat), 1 Best Innovation Award, dan 1 Best Research and Data Award: E-Sertifikat Nasional Resmi Spesial dan publikasi di LinkedIn dan Instagram.' },
  { title: 'Finalis Top 10, Top 25, dan Top 50', text: 'E-Sertifikat Nasional Resmi sesuai peringkat finalis serta publikasi di LinkedIn dan Instagram.' },
];

export const benefits = [
  { title: 'E-Sertifikat Nasional Resmi', icon: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.5L7 21l5-3 5 3-1.5-7.5', text: 'Bukti prestasi untuk CV, beasiswa, dan rekrutmen. Pengakuan sebagai SKPI mengikuti ketentuan kampus masing-masing.' },
  { title: 'Skor Penilaian dan SK', icon: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M9 15l2 2 4-4', text: 'Rekap Evaluation Score naskahmu dan salinan SK penetapan pemenang untuk keperluan administrasi.' },
  { title: '70.000+ Prompt ChatGPT', logo: 'chatgpt', icon: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM12 8l.9 2.1L15 11l-2.1.9L12 14l-.9-2.1L9 11l2.1-.9z', tag: 'Siap pakai di ChatGPT', text: 'Kumpulan perintah terstruktur untuk riset, penulisan ilmiah, copywriting, dan produktivitas.' },
  { title: 'Ribuan Template Desain', logo: 'canva', icon: 'M4 4h16v6H4zM4 14h7v6H4zM15 14h5v6h-5z', tag: 'Format Canva', text: 'Template Canva, Instagram Kit, portofolio visual, dan digital planner.' },
  { title: 'E-Book dan Contoh Esai Juara', icon: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6M9 11h6', tag: 'Bahan belajar', text: 'Bahan belajar pengembangan diri dan contoh naskah Juara 1 kompetisi lain yang sudah berizin publikasi edukatif.' },
  { title: 'Jejaring Nasional', icon: 'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.3M15.5 4.2a3.5 3.5 0 0 1 0 6.6', text: 'Akses ke pelajar, mahasiswa, dan pemikir muda berbakat dari berbagai daerah.' },
  { title: 'Pengalaman Menulis Ilmiah', icon: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4M14 20h6', text: 'Latihan riset dan analisis berstandar nasional sebagai bekal beasiswa dan kompetisi berikutnya.' },
  { title: 'Hak Cipta Tetap Milikmu', icon: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM9 12l2 2 4-4', text: 'Naskahmu bebas masuk portofolio dan boleh dikembangkan lagi untuk kebutuhan akademik atau karier.' },
];

// ---------- Langkah daftar ----------
export const steps = [
  { title: 'Baca guidebook', text: 'Pahami tema, format, dan jadwal sebelum menulis.', link: { label: 'Buka guidebook', href: '/guidebook' } },
  { title: 'Follow, like, dan repost', text: 'Follow @aksa_inovasi dan @pusbisnas, like poster, unggah ulang ke Story. Simpan tangkapan layarnya.' },
  { title: 'Bayar lewat QRIS', text: 'Kode QRIS resmi ada di guidebook Bab 8 dan di formulir pendaftaran. Tidak sempat memindai? Unduh gambarnya lewat tautan alternatif.', link: { label: 'Tautan alternatif QRIS', href: '/pembayaran' } },
  { title: 'Isi formulir pendaftaran', text: 'Unggah bukti bayar dan bukti media sosial. Satu formulir untuk satu judul karya.', link: { label: 's.id/GoldenQuill-Pendaftaran', href: '/daftar' } },
  { title: 'Masuk grup WhatsApp', text: 'Tautan undangan ada di akhir formulir. Tautan pengumpulan karya dibagikan di deskripsi grup.' },
  { title: 'Unggah naskah PDF', text: 'Paling lambat 31 Januari 2027 pukul 23.59 WIB.' },
];

// ---------- FAQ ----------
export const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  { q: 'Siapa penyelenggara kompetisi Golden Quill 2027?', a: 'Golden Quill 2027 diselenggarakan oleh Aksa Inovasi Indonesia, organisasi non-pemerintah yang terdaftar dengan legalitas resmi nasional pemerintah Indonesia (NIB), bersama Pusat Bisnis Nasional (Pusbisnas). Program sebelumnya, SDGs Competition 2026, diikuti 1.100+ peserta dari 150+ instansi.' },
  { q: 'Bagaimana cara mendaftar Golden Quill 2027?', a: 'Baca guidebook, follow akun Instagram penyelenggara, bayar biaya pendaftaran lewat QRIS, lalu isi formulir pendaftaran dan unggah bukti bayar serta bukti media sosial. Setelah itu masuk ke grup WhatsApp resmi untuk mendapatkan tautan pengumpulan naskah. Formulir pendaftaran bisa dibuka di:', link: { label: 's.id/GoldenQuill-Pendaftaran', href: '/daftar' } },
  { q: 'Apakah ada babak presentasi atau final pitching?', a: 'Tidak ada. Kompetisi ini berbasis full submission dan 100% daring, sehingga penilaian sepenuhnya berasal dari naskah PDF yang kamu kumpulkan sebelum tenggat.' },
  { q: 'Berapa judul esai yang boleh dikirim?', a: 'Setiap individu atau tim boleh mengirim maksimal 3 judul berbeda, dan tim yang sama tidak perlu mengganti ketuanya. Tiap judul didaftarkan dan dibayar terpisah, dengan formulir yang terpisah pula.' },
  { q: 'Apakah anggota tim boleh berasal dari jurusan, sekolah, atau kampus yang berbeda?', a: 'Boleh, termasuk kolaborasi antara pelajar, mahasiswa, dan pemuda umum berusia 15 sampai 27 tahun. Untuk tim lintas instansi, cantumkan seluruh nama dan logo instansi secara sejajar horizontal di halaman sampul.' },
  { q: 'Bolehkah saya bergabung di lebih dari satu tim?', a: 'Boleh, baik sebagai ketua maupun anggota, selama setiap karya didaftarkan terpisah dan total karyamu tidak melebihi 3 judul.' },
  { q: 'Apakah peserta wajib menggunakan template esai resmi?', a: 'Tidak wajib. Template hanya acuan yang fleksibel, tetapi naskahmu tetap harus mengikuti format dasar dan memuat struktur wajib yang tertera di guidebook.' },
  { q: 'Apakah naskah yang pernah dilombakan sebelumnya boleh didaftarkan?', a: 'Boleh, dengan tiga syarat: naskah belum pernah meraih Juara 1, 2, atau 3 tingkat nasional maupun internasional, belum dipublikasikan di jurnal ilmiah atau media massa terakreditasi, dan sudah disesuaikan dengan format Golden Quill 2027.' },
  { q: 'Apakah penggunaan AI (seperti ChatGPT) diperbolehkan?', a: 'Boleh sebagai alat bantu riset, brainstorming, dan penyuntingan bahasa, selama gagasan intinya orisinal dan dapat kamu pertanggungjawabkan. Plagiarisme langsung dan fabrikasi data dilarang, dan dapat berujung pada diskualifikasi.' },
  { q: 'Di mana peserta dapat mengakses kode QRIS pembayaran?', a: 'Kode QRIS resmi tersedia di Bab 8 guidebook dan di formulir pendaftaran. Jika sulit dipindai dari ponsel, unduh gambar QRIS beresolusi tinggi lewat tautan alternatif. Setelah membayar, cukup unggah bukti transfer di formulir, tanpa perlu konfirmasi manual ke WhatsApp.' },
  { q: 'Apa yang terjadi jika naskah tidak sesuai ketentuan?', a: 'Ketidaksesuaian format dapat mengurangi nilai komponen Tata Tulis dan Sistematika (bobot 20%). Pelanggaran berat seperti plagiarisme atau fabrikasi data dapat berujung pada diskualifikasi. Keputusan juri bersifat mutlak.' },
  { q: 'Apa saja isi bonus senilai Rp1.200.000++, apakah klaim bonus dan sertifikat gratis, dan kapan dibagikan?', a: 'Rp1.200.000++ adalah estimasi nilai total paket benefit untuk seluruh peserta yang mendaftar secara valid dan mengumpulkan karya. Angka ini bukan uang tunai, karena hadiah uang tunai jutaan rupiah diberikan khusus untuk pemenang. Paket benefitnya mencakup E-Sertifikat Nasional Resmi ber-NIB, rekap Evaluation Score dan salinan SK Penetapan Pemenang, 70.000+ Prompt ChatGPT, ribuan Template Desain Canva (Instagram Kit, portofolio visual, dan digital planner), serta E-Book pengembangan diri dan contoh naskah Esai Juara 1.\n\nKlaim seluruh bonus dan E-Sertifikat, baik untuk peserta maupun pemenang, 100% gratis tanpa biaya tambahan apa pun, karena pembayaran hanya dilakukan sekali di awal saat pendaftaran. Seluruh dokumen dan tautan bonus dibagikan serentak lewat grup WhatsApp resmi dan email peserta setelah pengumuman pemenang pada 6 Februari 2027.' },
  { q: 'Apakah kompetisi ini bebas dari unsur judi (maisir), dan dari mana sumber dana hadiahnya?', a: 'Ya, bebas dari unsur maisir. Biaya pendaftaran 100% dipakai untuk operasional dan fasilitas peserta, sedangkan hadiah uang tunai berasal dari sponsor, donatur, dan/atau anggaran internal penyelenggara. Dana hadiah terpisah dari biaya pendaftaran dan nilainya tidak bergantung pada jumlah pendaftar.' },
];

// Poster resmi. Slide 1 adalah poster utama yang memuat seluruh ketentuan.
export const posters = [
  {
    id: 'utama',
    no: '01',
    title: 'Poster Utama',
    text: 'Syarat, tema, biaya, hadiah, QR guidebook dan pendaftaran, serta linimasa dalam satu lembar.',
    alt: 'Poster utama Golden Quill 2027: syarat dan ketentuan, tema utama, biaya pendaftaran (versi Early Bird Batch 1, kuota sudah habis; tarif terbaru ada di tab Biaya dan Daftar), benefit dan hadiah, kode QR guidebook dan pendaftaran, serta linimasa kegiatan.',
    file: 'poster-golden-quill-2027-slide-1.webp',
  },
  {
    id: 'benefit',
    no: '02',
    title: 'Benefit dan Sub-Tema',
    text: 'Enam benefit untuk seluruh peserta dan 12 kluster sub-tema beserta Best Paper Award.',
    alt: 'Poster Golden Quill 2027 slide 2: benefit gratis untuk seluruh peserta senilai Rp1.200.000++ dan 12 kluster sub-tema utama.',
    file: 'poster-golden-quill-2027-slide-2.webp',
  },
  {
    id: 'daftar',
    no: '03',
    title: 'Scan dan Daftar',
    text: 'Kode QR guidebook dan formulir pendaftaran, tautan template esai, serta batas waktu pendaftaran.',
    alt: 'Poster Golden Quill 2027 slide 3: pindai kode QR untuk guidebook dan formulir pendaftaran, tautan template esai, dan batas waktu pendaftaran.',
    file: 'poster-golden-quill-2027-slide-3.webp',
  },
];

// Syarat peserta (sumber: poster utama dan guidebook).
export const eligibility = [
  { title: 'Siswa', text: 'SMA, SMK, MA, dan sederajat', icon: 'M3 9l9-5 9 5-9 5zM7 11.5V16c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4.5' },
  { title: 'Mahasiswa aktif', text: 'D3, D4, dan S1 dari seluruh Indonesia', icon: 'M4 20V8l8-4 8 4v12M9 20v-5h6v5M4 20h16' },
  { title: 'Pemuda umum', text: 'Berusia 15 sampai 27 tahun', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-4 3.6-6 8-6s8 2 8 6' },
];
export const rules = [
  'Individu (1 orang) atau tim (2 sampai 3 orang), boleh lintas jurusan dan lintas kampus',
  '100% daring dan full submission only, tanpa babak presentasi',
  'Maksimal 3 karya berbeda per individu atau tim',
  'Boleh bergabung di lebih dari 1 tim',
];

// ---------- Chip pintasan di pencari sub-tema (nomor mengacu ke daftar topics) ----------
export const topicChips: { label: string; nos: string[] }[] = [
  { label: 'Teknologi dan Sains', nos: ['1', '2'] },
  { label: 'Bisnis dan Ekonomi', nos: ['3', '11'] },
  { label: 'Pendidikan', nos: ['4'] },
  { label: 'Kesehatan', nos: ['5'] },
  { label: 'Lingkungan dan Pangan', nos: ['6', '7', '12'] },
  { label: 'Hukum dan Kebijakan', nos: ['8', '9'] },
  { label: 'Sosial dan Kreatif', nos: ['10', '11'] },
];

// ---------- Kepercayaan: hanya fakta yang sudah dikonfirmasi penyelenggara ----------
export const trust = {
  // Profil juri sengaja TIDAK disimpan di kode sebelum tanggal reveal.
  // Saat reveal, isi objek { name, credentials, role, instagram: { handle, url } }.
  juror: null as null | {
    name: string;
    credentials: string;
    role: string;
    instagram: { handle: string; url: string };
  },
  revealAt: '2027-02-01T00:00:00',
  revealLabel: '1 Februari 2027',
  nib: {
    number: '0401260002686',
    owner: 'Pusat Bisnis Nasional (Pusbisnas)',
    issued: 'Februari 2026, melalui OSS',
  },
};

// ---------- Kartu Story peserta ----------
export const storyCategories = ['SMA/SMK/MA', 'Mahasiswa', 'Umum'] as const;

// Community Exclusive Deal dari Media Partner. Harga dan syarat berasal dari informasi mitra, pastikan selalu sinkron dengan formulir resmi StudiLanjut.
export const slfDeal = {
  badge: 'MEDIA PARTNER EXCLUSIVE DEAL',
  title: 'Diskon Eksklusif Studilanjut Fest 3.0 Bandung',
  normal: 'Rp120.000',
  special: 'Rp80.000',
  save: 'Hemat Rp40.000',
  schedule: 'Sabtu, 23 Januari 2027 | 09.00-16.00 WIB | Selah Hall, Kota Bandung',
  audience: 'Pelajar SMP, SMA/SMK/sederajat, mahasiswa aktif, dan gap year student se-Indonesia',
  perks: [
    'Insight persiapan kuliah dan beasiswa',
    'Inspiring Sharing Session dan Focus Group Discussion (FGD)',
    'Networking pelajar dan mahasiswa se-Indonesia',
    'Konsumsi dan merchandise delegasi',
    'National Certificate',
  ],
  steps: [
    'Daftar melalui tautan pendaftaran di bawah dan pilih jalur pendaftaran Individu.',
    'Wajib isi "Aksa Inovasi Indonesia" pada kolom Asal Instansi sebagai referral Media Partner.',
    'Bayar Rp80.000 sesuai instruksi pembayaran resmi StudiLanjut di formulir. Pembayaran bersifat non-refundable.',
  ],
  quota: 'Kuota khusus Media Partner terbatas dan diprioritaskan berdasarkan urutan pembayaran (first come, first served). Jika kuota terpenuhi, harga spesial Rp80.000 langsung ditutup.',
  cta: { label: 'Daftar Pakai Referral Aksa Inovasi', href: 'https://bit.ly/studilanjutfestbandung', helper: 'Wajib tulis "Aksa Inovasi Indonesia" di kolom Asal Instansi (Jalur Individu)' },
  post: { label: 'Lihat Postingan IG Kolaborasi', href: 'https://www.instagram.com/p/DhX3ewOI5vL/?fqnt=Nmg4ZDN3MmxwMzVt' },
};

// Bukti partisipasi Golden Quill 2027. Angka dari data pendaftaran panitia; perbarui tanggal dan angka bersamaan.
export const proof = {
  participants: '1.200+',
  institutions: '370+',
  asOf: '2 Januari 2027',
  line: 'peserta terdaftar dari 370+ sekolah dan perguruan tinggi di seluruh Indonesia, termasuk mahasiswa internasional yang berkuliah di Indonesia',
  short: '1.200+ peserta terdaftar dari 370+ instansi se-Indonesia, termasuk mahasiswa internasional yang berkuliah di Indonesia',
};

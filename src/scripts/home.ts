// Asisten "Tanya Aksa" di beranda. Berbasis aturan, bukan LLM.
// Semua angka dan tautan diambil dari data situs agar selalu sama dengan halaman.
import { gq, timeline } from '../data/golden-quill';
import { impact, programs, reasons } from '../data/aksa';
import { site, waLink } from '../data/site';
import { trust } from '../data/golden-quill';
import { initQuill, rp, waveNow, type AnswerSet } from './quill';

const money = (v: number) => v.toLocaleString('id-ID') + '+';
const timelineLine = (re: RegExp) => timeline.find((s) => re.test(s.name))?.date;

const ANSWERS: AnswerSet = {
  tentang: {
    label: 'Tentang Aksa',
    topic: 'profil Aksa Inovasi Indonesia',
    build: () => ({
      text: `${site.name} (${site.hashtag}) adalah organisasi non-pemerintah yang berfokus pada pemberdayaan pemuda, inovasi sosial, dan pembangunan berkelanjutan.`,
      list: [
        'Ruang produktif bagi pelajar (SMA/SMK/MA/sederajat), mahasiswa (D3/D4/S1), dan pemuda umum dari seluruh Indonesia',
        'Tempat menguji gagasan, mengasah nalar kritis, dan menawarkan solusi nyata bagi negeri',
        'Bentuknya kompetisi akademik dan inovasi berskala nasional, 100% daring',
      ],
      more: { label: 'Lihat Tentang Kami', href: '#tentang' },
    }),
  },
  pusbisnas: {
    label: 'Apa itu Pusbisnas',
    topic: 'Pusat Bisnis Nasional (Pusbisnas)',
    build: () => ({
      text: 'Pusat Bisnis Nasional (Pusbisnas) adalah penyelenggara kompetisi bisnis dan inovasi untuk pelajar dan mahasiswa Indonesia, antara lain Business Model Canvas dan lomba esai.',
      list: [
        `Terdaftar resmi lewat OSS dengan NIB ${trust.nib.number}, atas nama ${trust.nib.owner}`,
        `Kanal resmi: ${site.instagram.pusbisnas.handle} di Instagram dan pusbisnas.com`,
        'Mitra penyelenggara dan supervisi nasional untuk program Aksa Inovasi Indonesia',
      ],
      more: { label: 'Kunjungi pusbisnas.com', href: site.pusbisnasUrl },
    }),
  },
  hubungan: {
    label: 'Pusbisnas dan Aksa',
    topic: 'hubungan Pusbisnas dan Aksa Inovasi',
    build: () => ({
      text: 'Aksa Inovasi Indonesia dan Pusbisnas menyelenggarakan program bersama. Pusbisnas berperan sebagai mitra penyelenggara dan supervisi nasional bagi program Aksa Inovasi.',
      list: [
        'Program bersama: SDGs Competition 2026 dan GOLDEN QUILL 2027',
        'Penyelenggaraan dijaga agar penilaiannya terbuka dan bisa dipertanggungjawabkan',
        'Legalitas NIB tercantum pada E-Sertifikat resmi peserta dan pemenang',
        `Publikasi pemenang lewat kanal kedua organisasi: ${site.instagram.aksa.handle} dan ${site.instagram.pusbisnas.handle}`,
      ],
      more: { label: 'Lihat profil kami', href: '#tentang' },
    }),
  },
  legalitas: {
    label: 'Legalitas dan kurasi',
    topic: 'legalitas dan kurasi prestasi',
    build: () => ({
      text: `Program kami didukung legalitas resmi NIB ${trust.nib.number} yang tercantum pada E-Sertifikat peserta dan pemenang.`,
      list: [
        'Dokumen pendukung: E-Sertifikat ber-NIB, SK Juara, Evaluation Score, publikasi Dewan Juri dan pemenang, serta guidebook',
        'Golden Quill adalah kompetisi independen, bukan ajang di bawah kurasi langsung Puspresnas',
        'Peserta dan sekolah dapat mengajukan kurasi prestasi sendiri ke Puspresnas (SIMT Kemendikdasmen)',
        'Keputusan kurasi sepenuhnya wewenang Puspresnas, panitia tidak dapat menjaminnya',
      ],
      more: { label: 'Lihat detail di halaman Golden Quill', href: '/golden-quill#faq' },
    }),
  },
  visi: {
    label: 'Visi dan nilai',
    topic: 'visi dan nilai',
    build: () => ({
      text: `Berangkat dari semangat "Satu Gagasan Bisa Menyalakan Dampak" (${site.hashtag}), kami percaya gagasan yang baik perlu ruang untuk diuji, dihargai, dan diteruskan. Tiga komitmen kami:`,
      list: reasons.map((r) => `${r.title}: ${r.text}`),
      more: { label: 'Lihat alasan bergabung', href: '#mengapa' },
    }),
  },
  rekam: {
    label: 'Rekam jejak',
    topic: 'rekam jejak SDGs Competition 2026',
    build: () => ({
      text: `${impact.note} Capaian gabungannya: ${money(impact.stats[0].value)} peserta terdaftar, ${money(impact.stats[1].value)} tim berpartisipasi, dan ${money(impact.stats[2].value)} instansi terlibat.`,
      list: programs.map((p) => `${p.name}: ${p.stats.map((s) => `${money(s.value)} ${s.label}`).join(', ')}`),
      more: { label: 'Lihat dampak kami', href: '#dampak' },
    }),
  },
  jenis: {
    label: 'Jenis event',
    topic: 'jenis event Aksa Inovasi',
    build: () => ({
      text: 'Kami menyelenggarakan kompetisi akademik dan inovasi berskala nasional secara 100% daring, untuk siswa SMA/SMK/MA/sederajat, mahasiswa D3/D4/S1, dan pemuda umum.',
      list: [
        'National Essay Competition: esai berbasis riset, analisis, dan solusi strategis',
        'Business Model Canvas dan inovasi bisnis berkelanjutan',
        'Terbuka untuk individu maupun tim, termasuk lintas jurusan dan lintas kampus sesuai guidebook tiap program',
      ],
      more: { label: 'Lihat program kami', href: '#program' },
    }),
  },
  aktif: {
    label: 'Event aktif',
    topic: 'GOLDEN QUILL 2027',
    build: () => {
      const w = waveNow();
      return {
        text: `Program yang sedang dibuka: ${gq.name} National Essay Competition (100% daring, full submission tanpa babak presentasi).`,
        list: [
          'Peserta: siswa SMA/SMK/MA, mahasiswa D3/D4/S1, dan pemuda umum usia 15 sampai 27 tahun, individu atau tim 2 sampai 3 orang',
          w
            ? `Biaya sekarang (gelombang ${w.name}): ${rp(w.individu)} per karya untuk individu, ${rp(w.tim)} untuk tim`
            : 'Pendaftaran sudah ditutup, pantau pengumuman di Instagram',
          `Apresiasi: total hadiah jutaan rupiah dan benefit digital senilai ${gq.benefitValue} (bukan uang tunai)`,
          `Naskah paling lambat ${timelineLine(/pengumpulan/i) || '31 Januari 2027'}, penjurian 1 sampai 5 Februari 2027, pengumuman pemenang 6 Februari 2027`,
        ],
        more: { label: 'Buka Golden Quill 2027', href: '/golden-quill' },
      };
    },
  },
  kontak: {
    label: 'Sosmed dan kontak',
    topic: 'kontak resmi',
    build: () => ({
      text: 'Pengumuman resmi dan publikasi pemenang hanya lewat kanal berikut:',
      list: [
        `Instagram: ${site.instagram.aksa.handle} dan ${site.instagram.pusbisnas.handle}`,
        'LinkedIn: Aksa Inovasi Indonesia dan Pusat Bisnis Nasional',
        'Website: www.aksainovasi.com dan www.pusbisnas.com',
        `Email: ${site.email}`,
        `WhatsApp resmi (chat saja): ${site.whatsapp.display}`,
      ],
      more: { label: `Buka Instagram ${site.instagram.aksa.handle}`, href: site.instagram.aksa.url },
    }),
  },
  kolaborasi: {
    label: 'Kolaborasi',
    topic: 'kolaborasi media partner, sponsor, atau komunitas',
    build: () => ({
      text: 'Kami terbuka untuk media partner, sponsor, dan kolaborasi komunitas, baik organisasi kampus maupun sekolah.',
      list: [
        `Hubungi WhatsApp ${site.whatsapp.display} atau email ${site.email}`,
        'Sertakan nama organisasi, profil singkat atau akun Instagram, dan bentuk kerja sama yang direncanakan',
      ],
      more: { label: 'Ajukan via WhatsApp', href: waLink('Halo Aksa Inovasi, saya ingin mengajukan kolaborasi media partner, sponsor, atau komunitas.') },
    }),
  },
};

initQuill(ANSWERS);

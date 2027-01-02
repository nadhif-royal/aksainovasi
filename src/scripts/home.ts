// Asisten "Tanya Aksa" di beranda. Berbasis aturan, bukan LLM.
// Semua angka dan tautan diambil dari data situs agar selalu sama dengan halaman.
import { gq, timeline, proof } from '../data/golden-quill';
import { impact, programs, reasons } from '../data/aksa';
import { site, waLink } from '../data/site';
import { trust } from '../data/golden-quill';
import { initQuill, rp, waveNow, type AnswerSet } from './quill';
import { initTestimonials } from './testimonials';

const money = (v: number) => v.toLocaleString('id-ID') + '+';
const timelineLine = (re: RegExp) => timeline.find((s) => re.test(s.name))?.date;

const ANSWERS: AnswerSet = {
  tentang: {
    label: 'Tentang Aksa',
    question: 'Apa itu Aksa Inovasi Indonesia, dan apa yang dilakukan organisasi ini?',
    topic: 'profil Aksa Inovasi Indonesia',
    build: () => ({
      text: `${site.name} (${site.hashtag}) adalah organisasi non-pemerintah yang berfokus pada pemberdayaan pemuda, inovasi sosial, dan pembangunan berkelanjutan. Kami ingin menjadi ruang bagi pemuda untuk menguji gagasan dan menawarkan solusi nyata bagi negeri. Kami inisiator pertama SDGs BMC Competition dan SDGs Essay Competition di Indonesia.`,
      list: [
        'Ruang produktif bagi pelajar (SMA/SMK/MA/sederajat), mahasiswa (D3/D4/S1), dan pemuda umum dari seluruh Indonesia',
        'Tempat menguji gagasan dan mengasah nalar kritis',
        'Bentuk kegiatannya kompetisi akademik dan inovasi berskala nasional, 100% daring',
      ],
      more: { label: 'Lihat Tentang Kami', href: '#tentang' },
    }),
  },
  pusbisnas: {
    label: 'Apa itu Pusbisnas',
    question: 'Apa itu Pusat Bisnis Nasional (Pusbisnas)?',
    topic: 'Pusat Bisnis Nasional (Pusbisnas)',
    build: () => ({
      text: 'Pusat Bisnis Nasional (Pusbisnas) adalah penyelenggara kompetisi bisnis dan inovasi untuk pelajar dan mahasiswa Indonesia, antara lain Business Model Canvas dan lomba esai. Bagi Aksa Inovasi, Pusbisnas adalah mitra penyelenggara.',
      list: [
        `Terdaftar resmi lewat OSS dengan NIB ${trust.nib.number}, atas nama ${trust.nib.owner}`,
        `Kanal resmi: ${site.instagram.pusbisnas.handle} di Instagram dan pusbisnas.com`,
        'Berperan sebagai mitra penyelenggara dan supervisi nasional untuk program Aksa Inovasi Indonesia',
      ],
      more: { label: 'Kunjungi www.pusbisnas.com', href: site.pusbisnasUrl },
    }),
  },
  hubungan: {
    label: 'Pusbisnas dan Aksa',
    question: 'Apa hubungan Pusbisnas dengan Aksa Inovasi Indonesia?',
    topic: 'hubungan Pusbisnas dan Aksa Inovasi',
    build: () => ({
      text: 'Keduanya menyelenggarakan program bersama. Aksa Inovasi Indonesia menjalankan program kompetisinya, sementara Pusbisnas berperan sebagai mitra penyelenggara dan supervisi nasional agar penyelenggaraan berjalan rapi dan bisa dipertanggungjawabkan.',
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
    question: 'Apakah penyelenggara ini resmi dan legal? Lalu bagaimana soal kurasi prestasi?',
    topic: 'legalitas dan kurasi prestasi',
    build: () => ({
      text: `Ya. Program kami didukung legalitas resmi pemerintah berupa NIB ${trust.nib.number}, diterbitkan melalui OSS atas nama ${trust.nib.owner} selaku mitra penyelenggara. Nomor NIB ini tercantum pada E-Sertifikat peserta dan pemenang. Soal kurasi prestasi:`,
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
    question: 'Apa visi dan nilai yang dipegang Aksa Inovasi Indonesia?',
    topic: 'visi dan nilai',
    build: () => ({
      text: `Kami berangkat dari semangat "Satu Gagasan Bisa Menyalakan Dampak" (${site.hashtag}): gagasan yang baik perlu ruang untuk diuji, dihargai, dan diteruskan. Ada ${reasons.length} komitmen yang kami pegang:`,
      list: reasons.map((r) => `${r.title}: ${r.text}`),
      more: { label: 'Lihat visi dan misi', href: '#visi' },
    }),
  },
  sdgs: {
    label: 'SDGs dan 3P',
    question: 'Apa kaitan Aksa Inovasi dengan SDGs, 3P, dan Triple Bottom Line?',
    topic: 'SDGs dan kerangka 3P',
    build: () => ({
      text: 'Kami inisiator pertama SDGs BMC Competition dan SDGs Essay Competition di Indonesia, lewat SDGs Canvas dan SDGs Essay Indonesia 2026 bersama Pusbisnas. Kerangka 3P (Triple Bottom Line) menjadi pegangan kami:',
      list: [
        'People: gagasan harus bermanfaat bagi orang banyak dan membuka kesempatan yang setara',
        'Planet: solusi tidak boleh mengorbankan lingkungan, dari sekitar kampus sampai iklim global',
        'Profit: gagasan perlu layak secara ekonomi agar bertahan dan tumbuh',
        'Fokus tujuan SDGs: 4, 8, 9, 12, 13, dan 17, ditambah tujuan pendukung seperti 2, 3, 7, 10, 11, dan 16',
      ],
      more: { label: 'Jelajahi target SDGs', href: '#sdgs' },
    }),
  },
  rekam: {
    label: 'Rekam jejak',
    question: 'Seperti apa rekam jejak dan capaian program Aksa Inovasi sebelumnya?',
    topic: 'rekam jejak SDGs Competition 2026',
    build: () => ({
      text: `Kami inisiator pertama SDGs BMC Competition dan SDGs Essay Competition di Indonesia. ${impact.note} Capaian gabungannya: ${money(impact.stats[0].value)} peserta terdaftar, ${money(impact.stats[1].value)} tim berpartisipasi, dan ${money(impact.stats[2].value)} instansi terlibat. Rinciannya per program:`,
      list: programs.map((p) => `${p.name}: ${p.stats.map((s) => `${money(s.value)} ${s.label}`).join(', ')}`),
      more: { label: 'Lihat dampak kami', href: '#dampak' },
    }),
  },
  jenis: {
    label: 'Jenis event',
    question: 'Event apa saja yang diselenggarakan Aksa Inovasi Indonesia, dan siapa yang boleh ikut?',
    topic: 'jenis event Aksa Inovasi',
    build: () => ({
      text: 'Kami menyelenggarakan kompetisi akademik dan inovasi berskala nasional secara 100% daring, terbuka untuk siswa SMA/SMK/MA/sederajat, mahasiswa D3/D4/S1, dan pemuda umum. Jenis programnya:',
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
    question: 'Event apa yang sedang dibuka saat ini, dan berapa biayanya?',
    topic: 'GOLDEN QUILL 2027',
    build: () => {
      const w = waveNow();
      return {
        text: `Yang sedang dibuka adalah ${gq.name} National Essay Competition, 100% daring dengan sistem full submission (tanpa babak presentasi).`,
        list: [
          'Peserta: siswa SMA/SMK/MA, mahasiswa D3/D4/S1, dan pemuda umum usia 15 sampai 27 tahun, individu atau tim 2 sampai 3 orang',
          w
            ? `Biaya sekarang (gelombang ${w.name}): ${rp(w.individu)} per karya untuk individu, ${rp(w.tim)} untuk tim`
            : 'Pendaftaran sudah ditutup, pantau pengumuman di Instagram',
          `Partisipasi: ${proof.short} (data per ${proof.asOf})`,
          `Apresiasi: total hadiah jutaan rupiah dan benefit digital senilai ${gq.benefitValue} (bukan uang tunai)`,
          `Naskah paling lambat ${timelineLine(/pengumpulan/i) || '31 Januari 2027'}, penjurian 1 sampai 5 Februari 2027, pengumuman pemenang 6 Februari 2027`,
        ],
        more: { label: 'Buka Golden Quill 2027', href: '/golden-quill' },
      };
    },
  },
  kontak: {
    label: 'Sosmed dan kontak',
    question: 'Di mana saya bisa mengikuti kanal resmi dan menghubungi Aksa Inovasi?',
    topic: 'kontak resmi',
    build: () => ({
      text: 'Pengumuman resmi dan publikasi pemenang hanya lewat kanal berikut, jadi pastikan kamu mengikuti akun yang benar:',
      list: [
        `Instagram: ${site.instagram.aksa.handle} dan ${site.instagram.pusbisnas.handle}`,
        'LinkedIn: Aksa Inovasi Indonesia dan Pusat Bisnis Nasional',
        'Website: www.aksainovasi.com dan www.pusbisnas.com',
        `Email: ${site.email}`,
        `WhatsApp resmi: ${site.whatsapp.display}`,
      ],
      more: { label: `Buka Instagram ${site.instagram.aksa.handle}`, href: site.instagram.aksa.url },
    }),
  },
  kolaborasi: {
    label: 'Kolaborasi',
    question: 'Bagaimana cara berkolaborasi sebagai media partner, sponsor, atau komunitas?',
    topic: 'kolaborasi media partner, sponsor, atau komunitas',
    build: () => ({
      text: 'Kami terbuka untuk kampus, sekolah, BEM dan himpunan mahasiswa, media partner, sponsor, dan komunitas yang ingin memperluas dampak bersama. Caranya mudah:',
      list: [
        `Hubungi WhatsApp ${site.whatsapp.display} atau email ${site.email}`,
        'Sertakan nama organisasi, profil singkat atau akun Instagram, dan bentuk kerja sama yang direncanakan',
        'Panitia akan membalas dan membahas langkah berikutnya bersama kamu',
      ],
      more: { label: 'Ajukan via WhatsApp', href: waLink('Halo Aksa Inovasi, saya ingin mengajukan kolaborasi media partner, sponsor, atau komunitas.') },
    }),
  },
};

initQuill(ANSWERS);
initTestimonials();

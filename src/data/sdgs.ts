// Data SDGs untuk beranda. Ringkasan target ditulis ulang dari dokumen resmi PBB (A/RES/70/1)
// dan bukan terjemahan resmi. Relevansi adalah penjelasan Aksa Inovasi sendiri.

export type Pillar = 'People' | 'Planet' | 'Profit';

export interface SdgTarget {
  code: string;
  title: string;
  summary: string;
  relevance: string;
}

export interface SdgGoal {
  n: number;
  name: string;
  /** nama ringkas untuk tile (maks 2 baris); nama resmi tetap dipakai di panel */
  short: string;
  /** warna resmi tujuan, dipakai untuk badge dan tile cadangan */
  color: string;
  /** warna teks yang lolos kontras di atas `color` */
  ink: string;
  primary: boolean;
  pillars: Pillar[];
  blurb: string;
  /** nomor sub-tema Golden Quill yang terkait (lihat data/golden-quill.ts) */
  topicNos: string[];
  targets: SdgTarget[];
}

export const pillars: { id: Pillar; title: string; label: string; text: string; color: string }[] = [
  {
    id: 'People',
    title: 'People',
    label: 'Manusia dan pemberdayaan',
    text: 'Gagasan harus berguna bagi orang banyak: pemuda, komunitas, dan kelompok yang jarang terdengar. Akses belajar dan kesempatan yang setara adalah awalnya.',
    color: '#facc15',
  },
  {
    id: 'Planet',
    title: 'Planet',
    label: 'Bumi dan lingkungan sekitar',
    text: 'Solusi yang baik tidak mengorbankan bumi. Dari sampah di sekitar kampus sampai krisis iklim global, kami mendorong ide yang menjaga alam.',
    color: '#10b981',
  },
  {
    id: 'Profit',
    title: 'Profit',
    label: 'Ekonomi dan nilai nyata',
    text: 'Ide sosial dan lingkungan perlu layak secara ekonomi agar bisa berjalan, tumbuh, dan bertahan lama, bukan berhenti sebagai wacana.',
    color: '#38bdf8',
  },
];

export const sdgGoals: SdgGoal[] = [
  {
    n: 4,
    name: 'Pendidikan Berkualitas',
    short: 'Pendidikan Berkualitas',
    color: '#C5192D',
    ink: '#ffffff',
    primary: true,
    pillars: ['People'],
    blurb: 'Belajar yang bermakna dimulai dari ruang untuk berpikir kritis dan menguji gagasan.',
    topicNos: ['4'],
    targets: [
      {
        code: '4.4',
        title: 'Keterampilan relevan untuk bekerja dan berwirausaha',
        summary: 'Meningkatkan jumlah pemuda dan orang dewasa yang memiliki keterampilan relevan, termasuk keterampilan teknis dan kejuruan, untuk pekerjaan layak dan kewirausahaan (target 2030).',
        relevance: 'Setiap karya adalah latihan nyata: menganalisis masalah, menyusun solusi, dan menuliskannya dengan rapi. Itulah keterampilan yang dicari kampus dan dunia kerja.',
      },
      {
        code: '4.7',
        title: 'Pendidikan untuk pembangunan berkelanjutan',
        summary: 'Memastikan semua pelajar memperoleh pengetahuan dan keterampilan untuk mendorong pembangunan berkelanjutan, termasuk lewat pendidikan tentang kewargaan global dan apresiasi keragaman budaya (target 2030).',
        relevance: 'Kompetisi SDGs memperkenalkan peserta pada isu keberlanjutan dan kewargaan global lewat riset dan tulisan, tanpa harus keluar dari kamar atau kelas.',
      },
    ],
  },
  {
    n: 8,
    name: 'Pekerjaan Layak dan Pertumbuhan Ekonomi',
    short: 'Pekerjaan Layak dan Ekonomi',
    color: '#A21942',
    ink: '#ffffff',
    primary: true,
    pillars: ['Profit'],
    blurb: 'Ekonomi yang tumbuh perlu membuka pekerjaan layak dan memberi ruang bagi usaha kecil.',
    topicNos: ['3', '11'],
    targets: [
      {
        code: '8.1',
        title: 'Pertumbuhan ekonomi per kapita',
        summary: 'Menjaga pertumbuhan ekonomi per kapita sesuai kondisi nasional masing-masing negara.',
        relevance: 'Esai ekonomi dan model bisnis kami mendorong peserta membaca peluang di daerahnya sendiri, bukan hanya di kota besar.',
      },
      {
        code: '8.2',
        title: 'Produktivitas lewat inovasi',
        summary: 'Mencapai produktivitas ekonomi yang lebih tinggi melalui diversifikasi, peningkatan teknologi, dan inovasi, termasuk fokus pada sektor bernilai tambah tinggi.',
        relevance: 'Inti SDGs Canvas Indonesia: model bisnis yang menambah nilai, bukan sekadar meniru yang sudah ada.',
      },
      {
        code: '8.3',
        title: 'Kewirausahaan dan UMKM',
        summary: 'Mendorong kebijakan yang mendukung kegiatan produktif, lapangan kerja layak, kewirausahaan, kreativitas, dan inovasi, serta pertumbuhan UMKM, termasuk lewat akses keuangan.',
        relevance: 'Peserta merancang gagasan usaha berdampak yang bisa tumbuh bersama UMKM di sekitarnya.',
      },
      {
        code: '8.6',
        title: 'Pemuda yang bekerja, belajar, atau berlatih',
        summary: 'Mengurangi secara substansial proporsi pemuda yang tidak bekerja, tidak bersekolah, dan tidak mengikuti pelatihan. Tenggat awal target ini 2020, tetapi isunya masih berlangsung.',
        relevance: 'Portofolio karya dan sertifikat resmi membantu pemuda menunjukkan kemampuannya kepada kampus, penyedia beasiswa, dan pemberi kerja.',
      },
    ],
  },
  {
    n: 9,
    name: 'Industri, Inovasi, dan Infrastruktur',
    short: 'Industri dan Inovasi',
    color: '#FD6925',
    ink: '#06281f',
    primary: true,
    pillars: ['Profit', 'Planet'],
    blurb: 'Inovasi tumbuh dari riset yang jujur dan akses teknologi yang merata.',
    topicNos: ['1', '2', '12'],
    targets: [
      {
        code: '9.5',
        title: 'Riset ilmiah dan kemampuan teknologi',
        summary: 'Memperkuat riset ilmiah dan meningkatkan kemampuan teknologi sektor industri, antara lain dengan mendorong inovasi serta menambah jumlah peneliti dan belanja riset.',
        relevance: 'Esai berbasis riset dan data melatih budaya ilmiah sejak mahasiswa. Special Distinction Best Innovation dan Best Research & Data mengapresiasi karya terbaiknya.',
      },
      {
        code: '9.c',
        title: 'Akses teknologi informasi dan internet',
        summary: 'Meningkatkan akses teknologi informasi dan komunikasi secara signifikan, serta berupaya menyediakan akses internet universal dan terjangkau di negara kurang berkembang (tenggat awal 2020).',
        relevance: 'Kompetisi 100% daring membuka kesempatan bagi peserta dari berbagai daerah tanpa biaya perjalanan.',
      },
    ],
  },
  {
    n: 12,
    name: 'Konsumsi dan Produksi yang Bertanggung Jawab',
    short: 'Konsumsi Bertanggung Jawab',
    color: '#BF8B2E',
    ink: '#06281f',
    primary: true,
    pillars: ['Planet', 'Profit'],
    blurb: 'Gaya hidup dan bisnis yang hemat sumber daya dimulai dari kebiasaan kecil.',
    topicNos: ['6'],
    targets: [
      {
        code: '12.5',
        title: 'Kurangi sampah, daur ulang, gunakan kembali',
        summary: 'Mengurangi secara substansial timbulan sampah melalui pencegahan, pengurangan, daur ulang, dan penggunaan kembali (target 2030).',
        relevance: 'Ruang untuk gagasan ekonomi sirkular: bank sampah digital, produk daur ulang, dan model usaha yang tidak menambah limbah.',
      },
      {
        code: '12.8',
        title: 'Informasi dan kesadaran keberlanjutan',
        summary: 'Memastikan semua orang memiliki informasi dan kesadaran yang relevan untuk pembangunan berkelanjutan dan gaya hidup selaras dengan alam (target 2030).',
        relevance: 'Karya pemenang dipublikasikan agar gagasannya menjangkau lebih banyak orang, bukan berhenti di meja juri.',
      },
    ],
  },
  {
    n: 13,
    name: 'Penanganan Perubahan Iklim',
    short: 'Penanganan Iklim',
    color: '#3F7E44',
    ink: '#ffffff',
    primary: true,
    pillars: ['Planet'],
    blurb: 'Krisis iklim terasa global, tetapi jawabannya sering lahir dari komunitas lokal.',
    topicNos: ['6', '12'],
    targets: [
      {
        code: '13.1',
        title: 'Ketahanan terhadap bahaya iklim dan bencana',
        summary: 'Memperkuat ketahanan dan kemampuan adaptasi terhadap bahaya terkait iklim dan bencana alam di semua negara.',
        relevance: 'Gagasan adaptasi di tingkat desa, kota pesisir, dan sekolah punya tempat di sub-tema lingkungan dan mitigasi bencana.',
      },
      {
        code: '13.3',
        title: 'Pendidikan dan kesadaran iklim',
        summary: 'Meningkatkan pendidikan, penyadaran, serta kapasitas manusia dan kelembagaan dalam mitigasi, adaptasi, pengurangan dampak, dan peringatan dini perubahan iklim.',
        relevance: 'Peserta belajar membaca data iklim dan menawarkan solusi yang bisa dijalankan komunitasnya sendiri.',
      },
    ],
  },
  {
    n: 17,
    name: 'Kemitraan untuk Mencapai Tujuan',
    short: 'Kemitraan Tujuan',
    color: '#19486A',
    ink: '#ffffff',
    primary: true,
    pillars: ['People', 'Planet', 'Profit'],
    blurb: 'Dampak besar jarang dikerjakan sendirian. Kolaborasi membuatnya meluas.',
    topicNos: [],
    targets: [
      {
        code: '17.16',
        title: 'Kemitraan global multipihak',
        summary: 'Memperkuat kemitraan global untuk pembangunan berkelanjutan, dilengkapi kemitraan multipihak yang membagi pengetahuan, keahlian, teknologi, dan sumber daya.',
        relevance: 'Model kerja kami: organisasi non-pemerintah bersama mitra penyelenggara, kampus, sekolah, komunitas, dan media partner.',
      },
      {
        code: '17.17',
        title: 'Kemitraan publik, swasta, dan masyarakat sipil',
        summary: 'Mendorong dan mempromosikan kemitraan publik, publik-swasta, dan masyarakat sipil yang efektif.',
        relevance: 'Kampus, BEM, himpunan, sponsor, dan media partner dipersilakan bergabung. Ajukan kolaborasi lewat tombol di bawah.',
      },
    ],
  },
  {
    n: 2,
    name: 'Tanpa Kelaparan',
    short: 'Tanpa Kelaparan',
    color: '#DDA63A',
    ink: '#06281f',
    primary: false,
    pillars: ['People', 'Planet'],
    blurb: 'Pangan yang cukup dan pertanian yang tangguh.',
    topicNos: ['7'],
    targets: [
      {
        code: '2.3',
        title: 'Produktivitas dan pendapatan petani kecil',
        summary: 'Menggandakan produktivitas dan pendapatan produsen pangan skala kecil, terutama perempuan, masyarakat adat, dan petani keluarga (target 2030).',
        relevance: 'Esai dan model bisnis tentang rantai pasok pangan lokal dan teknologi tani menjadi ruang menguji solusi untuk penghasilan petani.',
      },
      {
        code: '2.4',
        title: 'Sistem pangan berkelanjutan dan pertanian tangguh',
        summary: 'Memastikan sistem produksi pangan yang berkelanjutan dan praktik pertanian yang tangguh, yang meningkatkan hasil dan menjaga ekosistem (target 2030).',
        relevance: 'Cocok untuk gagasan pertanian ramah iklim dan ketahanan pangan daerah, termasuk dari sub-tema Pangan, Pertanian, dan Kemaritiman.',
      },
    ],
  },
  {
    n: 3,
    name: 'Kehidupan Sehat dan Sejahtera',
    short: 'Sehat dan Sejahtera',
    color: '#4C9F38',
    ink: '#06281f',
    primary: false,
    pillars: ['People'],
    blurb: 'Sehat jasmani dan mental adalah modal untuk belajar dan berkarya.',
    topicNos: ['5'],
    targets: [
      {
        code: '3.4',
        title: 'Penyakit tidak menular dan kesehatan mental',
        summary: 'Mengurangi sepertiga kematian dini akibat penyakit tidak menular melalui pencegahan dan pengobatan, serta mendorong kesehatan mental dan kesejahteraan (target 2030).',
        relevance: 'Ruang untuk gagasan literasi kesehatan, pola hidup sehat, dan dukungan kesehatan mental generasi muda.',
      },
    ],
  },
  {
    n: 7,
    name: 'Energi Bersih dan Terjangkau',
    short: 'Energi Bersih',
    color: '#FCC30B',
    ink: '#06281f',
    primary: false,
    pillars: ['Planet', 'Profit'],
    blurb: 'Energi bersih yang bisa dijangkau semua orang.',
    topicNos: ['6'],
    targets: [
      {
        code: '7.2',
        title: 'Bauran energi terbarukan',
        summary: 'Meningkatkan secara substansial pangsa energi terbarukan dalam bauran energi global (target 2030).',
        relevance: 'Gagasan energi surya, biomassa, dan energi komunitas untuk desa maupun kampus.',
      },
      {
        code: '7.3',
        title: 'Efisiensi energi',
        summary: 'Menggandakan laju perbaikan efisiensi energi global (target 2030).',
        relevance: 'Solusi hemat energi untuk sekolah, kampus, UMKM, dan rumah tangga.',
      },
    ],
  },
  {
    n: 10,
    name: 'Berkurangnya Kesenjangan',
    short: 'Kesenjangan',
    color: '#DD1367',
    ink: '#ffffff',
    primary: false,
    pillars: ['People'],
    blurb: 'Kesempatan yang adil untuk semua, apa pun latar belakangnya.',
    topicNos: ['10'],
    targets: [
      {
        code: '10.2',
        title: 'Inklusi sosial, ekonomi, dan politik',
        summary: 'Memberdayakan dan mendorong inklusi sosial, ekonomi, dan politik bagi semua orang, tanpa memandang usia, jenis kelamin, disabilitas, ras, etnis, asal, agama, atau status ekonomi (target 2030).',
        relevance: 'Kompetisi terbuka bagi pelajar SMA/SMK/MA, mahasiswa, dan pemuda umum dari seluruh Indonesia, dengan biaya terjangkau.',
      },
      {
        code: '10.3',
        title: 'Kesempatan yang setara',
        summary: 'Menjamin kesempatan yang setara dan mengurangi kesenjangan hasil, termasuk dengan menghapus hukum, kebijakan, dan praktik yang diskriminatif.',
        relevance: 'Rubrik penilaian yang sama berlaku untuk semua peserta, dan skor evaluasinya dibagikan kepada peserta.',
      },
    ],
  },
  {
    n: 11,
    name: 'Kota dan Permukiman yang Berkelanjutan',
    short: 'Kota Berkelanjutan',
    color: '#FD9D24',
    ink: '#06281f',
    primary: false,
    pillars: ['People', 'Planet'],
    blurb: 'Tempat tinggal yang aman, hijau, dan menjaga budayanya.',
    topicNos: ['11', '12'],
    targets: [
      {
        code: '11.4',
        title: 'Warisan budaya dan alam',
        summary: 'Memperkuat upaya melindungi dan menjaga warisan budaya dan alam dunia.',
        relevance: 'Sub-tema Pariwisata, Industri Kreatif, dan Kearifan Lokal mengajak peserta mengangkat budaya daerah menjadi kekuatan.',
      },
      {
        code: '11.5',
        title: 'Mitigasi bencana',
        summary: 'Mengurangi secara signifikan jumlah korban jiwa, orang terdampak, dan kerugian ekonomi akibat bencana, dengan fokus melindungi masyarakat miskin dan rentan (target 2030).',
        relevance: 'Sub-tema Infrastruktur, Tata Ruang, dan Mitigasi Bencana memberi ruang untuk gagasan kesiapsiagaan komunitas.',
      },
    ],
  },
  {
    n: 16,
    name: 'Perdamaian, Keadilan, dan Kelembagaan yang Tangguh',
    short: 'Perdamaian dan Keadilan',
    color: '#00689D',
    ink: '#ffffff',
    primary: false,
    pillars: ['People'],
    blurb: 'Lembaga yang adil dan terbuka mendengar suara anak muda.',
    topicNos: ['8', '9'],
    targets: [
      {
        code: '16.6',
        title: 'Lembaga yang efektif, akuntabel, dan transparan',
        summary: 'Mengembangkan lembaga yang efektif, akuntabel, dan transparan di semua tingkat.',
        relevance: 'Transparansi juga prinsip kami sendiri: rubrik terbuka, skor dibagikan kepada peserta, dan pemenang dipublikasikan.',
      },
      {
        code: '16.7',
        title: 'Pengambilan keputusan yang inklusif dan partisipatif',
        summary: 'Menjamin pengambilan keputusan yang responsif, inklusif, partisipatif, dan representatif di semua tingkat.',
        relevance: 'Sub-tema Hukum, Kebijakan Publik, dan Geopolitik mengajak pemuda ikut bersuara dalam kebijakan.',
      },
    ],
  },
];

export const sdgNote =
  'Ringkasan target ditulis ulang dari dokumen resmi PBB (Transforming our World, A/RES/70/1) dan bukan terjemahan resmi. Ikon tujuan adalah milik Perserikatan Bangsa-Bangsa. Aksa Inovasi Indonesia tidak berafiliasi dengan, dan tidak diendorse oleh, PBB.';

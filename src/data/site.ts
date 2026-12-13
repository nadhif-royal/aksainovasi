// Sumber tunggal identitas, kontak, dan tautan. Ubah di sini, seluruh halaman ikut berubah.

export const site = {
  name: 'Aksa Inovasi Indonesia',
  short: 'Aksa Inovasi',
  url: 'https://www.aksainovasi.com',
  tagline: 'Menyalakan #LenteraDampak bagi Negeri.',
  hashtag: '#LenteraDampak',
  description:
    'Aksa Inovasi Indonesia adalah organisasi non-pemerintah yang berfokus pada pemberdayaan pemuda, inovasi sosial, dan pembangunan berkelanjutan.',
  // Nomor WhatsApp resmi Aksa Inovasi (CP). Sudah sesuai poster terbaru dan guidebook.
  whatsapp: { display: '+62 838-9804-9886', e164: '6283898049886' },
  email: 'aksainovasiindonesia@gmail.com',
  instagram: {
    aksa: { handle: '@aksa_inovasi', url: 'https://www.instagram.com/aksa_inovasi/' },
    pusbisnas: { handle: '@pusbisnas', url: 'https://www.instagram.com/pusbisnas/' },
    // Postingan poster utama Golden Quill 2027 di Instagram @aksa_inovasi.
    poster: 'https://www.instagram.com/p/DgpoCElkzCs/?img_index=1',
  },
  linkedin: {
    aksa: 'https://www.linkedin.com/company/aksa-inovasi/',
    pusbisnas: 'https://www.linkedin.com/company/pusat-bisnis-nasional/',
  },
  pusbisnasUrl: 'https://www.pusbisnas.com',
} as const;

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp.e164}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Tautan pendek internal. Tujuannya diatur di astro.config.mjs dan vercel.json.
export const links = {
  daftar: '/daftar',
  guidebook: '/guidebook',
  template: '/template',
  pembayaran: '/pembayaran', // tautan alternatif unduh QRIS (Drive), sesuai Bab 8 guidebook
  goldenQuill: '/golden-quill',
} as const;

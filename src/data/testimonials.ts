// Testimoni peserta. Aturan: hanya kutipan asli peserta (tanpa diubah), identitas disamarkan.
// Tambahkan item baru di sini; carousel otomatis menyesuaikan jumlah halaman dan titik navigasi.
export interface Testimonial {
  quote: string; // kata asli peserta
  who: string; // contoh: "Peserta Pelajar"
  role?: string; // contoh: "Kategori Pelajar"
  source: string; // contoh: "IEF 2026"
}

export const testimonialSection = {
  eyebrow: 'SUARA PESERTA',
  title: 'Apa Kata Peserta Kami',
  lead: 'Kutipan asli dari pesan peserta, ditampilkan tanpa nama untuk menjaga privasi.',
};

export const testimonials: Testimonial[] = [
  {
    quote: 'baru nemu lomba online yg ga ada iming-iming tebus sertif',
    who: 'Peserta Pelajar',
    role: 'Kategori Pelajar, tingkat SMK',
    source: 'Indonesia Entrepreneur Fest 2026',
  },
  {
    quote: 'The best Mimin nya',
    who: 'Peserta Mahasiswa',
    role: 'Kategori Mahasiswa',
    source: 'Indonesia Entrepreneur Fest 2026',
  },
];

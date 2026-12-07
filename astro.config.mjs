import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pintasan tautan. Ubah tujuan di sini DAN di vercel.json jika form atau guidebook berpindah.
const redirects = {
  '/daftar': 'https://s.id/GoldenQuill-Pendaftaran',
  '/guidebook': 'https://s.id/GoldenQuill-Guidebook',
  '/template': 'https://s.id/GoldenQuill-TemplateEsai',
  '/pembayaran': 'https://drive.google.com/drive/folders/1hS-XigZs-65Vd9rGR91bdBs2BVIzCOdV?usp=drive_link',
};

export default defineConfig({
  site: 'https://www.aksainovasi.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  compressHTML: false,
  redirects,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});

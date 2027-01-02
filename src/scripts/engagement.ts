// Fitur keterlibatan Golden Quill: kartu Story, asisten Quill, dan kartu balik kepercayaan.
// Semua berjalan di peramban tanpa pustaka tambahan dan tanpa mengirim data ke server.
import { at, rubric, gq, steps, timeline, eligibility, rules, checklist, waves, closedWave, slfDeal, proof } from '../data/golden-quill';
import { waLink } from '../data/site';
import { copyText, toast } from './toast';
import { initQuill, rp, waveNow, type AnswerSet } from './quill';

const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   1. Konfeti kecil, berhenti sendiri
   ============================================================ */
function confetti(): void {
  if (reduce) return;
  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90';
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  if (!ctx) return c.remove();
  ctx.scale(dpr, dpr);
  const colors = ['#facc15', '#10b981', '#6ee7b7', '#ffffff', '#065f46'];
  const parts = Array.from({ length: 70 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 120,
    y: innerHeight * 0.62,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 13 - 4,
    r: Math.random() * 5 + 3,
    rot: Math.random() * 6,
    vr: (Math.random() - 0.5) * 0.4,
    color: colors[(Math.random() * colors.length) | 0],
  }));
  const t0 = performance.now();
  (function frame(now: number) {
    const age = now - t0;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, age - 900) / 700);
    for (const p of parts) {
      p.vy += 0.38;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
    }
    if (age < 1600) requestAnimationFrame(frame);
    else c.remove();
  })(t0);
}

/* ============================================================
   2. Generator kartu Instagram Story
   ============================================================ */
const story = $('#story');
if (story) {
  const canvas = $<HTMLCanvasElement>('#story-canvas')!;
  const ctx = canvas.getContext('2d')!;
  const W = 1080;
  const H = 1920;
  const FONT = '"Inter Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const field = (id: string) => $<HTMLInputElement>(id)!;
  const nameEl = field('#story-name');
  const orgEl = field('#story-org');
  const tagEl = field('#story-tag');
  const topicEl = $<HTMLSelectElement>('#story-topic')!;
  const photoEl = field('#story-photo');
  const clearBtn = $('#story-photo-clear')!;
  const radio = (name: string) => document.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value || '';

  type Theme = { bg: [string, string]; text: string; sub: string; accent: string; card: string; border: string; cta: string; ctaText: string; arc: string; glow: string; topicBox: string };
  const THEMES: Record<string, Theme> = {
    emerald: { bg: ['#065f46', '#053d2e'], text: '#ffffff', sub: '#d1fae5', accent: '#facc15', card: 'rgba(255,255,255,0.09)', border: 'rgba(250,204,21,0.6)', cta: '#facc15', ctaText: '#053d2e', arc: 'rgba(255,255,255,0.11)', glow: 'rgba(52,211,153,0.35)', topicBox: 'rgba(5,61,46,0.55)' },
    mint: { bg: ['#d1fae5', '#f0fcf6'], text: '#053d2e', sub: '#047857', accent: '#065f46', card: 'rgba(255,255,255,0.88)', border: '#10b981', cta: '#065f46', ctaText: '#ffffff', arc: 'rgba(255,255,255,0.9)', glow: 'rgba(255,255,255,0.9)', topicBox: '#fff9d6' },
    noir: { bg: ['#0b1f19', '#021510'], text: '#ffffff', sub: '#a7f3d0', accent: '#facc15', card: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.3)', cta: '#facc15', ctaText: '#021510', arc: 'rgba(255,255,255,0.06)', glow: 'rgba(250,204,21,0.14)', topicBox: 'rgba(255,255,255,0.07)' },
  };

  const load = (src: string) =>
    new Promise<HTMLImageElement | null>((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => res(null);
      i.src = src;
    });
  let logo: HTMLImageElement | null = null;
  let photo: HTMLImageElement | null = null;
  let fontsReady = false;

  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const wrap = (text: string, maxW: number, maxLines: number): string[] => {
    const words = text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
      const t = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(t).width <= maxW || !cur) cur = t;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      const keep = lines.slice(0, maxLines);
      let last = keep[maxLines - 1];
      while (last.length > 1 && ctx.measureText(`${last}...`).width > maxW) last = last.slice(0, -1);
      keep[maxLines - 1] = `${last.trimEnd()}...`;
      return keep;
    }
    return lines;
  };
  const initials = (s: string) =>
    s
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'GQ';

  function draw() {
    const th = THEMES[radio('story-theme')] || THEMES.emerald;
    const name = nameEl.value.trim() || 'Namamu di sini';
    const org = orgEl.value.trim() || 'Asal sekolah atau kampusmu';
    const cat = radio('story-cat') || 'Mahasiswa';
    const topic = topicEl.value;
    const tag = tagEl.value.trim() || gq.slogan;
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Latar: gradasi, cahaya lembut, dan lingkaran melengkung khas poster.
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, th.bg[0]);
    g.addColorStop(1, th.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W, 0, 0, W, 0, 900);
    glow.addColorStop(0, th.glow);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = th.arc;
    [[560, 44], [430, 3], [300, 26]].forEach(([r, w]) => {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.arc(W - 40, 60, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(60, H - 80, 360, 0, Math.PI * 2);
    ctx.lineWidth = 36;
    ctx.stroke();

    // Logo dan penyelenggara (area aman: 250 sampai 1670).
    if (logo) {
      ctx.save();
      rr(W / 2 - 62, 250, 124, 124, 30);
      ctx.clip();
      ctx.drawImage(logo, W / 2 - 62, 250, 124, 124);
      ctx.restore();
    }
    ctx.fillStyle = th.sub;
    ctx.font = `700 26px ${FONT}`;
    ctx.fillText('AKSA INOVASI INDONESIA  x  PUSAT BISNIS NASIONAL', W / 2, 424);

    // Judul.
    ctx.fillStyle = th.text;
    ctx.font = `800 78px ${FONT}`;
    ctx.fillText('AKU IKUT', W / 2, 520);
    ctx.fillStyle = th.accent;
    ctx.font = `800 124px ${FONT}`;
    ctx.fillText('GOLDEN QUILL', W / 2, 640);
    ctx.fillStyle = th.sub;
    ctx.font = `700 32px ${FONT}`;
    ctx.fillText('NATIONAL ESSAY COMPETITION 2027', W / 2, 696);

    // Kartu peserta.
    const cx = 90;
    const cy = 740;
    const cw = 900;
    const ch = 600;
    ctx.fillStyle = th.card;
    rr(cx, cy, cw, ch, 44);
    ctx.fill();
    ctx.strokeStyle = th.border;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Foto atau inisial.
    const ax = W / 2;
    const ay = cy + 100;
    const ar = 70;
    ctx.save();
    ctx.beginPath();
    ctx.arc(ax, ay, ar, 0, Math.PI * 2);
    ctx.clip();
    if (photo) {
      const s = Math.max((ar * 2) / photo.width, (ar * 2) / photo.height);
      ctx.drawImage(photo, ax - (photo.width * s) / 2, ay - (photo.height * s) / 2, photo.width * s, photo.height * s);
    } else {
      ctx.fillStyle = th.accent;
      ctx.fillRect(ax - ar, ay - ar, ar * 2, ar * 2);
    }
    ctx.restore();
    if (!photo) {
      ctx.fillStyle = th.ctaText === '#ffffff' ? '#ffffff' : th.ctaText;
      ctx.font = `800 54px ${FONT}`;
      ctx.fillText(initials(nameEl.value.trim()), ax, ay + 19);
    }
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(ax, ay, ar + 8, 0, Math.PI * 2);
    ctx.stroke();

    // Kategori.
    ctx.font = `700 26px ${FONT}`;
    const pillW = ctx.measureText(cat.toUpperCase()).width + 56;
    ctx.fillStyle = th.accent;
    rr(W / 2 - pillW / 2, cy + 196, pillW, 46, 23);
    ctx.fill();
    ctx.fillStyle = th.ctaText;
    ctx.fillText(cat.toUpperCase(), W / 2, cy + 229);

    // Nama (otomatis mengecil bila panjang) dan asal.
    ctx.fillStyle = th.text;
    let size = 58;
    let lines: string[] = [];
    do {
      ctx.font = `800 ${size}px ${FONT}`;
      lines = wrap(name, 800, 2);
      size -= 4;
    } while (lines.some((l) => ctx.measureText(l).width > 800) && size > 34);
    size += 4;
    let y = cy + 296;
    lines.forEach((l) => {
      ctx.fillText(l, W / 2, y);
      y += size + 10;
    });
    ctx.fillStyle = th.sub;
    ctx.font = `500 32px ${FONT}`;
    wrap(org, 800, 1).forEach((l) => ctx.fillText(l, W / 2, y + 6));

    // Sub-tema.
    const bx = cx + 40;
    const bw = cw - 80;
    const bh = 128;
    const by = cy + ch - bh - 34;
    ctx.fillStyle = th.topicBox;
    rr(bx, by, bw, bh, 26);
    ctx.fill();
    ctx.strokeStyle = th.border;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = th.accent;
    ctx.font = `800 22px ${FONT}`;
    ctx.fillText('SUB-TEMA PILIHAN', W / 2, by + 38);
    ctx.fillStyle = th.text;
    ctx.font = `700 34px ${FONT}`;
    const tl = wrap(topic, bw - 40, 2);
    tl.forEach((l, i) => ctx.fillText(l, W / 2, by + 82 + i * 40 - (tl.length === 1 ? -8 : 0)));

    // Kalimat semangat.
    ctx.fillStyle = th.sub;
    ctx.font = `italic 500 32px ${FONT}`;
    wrap(`"${tag}"`, 820, 2).forEach((l, i) => ctx.fillText(l, W / 2, cy + ch + 70 + i * 42));

    // Ajakan daftar.
    ctx.fillStyle = th.cta;
    rr(cx, 1480, cw, 100, 50);
    ctx.fill();
    ctx.fillStyle = th.ctaText;
    ctx.font = `800 38px ${FONT}`;
    ctx.fillText('Daftar: aksainovasi.com/golden-quill', W / 2, 1544);
    ctx.fillStyle = th.sub;
    ctx.font = `600 27px ${FONT}`;
    ctx.fillText('Naskah paling lambat 31 Januari 2027  |  @aksa_inovasi x @pusbisnas', W / 2, 1626);
  }

  let queued = false;
  const redraw = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      draw();
    });
  };

  // Siapkan huruf dan logo dulu, baru gambar pertama.
  Promise.all([
    document.fonts ? Promise.all([document.fonts.load(`800 40px ${FONT}`), document.fonts.load(`500 32px ${FONT}`)]).catch(() => null) : null,
    load(story.dataset.logo || ''),
  ]).then(([, l]) => {
    logo = l as HTMLImageElement | null;
    fontsReady = true;
    draw();
  });
  draw();

  story.addEventListener('input', redraw);
  story.addEventListener('change', redraw);

  photoEl.addEventListener('change', () => {
    const f = photoEl.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/') || f.size > 12 * 1024 * 1024) {
      toast('Pilih file gambar di bawah 12 MB ya.');
      photoEl.value = '';
      return;
    }
    const url = URL.createObjectURL(f);
    load(url).then((img) => {
      URL.revokeObjectURL(url);
      if (!img) return toast('Foto tidak bisa dibaca. Coba foto lain.');
      photo = img;
      clearBtn.classList.remove('hidden');
      redraw();
    });
  });
  clearBtn.addEventListener('click', () => {
    photo = null;
    photoEl.value = '';
    clearBtn.classList.add('hidden');
    redraw();
  });

  const toBlob = () => new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
  const needName = () => {
    if (nameEl.value.trim()) return false;
    toast('Isi nama dulu ya, biar kartunya jadi punyamu.');
    nameEl.focus();
    return true;
  };
  const fileName = () => `golden-quill-2027-${(nameEl.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'story').slice(0, 30)}.png`;

  $('#story-download')?.addEventListener('click', async () => {
    if (needName()) return;
    if (!fontsReady) draw();
    const blob = await toBlob();
    if (!blob) return toast('Gagal membuat gambar. Coba lagi.');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Kartu terunduh. Tinggal unggah ke Story-mu!');
    confetti();
  });

  const captionText = () =>
    [
      `Aku ikut GOLDEN QUILL 2027, National Essay Competition dari @aksa_inovasi x @pusbisnas!`,
      `Sub-tema: ${topicEl.value}.`,
      `Lomba esai nasional 100% daring, tanpa presentasi. Pendaftaran sampai 30 Januari, naskah paling lambat 31 Januari 2027.`,
      `Yuk ikut bareng: aksainovasi.com/golden-quill`,
      `#GoldenQuill2027 #LenteraDampak #LombaEsai`,
    ].join('\n\n');
  $('#story-caption')?.addEventListener('click', async () => {
    toast((await copyText(captionText())) ? 'Caption tersalin.' : 'Caption belum bisa disalin. Coba lagi.');
  });

  // Bagikan langsung lewat lembar bagikan perangkat (tersedia di sebagian besar HP).
  const shareBtn = $('#story-share');
  const probe = new File([''], 'x.png', { type: 'image/png' });
  if (shareBtn && typeof navigator.canShare === 'function' && navigator.canShare({ files: [probe] })) {
    shareBtn.classList.remove('hidden');
    shareBtn.addEventListener('click', async () => {
      if (needName()) return;
      const blob = await toBlob();
      if (!blob) return;
      try {
        await navigator.share({ files: [new File([blob], fileName(), { type: 'image/png' })], text: captionText() });
        confetti();
      } catch {
        /* pengguna membatalkan lembar bagikan */
      }
    });
  }
}

/* ============================================================
   3. Asisten Quill (berbasis aturan, bukan LLM). Mesinnya ada di quill.ts
   ============================================================ */
if (document.querySelector('#quill')) {
  const ANSWERS: AnswerSet = {
    biaya: {
      label: 'Biaya',
      question: 'Berapa biaya pendaftaran Golden Quill 2027, dan apakah ada biaya tambahan?',
      topic: 'biaya pendaftaran',
      build: () => {
        const w = waveNow();
        if (!w) return { text: 'Pendaftaran Golden Quill 2027 sudah ditutup. Pantau pengumuman berikutnya di Instagram @aksa_inovasi.' };
        return {
          text: `Saat ini kamu berada di gelombang ${w.name}: ${rp(w.individu)} per karya untuk individu dan ${rp(w.tim)} per karya untuk tim (2 sampai 3 orang). Biaya dihitung per judul karya.${w.id === 'early' ? ' Early Bird Batch 1 sudah habis kuotanya dan ditutup. Kuota Early Bird Batch 2 juga terbatas, jadi jika penuh lebih awal, harga langsung pindah ke gelombang Normal.' : ''} Tidak ada biaya tambahan: pembayaran hanya dilakukan sekali di awal saat mendaftar, dan klaim bonus serta E-Sertifikat (untuk peserta maupun pemenang) 100% gratis.`,
          list: [`${closedWave.name} (${closedWave.period}): kuota habis, ditutup`, ...waves.map((x) => `${x.name} (${x.period}): ${rp(x.individu)} individu, ${rp(x.tim)} tim`)],
          more: { label: 'Lihat semua tarif dan kalkulator', href: '#biaya' },
        };
      },
    },
    jadwal: {
      label: 'Jadwal',
      question: 'Kapan saja tanggal penting Golden Quill 2027, dari pendaftaran sampai pengumuman pemenang?',
      topic: 'jadwal',
      build: () => ({
        text: 'Dua tanggal yang paling perlu kamu catat: naskah dikumpulkan paling lambat 31 Januari 2027 pukul 23.59 WIB, dan pemenang diumumkan pada 6 Februari 2027. Jadwal lengkapnya:',
        list: timeline.map((s) => `${s.name.replace(/^Gelombang \d: /, '')}: ${s.date}${s.closed ? ' (kuota habis)' : ''}`),
        more: { label: 'Buka jadwal lengkap', href: '#ringkasan' },
      }),
    },
    format: {
      label: 'Format esai',
      question: 'Bagaimana format naskah esai yang harus saya ikuti?',
      topic: 'format esai',
      build: () => ({
        text: 'Lomba ini 100% daring dan tanpa presentasi, jadi kamu cukup mengirim naskah dalam bentuk PDF. Template resmi hanya acuan fleksibel (tidak wajib dipakai), tetapi naskahmu tetap perlu mengikuti format dasar berikut:',
        list: checklist.slice(0, 5),
        more: { label: 'Lihat panduan format lengkap', href: '#penilaian' },
      }),
    },
    benefit: {
      label: 'Benefit peserta',
      question: 'Apa saja isi bonus senilai Rp1.200.000++, apakah klaimnya gratis, dan kapan dibagikan?',
      topic: 'benefit peserta senilai Rp1.200.000++',
      build: () => ({
        text: `Rp1.200.000++ adalah estimasi nilai total paket benefit digital untuk setiap peserta yang mendaftar secara valid dan mengumpulkan karya. Ini bukan uang tunai, karena hadiah uang tunai jutaan rupiah diberikan khusus untuk pemenang. Isi paketnya:`,
        list: [
          'E-Sertifikat Nasional Resmi ber-NIB',
          'Rekap Evaluation Score dan salinan SK Penetapan Pemenang',
          '70.000+ Prompt ChatGPT',
          'Ribuan Template Desain Canva (Instagram Kit, portofolio visual, dan digital planner)',
          'E-Book pengembangan diri dan contoh naskah Esai Juara 1',
          'Klaim seluruh bonus dan E-Sertifikat 100% gratis, karena pembayaran hanya sekali di awal saat pendaftaran',
          'Dokumen dan tautan bonus dibagikan serentak lewat grup WhatsApp resmi dan email peserta setelah pengumuman pemenang pada 6 Februari 2027',
          `Bonus terpisah dari Media Partner: harga khusus ${slfDeal.special}/orang (normalnya ${slfDeal.normal}) untuk StudiLanjut Fest 3.0 Bandung, 23 Januari 2027. Daftar jalur Individu dan isi "Aksa Inovasi Indonesia" di kolom Asal Instansi: ${slfDeal.cta.href}`,
        ],
        more: { label: 'Lihat semua benefit', href: '#benefit' },
      }),
    },
    dana: {
      label: 'Dana hadiah',
      question: 'Dari mana sumber dana hadiah pemenang dalam kompetisi ini? Apakah aman dari unsur perjudian (maisir)?',
      topic: 'dana hadiah dan transparansi',
      build: () => ({
        text: 'Ya, betul sekali! Dana hadiah untuk pemenang Golden Quill 2027 sepenuhnya terpisah dari uang pendaftaran, sehingga kompetisi ini bebas dari unsur maisir (perjudian). Penjelasannya:',
        list: [
          'Sumber hadiah uang tunai: dukungan sponsorship, donatur, dan/atau anggaran internal tetap penyelenggara',
          'Biaya pendaftaran 100% dipakai untuk operasional dan fasilitas peserta, yaitu platform digital, publikasi media partner, operasional panitia, honorarium dewan juri independen, dan penerbitan E-Sertifikat ber-NIB. Biaya pendaftaran bukan sumber dana hadiah',
          'Nilai hadiah tidak bergantung pada jumlah pendaftar, jadi tidak ada unsur spekulasi atau untung-untungan',
          'Pencairan hadiah lewat transfer bank atau dompet digital resmi, paling lama 7 sampai 14 hari kerja setelah pengumuman pemenang dan verifikasi data ketua tim',
          'Jika ada sisa dana operasional, pengelolaannya diarahkan untuk mendukung program pemberdayaan pemuda, pendidikan, dan inovasi sosial Aksa Inovasi Indonesia x Pusbisnas',
        ],
        more: { label: 'Baca bagian transparansi', href: '#faq' },
      }),
    },
    syarat: {
      label: 'Siapa yang bisa ikut',
      question: 'Siapa saja yang boleh mengikuti Golden Quill 2027?',
      topic: 'syarat peserta',
      build: () => ({
        text: `Golden Quill 2027 terbuka untuk tiga kelompok, baik secara individu (1 orang) maupun tim (2 sampai 3 orang), dan tim boleh lintas jurusan maupun lintas kampus. Sampai ${proof.asOf} sudah ada ${proof.short}.`,
        list: [...eligibility.map((e) => `${e.title}: ${e.text}`), ...rules.slice(1, 4)],
        more: { label: 'Lihat ringkasan syarat', href: '#ringkasan' },
      }),
    },
    kurasi: {
      label: 'Kurasi prestasi',
      question: 'Apakah prestasi Golden Quill bisa dikurasi Puspresnas, dan bagaimana caranya?',
      topic: 'kurasi prestasi Puspresnas',
      build: () => ({
        text: 'Golden Quill adalah kompetisi independen nasional, jadi bukan ajang di bawah kurasi langsung Puspresnas. Meski begitu, peserta dan sekolah tetap bisa mengajukan kurasi prestasi sendiri ke Puspresnas Kemendikdasmen agar prestasinya berpeluang tercatat di SIMT. Panitia menyiapkan dokumen pendukungnya:',
        list: [
          'E-Sertifikat ber-NIB, SK Penetapan Juara, dan rekap Evaluation Score',
          'Publikasi profil Dewan Juri (Judges Reveal) dan pengumuman pemenang, serta guidebook dan laman resmi kompetisi',
          'Siswa aktif: berkoordinasi dengan Operator Sekolah atau Guru BK, yang mengajukan lewat akun PDData',
          'Mahasiswa dan lulusan: mengajukan sendiri lewat menu Peserta di kurasi-prestasi.kemendikdasmen.go.id',
          'Siklus kurasi sekitar 1 bulan. Keputusan sepenuhnya wewenang kurator Puspresnas, dan untuk jalur SNBP sebaiknya cek juga ketentuan PTN tujuan',
        ],
        more: { label: 'Buka situs kurasi prestasi', href: 'https://kurasi-prestasi.kemendikdasmen.go.id' },
      }),
    },
    daftar: {
      label: 'Cara daftar',
      question: 'Bagaimana cara mendaftar Golden Quill 2027, langkah demi langkah?',
      topic: 'cara mendaftar',
      build: () => ({
        text: `Ada ${steps.length} langkah, dari membaca guidebook sampai mengunggah naskah PDF. Formulir pendaftaran ada di s.id/GoldenQuill-Pendaftaran.`,
        list: steps.map((s) => (s.text ? `${s.title}. ${s.text}` : s.title)),
        ordered: true,
        more: { label: 'Buka s.id/GoldenQuill-Pendaftaran', href: '/daftar' },
      }),
    },
  };

  initQuill(ANSWERS);
}

/* ============================================================
   4. Kartu balik kepercayaan dan tombol salin
   ============================================================ */
document.querySelectorAll<HTMLElement>('.flip').forEach((el) => {
  const back = el.querySelector('.flip-back');
  const toggle = () => {
    const on = el.getAttribute('aria-pressed') !== 'true';
    el.setAttribute('aria-pressed', String(on));
    back?.setAttribute('aria-hidden', String(!on));
    el.querySelector('.flip-front')?.setAttribute('aria-hidden', String(on));
    el.querySelectorAll<HTMLElement>('[data-flip-link]').forEach((a) => a.setAttribute('tabindex', on ? '0' : '-1'));
  };
  el.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('[data-copy], [data-flip-link]')) return;
    toggle();
  });
  el.addEventListener('keydown', (e) => {
    if (e.target !== el) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});
document.querySelectorAll<HTMLElement>('[data-copy]').forEach((b) =>
  b.addEventListener('click', async (e) => {
    e.stopPropagation();
    const ok = await copyText(b.dataset.copy || '');
    toast(ok ? `${b.dataset.copyLabel || 'Teks'} berhasil disalin.` : `Gagal menyalin otomatis. Silakan salin ${(b.dataset.copyLabel || 'teks').toLowerCase()} secara manual.`);
  }),
);

/* ============================================================
   5. Judges Reveal: hitung mundur, lalu profil juri diambil dari server
   Profil tidak ada di kode situs. Server (api/judges) baru mau menjawab
   setelah waktu reveal, jadi mengubah jam perangkat tidak membukanya lebih awal.
   ============================================================ */
type Judge = { name: string; credentials: string; role: string; instagram: { handle: string; url: string } };

function showJudge(card: HTMLElement, j: Judge): void {
  const set = (sel: string, text: string) => {
    const n = card.querySelector<HTMLElement>(sel);
    if (n) n.textContent = text;
  };
  set('.flip-front .flip-badge', 'Dewan Juri');
  set('.flip-front h3', j.name);
  set('[data-judge-sub]', j.credentials);
  set('[data-judge-role]', j.role);
  card.querySelector('[data-reveal-cd]')?.remove();
  set('.flip-front .flip-hint', 'Ketuk untuk lihat peran');
  set('.flip-back p:first-child', 'PERAN DI GOLDEN QUILL 2027');
  const back = card.querySelector<HTMLElement>('.flip-back [data-judge-back]');
  if (back) back.textContent = `Menilai naskah memakai ${rubric.length} kriteria rubrik resmi. Setiap kriteria berbobot 20 persen.`;
  const a = card.querySelector<HTMLAnchorElement>('[data-flip-link]');
  if (a && j.instagram.url) {
    a.href = j.instagram.url;
    a.textContent = `Instagram ${j.instagram.handle}`;
    a.hidden = false;
    a.setAttribute('tabindex', card.getAttribute('aria-pressed') === 'true' ? '0' : '-1');
  }
}

document.querySelectorAll<HTMLElement>('[data-reveal-cd]').forEach((el) => {
  const card = el.closest<HTMLElement>('.flip');
  const target = at(el.dataset.revealCd || '');
  const two = (n: number) => String(n).padStart(2, '0');
  let loaded = false;
  let tries = 0;
  const load = async () => {
    if (loaded || tries++ > 40) return;
    try {
      const r = await fetch('/api/judges', { cache: 'no-store' });
      if (!r.ok) return;
      const d = (await r.json()) as { ok?: boolean; judge?: Judge };
      if (d.ok && d.judge && card) {
        loaded = true;
        showJudge(card, d.judge);
      }
    } catch {
      /* jaringan putus: coba lagi di putaran berikutnya */
    }
  };
  const tick = () => {
    const left = Math.floor((target - Date.now()) / 1000);
    if (left <= 0) {
      if (!loaded) el.textContent = 'Segera diumumkan';
      return false;
    }
    el.textContent = `${Math.floor(left / 86400)} hari ${two(Math.floor((left % 86400) / 3600))} jam ${two(Math.floor((left % 3600) / 60))} menit ${two(left % 60)} detik`;
    return true;
  };
  if (tick()) {
    const id = window.setInterval(() => {
      if (document.hidden) return;
      if (!tick()) {
        clearInterval(id);
        void load();
        // Jika server belum siap (mis. selisih jam), coba lagi tiap 15 detik, maksimal 10 menit.
        const retry = window.setInterval(() => (loaded || tries > 40 ? clearInterval(retry) : void load()), 15000);
      }
    }, 1000);
  } else {
    tick();
    void load();
    const retry = window.setInterval(() => (loaded || tries > 40 ? clearInterval(retry) : void load()), 15000);
  }
});

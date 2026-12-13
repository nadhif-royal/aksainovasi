// Fungsi Vercel: melayani profil Dewan Juri hanya setelah waktu reveal.
// Sebelum 1 Februari 2027 00.00 WIB fungsi ini selalu menjawab 404, jadi halaman situs tidak
// pernah memuat profil lebih awal, walau pengunjung mengubah jam perangkatnya.
// Jika suatu hari ingin menyimpan data di luar repo, isi Environment Variable `JUDGES_JSON`
// di Vercel; nilainya didahulukan dibanding data bawaan di bawah ini.
const DEFAULT_JUDGE = {
  name: 'Irfan Walhidayah',
  credentials: 'S.Kom., M.T., CBP',
  role: 'Business Consultant, Professional Lecturer, dan Competition Judge (Rudaya.id)',
  instagram: { handle: '@coachhirfann', url: 'https://www.instagram.com/coachhirfann/' },
};
const REVEAL_AT = Date.parse('2027-02-01T00:00:00+07:00');

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function readJudge() {
  try {
    const raw = process.env.JUDGES_JSON ? JSON.parse(process.env.JUDGES_JSON) : DEFAULT_JUDGE;
    const ig = raw.instagram || {};
    const url = clean(ig.url, 200);
    const judge = {
      name: clean(raw.name, 80),
      credentials: clean(raw.credentials, 80),
      role: clean(raw.role, 160),
      instagram: { handle: clean(ig.handle, 40), url },
    };
    if (!judge.name) return null;
    if (url && !/^https:\/\/(www\.)?instagram\.com\//.test(url)) judge.instagram = { handle: '', url: '' };
    return judge;
  } catch {
    return null;
  }
}

module.exports = (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const judge = Date.now() >= REVEAL_AT ? readJudge() : null;
  if (!judge) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(404).json({ ok: false });
    return;
  }
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=600');
  res.status(200).json({ ok: true, judge });
};

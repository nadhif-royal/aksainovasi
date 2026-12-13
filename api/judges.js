// Fungsi Vercel: melayani profil Dewan Juri hanya setelah waktu reveal.
// Data profil TIDAK ada di repo. Ia disimpan di Environment Variable Vercel `JUDGES_JSON`.
// Sebelum 1 Februari 2027 00.00 WIB fungsi ini selalu menjawab 404, jadi tidak ada yang bocor
// walau seseorang membuka kode situs atau mengubah jam perangkatnya.
const REVEAL_AT = Date.parse('2027-02-01T00:00:00+07:00');

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function readJudge() {
  try {
    const raw = JSON.parse(process.env.JUDGES_JSON || '');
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

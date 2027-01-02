// Interaksi khusus halaman Golden Quill: hitung mundur, jadwal hidup, kalkulator biaya,
// pencari sub-tema, daftar periksa format, dan file kalender (.ics).
import { at, calendarEvents, checklist, phaseTable, topicChips, waves } from '../data/golden-quill';
import './engagement';

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel);
const $$ = <T extends HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const two = (n: number) => String(n).padStart(2, '0');

const currentPhase = () => document.documentElement.getAttribute('data-phase') || 'pre';
const forced = new URLSearchParams(location.search).has('fase');

// Saat fase dipaksa lewat ?fase=, waktu "sekarang" disimulasikan di awal fase itu.
function nowMs(): number {
  if (!forced) return Date.now();
  const p = phaseTable.find((x) => x.id === currentPhase());
  return p && p.from > 0 ? p.from + 3600_000 : at('2026-12-06T09:00:00');
}
const t0 = Date.now();
const clock = () => nowMs() + (forced ? Date.now() - t0 : 0);

// ---------- Hitung mundur ----------
const cdEls = {
  d: $('[data-cd="d"]'),
  h: $('[data-cd="h"]'),
  m: $('[data-cd="m"]'),
  s: $('[data-cd="s"]'),
};
const cdLabel = $('[data-cd-label]');
function tickCountdown() {
  const p = phaseTable.find((x) => x.id === currentPhase());
  if (!p || !p.to) return;
  if (cdLabel) cdLabel.textContent = p.label;
  const left = Math.max(0, Math.floor((p.to - clock()) / 1000));
  if (cdEls.d) cdEls.d.textContent = two(Math.floor(left / 86400));
  if (cdEls.h) cdEls.h.textContent = two(Math.floor((left % 86400) / 3600));
  if (cdEls.m) cdEls.m.textContent = two(Math.floor((left % 3600) / 60));
  if (cdEls.s) cdEls.s.textContent = two(left % 60);
}

// ---------- Jadwal hidup ----------
function tickTimeline() {
  const now = clock();
  $$('li.stage').forEach((li) => {
    const start = at(li.dataset.start!);
    const end = at(li.dataset.end!);
    const status = li.querySelector<HTMLElement>('.js-status');
    let state = 'upcoming';
    let text = '';
    if (li.hasAttribute('data-closed')) {
      state = 'past';
      text = 'Kuota habis';
    } else if (now > end) {
      state = 'past';
      text = 'Selesai';
    } else if (now >= start) {
      state = 'active';
      text = 'Sedang berlangsung';
    } else {
      const days = Math.ceil((start - now) / 86400000);
      text = days <= 1 ? 'Besok' : `${days} hari lagi`;
    }
    li.dataset.state = state;
    if (status) status.textContent = text;
  });
}

// ---------- Kalkulator biaya ----------
function waveForPhase(): (typeof waves)[number] {
  const map: Record<string, string> = { pre: 'early', early: 'early', normal: 'normal', last: 'last' };
  return waves.find((w) => w.id === map[currentPhase()]) || waves[0];
}
function updateCalc() {
  const type = ($<HTMLInputElement>('input[name="calc-type"]:checked')?.value || 'individu') as 'individu' | 'tim';
  const qty = Number($<HTMLInputElement>('input[name="calc-qty"]:checked')?.value || 1);
  const w = waveForPhase();
  const each = w[type];
  const total = $('#calc-total');
  const detail = $('#calc-detail');
  if (total) total.textContent = rp(each * qty);
  if (detail) detail.textContent = `${qty} karya x ${rp(each)}, gelombang ${w.name}`;
}
$$('#calc input').forEach((i) => i.addEventListener('change', updateCalc));

// ---------- Pencari sub-tema ----------
const search = $<HTMLInputElement>('#topic-search');
const items = $$('[data-topic]');
let chipNos: string[] | null = null;
function filterTopics() {
  const q = (search?.value || '').trim().toLowerCase();
  const narrowed = !!q || !!chipNos;
  let shown = 0;
  items.forEach((el) => {
    const match = (!q || (el.dataset.text || '').includes(q)) && (!chipNos || chipNos.includes(el.dataset.no || ''));
    el.classList.toggle('hidden', !match);
    if (match) shown++;
    if (narrowed && match && shown === 1) (el as HTMLDetailsElement).open = true;
    if (!narrowed) (el as HTMLDetailsElement).open = false;
  });
  const count = $('#topic-count');
  if (count) count.textContent = narrowed ? `${shown} kategori cocok` : `${items.length} kategori`;
  $('#topic-empty')?.classList.toggle('hidden', shown !== 0);
}
search?.addEventListener('input', filterTopics);

// Chip pintasan jurusan: satu ketukan langsung menyaring sub-tema.
$$<HTMLButtonElement>('[data-chip]').forEach((b) =>
  b.addEventListener('click', () => {
    const idx = Number(b.dataset.chip);
    const already = b.getAttribute('aria-pressed') === 'true';
    $$<HTMLButtonElement>('[data-chip]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    chipNos = already || idx < 0 ? null : topicChips[idx].nos;
    if (!chipNos) $$<HTMLButtonElement>('[data-chip="-1"]').forEach((x) => x.setAttribute('aria-pressed', 'true'));
    else b.setAttribute('aria-pressed', 'true');
    filterTopics();
  }),
);

// ---------- Daftar periksa format ----------
const KEY = 'gq27-checklist';
const boxes = $$<HTMLInputElement>('#checklist input[type="checkbox"]');
function readSaved(): boolean[] {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}
function writeSaved() {
  try {
    localStorage.setItem(KEY, JSON.stringify(boxes.map((b) => b.checked)));
  } catch {
    /* penyimpanan bisa dinonaktifkan; fitur tetap jalan tanpa menyimpan */
  }
}
function updateChecklist() {
  const done = boxes.filter((b) => b.checked).length;
  const total = checklist.length;
  const label = $('#check-progress');
  if (label) label.textContent = `${done} dari ${total} terpenuhi`;
  const bar = $('#check-bar');
  if (bar) bar.style.transform = `scaleX(${done / total})`;
  $('#check-done')?.classList.toggle('hidden', done !== total);
}
const saved = readSaved();
boxes.forEach((b, i) => {
  b.checked = !!saved[i];
  b.addEventListener('change', () => {
    writeSaved();
    updateChecklist();
  });
});
$('#check-reset')?.addEventListener('click', () => {
  boxes.forEach((b) => (b.checked = false));
  writeSaved();
  updateChecklist();
});

// ---------- Simpan tanggal (.ics) ----------
const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
function buildIcs(): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aksa Inovasi Indonesia//Golden Quill 2027//ID', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  calendarEvents.forEach((ev, i) => {
    const start = at(ev.start);
    lines.push(
      'BEGIN:VEVENT',
      `UID:gq2027-${i}@aksainovasi.com`,
      `DTSTAMP:${stamp(Date.now())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(start + ev.hours * 3600_000)}`,
      `SUMMARY:${ev.title}`,
      'DESCRIPTION:Detail lengkap: https://www.aksainovasi.com/golden-quill',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${ev.title}`,
      'END:VALARM',
      'END:VEVENT',
    );
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
$$('[data-save-date]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const blob = new Blob([buildIcs()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'golden-quill-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }),
);

// ---------- Jalankan ----------
updateCalc();
updateChecklist();
tickTimeline();
tickCountdown();
setInterval(() => {
  tickCountdown();
}, 1000);
setInterval(tickTimeline, 60_000);

// ---------- Data terstruktur: harga Offer mengikuti gelombang aktif ----------
// HTML statis memuat harga gelombang saat build. Skrip ini menyelaraskannya dengan tanggal sebenarnya
// agar Google (yang merender JavaScript) tidak membaca harga gelombang yang sudah lewat.
(function syncOfferJsonLd() {
  const el = document.getElementById('ld-main');
  if (!el || forced) return;
  try {
    const data = JSON.parse(el.textContent || '{}');
    if (data['@type'] !== 'Event' || !data.offers) return;
    const span: Record<string, [string, string]> = {
      early: ['2026-12-27', '2027-01-10'],
      normal: ['2027-01-11', '2027-01-20'],
      last: ['2027-01-21', '2027-01-30'],
    };
    const phase = currentPhase();
    const id = phase === 'pre' ? 'early' : phase;
    const w = waves.find((x) => x.id === id);
    if (w && span[id]) {
      data.offers.price = String(w.individu);
      data.offers.validFrom = span[id][0] + 'T00:00:00+07:00';
      data.offers.priceValidUntil = span[id][1];
      data.offers.availability = 'https://schema.org/InStock';
    } else {
      delete data.offers.priceValidUntil;
      data.offers.availability = 'https://schema.org/SoldOut';
    }
    el.textContent = JSON.stringify(data);
  } catch {
    /* biarkan data statis */
  }
})();

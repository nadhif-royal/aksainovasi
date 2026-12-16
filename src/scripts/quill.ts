// Mesin asisten pemandu (Quill di Golden Quill, Aksa di beranda).
// Berbasis aturan, bukan LLM: jawaban hanya berasal dari data resmi situs.
import { waves } from '../data/golden-quill';
import { waLink } from '../data/site';

export const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');
export const phase = () => document.documentElement.getAttribute('data-phase') || 'pre';

export const waveNow = () => {
  const map: Record<string, string> = { pre: 'early', early: 'early', normal: 'normal', last: 'last' };
  return waves.find((w) => w.id === map[phase()]);
};

export type Answer = { text: string; list?: string[]; ordered?: boolean; more?: { label: string; href: string } };
// label = teks chip, question = kalimat pertanyaan lengkap yang tampil sebagai gelembung pengguna.
export type AnswerSet = Record<string, { label: string; question: string; topic: string; build: () => Answer }>;

export function initQuill(ANSWERS: AnswerSet): void {
  const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel);
  const quill = $('#quill');
  if (!quill) return;
  const fab = $<HTMLButtonElement>('#quill-fab')!;
  const card = $('#quill-card')!;
  const body = $('#quill-body')!;
  const action = $('#quill-action')!;
  const chipsEl = $('#quill-chips')!;
  const wa = $<HTMLAnchorElement>('#quill-wa')!;
  const subject = quill.dataset.subject || 'Golden Quill 2027';

  function say(kind: string) {
    const a = ANSWERS[kind];
    const ans = a.build();
    body.replaceChildren();
    const me = document.createElement('p');
    me.className = 'quill-me';
    me.textContent = a.question;
    const bubble = document.createElement('div');
    bubble.className = 'quill-bubble';
    const p = document.createElement('p');
    p.textContent = ans.text;
    bubble.appendChild(p);
    if (ans.list) {
      const ul = document.createElement(ans.ordered ? 'ol' : 'ul');
      ans.list.forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        ul.appendChild(li);
      });
      bubble.appendChild(ul);
    }
    body.append(me, bubble);
    body.scrollTop = 0;

    // Tautan aksi ditaruh di footer tetap, di luar area gulir, supaya tidak pernah menimpa teks jawaban.
    action.replaceChildren();
    if (ans.more) {
      const l = document.createElement('a');
      l.href = ans.more.href;
      l.textContent = ans.more.label;
      l.className = 'quill-more';
      if (/^https?:/.test(ans.more.href)) {
        l.target = '_blank';
        l.rel = 'noopener noreferrer';
      } else {
        l.addEventListener('click', () => setOpen(false));
      }
      action.appendChild(l);
    }
    action.hidden = !ans.more;

    wa.href = waLink(`Halo panitia ${subject}, saya ingin bertanya soal ${a.topic}.`);
    chipsEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === kind)));
  }

  Object.keys(ANSWERS).forEach((k) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'quill-chip';
    b.dataset.k = k;
    b.setAttribute('aria-pressed', 'false');
    b.textContent = ANSWERS[k].label;
    b.addEventListener('click', () => say(k));
    chipsEl.appendChild(b);
  });
  wa.href = waLink(`Halo panitia ${subject}, saya ingin bertanya.`);

  function setOpen(open: boolean) {
    quill!.dataset.open = String(open);
    fab.setAttribute('aria-expanded', String(open));
    (card as HTMLElement).hidden = !open;
    if (open) $<HTMLButtonElement>('#quill-close')?.focus();
    else if (document.activeElement && card.contains(document.activeElement)) fab.focus();
  }
  fab.addEventListener('click', () => setOpen(quill.dataset.open !== 'true'));
  $('#quill-close')?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && quill.dataset.open === 'true') setOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (quill.dataset.open === 'true' && !quill.contains(e.target as Node)) setOpen(false);
  });

  // Sembunyi saat hero atau footer terlihat, supaya tidak menutupi tombol utama.
  const hero = document.querySelector<HTMLElement>('main > section');
  const foot = document.querySelector<HTMLElement>('footer');
  let heroSeen = true;
  let footSeen = false;
  const sync = () => {
    const away = heroSeen || footSeen;
    quill.classList.toggle('away', away);
    if (away && quill.dataset.open === 'true') setOpen(false);
  };
  if ('IntersectionObserver' in window) {
    if (hero) new IntersectionObserver(([e]) => { heroSeen = e.intersectionRatio > 0.35; sync(); }, { threshold: [0, 0.35, 0.36, 1] }).observe(hero);
    if (foot) new IntersectionObserver(([e]) => { footSeen = e.isIntersecting; sync(); }, { threshold: 0 }).observe(foot);
  } else {
    heroSeen = false;
    sync();
  }
}

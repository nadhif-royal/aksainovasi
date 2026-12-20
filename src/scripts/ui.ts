// Interaksi umum untuk semua halaman: animasi pembuka, muncul saat digulir, progres gulir,
// menu seluler, tab (dengan tautan hash), hitung naik angka, kemiringan emblem,
// penampil poster, dan CTA lengket di HP.

import { copyText, toast } from './toast';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';

// 0. Animasi pembuka. Kelas splash-on dipasang lebih awal oleh skrip di <head>.
//    Animasi muncul sesudah tirai terangkat. Klik atau tombol apa pun melewatinya.
const splashEl = document.getElementById('splash');
let afterSplash: Promise<void> = Promise.resolve();
if (splashEl && root.classList.contains('splash-on')) {
  afterSplash = new Promise((resolve) => {
    let ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      root.classList.add('splash-out');
      window.setTimeout(resolve, 380);
      window.setTimeout(() => {
        root.classList.remove('splash-on', 'splash-out');
        splashEl.remove();
      }, 1000);
    };
    window.setTimeout(end, 2200);
    splashEl.addEventListener('click', end);
    document.addEventListener('keydown', end, { once: true });
  });
}

// 1. Muncul saat digulir
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -2% 0px', threshold: 0.04 },
  );
  afterSplash.then(() => revealEls.forEach((el) => io.observe(el)));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// 2. Progres gulir di navbar dan bayangan saat halaman bergulir
const bar = document.getElementById('scroll-progress');
const pill = document.querySelector<HTMLElement>('.nav-pill');
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
    pill?.classList.toggle('scrolled', h.scrollTop > 8);
    ticking = false;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 3. Menu seluler
const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('menu-icon-open');
const iconClose = document.getElementById('menu-icon-close');
const setMenu = (open: boolean) => {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  menu.classList.toggle('hidden', !open);
  document.documentElement.dataset.menu = open ? 'open' : 'closed';
  iconOpen?.classList.toggle('hidden', open);
  iconClose?.classList.toggle('hidden', !open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// 4. Tab. Satu fungsi melayani tab utama (dengan hash) dan sub-tab seperti poster.
//    Tanpa JavaScript semua panel tampil berurutan, jadi isi tetap terbaca.
const STICKY_TOP = (() => {
  const tb = document.querySelector<HTMLElement>('.tabbar');
  const v = tb ? parseFloat(getComputedStyle(tb).top) : NaN;
  return Number.isFinite(v) ? v : 80;
})(); // dibaca dari top pada .js .tabbar di global.css

function initTabs(rootEl: HTMLElement, main: boolean) {
  const tablist = rootEl.querySelector<HTMLElement>('[role="tablist"]');
  if (!tablist) return null;
  const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"]'));
  const panels = Array.from(rootEl.querySelectorAll<HTMLElement>(':scope > [role="tabpanel"]'));
  const indicator = tablist.querySelector<HTMLElement>('.tab-indicator');
  // Petunjuk geser: pudar di tepi yang masih punya tab tersembunyi.
  const syncFade = () => {
    const max = tablist.scrollWidth - tablist.clientWidth;
    tablist.style.setProperty('--fade-l', tablist.scrollLeft > 4 ? '28px' : '0px');
    tablist.style.setProperty('--fade-r', max - tablist.scrollLeft > 4 ? '44px' : '0px');
  };
  tablist.addEventListener('scroll', syncFade, { passive: true });
  window.addEventListener('resize', syncFade);
  requestAnimationFrame(syncFade);
  const vertical = tablist.getAttribute('aria-orientation') === 'vertical' || !indicator;
  let current = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));

  const moveIndicator = () => {
    if (!indicator) return;
    const t = tabs[current];
    indicator.style.setProperty('--x', `${t.offsetLeft}px`);
    indicator.style.setProperty('--w', `${t.offsetWidth}px`);
    indicator.classList.add('ready');
  };

  const alignRoot = (always: boolean) => {
    const top = rootEl.getBoundingClientRect().top;
    if (always || top < STICKY_TOP - 2) window.scrollTo({ top: window.scrollY + top - STICKY_TOP, behavior });
  };

  const show = (i: number, opt: { scroll?: 'align' | 'stuck' | false; focus?: boolean } = {}) => {
    current = i;
    const key = tabs[i].dataset.key;
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
    });
    panels.forEach((p) => {
      const on = p.id === key;
      p.classList.toggle('is-active', on);
      p.hidden = !on;
    });
    moveIndicator();
    // Gulir horizontal bilah tab saja, tanpa menggeser halaman secara vertikal.
    if (indicator) {
      const t = tabs[i];
      tablist.scrollTo({ left: t.offsetLeft - (tablist.clientWidth - t.offsetWidth) / 2, behavior });
    }
    if (main) {
      document.querySelectorAll<HTMLAnchorElement>('.nav-link').forEach((a) => {
        if (a.getAttribute('href') === `#${key}`) a.setAttribute('aria-current', 'true');
        else if (a.getAttribute('href')?.startsWith('#')) a.removeAttribute('aria-current');
      });
    }
    if (opt.focus) tabs[i].focus();
    if (opt.scroll === 'align') alignRoot(true);
    else if (opt.scroll === 'stuck') alignRoot(false);
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      show(i, { scroll: main ? 'stuck' : false });
      if (main) history.replaceState(null, '', `#${t.dataset.key}`);
    });
  });
  tablist.addEventListener('keydown', (e) => {
    const k = (e as KeyboardEvent).key;
    const next = k === 'ArrowRight' || (vertical && k === 'ArrowDown');
    const prev = k === 'ArrowLeft' || (vertical && k === 'ArrowUp');
    let i = current;
    if (next) i = (current + 1) % tabs.length;
    else if (prev) i = (current - 1 + tabs.length) % tabs.length;
    else if (k === 'Home') i = 0;
    else if (k === 'End') i = tabs.length - 1;
    else return;
    e.preventDefault();
    show(i, { focus: true, scroll: false });
    if (main) history.replaceState(null, '', `#${tabs[i].dataset.key}`);
  });

  // Keadaan awal: panel yang tidak aktif disembunyikan juga dari pohon aksesibilitas.
  show(current, { scroll: false });
  window.addEventListener('resize', moveIndicator, { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(moveIndicator);

  return { tabs, panels, show, alignRoot };
}

const mainRoot = document.querySelector<HTMLElement>('[data-tabs="main"]');
const mainTabs = mainRoot ? initTabs(mainRoot, true) : null;
document.querySelectorAll<HTMLElement>('[data-tabs]:not([data-tabs="main"])').forEach((r) => initTabs(r, false));

// Tautan #bagian membuka tab pemilik bagian itu lalu menggulir ke sana.
function goHash(hash: string): boolean {
  if (!mainTabs || !mainRoot || hash.length < 2) return false;
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  const panel = el?.closest<HTMLElement>('[data-tabs="main"] > [role="tabpanel"]');
  if (!el || !panel) return false;
  const i = mainTabs.tabs.findIndex((t) => t.dataset.key === panel.id);
  if (i < 0) return false;
  mainTabs.show(i, { scroll: false });
  requestAnimationFrame(() => {
    if (el === panel) mainTabs.alignRoot(true);
    else el.scrollIntoView({ behavior, block: 'start' });
  });
  return true;
}
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a) return;
  const h = a.getAttribute('href') || '';
  if (goHash(h)) {
    e.preventDefault();
    history.replaceState(null, '', h);
  }
});
window.addEventListener('hashchange', () => goHash(location.hash));
if (location.hash) window.setTimeout(() => goHash(location.hash), 60);

// 5. Angka naik satu kali. Nilai akhir sudah tertulis di HTML (aman tanpa JS).
const fmt = new Intl.NumberFormat('id-ID');
const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
if (counters.length && 'IntersectionObserver' in window && !reduce) {
  const co = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        const el = e.target as HTMLElement;
        const end = Number(el.dataset.count);
        const t0 = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${fmt.format(Math.round(end * eased))}+`;
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = '0+';
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.6 },
  );
  afterSplash.then(() => counters.forEach((c) => co.observe(c)));
}

// 6. Kemiringan halus pada emblem (hanya perangkat berkursor)
if (fine && !reduce) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((wrap) => {
    const frame = wrap.querySelector<HTMLElement>('.emblem-frame');
    if (!frame) return;
    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    wrap.addEventListener('pointerleave', () => {
      frame.style.transform = '';
    });
  });
}

// 7. Penampil poster (dialog bawaan peramban: Esc menutup, fokus dikembalikan)
const dlg = document.getElementById('poster-dialog') as HTMLDialogElement | null;
const dlgImg = document.getElementById('poster-dialog-img') as HTMLImageElement | null;
if (dlg && dlgImg) {
  document.querySelectorAll<HTMLElement>('[data-zoom]').forEach((b) =>
    b.addEventListener('click', () => {
      dlgImg.src = b.dataset.full || '';
      dlgImg.alt = b.dataset.alt || '';
      dlg.showModal();
    }),
  );
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  // Kunci gulir halaman di belakang dialog (iOS Safari sering membiarkan latar ikut bergulir).
  dlg.addEventListener('close', () => root.classList.remove('scroll-lock'));
  dlg.addEventListener('cancel', () => root.classList.remove('scroll-lock'));
  document.querySelectorAll<HTMLElement>('[data-zoom]').forEach((b) => b.addEventListener('click', () => root.classList.add('scroll-lock')));
}

// 9. Sumber kunjungan: simpan ?ref= atau ?utm_source= dan teruskan ke tautan pendaftaran.
try {
  const sp = new URLSearchParams(location.search);
  const raw = sp.get('ref') || sp.get('utm_source') || '';
  if (/^[a-z0-9_-]{1,32}$/i.test(raw)) sessionStorage.setItem('aksa-ref', raw.toLowerCase());
  const ref = sessionStorage.getItem('aksa-ref');
  if (ref) {
    document.querySelectorAll<HTMLAnchorElement>('a[href="/daftar"]').forEach((a) => {
      a.href = `/daftar?ref=${encodeURIComponent(ref)}&utm_source=${encodeURIComponent(ref)}`;
    });
  }
  // Catat klik Daftar (diabaikan diam-diam bila Web Analytics belum aktif)
  document.querySelectorAll<HTMLAnchorElement>('a[href^="/daftar"]').forEach((a) =>
    a.addEventListener('click', () => {
      try {
        (window as unknown as { va?: (...x: unknown[]) => void }).va?.('event', { name: 'daftar_click', data: { ref: ref || 'direct' } });
      } catch {
        /* analitik tidak boleh mengganggu navigasi */
      }
    }),
  );
} catch {
  /* penyimpanan sesi bisa dinonaktifkan; situs tetap berfungsi */
}

// 10. Pelacakan klik bertanda data-track dan tombol salin tautan (bagikan ke teman).
{
  const refNow = (): string => {
    try {
      return sessionStorage.getItem('aksa-ref') || 'direct';
    } catch {
      return 'direct';
    }
  };
  document.querySelectorAll<HTMLElement>('[data-track]').forEach((el) =>
    el.addEventListener('click', () => {
      try {
        const data: Record<string, string> = { ref: refNow() };
        if (el.dataset.trackGoal) data.goal = el.dataset.trackGoal;
        (window as unknown as { va?: (...x: unknown[]) => void }).va?.('event', { name: el.dataset.track, data });
      } catch {
        /* analitik tidak boleh mengganggu navigasi */
      }
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-copy-link]').forEach((el) =>
    el.addEventListener('click', async () => {
      const ok = await copyText(el.dataset.copyLink || location.href);
      toast(ok ? 'Tautan disalin. Silakan bagikan ke temanmu.' : 'Gagal menyalin otomatis. Silakan salin tautan dari bilah alamat.');
    }),
  );
}

// 11. Tujuan SDGs interaktif: satu panel aktif, sisanya disembunyikan lewat atribut hidden.
{
  const tiles = Array.from(document.querySelectorAll<HTMLElement>('[data-sdg-tile]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-sdg-panel]'));
  if (tiles.length && panels.length) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const select = (id: string) => {
      for (const t of tiles) t.setAttribute('aria-pressed', String(t.dataset.sdgTile === id));
      let active: HTMLElement | undefined;
      for (const p of panels) {
        const on = p.dataset.sdgPanel === id;
        p.hidden = !on;
        if (on) active = p;
      }
      // Bila panel berada jauh di bawah layar, bawa ke tampilan agar jelas ada isi baru.
      const box = document.getElementById('sdg-panel');
      if (box && active) {
        const top = box.getBoundingClientRect().top;
        if (top > window.innerHeight * 0.6 || top < 0) box.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      }
    };
    for (const t of tiles) t.addEventListener('click', () => select(t.dataset.sdgTile || ''));
  }
}

// 8. CTA lengket di HP: muncul setelah hero lewat
const sticky = document.getElementById('sticky-cta');
const hero = document.querySelector<HTMLElement>('main > section');
if (sticky && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => sticky.classList.toggle('show', !e.isIntersecting), { threshold: 0 }).observe(hero);
}


// ---------- Jadwal: ketuk tahap untuk membuka detail ----------
document.querySelectorAll<HTMLElement>('li.stage').forEach((li) => {
  const btn = li.querySelector<HTMLButtonElement>('.stage-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const open = li.toggleAttribute('data-open');
    btn.setAttribute('aria-expanded', String(open));
  });
});

// 12. Penanda menu mengikuti bagian yang sedang terlihat (beranda). Tab utama tetap diatur oleh tab.
(() => {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Menu utama"] a.nav-link[href^="#"]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  const tabsRoot = document.querySelector<HTMLElement>('[data-tabs="main"]');
  const ids = ['dampak', 'sdgs', 'value', 'visi', 'kontak'];
  const targets: { el: HTMLElement; key: string }[] = ids
    .map((id) => ({ el: document.getElementById(id) as HTMLElement, key: id }))
    .filter((t) => t.el);
  if (tabsRoot) targets.push({ el: tabsRoot, key: '__tabs' });
  const visible = new Map<string, number>();
  const paint = () => {
    // Bagian dengan irisan terbesar di area baca menang.
    let best = '';
    let top = 0;
    visible.forEach((v, k) => { if (v > top) { top = v; best = k; } });
    const tabKey = tabsRoot?.querySelector<HTMLElement>(':scope > [role="tabpanel"]:not([hidden])')?.id;
    const key = best === '__tabs' ? tabKey : best === 'value' ? 'sdgs' : best;
    links.forEach((a) => {
      const on = !!key && a.getAttribute('href') === `#${key}`;
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const t = targets.find((x) => x.el === e.target);
        if (!t) return;
        if (e.isIntersecting) visible.set(t.key, e.intersectionRect.height);
        else visible.delete(t.key);
      });
      paint();
    },
    { rootMargin: '-90px 0px -45% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
  );
  targets.forEach((t) => io.observe(t.el));
  tabsRoot?.addEventListener('click', () => requestAnimationFrame(paint));
})();

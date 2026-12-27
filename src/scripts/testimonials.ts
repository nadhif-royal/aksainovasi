// Carousel testimoni: 1 kartu per layar di HP, 2 di tablet, 3 di laptop.
// Halaman bertumpuk di satu sel grid (tinggi tetap, tanpa loncatan), pindah halaman dengan fade dan geser halus.
export function initTestimonials(): void {
  const root = document.querySelector<HTMLElement>('[data-tm]');
  if (!root) return;
  const src = root.querySelector<HTMLElement>('[data-tm-src]')!;
  const stage = root.querySelector<HTMLElement>('[data-tm-stage]')!;
  const dotsEl = root.querySelector<HTMLElement>('[data-tm-dots]')!;
  const cards = Array.from(src.children) as HTMLElement[];
  if (!cards.length) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mqLg = matchMedia('(min-width: 1024px)');
  const mqMd = matchMedia('(min-width: 640px)');
  const perView = () => (mqLg.matches ? 3 : mqMd.matches ? 2 : 1);

  let per = 0;
  let page = 0;
  let pages: HTMLElement[] = [];
  let dots: HTMLButtonElement[] = [];
  let timer = 0;
  let hold = false;
  let inView = true;

  function build() {
    const firstIdx = page * (per || 1);
    per = perView();
    stage.textContent = '';
    dotsEl.textContent = '';
    pages = [];
    dots = [];
    for (let i = 0; i < cards.length; i += per) {
      const p = document.createElement('div');
      p.className = 'tm-page';
      p.style.setProperty('--per', String(per));
      cards.slice(i, i + per).forEach((c) => p.appendChild(c));
      stage.appendChild(p);
      pages.push(p);
    }
    const n = pages.length;
    dotsEl.hidden = n < 2;
    if (n > 1) {
      pages.forEach((_, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tm-dot';
        b.setAttribute('aria-label', `Tampilkan testimoni, halaman ${k + 1} dari ${n}`);
        b.innerHTML = '<span></span>';
        b.addEventListener('click', () => {
          show(k, k > page ? 1 : -1);
          restart();
        });
        dotsEl.appendChild(b);
        dots.push(b);
      });
    }
    root!.classList.add('tm-on');
    show(Math.min(Math.floor(firstIdx / per), n - 1), 0, true);
    restart();
  }

  function show(i: number, dir: number, instant = false) {
    const n = pages.length;
    const next = ((i % n) + n) % n;
    const prev = page;
    stage.style.setProperty('--dx', `${dir * 22}px`);
    pages.forEach((p, k) => {
      const on = k === next;
      if (!instant && k === prev && k !== next) p.classList.add('is-out');
      else p.classList.remove('is-out');
      p.classList.toggle('is-on', on);
      p.setAttribute('aria-hidden', String(!on));
      (p as HTMLElement & { inert: boolean }).inert = !on;
    });
    dots.forEach((d, k) => (k === next ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    page = next;
  }

  const go = (d: number) => {
    show(page + d, d);
    restart();
  };

  function restart() {
    clearInterval(timer);
    if (reduce || pages.length < 2) return;
    timer = window.setInterval(() => {
      if (!hold && inView && !document.hidden) show(page + 1, 1);
    }, 7000);
  }

  // Jeda saat disentuh, diarahkan kursor, atau difokus.
  root.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') hold = true; });
  root.addEventListener('pointerleave', () => (hold = false));
  root.addEventListener('focusin', () => (hold = true));
  root.addEventListener('focusout', () => (hold = false));
  new IntersectionObserver((es) => (inView = es[0].isIntersecting), { threshold: 0.2 }).observe(root);

  // Geser jari (HP dan tablet).
  let x0 = 0;
  let y0 = 0;
  let tracking = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    tracking = true;
    x0 = e.clientX;
    y0 = e.clientY;
  });
  stage.addEventListener('pointerup', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.4) go(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => (tracking = false));

  // Panah kiri dan kanan saat fokus berada di dalam carousel.
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
  });

  const onBreak = () => build();
  mqLg.addEventListener('change', onBreak);
  mqMd.addEventListener('change', onBreak);
  build();
}

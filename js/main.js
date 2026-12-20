(function() {

// src/scripts/toast.ts
	let el = null;
	let timer = 0;
	function toast(message) {
		if (!el) {
			el = document.createElement("div");
			el.id = "toast";
			el.setAttribute("role", "status");
			el.setAttribute("aria-live", "polite");
			document.body.appendChild(el);
		}
		el.textContent = message;
		el.classList.remove("show");
		el.offsetWidth;
		el.classList.add("show");
		window.clearTimeout(timer);
		timer = window.setTimeout(() => el?.classList.remove("show"), 2600);
	}
	async function copyText(text) {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			const ta = document.createElement("textarea");
			ta.value = text;
			ta.setAttribute("readonly", "");
			ta.style.cssText = "position:fixed;top:-100px;opacity:0";
			document.body.appendChild(ta);
			ta.select();
			let ok = false;
			try {
				ok = document.execCommand("copy");
			} catch {
				ok = false;
			}
			ta.remove();
			return ok;
		}
	}

// src/scripts/ui.ts
	const root = document.documentElement;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
	const behavior = reduce ? "auto" : "smooth";
	const splashEl = document.getElementById("splash");
	let afterSplash = Promise.resolve();
	if (splashEl && root.classList.contains("splash-on")) afterSplash = new Promise((resolve) => {
		let ended = false;
		const end = () => {
			if (ended) return;
			ended = true;
			root.classList.add("splash-out");
			window.setTimeout(resolve, 380);
			window.setTimeout(() => {
				root.classList.remove("splash-on", "splash-out");
				splashEl.remove();
			}, 1e3);
		};
		window.setTimeout(end, 2200);
		splashEl.addEventListener("click", end);
		document.addEventListener("keydown", end, { once: true });
	});
	const revealEls = Array.from(document.querySelectorAll(".reveal"));
	if ("IntersectionObserver" in window && !reduce) {
		const io = new IntersectionObserver((entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting) {
					e.target.classList.add("in");
					io.unobserve(e.target);
				}
			});
		}, {
			rootMargin: "0px 0px -2% 0px",
			threshold: .04
		});
		afterSplash.then(() => revealEls.forEach((el) => io.observe(el)));
	} else revealEls.forEach((el) => el.classList.add("in"));
	const bar = document.getElementById("scroll-progress");
	const pill = document.querySelector(".nav-pill");
	let ticking = false;
	const onScroll = () => {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(() => {
			const h = document.documentElement;
			const max = h.scrollHeight - h.clientHeight;
			if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
			pill?.classList.toggle("scrolled", h.scrollTop > 8);
			ticking = false;
		});
	};
	window.addEventListener("scroll", onScroll, { passive: true });
	onScroll();
	const toggle = document.getElementById("menu-toggle");
	const menu = document.getElementById("mobile-menu");
	const iconOpen = document.getElementById("menu-icon-open");
	const iconClose = document.getElementById("menu-icon-close");
	const setMenu = (open) => {
		if (!toggle || !menu) return;
		toggle.setAttribute("aria-expanded", String(open));
		toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
		menu.classList.toggle("hidden", !open);
		document.documentElement.dataset.menu = open ? "open" : "closed";
		iconOpen?.classList.toggle("hidden", open);
		iconClose?.classList.toggle("hidden", !open);
	};
	toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
	menu?.addEventListener("click", (e) => {
		if (e.target.closest("a")) setMenu(false);
	});
	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") setMenu(false);
	});
	const STICKY_TOP = (() => {
		const tb = document.querySelector(".tabbar");
		const v = tb ? parseFloat(getComputedStyle(tb).top) : NaN;
		return Number.isFinite(v) ? v : 80;
	})();
	function initTabs(rootEl, main) {
		const tablist = rootEl.querySelector("[role=\"tablist\"]");
		if (!tablist) return null;
		const tabs = Array.from(tablist.querySelectorAll("[role=\"tab\"]"));
		const panels = Array.from(rootEl.querySelectorAll(":scope > [role=\"tabpanel\"]"));
		const indicator = tablist.querySelector(".tab-indicator");
		const syncFade = () => {
			const max = tablist.scrollWidth - tablist.clientWidth;
			tablist.style.setProperty("--fade-l", tablist.scrollLeft > 4 ? "28px" : "0px");
			tablist.style.setProperty("--fade-r", max - tablist.scrollLeft > 4 ? "44px" : "0px");
		};
		tablist.addEventListener("scroll", syncFade, { passive: true });
		window.addEventListener("resize", syncFade);
		requestAnimationFrame(syncFade);
		const vertical = tablist.getAttribute("aria-orientation") === "vertical" || !indicator;
		let current = Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));
		const moveIndicator = () => {
			if (!indicator) return;
			const t = tabs[current];
			indicator.style.setProperty("--x", `${t.offsetLeft}px`);
			indicator.style.setProperty("--w", `${t.offsetWidth}px`);
			indicator.classList.add("ready");
		};
		const alignRoot = (always) => {
			const top = rootEl.getBoundingClientRect().top;
			if (always || top < STICKY_TOP - 2) window.scrollTo({
				top: window.scrollY + top - STICKY_TOP,
				behavior
			});
		};
		const show = (i, opt = {}) => {
			current = i;
			const key = tabs[i].dataset.key;
			tabs.forEach((t, n) => {
				t.setAttribute("aria-selected", String(n === i));
				t.tabIndex = n === i ? 0 : -1;
			});
			panels.forEach((p) => {
				const on = p.id === key;
				p.classList.toggle("is-active", on);
				p.hidden = !on;
			});
			moveIndicator();
			if (indicator) {
				const t = tabs[i];
				tablist.scrollTo({
					left: t.offsetLeft - (tablist.clientWidth - t.offsetWidth) / 2,
					behavior
				});
			}
			if (main) document.querySelectorAll(".nav-link").forEach((a) => {
				if (a.getAttribute("href") === `#${key}`) a.setAttribute("aria-current", "true");
				else if (a.getAttribute("href")?.startsWith("#")) a.removeAttribute("aria-current");
			});
			if (opt.focus) tabs[i].focus();
			if (opt.scroll === "align") alignRoot(true);
			else if (opt.scroll === "stuck") alignRoot(false);
		};
		tabs.forEach((t, i) => {
			t.addEventListener("click", () => {
				show(i, { scroll: main ? "stuck" : false });
				if (main) history.replaceState(null, "", `#${t.dataset.key}`);
			});
		});
		tablist.addEventListener("keydown", (e) => {
			const k = e.key;
			const next = k === "ArrowRight" || vertical && k === "ArrowDown";
			const prev = k === "ArrowLeft" || vertical && k === "ArrowUp";
			let i = current;
			if (next) i = (current + 1) % tabs.length;
			else if (prev) i = (current - 1 + tabs.length) % tabs.length;
			else if (k === "Home") i = 0;
			else if (k === "End") i = tabs.length - 1;
			else return;
			e.preventDefault();
			show(i, {
				focus: true,
				scroll: false
			});
			if (main) history.replaceState(null, "", `#${tabs[i].dataset.key}`);
		});
		show(current, { scroll: false });
		window.addEventListener("resize", moveIndicator, { passive: true });
		if (document.fonts?.ready) document.fonts.ready.then(moveIndicator);
		return {
			tabs,
			panels,
			show,
			alignRoot
		};
	}
	const mainRoot = document.querySelector("[data-tabs=\"main\"]");
	const mainTabs = mainRoot ? initTabs(mainRoot, true) : null;
	document.querySelectorAll("[data-tabs]:not([data-tabs=\"main\"])").forEach((r) => initTabs(r, false));
	function goHash(hash) {
		if (!mainTabs || !mainRoot || hash.length < 2) return false;
		const el = document.getElementById(decodeURIComponent(hash.slice(1)));
		const panel = el?.closest("[data-tabs=\"main\"] > [role=\"tabpanel\"]");
		if (!el || !panel) return false;
		const i = mainTabs.tabs.findIndex((t) => t.dataset.key === panel.id);
		if (i < 0) return false;
		mainTabs.show(i, { scroll: false });
		requestAnimationFrame(() => {
			if (el === panel) mainTabs.alignRoot(true);
			else el.scrollIntoView({
				behavior,
				block: "start"
			});
		});
		return true;
	}
	document.addEventListener("click", (e) => {
		const a = e.target.closest("a[href^=\"#\"]");
		if (!a) return;
		const h = a.getAttribute("href") || "";
		if (goHash(h)) {
			e.preventDefault();
			history.replaceState(null, "", h);
		}
	});
	window.addEventListener("hashchange", () => goHash(location.hash));
	if (location.hash) window.setTimeout(() => goHash(location.hash), 60);
	const fmt = new Intl.NumberFormat("id-ID");
	const counters = Array.from(document.querySelectorAll("[data-count]"));
	if (counters.length && "IntersectionObserver" in window && !reduce) {
		const co = new IntersectionObserver((entries) => {
			entries.forEach((e) => {
				if (!e.isIntersecting) return;
				co.unobserve(e.target);
				const el = e.target;
				const end = Number(el.dataset.count);
				const t0 = performance.now();
				const dur = 1400;
				const step = (t) => {
					const p = Math.min(1, (t - t0) / dur);
					const eased = 1 - Math.pow(1 - p, 3);
					el.textContent = `${fmt.format(Math.round(end * eased))}+`;
					if (p < 1) requestAnimationFrame(step);
				};
				el.textContent = "0+";
				requestAnimationFrame(step);
			});
		}, { threshold: .6 });
		afterSplash.then(() => counters.forEach((c) => co.observe(c)));
	}
	if (fine && !reduce) document.querySelectorAll("[data-tilt]").forEach((wrap) => {
		const frame = wrap.querySelector(".emblem-frame");
		if (!frame) return;
		wrap.addEventListener("pointermove", (e) => {
			const r = wrap.getBoundingClientRect();
			const x = (e.clientX - r.left) / r.width - .5;
			const y = (e.clientY - r.top) / r.height - .5;
			frame.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
		});
		wrap.addEventListener("pointerleave", () => {
			frame.style.transform = "";
		});
	});
	const dlg = document.getElementById("poster-dialog");
	const dlgImg = document.getElementById("poster-dialog-img");
	if (dlg && dlgImg) {
		document.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
			dlgImg.src = b.dataset.full || "";
			dlgImg.alt = b.dataset.alt || "";
			dlg.showModal();
		}));
		dlg.addEventListener("click", (e) => {
			if (e.target === dlg) dlg.close();
		});
		dlg.addEventListener("close", () => root.classList.remove("scroll-lock"));
		dlg.addEventListener("cancel", () => root.classList.remove("scroll-lock"));
		document.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => root.classList.add("scroll-lock")));
	}
	try {
		const sp = new URLSearchParams(location.search);
		const raw = sp.get("ref") || sp.get("utm_source") || "";
		if (/^[a-z0-9_-]{1,32}$/i.test(raw)) sessionStorage.setItem("aksa-ref", raw.toLowerCase());
		const ref = sessionStorage.getItem("aksa-ref");
		if (ref) document.querySelectorAll("a[href=\"/daftar\"]").forEach((a) => {
			a.href = `/daftar?ref=${encodeURIComponent(ref)}&utm_source=${encodeURIComponent(ref)}`;
		});
		document.querySelectorAll("a[href^=\"/daftar\"]").forEach((a) => a.addEventListener("click", () => {
			try {
				window.va?.("event", {
					name: "daftar_click",
					data: { ref: ref || "direct" }
				});
			} catch {}
		}));
	} catch {}
	{
		const refNow = () => {
			try {
				return sessionStorage.getItem("aksa-ref") || "direct";
			} catch {
				return "direct";
			}
		};
		document.querySelectorAll("[data-track]").forEach((el) => el.addEventListener("click", () => {
			try {
				const data = { ref: refNow() };
				if (el.dataset.trackGoal) data.goal = el.dataset.trackGoal;
				window.va?.("event", {
					name: el.dataset.track,
					data
				});
			} catch {}
		}));
		document.querySelectorAll("[data-copy-link]").forEach((el) => el.addEventListener("click", async () => {
			const ok = await copyText(el.dataset.copyLink || location.href);
			toast(ok ? "Tautan disalin. Silakan bagikan ke temanmu." : "Gagal menyalin otomatis. Silakan salin tautan dari bilah alamat.");
		}));
	}
	{
		const tiles = Array.from(document.querySelectorAll("[data-sdg-tile]"));
		const panels = Array.from(document.querySelectorAll("[data-sdg-panel]"));
		if (tiles.length && panels.length) {
			const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			const select = (id) => {
				for (const t of tiles) t.setAttribute("aria-pressed", String(t.dataset.sdgTile === id));
				let active;
				for (const p of panels) {
					const on = p.dataset.sdgPanel === id;
					p.hidden = !on;
					if (on) active = p;
				}
				const box = document.getElementById("sdg-panel");
				if (box && active) {
					const top = box.getBoundingClientRect().top;
					if (top > window.innerHeight * .6 || top < 0) box.scrollIntoView({
						block: "start",
						behavior: reduce ? "auto" : "smooth"
					});
				}
			};
			for (const t of tiles) t.addEventListener("click", () => select(t.dataset.sdgTile || ""));
		}
	}
	const sticky = document.getElementById("sticky-cta");
	const hero = document.querySelector("main > section");
	if (sticky && hero && "IntersectionObserver" in window) new IntersectionObserver(([e]) => sticky.classList.toggle("show", !e.isIntersecting), { threshold: 0 }).observe(hero);
	document.querySelectorAll("li.stage").forEach((li) => {
		const btn = li.querySelector(".stage-btn");
		if (!btn) return;
		btn.addEventListener("click", () => {
			const open = li.toggleAttribute("data-open");
			btn.setAttribute("aria-expanded", String(open));
		});
	});
	(() => {
		const links = Array.from(document.querySelectorAll("nav[aria-label=\"Menu utama\"] a.nav-link[href^=\"#\"]"));
		if (!links.length || !("IntersectionObserver" in window)) return;
		const tabsRoot = document.querySelector("[data-tabs=\"main\"]");
		const targets = [
			"dampak",
			"sdgs",
			"value",
			"visi",
			"kontak"
		].map((id) => ({
			el: document.getElementById(id),
			key: id
		})).filter((t) => t.el);
		if (tabsRoot) targets.push({
			el: tabsRoot,
			key: "__tabs"
		});
		const visible = /* @__PURE__ */ new Map();
		const paint = () => {
			let best = "";
			let top = 0;
			visible.forEach((v, k) => {
				if (v > top) {
					top = v;
					best = k;
				}
			});
			const tabKey = tabsRoot?.querySelector(":scope > [role=\"tabpanel\"]:not([hidden])")?.id;
			const key = best === "__tabs" ? tabKey : best === "value" ? "sdgs" : best;
			links.forEach((a) => {
				if (!!key && a.getAttribute("href") === `#${key}`) a.setAttribute("aria-current", "true");
				else a.removeAttribute("aria-current");
			});
		};
		const io = new IntersectionObserver((entries) => {
			entries.forEach((e) => {
				const t = targets.find((x) => x.el === e.target);
				if (!t) return;
				if (e.isIntersecting) visible.set(t.key, e.intersectionRect.height);
				else visible.delete(t.key);
			});
			paint();
		}, {
			rootMargin: "-90px 0px -45% 0px",
			threshold: [
				0,
				.1,
				.25,
				.5,
				.75,
				1
			]
		});
		targets.forEach((t) => io.observe(t.el));
		tabsRoot?.addEventListener("click", () => requestAnimationFrame(paint));
	})();

})();
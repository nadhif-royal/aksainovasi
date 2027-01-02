(function() {

// src/data/golden-quill.ts
	const WIB = "+07:00";
	const at = (iso) => (/* @__PURE__ */ new Date(`${iso}${WIB}`)).getTime();
	const gq = {
		name: "GOLDEN QUILL 2027",
		subtitle: "National Essay Competition",
		tagline: "Tulis Gagasanmu. Beri Arah bagi Masa Depan.",
		slogan: "Empowering Critical Minds, Writing the Nation's Future.",
		theme: "Menulis Masa Depan: Nalar Kritis Generasi Muda sebagai Katalis Inovasi dan Transformasi Indonesia",
		deadlineLabel: "31 Januari 2027, 23.59 WIB",
		prizeLabel: "Total Hadiah Jutaan Rupiah",
		benefitValue: "Rp1.200.000++"
	};
	const phases = [
		{
			id: "pre",
			from: "1970-01-01T00:00:00",
			badge: "PENDAFTARAN DIBUKA 8 DESEMBER 2026",
			countdownLabel: "Pendaftaran dibuka dalam",
			countdownTo: "2026-12-08T00:00:00"
		},
		{
			id: "early",
			from: "2026-12-27T00:00:00",
			badge: "EARLY BIRD BATCH 2 DIBUKA SAMPAI 10 JANUARI",
			countdownLabel: "Early Bird Batch 2 berakhir dalam",
			countdownTo: "2027-01-11T00:00:00"
		},
		{
			id: "normal",
			from: "2027-01-11T00:00:00",
			badge: "HARGA NORMAL SAMPAI 20 JANUARI",
			countdownLabel: "Harga Normal berakhir dalam",
			countdownTo: "2027-01-21T00:00:00"
		},
		{
			id: "last",
			from: "2027-01-21T00:00:00",
			badge: "LAST CALL, PENDAFTARAN TUTUP 30 JANUARI",
			countdownLabel: "Pendaftaran ditutup dalam",
			countdownTo: "2027-01-31T00:00:00"
		},
		{
			id: "upload",
			from: "2027-01-31T00:00:00",
			badge: "PENDAFTARAN DITUTUP, UNGGAH NASKAH HARI INI",
			countdownLabel: "Batas unggah naskah dalam",
			countdownTo: "2027-02-01T00:00:00"
		},
		{
			id: "judging",
			from: "2027-02-01T00:00:00",
			badge: "PENJURIAN NASKAH BERLANGSUNG",
			countdownLabel: "Pengumuman pemenang dalam",
			countdownTo: "2027-02-06T00:00:00"
		},
		{
			id: "done",
			from: "2027-02-06T00:00:00",
			badge: "PEMENANG DIUMUMKAN 6 FEBRUARI 2027",
			countdownLabel: "",
			countdownTo: null
		}
	];
	const phaseTable = phases.map((p) => ({
		id: p.id,
		from: at(p.from),
		badge: p.badge,
		label: p.countdownLabel,
		to: p.countdownTo ? at(p.countdownTo) : null
	}));
	const timeline = [
		{
			name: "Early Bird Batch 1",
			tip: "Kuota Early Bird Batch 1 (Rp15.000 individu, Rp20.000 tim) sudah terpenuhi dan gelombang ini ditutup. Peserta baru mendaftar lewat Early Bird Batch 2.",
			date: "8 sampai 26 Desember 2026",
			start: "2026-12-08T00:00:00",
			end: "2026-12-26T23:59:59",
			note: "Kuota terpenuhi",
			closed: true
		},
		{
			name: "Early Bird Batch 2",
			tip: "Rp20.000 per karya untuk individu dan Rp25.000 untuk tim. Kuota terbatas, jadi daftar lebih awal lebih aman.",
			date: "27 Desember 2026 sampai 10 Januari 2027",
			start: "2026-12-27T00:00:00",
			end: "2027-01-10T23:59:59",
			note: "Kuota terbatas"
		},
		{
			name: "Gelombang 2: Normal Price",
			tip: "Rp25.000 per karya untuk individu dan Rp30.000 untuk tim.",
			date: "11 sampai 20 Januari 2027",
			start: "2027-01-11T00:00:00",
			end: "2027-01-20T23:59:59"
		},
		{
			name: "Gelombang 3: Last Call",
			tip: "Rp34.000 per karya untuk individu dan Rp39.000 untuk tim. Siapkan bukti bayar sebelum mengisi formulir.",
			date: "21 sampai 26 Januari 2027",
			start: "2027-01-21T00:00:00",
			end: "2027-01-26T23:59:59"
		},
		{
			name: "Gelombang Extended",
			tip: "Kesempatan terakhir mendaftar dengan biaya Last Call. Pastikan naskahmu sudah hampir rampung.",
			date: "27 sampai 30 Januari 2027",
			start: "2027-01-27T00:00:00",
			end: "2027-01-30T23:59:59"
		},
		{
			name: "Batas akhir pengumpulan karya",
			tip: "Naskah PDF diunggah lewat formulir pengumpulan karya (tautannya dibagikan di grup WhatsApp resmi) paling lambat pukul 23.59 WIB. Setelah itu sistem tidak menerima karya baru.",
			date: "31 Januari 2027, pukul 23.59 WIB",
			start: "2027-01-31T00:00:00",
			end: "2027-01-31T23:59:59"
		},
		{
			name: "Penjurian naskah",
			tip: "Juri independen menilai naskah dengan rubrik lima aspek berbobot setara. Tidak ada babak presentasi.",
			date: "1 sampai 5 Februari 2027",
			start: "2027-02-01T00:00:00",
			end: "2027-02-05T23:59:59"
		},
		{
			name: "Pengumuman pemenang",
			tip: "Hasil diumumkan lewat Instagram resmi. Tautan benefit peserta dibagikan setelah pengumuman.",
			date: "6 Februari 2027",
			start: "2027-02-06T00:00:00",
			end: "2027-02-06T23:59:59"
		}
	];
	const waves = [
		{
			id: "early",
			name: "Early Bird Batch 2",
			period: "27 Des sampai 10 Jan",
			individu: 2e4,
			tim: 25e3,
			was: 25e3
		},
		{
			id: "normal",
			name: "Normal",
			period: "11 sampai 20 Jan",
			individu: 25e3,
			tim: 3e4,
			was: 3e4
		},
		{
			id: "last",
			name: "Last Call dan Extended",
			period: "21 sampai 30 Jan",
			individu: 34e3,
			tim: 39e3,
			was: 39e3
		}
	];
	const trust = {
		juror: null,
		revealAt: "2027-02-01T00:00:00",
		revealLabel: "1 Februari 2027",
		nib: {
			number: "0401260002686",
			owner: "Pusat Bisnis Nasional (Pusbisnas)",
			issued: "Februari 2026, melalui OSS"
		}
	};
	const proof = {
		participants: "1.200+",
		institutions: "370+",
		asOf: "2 Januari 2027",
		line: "peserta terdaftar dari 370+ sekolah dan perguruan tinggi di seluruh Indonesia, termasuk mahasiswa internasional yang berkuliah di Indonesia",
		short: "1.200+ peserta terdaftar dari 370+ instansi se-Indonesia, termasuk mahasiswa internasional yang berkuliah di Indonesia"
	};

// src/data/aksa.ts
	const impact = {
		eyebrow: "SDGs COMPETITION 2026",
		title: "Ribuan Langkah Kecil, Satu Gerakan Dampak.",
		note: "Gabungan SDGs Canvas dan SDGs Essay Indonesia, Juli sampai September 2026.",
		stats: [
			{
				value: 1100,
				label: "peserta terdaftar"
			},
			{
				value: 450,
				label: "tim berpartisipasi"
			},
			{
				value: 150,
				label: "instansi terlibat"
			}
		]
	};
	const programs = [{
		id: "canvas",
		name: "SDGs Canvas Indonesia 2026",
		text: "Merancang model bisnis yang menjawab tujuan pembangunan berkelanjutan.",
		stats: [
			{
				value: 200,
				label: "tim"
			},
			{
				value: 565,
				label: "peserta"
			},
			{
				value: 115,
				label: "instansi"
			}
		]
	}, {
		id: "essay",
		name: "SDGs Essay Indonesia 2026",
		text: "Menajamkan analisis dan solusi lewat esai pada 8 pilar SDGs pilihan.",
		stats: [
			{
				value: 250,
				label: "tim"
			},
			{
				value: 610,
				label: "peserta"
			},
			{
				value: 150,
				label: "instansi"
			}
		]
	}];
	const reasons = [
		{
			title: "100% daring, terbuka untuk seluruh Indonesia",
			text: "Pelajar SMA/SMK/MA, mahasiswa, dan pemuda dari seluruh Indonesia berkompetisi 100% daring, tanpa biaya transportasi dan tanpa prosedur administrasi yang berbelit."
		},
		{
			title: "Bukti karya untuk portofolio dan karier",
			text: "Dirancang untuk kebutuhan nyata generasi muda: bukti karya untuk portofolio, SKPI, seleksi beasiswa, hingga profil profesional di LinkedIn dan organisasi kampus."
		},
		{
			title: "Rubrik terbuka, skor untuk setiap peserta",
			text: "Rubrik diumumkan sejak awal, skor evaluasi dibagikan kepada setiap peserta, dan penghargaan disusun berjenjang mulai dari Juara, Best Paper, Special Distinction, hingga Finalis Top 10, 25, dan 50 (sesuai skema tiap ajang)."
		},
		{
			title: "E-Sertifikat ber-NIB, pemenang dipublikasikan",
			text: "Peserta memperoleh E-Sertifikat resmi ber-NIB, dan para peraih penghargaan dipublikasikan lewat Instagram dan LinkedIn penyelenggara."
		}
	];

// src/data/site.ts
	const site = {
		name: "Aksa Inovasi Indonesia",
		short: "Aksa Inovasi",
		url: "https://www.aksainovasi.com",
		tagline: "Menyalakan #LenteraDampak bagi Negeri.",
		hashtag: "#LenteraDampak",
		description: "Aksa Inovasi Indonesia adalah organisasi non-pemerintah yang berfokus pada pemberdayaan pemuda, inovasi sosial, dan pembangunan berkelanjutan.",
		whatsapp: {
			display: "+62 838-9804-9886",
			e164: "6283898049886"
		},
		email: "aksainovasiindonesia@gmail.com",
		instagram: {
			aksa: {
				handle: "@aksa_inovasi",
				url: "https://www.instagram.com/aksa_inovasi/"
			},
			pusbisnas: {
				handle: "@pusbisnas",
				url: "https://www.instagram.com/pusbisnas/"
			},
			poster: "https://www.instagram.com/p/DgpoCElkzCs/?img_index=1"
		},
		linkedin: {
			aksa: "https://www.linkedin.com/company/aksa-inovasi/",
			pusbisnas: "https://www.linkedin.com/company/pusat-bisnis-nasional/"
		},
		pusbisnasUrl: "https://www.pusbisnas.com"
	};
	const waLink = (text) => `https://wa.me/${site.whatsapp.e164}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// src/scripts/quill.ts
	const rp = (n) => "Rp" + n.toLocaleString("id-ID");
	const phase = () => document.documentElement.getAttribute("data-phase") || "pre";
	const waveNow = () => {
		const map = {
			pre: "early",
			early: "early",
			normal: "normal",
			last: "last"
		};
		return waves.find((w) => w.id === map[phase()]);
	};
	function initQuill(ANSWERS) {
		const $ = (sel) => document.querySelector(sel);
		const quill = $("#quill");
		if (!quill) return;
		const fab = $("#quill-fab");
		const card = $("#quill-card");
		const body = $("#quill-body");
		const action = $("#quill-action");
		const chipsEl = $("#quill-chips");
		const wa = $("#quill-wa");
		const subject = quill.dataset.subject || "Golden Quill 2027";
		function say(kind) {
			const a = ANSWERS[kind];
			const ans = a.build();
			body.replaceChildren();
			const me = document.createElement("p");
			me.className = "quill-me";
			me.textContent = a.question;
			const bubble = document.createElement("div");
			bubble.className = "quill-bubble";
			const p = document.createElement("p");
			p.textContent = ans.text;
			bubble.appendChild(p);
			if (ans.list) {
				const ul = document.createElement(ans.ordered ? "ol" : "ul");
				ans.list.forEach((t) => {
					const li = document.createElement("li");
					li.textContent = t;
					ul.appendChild(li);
				});
				bubble.appendChild(ul);
			}
			body.append(me, bubble);
			body.scrollTop = 0;
			action.replaceChildren();
			if (ans.more) {
				const l = document.createElement("a");
				l.href = ans.more.href;
				l.textContent = ans.more.label;
				l.className = "quill-more";
				if (/^https?:/.test(ans.more.href)) {
					l.target = "_blank";
					l.rel = "noopener noreferrer";
				} else l.addEventListener("click", () => setOpen(false));
				action.appendChild(l);
			}
			action.hidden = !ans.more;
			wa.href = waLink(`Halo panitia ${subject}, saya ingin bertanya soal ${a.topic}.`);
			chipsEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === kind)));
		}
		Object.keys(ANSWERS).forEach((k) => {
			const b = document.createElement("button");
			b.type = "button";
			b.className = "quill-chip";
			b.dataset.k = k;
			b.setAttribute("aria-pressed", "false");
			b.textContent = ANSWERS[k].label;
			b.addEventListener("click", () => say(k));
			chipsEl.appendChild(b);
		});
		wa.href = waLink(`Halo panitia ${subject}, saya ingin bertanya.`);
		function setOpen(open) {
			quill.dataset.open = String(open);
			fab.setAttribute("aria-expanded", String(open));
			card.hidden = !open;
			if (open) $("#quill-close")?.focus();
			else if (document.activeElement && card.contains(document.activeElement)) fab.focus();
		}
		fab.addEventListener("click", () => setOpen(quill.dataset.open !== "true"));
		$("#quill-close")?.addEventListener("click", () => setOpen(false));
		document.addEventListener("keydown", (e) => {
			if (e.key === "Escape" && quill.dataset.open === "true") setOpen(false);
		});
		document.addEventListener("click", (e) => {
			if (quill.dataset.open === "true" && !quill.contains(e.target)) setOpen(false);
		});
		const hero = document.querySelector("main > section");
		const foot = document.querySelector("footer");
		let heroSeen = true;
		let footSeen = false;
		const sync = () => {
			const away = heroSeen || footSeen;
			quill.classList.toggle("away", away);
			if (away && quill.dataset.open === "true") setOpen(false);
		};
		if ("IntersectionObserver" in window) {
			if (hero) new IntersectionObserver(([e]) => {
				heroSeen = e.intersectionRatio > .35;
				sync();
			}, { threshold: [
				0,
				.35,
				.36,
				1
			] }).observe(hero);
			if (foot) new IntersectionObserver(([e]) => {
				footSeen = e.isIntersecting;
				sync();
			}, { threshold: 0 }).observe(foot);
		} else {
			heroSeen = false;
			sync();
		}
	}

// src/scripts/testimonials.ts
	function initTestimonials() {
		const root = document.querySelector("[data-tm]");
		if (!root) return;
		const src = root.querySelector("[data-tm-src]");
		const stage = root.querySelector("[data-tm-stage]");
		const dotsEl = root.querySelector("[data-tm-dots]");
		const cards = Array.from(src.children);
		if (!cards.length) return;
		const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const mqLg = matchMedia("(min-width: 1024px)");
		const mqMd = matchMedia("(min-width: 640px)");
		const perView = () => mqLg.matches ? 3 : mqMd.matches ? 2 : 1;
		let per = 0;
		let page = 0;
		let pages = [];
		let dots = [];
		let timer = 0;
		let hold = false;
		let inView = true;
		function build() {
			const firstIdx = page * (per || 1);
			per = perView();
			stage.textContent = "";
			dotsEl.textContent = "";
			pages = [];
			dots = [];
			for (let i = 0; i < cards.length; i += per) {
				const p = document.createElement("div");
				p.className = "tm-page";
				p.style.setProperty("--per", String(per));
				cards.slice(i, i + per).forEach((c) => p.appendChild(c));
				stage.appendChild(p);
				pages.push(p);
			}
			const n = pages.length;
			dotsEl.hidden = n < 2;
			if (n > 1) pages.forEach((_, k) => {
				const b = document.createElement("button");
				b.type = "button";
				b.className = "tm-dot";
				b.setAttribute("aria-label", `Tampilkan testimoni, halaman ${k + 1} dari ${n}`);
				b.innerHTML = "<span></span>";
				b.addEventListener("click", () => {
					show(k, k > page ? 1 : -1);
					restart();
				});
				dotsEl.appendChild(b);
				dots.push(b);
			});
			root.classList.add("tm-on");
			show(Math.min(Math.floor(firstIdx / per), n - 1), 0, true);
			restart();
		}
		function show(i, dir, instant = false) {
			const n = pages.length;
			const next = (i % n + n) % n;
			const prev = page;
			stage.style.setProperty("--dx", `${dir * 22}px`);
			pages.forEach((p, k) => {
				const on = k === next;
				if (!instant && k === prev && k !== next) p.classList.add("is-out");
				else p.classList.remove("is-out");
				p.classList.toggle("is-on", on);
				p.setAttribute("aria-hidden", String(!on));
				p.inert = !on;
			});
			dots.forEach((d, k) => k === next ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
			page = next;
		}
		const go = (d) => {
			show(page + d, d);
			restart();
		};
		function restart() {
			clearInterval(timer);
			if (reduce || pages.length < 2) return;
			timer = window.setInterval(() => {
				if (!hold && inView && !document.hidden) show(page + 1, 1);
			}, 7e3);
		}
		root.addEventListener("pointerenter", (e) => {
			if (e.pointerType === "mouse") hold = true;
		});
		root.addEventListener("pointerleave", () => hold = false);
		root.addEventListener("focusin", () => hold = true);
		root.addEventListener("focusout", () => hold = false);
		new IntersectionObserver((es) => inView = es[0].isIntersecting, { threshold: .2 }).observe(root);
		let x0 = 0;
		let y0 = 0;
		let tracking = false;
		stage.addEventListener("pointerdown", (e) => {
			if (e.pointerType === "mouse") return;
			tracking = true;
			x0 = e.clientX;
			y0 = e.clientY;
		});
		stage.addEventListener("pointerup", (e) => {
			if (!tracking) return;
			tracking = false;
			const dx = e.clientX - x0;
			if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.4) go(dx < 0 ? 1 : -1);
		});
		stage.addEventListener("pointercancel", () => tracking = false);
		root.addEventListener("keydown", (e) => {
			if (e.key === "ArrowRight") go(1);
			else if (e.key === "ArrowLeft") go(-1);
		});
		const onBreak = () => build();
		mqLg.addEventListener("change", onBreak);
		mqMd.addEventListener("change", onBreak);
		build();
	}

// src/scripts/home.ts
	const money = (v) => v.toLocaleString("id-ID") + "+";
	const timelineLine = (re) => timeline.find((s) => re.test(s.name))?.date;
	initQuill({
		tentang: {
			label: "Tentang Aksa",
			question: "Apa itu Aksa Inovasi Indonesia, dan apa yang dilakukan organisasi ini?",
			topic: "profil Aksa Inovasi Indonesia",
			build: () => ({
				text: `${site.name} (${site.hashtag}) adalah organisasi non-pemerintah yang berfokus pada pemberdayaan pemuda, inovasi sosial, dan pembangunan berkelanjutan. Kami ingin menjadi ruang bagi pemuda untuk menguji gagasan dan menawarkan solusi nyata bagi negeri. Kami inisiator pertama SDGs BMC Competition dan SDGs Essay Competition di Indonesia.`,
				list: [
					"Ruang produktif bagi pelajar (SMA/SMK/MA/sederajat), mahasiswa (D3/D4/S1), dan pemuda umum dari seluruh Indonesia",
					"Tempat menguji gagasan dan mengasah nalar kritis",
					"Bentuk kegiatannya kompetisi akademik dan inovasi berskala nasional, 100% daring"
				],
				more: {
					label: "Lihat Tentang Kami",
					href: "#tentang"
				}
			})
		},
		pusbisnas: {
			label: "Apa itu Pusbisnas",
			question: "Apa itu Pusat Bisnis Nasional (Pusbisnas)?",
			topic: "Pusat Bisnis Nasional (Pusbisnas)",
			build: () => ({
				text: "Pusat Bisnis Nasional (Pusbisnas) adalah penyelenggara kompetisi bisnis dan inovasi untuk pelajar dan mahasiswa Indonesia, antara lain Business Model Canvas dan lomba esai. Bagi Aksa Inovasi, Pusbisnas adalah mitra penyelenggara.",
				list: [
					`Terdaftar resmi lewat OSS dengan NIB ${trust.nib.number}, atas nama ${trust.nib.owner}`,
					`Kanal resmi: ${site.instagram.pusbisnas.handle} di Instagram dan pusbisnas.com`,
					"Berperan sebagai mitra penyelenggara dan supervisi nasional untuk program Aksa Inovasi Indonesia"
				],
				more: {
					label: "Kunjungi www.pusbisnas.com",
					href: site.pusbisnasUrl
				}
			})
		},
		hubungan: {
			label: "Pusbisnas dan Aksa",
			question: "Apa hubungan Pusbisnas dengan Aksa Inovasi Indonesia?",
			topic: "hubungan Pusbisnas dan Aksa Inovasi",
			build: () => ({
				text: "Keduanya menyelenggarakan program bersama. Aksa Inovasi Indonesia menjalankan program kompetisinya, sementara Pusbisnas berperan sebagai mitra penyelenggara dan supervisi nasional agar penyelenggaraan berjalan rapi dan bisa dipertanggungjawabkan.",
				list: [
					"Program bersama: SDGs Competition 2026 dan GOLDEN QUILL 2027",
					"Penyelenggaraan dijaga agar penilaiannya terbuka dan bisa dipertanggungjawabkan",
					"Legalitas NIB tercantum pada E-Sertifikat resmi peserta dan pemenang",
					`Publikasi pemenang lewat kanal kedua organisasi: ${site.instagram.aksa.handle} dan ${site.instagram.pusbisnas.handle}`
				],
				more: {
					label: "Lihat profil kami",
					href: "#tentang"
				}
			})
		},
		legalitas: {
			label: "Legalitas dan kurasi",
			question: "Apakah penyelenggara ini resmi dan legal? Lalu bagaimana soal kurasi prestasi?",
			topic: "legalitas dan kurasi prestasi",
			build: () => ({
				text: `Ya. Program kami didukung legalitas resmi pemerintah berupa NIB ${trust.nib.number}, diterbitkan melalui OSS atas nama ${trust.nib.owner} selaku mitra penyelenggara. Nomor NIB ini tercantum pada E-Sertifikat peserta dan pemenang. Soal kurasi prestasi:`,
				list: [
					"Dokumen pendukung: E-Sertifikat ber-NIB, SK Juara, Evaluation Score, publikasi Dewan Juri dan pemenang, serta guidebook",
					"Golden Quill adalah kompetisi independen, bukan ajang di bawah kurasi langsung Puspresnas",
					"Peserta dan sekolah dapat mengajukan kurasi prestasi sendiri ke Puspresnas (SIMT Kemendikdasmen)",
					"Keputusan kurasi sepenuhnya wewenang Puspresnas, panitia tidak dapat menjaminnya"
				],
				more: {
					label: "Lihat detail di halaman Golden Quill",
					href: "/golden-quill#faq"
				}
			})
		},
		visi: {
			label: "Visi dan nilai",
			question: "Apa visi dan nilai yang dipegang Aksa Inovasi Indonesia?",
			topic: "visi dan nilai",
			build: () => ({
				text: `Kami berangkat dari semangat "Satu Gagasan Bisa Menyalakan Dampak" (${site.hashtag}): gagasan yang baik perlu ruang untuk diuji, dihargai, dan diteruskan. Ada ${reasons.length} komitmen yang kami pegang:`,
				list: reasons.map((r) => `${r.title}: ${r.text}`),
				more: {
					label: "Lihat visi dan misi",
					href: "#visi"
				}
			})
		},
		sdgs: {
			label: "SDGs dan 3P",
			question: "Apa kaitan Aksa Inovasi dengan SDGs, 3P, dan Triple Bottom Line?",
			topic: "SDGs dan kerangka 3P",
			build: () => ({
				text: "Kami inisiator pertama SDGs BMC Competition dan SDGs Essay Competition di Indonesia, lewat SDGs Canvas dan SDGs Essay Indonesia 2026 bersama Pusbisnas. Kerangka 3P (Triple Bottom Line) menjadi pegangan kami:",
				list: [
					"People: gagasan harus bermanfaat bagi orang banyak dan membuka kesempatan yang setara",
					"Planet: solusi tidak boleh mengorbankan lingkungan, dari sekitar kampus sampai iklim global",
					"Profit: gagasan perlu layak secara ekonomi agar bertahan dan tumbuh",
					"Fokus tujuan SDGs: 4, 8, 9, 12, 13, dan 17, ditambah tujuan pendukung seperti 2, 3, 7, 10, 11, dan 16"
				],
				more: {
					label: "Jelajahi target SDGs",
					href: "#sdgs"
				}
			})
		},
		rekam: {
			label: "Rekam jejak",
			question: "Seperti apa rekam jejak dan capaian program Aksa Inovasi sebelumnya?",
			topic: "rekam jejak SDGs Competition 2026",
			build: () => ({
				text: `Kami inisiator pertama SDGs BMC Competition dan SDGs Essay Competition di Indonesia. ${impact.note} Capaian gabungannya: ${money(impact.stats[0].value)} peserta terdaftar, ${money(impact.stats[1].value)} tim berpartisipasi, dan ${money(impact.stats[2].value)} instansi terlibat. Rinciannya per program:`,
				list: programs.map((p) => `${p.name}: ${p.stats.map((s) => `${money(s.value)} ${s.label}`).join(", ")}`),
				more: {
					label: "Lihat dampak kami",
					href: "#dampak"
				}
			})
		},
		jenis: {
			label: "Jenis event",
			question: "Event apa saja yang diselenggarakan Aksa Inovasi Indonesia, dan siapa yang boleh ikut?",
			topic: "jenis event Aksa Inovasi",
			build: () => ({
				text: "Kami menyelenggarakan kompetisi akademik dan inovasi berskala nasional secara 100% daring, terbuka untuk siswa SMA/SMK/MA/sederajat, mahasiswa D3/D4/S1, dan pemuda umum. Jenis programnya:",
				list: [
					"National Essay Competition: esai berbasis riset, analisis, dan solusi strategis",
					"Business Model Canvas dan inovasi bisnis berkelanjutan",
					"Terbuka untuk individu maupun tim, termasuk lintas jurusan dan lintas kampus sesuai guidebook tiap program"
				],
				more: {
					label: "Lihat program kami",
					href: "#program"
				}
			})
		},
		aktif: {
			label: "Event aktif",
			question: "Event apa yang sedang dibuka saat ini, dan berapa biayanya?",
			topic: "GOLDEN QUILL 2027",
			build: () => {
				const w = waveNow();
				return {
					text: `Yang sedang dibuka adalah ${gq.name} National Essay Competition, 100% daring dengan sistem full submission (tanpa babak presentasi).`,
					list: [
						"Peserta: siswa SMA/SMK/MA, mahasiswa D3/D4/S1, dan pemuda umum usia 15 sampai 27 tahun, individu atau tim 2 sampai 3 orang",
						w ? `Biaya sekarang (gelombang ${w.name}): ${rp(w.individu)} per karya untuk individu, ${rp(w.tim)} untuk tim` : "Pendaftaran sudah ditutup, pantau pengumuman di Instagram",
						`Partisipasi: ${proof.short} (data per ${proof.asOf})`,
						`Apresiasi: total hadiah jutaan rupiah dan benefit digital senilai ${gq.benefitValue} (bukan uang tunai)`,
						`Naskah paling lambat ${timelineLine(/pengumpulan/i) || "31 Januari 2027"}, penjurian 1 sampai 5 Februari 2027, pengumuman pemenang 6 Februari 2027`
					],
					more: {
						label: "Buka Golden Quill 2027",
						href: "/golden-quill"
					}
				};
			}
		},
		kontak: {
			label: "Sosmed dan kontak",
			question: "Di mana saya bisa mengikuti kanal resmi dan menghubungi Aksa Inovasi?",
			topic: "kontak resmi",
			build: () => ({
				text: "Pengumuman resmi dan publikasi pemenang hanya lewat kanal berikut, jadi pastikan kamu mengikuti akun yang benar:",
				list: [
					`Instagram: ${site.instagram.aksa.handle} dan ${site.instagram.pusbisnas.handle}`,
					"LinkedIn: Aksa Inovasi Indonesia dan Pusat Bisnis Nasional",
					"Website: www.aksainovasi.com dan www.pusbisnas.com",
					`Email: ${site.email}`,
					`WhatsApp resmi: ${site.whatsapp.display}`
				],
				more: {
					label: `Buka Instagram ${site.instagram.aksa.handle}`,
					href: site.instagram.aksa.url
				}
			})
		},
		kolaborasi: {
			label: "Kolaborasi",
			question: "Bagaimana cara berkolaborasi sebagai media partner, sponsor, atau komunitas?",
			topic: "kolaborasi media partner, sponsor, atau komunitas",
			build: () => ({
				text: "Kami terbuka untuk kampus, sekolah, BEM dan himpunan mahasiswa, media partner, sponsor, dan komunitas yang ingin memperluas dampak bersama. Caranya mudah:",
				list: [
					`Hubungi WhatsApp ${site.whatsapp.display} atau email ${site.email}`,
					"Sertakan nama organisasi, profil singkat atau akun Instagram, dan bentuk kerja sama yang direncanakan",
					"Panitia akan membalas dan membahas langkah berikutnya bersama kamu"
				],
				more: {
					label: "Ajukan via WhatsApp",
					href: waLink("Halo Aksa Inovasi, saya ingin mengajukan kolaborasi media partner, sponsor, atau komunitas.")
				}
			})
		}
	});
	initTestimonials();

})();
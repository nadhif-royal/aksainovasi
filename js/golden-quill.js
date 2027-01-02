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
	const calendarEvents = [
		{
			title: "Golden Quill 2027: pendaftaran dibuka",
			start: "2026-12-08T08:00:00",
			hours: 1
		},
		{
			title: "Golden Quill 2027: Early Bird Batch 2 berakhir hari ini",
			start: "2027-01-10T08:00:00",
			hours: 1
		},
		{
			title: "Golden Quill 2027: harga Normal berakhir hari ini",
			start: "2027-01-20T08:00:00",
			hours: 1
		},
		{
			title: "Golden Quill 2027: pendaftaran ditutup hari ini",
			start: "2027-01-30T08:00:00",
			hours: 1
		},
		{
			title: "Golden Quill 2027: batas unggah naskah 23.59 WIB",
			start: "2027-01-31T20:00:00",
			hours: 4
		},
		{
			title: "Golden Quill 2027: pengumuman pemenang",
			start: "2027-02-06T09:00:00",
			hours: 1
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
	const closedWave = {
		name: "Early Bird Batch 1",
		period: "8 sampai 26 Des 2026",
		individu: 15e3,
		tim: 2e4
	};
	const rubric = [
		{
			title: "Ketajaman Analisis dan Urgensi Masalah",
			text: "Akar masalah nyata, data kuantitatif atau kualitatif yang akurat dan terkini, solusi yang sesuai dengan masalah."
		},
		{
			title: "Orisinalitas dan Inovasi Solusi",
			text: "Kebaruan dan keunikan gagasan serta relevansinya dengan kluster sub-tema yang dipilih."
		},
		{
			title: "Kelayakan Implementasi dan Dampak",
			text: "Realistis diterapkan, pemangku kepentingan jelas, berpotensi diperluas dan berdampak berkelanjutan."
		},
		{
			title: "Struktur Argumentasi dan Kedalaman Riset",
			text: "Alur logis dari Pendahuluan sampai Penutup, literatur bermutu, sitasi Harvard-Anglia tepat."
		},
		{
			title: "Tata Tulis dan Sistematika Penyajian",
			text: "Patuh pada format Bab 4, ejaan Indonesia tertib, dokumen rapi."
		}
	];
	const checklist = [
		"Kertas A4, margin kiri 4 cm, atas 3 cm, kanan 3 cm, bawah 3 cm",
		"Times New Roman 12 pt, judul 14 pt tebal rata tengah, spasi 1,5, rata kiri-kanan",
		"Baris pertama tiap paragraf menjorok 1 sampai 1,5 cm",
		"BAB 1 Pendahuluan, BAB 2 Pembahasan, BAB 3 Penutup ditulis eksplisit",
		"Sitasi dan daftar referensi gaya Harvard-Anglia, urut A sampai Z",
		"Halaman inti maksimal 20, seluruh dokumen maksimal 30",
		"PDF murni (bukan hasil scan), ukuran maksimal 25 MB",
		"Nama berkas: Nama Tim_Judul Esai.pdf (judul maksimal 6 kata pertama)"
	];
	const steps = [
		{
			title: "Baca guidebook",
			text: "Pahami tema, format, dan jadwal sebelum menulis.",
			link: {
				label: "Buka guidebook",
				href: "/guidebook"
			}
		},
		{
			title: "Follow, like, dan repost",
			text: "Follow @aksa_inovasi dan @pusbisnas, like poster, unggah ulang ke Story. Simpan tangkapan layarnya."
		},
		{
			title: "Bayar lewat QRIS",
			text: "Kode QRIS resmi ada di guidebook Bab 8 dan di formulir pendaftaran. Tidak sempat memindai? Unduh gambarnya lewat tautan alternatif.",
			link: {
				label: "Tautan alternatif QRIS",
				href: "/pembayaran"
			}
		},
		{
			title: "Isi formulir pendaftaran",
			text: "Unggah bukti bayar dan bukti media sosial. Satu formulir untuk satu judul karya.",
			link: {
				label: "s.id/GoldenQuill-Pendaftaran",
				href: "/daftar"
			}
		},
		{
			title: "Masuk grup WhatsApp",
			text: "Tautan undangan ada di akhir formulir. Tautan pengumpulan karya dibagikan di deskripsi grup."
		},
		{
			title: "Unggah naskah PDF",
			text: "Paling lambat 31 Januari 2027 pukul 23.59 WIB."
		}
	];
	const eligibility = [
		{
			title: "Siswa",
			text: "SMA, SMK, MA, dan sederajat",
			icon: "M3 9l9-5 9 5-9 5zM7 11.5V16c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4.5"
		},
		{
			title: "Mahasiswa aktif",
			text: "D3, D4, dan S1 dari seluruh Indonesia",
			icon: "M4 20V8l8-4 8 4v12M9 20v-5h6v5M4 20h16"
		},
		{
			title: "Pemuda umum",
			text: "Berusia 15 sampai 27 tahun",
			icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-4 3.6-6 8-6s8 2 8 6"
		}
	];
	const rules = [
		"Individu (1 orang) atau tim (2 sampai 3 orang), boleh lintas jurusan dan lintas kampus",
		"100% daring dan full submission only, tanpa babak presentasi",
		"Maksimal 3 karya berbeda per individu atau tim",
		"Boleh bergabung di lebih dari 1 tim"
	];
	const topicChips = [
		{
			label: "Teknologi dan Sains",
			nos: ["1", "2"]
		},
		{
			label: "Bisnis dan Ekonomi",
			nos: ["3", "11"]
		},
		{
			label: "Pendidikan",
			nos: ["4"]
		},
		{
			label: "Kesehatan",
			nos: ["5"]
		},
		{
			label: "Lingkungan dan Pangan",
			nos: [
				"6",
				"7",
				"12"
			]
		},
		{
			label: "Hukum dan Kebijakan",
			nos: ["8", "9"]
		},
		{
			label: "Sosial dan Kreatif",
			nos: ["10", "11"]
		}
	];
	const slfDeal = {
		badge: "MEDIA PARTNER EXCLUSIVE DEAL",
		title: "Diskon Eksklusif Studilanjut Fest 3.0 Bandung",
		normal: "Rp120.000",
		special: "Rp80.000",
		save: "Hemat Rp40.000",
		schedule: "Sabtu, 23 Januari 2027 | 09.00-16.00 WIB | Selah Hall, Kota Bandung",
		audience: "Pelajar SMP, SMA/SMK/sederajat, mahasiswa aktif, dan gap year student se-Indonesia",
		perks: [
			"Insight persiapan kuliah dan beasiswa",
			"Inspiring Sharing Session dan Focus Group Discussion (FGD)",
			"Networking pelajar dan mahasiswa se-Indonesia",
			"Konsumsi dan merchandise delegasi",
			"National Certificate"
		],
		steps: [
			"Daftar melalui tautan pendaftaran di bawah dan pilih jalur pendaftaran Individu.",
			"Wajib isi \"Aksa Inovasi Indonesia\" pada kolom Asal Instansi sebagai referral Media Partner.",
			"Bayar Rp80.000 sesuai instruksi pembayaran resmi StudiLanjut di formulir. Pembayaran bersifat non-refundable."
		],
		quota: "Kuota khusus Media Partner terbatas dan diprioritaskan berdasarkan urutan pembayaran (first come, first served). Jika kuota terpenuhi, harga spesial Rp80.000 langsung ditutup.",
		cta: {
			label: "Daftar Pakai Referral Aksa Inovasi",
			href: "https://bit.ly/studilanjutfestbandung",
			helper: "Wajib tulis \"Aksa Inovasi Indonesia\" di kolom Asal Instansi (Jalur Individu)"
		},
		post: {
			label: "Lihat Postingan IG Kolaborasi",
			href: "https://www.instagram.com/p/DhX3ewOI5vL/?fqnt=Nmg4ZDN3MmxwMzVt"
		}
	};
	const proof = {
		participants: "1.200+",
		institutions: "370+",
		asOf: "2 Januari 2027",
		line: "peserta terdaftar dari 370+ sekolah dan perguruan tinggi di seluruh Indonesia, termasuk mahasiswa internasional yang berkuliah di Indonesia",
		short: "1.200+ peserta terdaftar dari 370+ instansi se-Indonesia, termasuk mahasiswa internasional yang berkuliah di Indonesia"
	};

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

// src/scripts/quill.ts
	const rp$1 = (n) => "Rp" + n.toLocaleString("id-ID");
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

// src/scripts/engagement.ts
	const $$1 = (sel, root = document) => root.querySelector(sel);
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	function confetti() {
		if (reduce) return;
		const c = document.createElement("canvas");
		c.setAttribute("aria-hidden", "true");
		c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90";
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		c.width = innerWidth * dpr;
		c.height = innerHeight * dpr;
		document.body.appendChild(c);
		const ctx = c.getContext("2d");
		if (!ctx) return c.remove();
		ctx.scale(dpr, dpr);
		const colors = [
			"#facc15",
			"#10b981",
			"#6ee7b7",
			"#ffffff",
			"#065f46"
		];
		const parts = Array.from({ length: 70 }, () => ({
			x: innerWidth / 2 + (Math.random() - .5) * 120,
			y: innerHeight * .62,
			vx: (Math.random() - .5) * 11,
			vy: -Math.random() * 13 - 4,
			r: Math.random() * 5 + 3,
			rot: Math.random() * 6,
			vr: (Math.random() - .5) * .4,
			color: colors[Math.random() * colors.length | 0]
		}));
		const t0 = performance.now();
		(function frame(now) {
			const age = now - t0;
			ctx.clearRect(0, 0, innerWidth, innerHeight);
			ctx.globalAlpha = Math.max(0, 1 - Math.max(0, age - 900) / 700);
			for (const p of parts) {
				p.vy += .38;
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
	const story = $$1("#story");
	if (story) {
		const canvas = $$1("#story-canvas");
		const ctx = canvas.getContext("2d");
		const W = 1080;
		const H = 1920;
		const FONT = "\"Inter Variable\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
		const field = (id) => $$1(id);
		const nameEl = field("#story-name");
		const orgEl = field("#story-org");
		const tagEl = field("#story-tag");
		const topicEl = $$1("#story-topic");
		const photoEl = field("#story-photo");
		const clearBtn = $$1("#story-photo-clear");
		const radio = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value || "";
		const THEMES = {
			emerald: {
				bg: ["#065f46", "#053d2e"],
				text: "#ffffff",
				sub: "#d1fae5",
				accent: "#facc15",
				card: "rgba(255,255,255,0.09)",
				border: "rgba(250,204,21,0.6)",
				cta: "#facc15",
				ctaText: "#053d2e",
				arc: "rgba(255,255,255,0.11)",
				glow: "rgba(52,211,153,0.35)",
				topicBox: "rgba(5,61,46,0.55)"
			},
			mint: {
				bg: ["#d1fae5", "#f0fcf6"],
				text: "#053d2e",
				sub: "#047857",
				accent: "#065f46",
				card: "rgba(255,255,255,0.88)",
				border: "#10b981",
				cta: "#065f46",
				ctaText: "#ffffff",
				arc: "rgba(255,255,255,0.9)",
				glow: "rgba(255,255,255,0.9)",
				topicBox: "#fff9d6"
			},
			noir: {
				bg: ["#0b1f19", "#021510"],
				text: "#ffffff",
				sub: "#a7f3d0",
				accent: "#facc15",
				card: "rgba(255,255,255,0.06)",
				border: "rgba(255,255,255,0.3)",
				cta: "#facc15",
				ctaText: "#021510",
				arc: "rgba(255,255,255,0.06)",
				glow: "rgba(250,204,21,0.14)",
				topicBox: "rgba(255,255,255,0.07)"
			}
		};
		const load = (src) => new Promise((res) => {
			const i = new Image();
			i.onload = () => res(i);
			i.onerror = () => res(null);
			i.src = src;
		});
		let logo = null;
		let photo = null;
		let fontsReady = false;
		const rr = (x, y, w, h, r) => {
			ctx.beginPath();
			ctx.moveTo(x + r, y);
			ctx.arcTo(x + w, y, x + w, y + h, r);
			ctx.arcTo(x + w, y + h, x, y + h, r);
			ctx.arcTo(x, y + h, x, y, r);
			ctx.arcTo(x, y, x + w, y, r);
			ctx.closePath();
		};
		const wrap = (text, maxW, maxLines) => {
			const words = text.split(/\s+/).filter(Boolean);
			const lines = [];
			let cur = "";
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
		const initials = (s) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() || "").join("") || "GQ";
		function draw() {
			const th = THEMES[radio("story-theme")] || THEMES.emerald;
			const name = nameEl.value.trim() || "Namamu di sini";
			const org = orgEl.value.trim() || "Asal sekolah atau kampusmu";
			const cat = radio("story-cat") || "Mahasiswa";
			const topic = topicEl.value;
			const tag = tagEl.value.trim() || gq.slogan;
			ctx.clearRect(0, 0, W, H);
			ctx.textAlign = "center";
			ctx.textBaseline = "alphabetic";
			const g = ctx.createLinearGradient(0, 0, 0, H);
			g.addColorStop(0, th.bg[0]);
			g.addColorStop(1, th.bg[1]);
			ctx.fillStyle = g;
			ctx.fillRect(0, 0, W, H);
			const glow = ctx.createRadialGradient(W, 0, 0, W, 0, 900);
			glow.addColorStop(0, th.glow);
			glow.addColorStop(1, "rgba(255,255,255,0)");
			ctx.fillStyle = glow;
			ctx.fillRect(0, 0, W, H);
			ctx.strokeStyle = th.arc;
			[
				[560, 44],
				[430, 3],
				[300, 26]
			].forEach(([r, w]) => {
				ctx.lineWidth = w;
				ctx.beginPath();
				ctx.arc(1040, 60, r, 0, Math.PI * 2);
				ctx.stroke();
			});
			ctx.beginPath();
			ctx.arc(60, 1840, 360, 0, Math.PI * 2);
			ctx.lineWidth = 36;
			ctx.stroke();
			if (logo) {
				ctx.save();
				rr(W / 2 - 62, 250, 124, 124, 30);
				ctx.clip();
				ctx.drawImage(logo, W / 2 - 62, 250, 124, 124);
				ctx.restore();
			}
			ctx.fillStyle = th.sub;
			ctx.font = `700 26px ${FONT}`;
			ctx.fillText("AKSA INOVASI INDONESIA  x  PUSAT BISNIS NASIONAL", W / 2, 424);
			ctx.fillStyle = th.text;
			ctx.font = `800 78px ${FONT}`;
			ctx.fillText("AKU IKUT", W / 2, 520);
			ctx.fillStyle = th.accent;
			ctx.font = `800 124px ${FONT}`;
			ctx.fillText("GOLDEN QUILL", W / 2, 640);
			ctx.fillStyle = th.sub;
			ctx.font = `700 32px ${FONT}`;
			ctx.fillText("NATIONAL ESSAY COMPETITION 2027", W / 2, 696);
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
			const ax = W / 2;
			const ay = 840;
			const ar = 70;
			ctx.save();
			ctx.beginPath();
			ctx.arc(ax, ay, ar, 0, Math.PI * 2);
			ctx.clip();
			if (photo) {
				const s = Math.max(140 / photo.width, 140 / photo.height);
				ctx.drawImage(photo, ax - photo.width * s / 2, ay - photo.height * s / 2, photo.width * s, photo.height * s);
			} else {
				ctx.fillStyle = th.accent;
				ctx.fillRect(470, 770, 140, 140);
			}
			ctx.restore();
			if (!photo) {
				ctx.fillStyle = th.ctaText === "#ffffff" ? "#ffffff" : th.ctaText;
				ctx.font = `800 54px ${FONT}`;
				ctx.fillText(initials(nameEl.value.trim()), ax, 859);
			}
			ctx.strokeStyle = th.accent;
			ctx.lineWidth = 5;
			ctx.beginPath();
			ctx.arc(ax, ay, 78, 0, Math.PI * 2);
			ctx.stroke();
			ctx.font = `700 26px ${FONT}`;
			const pillW = ctx.measureText(cat.toUpperCase()).width + 56;
			ctx.fillStyle = th.accent;
			rr(W / 2 - pillW / 2, 936, pillW, 46, 23);
			ctx.fill();
			ctx.fillStyle = th.ctaText;
			ctx.fillText(cat.toUpperCase(), W / 2, 969);
			ctx.fillStyle = th.text;
			let size = 58;
			let lines = [];
			do {
				ctx.font = `800 ${size}px ${FONT}`;
				lines = wrap(name, 800, 2);
				size -= 4;
			} while (lines.some((l) => ctx.measureText(l).width > 800) && size > 34);
			size += 4;
			let y = 1036;
			lines.forEach((l) => {
				ctx.fillText(l, W / 2, y);
				y += size + 10;
			});
			ctx.fillStyle = th.sub;
			ctx.font = `500 32px ${FONT}`;
			wrap(org, 800, 1).forEach((l) => ctx.fillText(l, W / 2, y + 6));
			const bx = 130;
			const bw = 820;
			const bh = 128;
			const by = 1178;
			ctx.fillStyle = th.topicBox;
			rr(bx, by, bw, bh, 26);
			ctx.fill();
			ctx.strokeStyle = th.border;
			ctx.lineWidth = 2;
			ctx.stroke();
			ctx.fillStyle = th.accent;
			ctx.font = `800 22px ${FONT}`;
			ctx.fillText("SUB-TEMA PILIHAN", W / 2, 1216);
			ctx.fillStyle = th.text;
			ctx.font = `700 34px ${FONT}`;
			const tl = wrap(topic, 780, 2);
			tl.forEach((l, i) => ctx.fillText(l, W / 2, 1260 + i * 40 - (tl.length === 1 ? -8 : 0)));
			ctx.fillStyle = th.sub;
			ctx.font = `italic 500 32px ${FONT}`;
			wrap(`"${tag}"`, 820, 2).forEach((l, i) => ctx.fillText(l, W / 2, 1410 + i * 42));
			ctx.fillStyle = th.cta;
			rr(cx, 1480, cw, 100, 50);
			ctx.fill();
			ctx.fillStyle = th.ctaText;
			ctx.font = `800 38px ${FONT}`;
			ctx.fillText("Daftar: aksainovasi.com/golden-quill", W / 2, 1544);
			ctx.fillStyle = th.sub;
			ctx.font = `600 27px ${FONT}`;
			ctx.fillText("Naskah paling lambat 31 Januari 2027  |  @aksa_inovasi x @pusbisnas", W / 2, 1626);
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
		Promise.all([document.fonts ? Promise.all([document.fonts.load(`800 40px ${FONT}`), document.fonts.load(`500 32px ${FONT}`)]).catch(() => null) : null, load(story.dataset.logo || "")]).then(([, l]) => {
			logo = l;
			fontsReady = true;
			draw();
		});
		draw();
		story.addEventListener("input", redraw);
		story.addEventListener("change", redraw);
		photoEl.addEventListener("change", () => {
			const f = photoEl.files?.[0];
			if (!f) return;
			if (!f.type.startsWith("image/") || f.size > 0xc00000) {
				toast("Pilih file gambar di bawah 12 MB ya.");
				photoEl.value = "";
				return;
			}
			const url = URL.createObjectURL(f);
			load(url).then((img) => {
				URL.revokeObjectURL(url);
				if (!img) return toast("Foto tidak bisa dibaca. Coba foto lain.");
				photo = img;
				clearBtn.classList.remove("hidden");
				redraw();
			});
		});
		clearBtn.addEventListener("click", () => {
			photo = null;
			photoEl.value = "";
			clearBtn.classList.add("hidden");
			redraw();
		});
		const toBlob = () => new Promise((res) => canvas.toBlob(res, "image/png"));
		const needName = () => {
			if (nameEl.value.trim()) return false;
			toast("Isi nama dulu ya, biar kartunya jadi punyamu.");
			nameEl.focus();
			return true;
		};
		const fileName = () => `golden-quill-2027-${(nameEl.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "story").slice(0, 30)}.png`;
		$$1("#story-download")?.addEventListener("click", async () => {
			if (needName()) return;
			if (!fontsReady) draw();
			const blob = await toBlob();
			if (!blob) return toast("Gagal membuat gambar. Coba lagi.");
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = fileName();
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(() => URL.revokeObjectURL(url), 4e3);
			toast("Kartu terunduh. Tinggal unggah ke Story-mu!");
			confetti();
		});
		const captionText = () => [
			`Aku ikut GOLDEN QUILL 2027, National Essay Competition dari @aksa_inovasi x @pusbisnas!`,
			`Sub-tema: ${topicEl.value}.`,
			`Lomba esai nasional 100% daring, tanpa presentasi. Pendaftaran sampai 30 Januari, naskah paling lambat 31 Januari 2027.`,
			`Yuk ikut bareng: aksainovasi.com/golden-quill`,
			`#GoldenQuill2027 #LenteraDampak #LombaEsai`
		].join("\n\n");
		$$1("#story-caption")?.addEventListener("click", async () => {
			toast(await copyText(captionText()) ? "Caption tersalin." : "Caption belum bisa disalin. Coba lagi.");
		});
		const shareBtn = $$1("#story-share");
		const probe = new File([""], "x.png", { type: "image/png" });
		if (shareBtn && typeof navigator.canShare === "function" && navigator.canShare({ files: [probe] })) {
			shareBtn.classList.remove("hidden");
			shareBtn.addEventListener("click", async () => {
				if (needName()) return;
				const blob = await toBlob();
				if (!blob) return;
				try {
					await navigator.share({
						files: [new File([blob], fileName(), { type: "image/png" })],
						text: captionText()
					});
					confetti();
				} catch {}
			});
		}
	}
	if (document.querySelector("#quill")) initQuill({
		biaya: {
			label: "Biaya",
			question: "Berapa biaya pendaftaran Golden Quill 2027, dan apakah ada biaya tambahan?",
			topic: "biaya pendaftaran",
			build: () => {
				const w = waveNow();
				if (!w) return { text: "Pendaftaran Golden Quill 2027 sudah ditutup. Pantau pengumuman berikutnya di Instagram @aksa_inovasi." };
				return {
					text: `Saat ini kamu berada di gelombang ${w.name}: ${rp$1(w.individu)} per karya untuk individu dan ${rp$1(w.tim)} per karya untuk tim (2 sampai 3 orang). Biaya dihitung per judul karya.${w.id === "early" ? " Early Bird Batch 1 sudah habis kuotanya dan ditutup. Kuota Early Bird Batch 2 juga terbatas, jadi jika penuh lebih awal, harga langsung pindah ke gelombang Normal." : ""} Tidak ada biaya tambahan: pembayaran hanya dilakukan sekali di awal saat mendaftar, dan klaim bonus serta E-Sertifikat (untuk peserta maupun pemenang) 100% gratis.`,
					list: [`${closedWave.name} (${closedWave.period}): kuota habis, ditutup`, ...waves.map((x) => `${x.name} (${x.period}): ${rp$1(x.individu)} individu, ${rp$1(x.tim)} tim`)],
					more: {
						label: "Lihat semua tarif dan kalkulator",
						href: "#biaya"
					}
				};
			}
		},
		jadwal: {
			label: "Jadwal",
			question: "Kapan saja tanggal penting Golden Quill 2027, dari pendaftaran sampai pengumuman pemenang?",
			topic: "jadwal",
			build: () => ({
				text: "Dua tanggal yang paling perlu kamu catat: naskah dikumpulkan paling lambat 31 Januari 2027 pukul 23.59 WIB, dan pemenang diumumkan pada 6 Februari 2027. Jadwal lengkapnya:",
				list: timeline.map((s) => `${s.name.replace(/^Gelombang \d: /, "")}: ${s.date}${s.closed ? " (kuota habis)" : ""}`),
				more: {
					label: "Buka jadwal lengkap",
					href: "#ringkasan"
				}
			})
		},
		format: {
			label: "Format esai",
			question: "Bagaimana format naskah esai yang harus saya ikuti?",
			topic: "format esai",
			build: () => ({
				text: "Lomba ini 100% daring dan tanpa presentasi, jadi kamu cukup mengirim naskah dalam bentuk PDF. Template resmi hanya acuan fleksibel (tidak wajib dipakai), tetapi naskahmu tetap perlu mengikuti format dasar berikut:",
				list: checklist.slice(0, 5),
				more: {
					label: "Lihat panduan format lengkap",
					href: "#penilaian"
				}
			})
		},
		benefit: {
			label: "Benefit peserta",
			question: "Apa saja isi bonus senilai Rp1.200.000++, apakah klaimnya gratis, dan kapan dibagikan?",
			topic: "benefit peserta senilai Rp1.200.000++",
			build: () => ({
				text: `Rp1.200.000++ adalah estimasi nilai total paket benefit digital untuk setiap peserta yang mendaftar secara valid dan mengumpulkan karya. Ini bukan uang tunai, karena hadiah uang tunai jutaan rupiah diberikan khusus untuk pemenang. Isi paketnya:`,
				list: [
					"E-Sertifikat Nasional Resmi ber-NIB",
					"Rekap Evaluation Score dan salinan SK Penetapan Pemenang",
					"70.000+ Prompt ChatGPT",
					"Ribuan Template Desain Canva (Instagram Kit, portofolio visual, dan digital planner)",
					"E-Book pengembangan diri dan contoh naskah Esai Juara 1",
					"Klaim seluruh bonus dan E-Sertifikat 100% gratis, karena pembayaran hanya sekali di awal saat pendaftaran",
					"Dokumen dan tautan bonus dibagikan serentak lewat grup WhatsApp resmi dan email peserta setelah pengumuman pemenang pada 6 Februari 2027",
					`Bonus terpisah dari Media Partner: harga khusus ${slfDeal.special}/orang (normalnya ${slfDeal.normal}) untuk StudiLanjut Fest 3.0 Bandung, 23 Januari 2027. Daftar jalur Individu dan isi "Aksa Inovasi Indonesia" di kolom Asal Instansi: ${slfDeal.cta.href}`
				],
				more: {
					label: "Lihat semua benefit",
					href: "#benefit"
				}
			})
		},
		dana: {
			label: "Dana hadiah",
			question: "Dari mana sumber dana hadiah pemenang dalam kompetisi ini? Apakah aman dari unsur perjudian (maisir)?",
			topic: "dana hadiah dan transparansi",
			build: () => ({
				text: "Ya, betul sekali! Dana hadiah untuk pemenang Golden Quill 2027 sepenuhnya terpisah dari uang pendaftaran, sehingga kompetisi ini bebas dari unsur maisir (perjudian). Penjelasannya:",
				list: [
					"Sumber hadiah uang tunai: dukungan sponsorship, donatur, dan/atau anggaran internal tetap penyelenggara",
					"Biaya pendaftaran 100% dipakai untuk operasional dan fasilitas peserta, yaitu platform digital, publikasi media partner, operasional panitia, honorarium dewan juri independen, dan penerbitan E-Sertifikat ber-NIB. Biaya pendaftaran bukan sumber dana hadiah",
					"Nilai hadiah tidak bergantung pada jumlah pendaftar, jadi tidak ada unsur spekulasi atau untung-untungan",
					"Pencairan hadiah lewat transfer bank atau dompet digital resmi, paling lama 7 sampai 14 hari kerja setelah pengumuman pemenang dan verifikasi data ketua tim",
					"Jika ada sisa dana operasional, pengelolaannya diarahkan untuk mendukung program pemberdayaan pemuda, pendidikan, dan inovasi sosial Aksa Inovasi Indonesia x Pusbisnas"
				],
				more: {
					label: "Baca bagian transparansi",
					href: "#faq"
				}
			})
		},
		syarat: {
			label: "Siapa yang bisa ikut",
			question: "Siapa saja yang boleh mengikuti Golden Quill 2027?",
			topic: "syarat peserta",
			build: () => ({
				text: `Golden Quill 2027 terbuka untuk tiga kelompok, baik secara individu (1 orang) maupun tim (2 sampai 3 orang), dan tim boleh lintas jurusan maupun lintas kampus. Sampai ${proof.asOf} sudah ada ${proof.short}.`,
				list: [...eligibility.map((e) => `${e.title}: ${e.text}`), ...rules.slice(1, 4)],
				more: {
					label: "Lihat ringkasan syarat",
					href: "#ringkasan"
				}
			})
		},
		kurasi: {
			label: "Kurasi prestasi",
			question: "Apakah prestasi Golden Quill bisa dikurasi Puspresnas, dan bagaimana caranya?",
			topic: "kurasi prestasi Puspresnas",
			build: () => ({
				text: "Golden Quill adalah kompetisi independen nasional, jadi bukan ajang di bawah kurasi langsung Puspresnas. Meski begitu, peserta dan sekolah tetap bisa mengajukan kurasi prestasi sendiri ke Puspresnas Kemendikdasmen agar prestasinya berpeluang tercatat di SIMT. Panitia menyiapkan dokumen pendukungnya:",
				list: [
					"E-Sertifikat ber-NIB, SK Penetapan Juara, dan rekap Evaluation Score",
					"Publikasi profil Dewan Juri (Judges Reveal) dan pengumuman pemenang, serta guidebook dan laman resmi kompetisi",
					"Siswa aktif: berkoordinasi dengan Operator Sekolah atau Guru BK, yang mengajukan lewat akun PDData",
					"Mahasiswa dan lulusan: mengajukan sendiri lewat menu Peserta di kurasi-prestasi.kemendikdasmen.go.id",
					"Siklus kurasi sekitar 1 bulan. Keputusan sepenuhnya wewenang kurator Puspresnas, dan untuk jalur SNBP sebaiknya cek juga ketentuan PTN tujuan"
				],
				more: {
					label: "Buka situs kurasi prestasi",
					href: "https://kurasi-prestasi.kemendikdasmen.go.id"
				}
			})
		},
		daftar: {
			label: "Cara daftar",
			question: "Bagaimana cara mendaftar Golden Quill 2027, langkah demi langkah?",
			topic: "cara mendaftar",
			build: () => ({
				text: `Ada ${steps.length} langkah, dari membaca guidebook sampai mengunggah naskah PDF. Formulir pendaftaran ada di s.id/GoldenQuill-Pendaftaran.`,
				list: steps.map((s) => s.text ? `${s.title}. ${s.text}` : s.title),
				ordered: true,
				more: {
					label: "Buka s.id/GoldenQuill-Pendaftaran",
					href: "/daftar"
				}
			})
		}
	});
	document.querySelectorAll(".flip").forEach((el) => {
		const back = el.querySelector(".flip-back");
		const toggle = () => {
			const on = el.getAttribute("aria-pressed") !== "true";
			el.setAttribute("aria-pressed", String(on));
			back?.setAttribute("aria-hidden", String(!on));
			el.querySelector(".flip-front")?.setAttribute("aria-hidden", String(on));
			el.querySelectorAll("[data-flip-link]").forEach((a) => a.setAttribute("tabindex", on ? "0" : "-1"));
		};
		el.addEventListener("click", (e) => {
			if (e.target.closest("[data-copy], [data-flip-link]")) return;
			toggle();
		});
		el.addEventListener("keydown", (e) => {
			if (e.target !== el) return;
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				toggle();
			}
		});
	});
	document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async (e) => {
		e.stopPropagation();
		const ok = await copyText(b.dataset.copy || "");
		toast(ok ? `${b.dataset.copyLabel || "Teks"} berhasil disalin.` : `Gagal menyalin otomatis. Silakan salin ${(b.dataset.copyLabel || "teks").toLowerCase()} secara manual.`);
	}));
	function showJudge(card, j) {
		const set = (sel, text) => {
			const n = card.querySelector(sel);
			if (n) n.textContent = text;
		};
		set(".flip-front .flip-badge", "Dewan Juri");
		set(".flip-front h3", j.name);
		set("[data-judge-sub]", j.credentials);
		set("[data-judge-role]", j.role);
		card.querySelector("[data-reveal-cd]")?.remove();
		set(".flip-front .flip-hint", "Ketuk untuk lihat peran");
		set(".flip-back p:first-child", "PERAN DI GOLDEN QUILL 2027");
		const back = card.querySelector(".flip-back [data-judge-back]");
		if (back) back.textContent = `Menilai naskah memakai ${rubric.length} kriteria rubrik resmi. Setiap kriteria berbobot 20 persen.`;
		const a = card.querySelector("[data-flip-link]");
		if (a && j.instagram.url) {
			a.href = j.instagram.url;
			a.textContent = `Instagram ${j.instagram.handle}`;
			a.hidden = false;
			a.setAttribute("tabindex", card.getAttribute("aria-pressed") === "true" ? "0" : "-1");
		}
	}
	document.querySelectorAll("[data-reveal-cd]").forEach((el) => {
		const card = el.closest(".flip");
		const target = at(el.dataset.revealCd || "");
		const two = (n) => String(n).padStart(2, "0");
		let loaded = false;
		let tries = 0;
		const load = async () => {
			if (loaded || tries++ > 40) return;
			try {
				const r = await fetch("/api/judges", { cache: "no-store" });
				if (!r.ok) return;
				const d = await r.json();
				if (d.ok && d.judge && card) {
					loaded = true;
					showJudge(card, d.judge);
				}
			} catch {}
		};
		const tick = () => {
			const left = Math.floor((target - Date.now()) / 1e3);
			if (left <= 0) {
				if (!loaded) el.textContent = "Segera diumumkan";
				return false;
			}
			el.textContent = `${Math.floor(left / 86400)} hari ${two(Math.floor(left % 86400 / 3600))} jam ${two(Math.floor(left % 3600 / 60))} menit ${two(left % 60)} detik`;
			return true;
		};
		if (tick()) {
			const id = window.setInterval(() => {
				if (document.hidden) return;
				if (!tick()) {
					clearInterval(id);
					load();
					const retry = window.setInterval(() => loaded || tries > 40 ? clearInterval(retry) : void load(), 15e3);
				}
			}, 1e3);
		} else {
			tick();
			load();
			const retry = window.setInterval(() => loaded || tries > 40 ? clearInterval(retry) : void load(), 15e3);
		}
	});

// src/scripts/golden-quill.ts
	const $ = (sel) => document.querySelector(sel);
	const $$ = (sel) => Array.from(document.querySelectorAll(sel));
	const rp = (n) => "Rp" + n.toLocaleString("id-ID");
	const two = (n) => String(n).padStart(2, "0");
	const currentPhase = () => document.documentElement.getAttribute("data-phase") || "pre";
	const forced = new URLSearchParams(location.search).has("fase");
	function nowMs() {
		if (!forced) return Date.now();
		const p = phaseTable.find((x) => x.id === currentPhase());
		return p && p.from > 0 ? p.from + 36e5 : at("2026-12-06T09:00:00");
	}
	const t0 = Date.now();
	const clock = () => nowMs() + (forced ? Date.now() - t0 : 0);
	const cdEls = {
		d: $("[data-cd=\"d\"]"),
		h: $("[data-cd=\"h\"]"),
		m: $("[data-cd=\"m\"]"),
		s: $("[data-cd=\"s\"]")
	};
	const cdLabel = $("[data-cd-label]");
	function tickCountdown() {
		const p = phaseTable.find((x) => x.id === currentPhase());
		if (!p || !p.to) return;
		if (cdLabel) cdLabel.textContent = p.label;
		const left = Math.max(0, Math.floor((p.to - clock()) / 1e3));
		if (cdEls.d) cdEls.d.textContent = two(Math.floor(left / 86400));
		if (cdEls.h) cdEls.h.textContent = two(Math.floor(left % 86400 / 3600));
		if (cdEls.m) cdEls.m.textContent = two(Math.floor(left % 3600 / 60));
		if (cdEls.s) cdEls.s.textContent = two(left % 60);
	}
	function tickTimeline() {
		const now = clock();
		$$("li.stage").forEach((li) => {
			const start = at(li.dataset.start);
			const end = at(li.dataset.end);
			const status = li.querySelector(".js-status");
			let state = "upcoming";
			let text = "";
			if (li.hasAttribute("data-closed")) {
				state = "past";
				text = "Kuota habis";
			} else if (now > end) {
				state = "past";
				text = "Selesai";
			} else if (now >= start) {
				state = "active";
				text = "Sedang berlangsung";
			} else {
				const days = Math.ceil((start - now) / 864e5);
				text = days <= 1 ? "Besok" : `${days} hari lagi`;
			}
			li.dataset.state = state;
			if (status) status.textContent = text;
		});
	}
	function waveForPhase() {
		const map = {
			pre: "early",
			early: "early",
			normal: "normal",
			last: "last"
		};
		return waves.find((w) => w.id === map[currentPhase()]) || waves[0];
	}
	function updateCalc() {
		const type = $("input[name=\"calc-type\"]:checked")?.value || "individu";
		const qty = Number($("input[name=\"calc-qty\"]:checked")?.value || 1);
		const w = waveForPhase();
		const each = w[type];
		const total = $("#calc-total");
		const detail = $("#calc-detail");
		if (total) total.textContent = rp(each * qty);
		if (detail) detail.textContent = `${qty} karya x ${rp(each)}, gelombang ${w.name}`;
	}
	$$("#calc input").forEach((i) => i.addEventListener("change", updateCalc));
	const search = $("#topic-search");
	const items = $$("[data-topic]");
	let chipNos = null;
	function filterTopics() {
		const q = (search?.value || "").trim().toLowerCase();
		const narrowed = !!q || !!chipNos;
		let shown = 0;
		items.forEach((el) => {
			const match = (!q || (el.dataset.text || "").includes(q)) && (!chipNos || chipNos.includes(el.dataset.no || ""));
			el.classList.toggle("hidden", !match);
			if (match) shown++;
			if (narrowed && match && shown === 1) el.open = true;
			if (!narrowed) el.open = false;
		});
		const count = $("#topic-count");
		if (count) count.textContent = narrowed ? `${shown} kategori cocok` : `${items.length} kategori`;
		$("#topic-empty")?.classList.toggle("hidden", shown !== 0);
	}
	search?.addEventListener("input", filterTopics);
	$$("[data-chip]").forEach((b) => b.addEventListener("click", () => {
		const idx = Number(b.dataset.chip);
		const already = b.getAttribute("aria-pressed") === "true";
		$$("[data-chip]").forEach((x) => x.setAttribute("aria-pressed", "false"));
		chipNos = already || idx < 0 ? null : topicChips[idx].nos;
		if (!chipNos) $$("[data-chip=\"-1\"]").forEach((x) => x.setAttribute("aria-pressed", "true"));
		else b.setAttribute("aria-pressed", "true");
		filterTopics();
	}));
	const KEY = "gq27-checklist";
	const boxes = $$("#checklist input[type=\"checkbox\"]");
	function readSaved() {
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
		} catch {}
	}
	function updateChecklist() {
		const done = boxes.filter((b) => b.checked).length;
		const total = checklist.length;
		const label = $("#check-progress");
		if (label) label.textContent = `${done} dari ${total} terpenuhi`;
		const bar = $("#check-bar");
		if (bar) bar.style.transform = `scaleX(${done / total})`;
		$("#check-done")?.classList.toggle("hidden", done !== total);
	}
	const saved = readSaved();
	boxes.forEach((b, i) => {
		b.checked = !!saved[i];
		b.addEventListener("change", () => {
			writeSaved();
			updateChecklist();
		});
	});
	$("#check-reset")?.addEventListener("click", () => {
		boxes.forEach((b) => b.checked = false);
		writeSaved();
		updateChecklist();
	});
	const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
	function buildIcs() {
		const lines = [
			"BEGIN:VCALENDAR",
			"VERSION:2.0",
			"PRODID:-//Aksa Inovasi Indonesia//Golden Quill 2027//ID",
			"CALSCALE:GREGORIAN",
			"METHOD:PUBLISH"
		];
		calendarEvents.forEach((ev, i) => {
			const start = at(ev.start);
			lines.push("BEGIN:VEVENT", `UID:gq2027-${i}@aksainovasi.com`, `DTSTAMP:${stamp(Date.now())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(start + ev.hours * 36e5)}`, `SUMMARY:${ev.title}`, "DESCRIPTION:Detail lengkap: https://www.aksainovasi.com/golden-quill", "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${ev.title}`, "END:VALARM", "END:VEVENT");
		});
		lines.push("END:VCALENDAR");
		return lines.join("\r\n");
	}
	$$("[data-save-date]").forEach((btn) => btn.addEventListener("click", () => {
		const blob = new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "golden-quill-2027.ics";
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 2e3);
	}));
	updateCalc();
	updateChecklist();
	tickTimeline();
	tickCountdown();
	setInterval(() => {
		tickCountdown();
	}, 1e3);
	setInterval(tickTimeline, 6e4);
	(function syncOfferJsonLd() {
		const el = document.getElementById("ld-main");
		if (!el || forced) return;
		try {
			const data = JSON.parse(el.textContent || "{}");
			if (data["@type"] !== "Event" || !data.offers) return;
			const span = {
				early: ["2026-12-27", "2027-01-10"],
				normal: ["2027-01-11", "2027-01-20"],
				last: ["2027-01-21", "2027-01-30"]
			};
			const phase = currentPhase();
			const id = phase === "pre" ? "early" : phase;
			const w = waves.find((x) => x.id === id);
			if (w && span[id]) {
				data.offers.price = String(w.individu);
				data.offers.validFrom = span[id][0] + "T00:00:00+07:00";
				data.offers.priceValidUntil = span[id][1];
				data.offers.availability = "https://schema.org/InStock";
			} else {
				delete data.offers.priceValidUntil;
				data.offers.availability = "https://schema.org/SoldOut";
			}
			el.textContent = JSON.stringify(data);
		} catch {}
	})();

})();
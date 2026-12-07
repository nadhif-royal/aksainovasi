(function() {

// src/data/golden-quill.ts
	const WIB = "+07:00";
	const at = (iso) => (/* @__PURE__ */ new Date(`${iso}${WIB}`)).getTime();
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
			from: "2026-12-08T00:00:00",
			badge: "EARLY BIRD DIBUKA SAMPAI 10 JANUARI",
			countdownLabel: "Early Bird berakhir dalam",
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
	const calendarEvents = [
		{
			title: "Golden Quill 2027: pendaftaran dibuka",
			start: "2026-12-08T08:00:00",
			hours: 1
		},
		{
			title: "Golden Quill 2027: Early Bird berakhir hari ini",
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
			name: "Early Bird",
			period: "8 Des sampai 10 Jan",
			individu: 15e3,
			tim: 2e4
		},
		{
			id: "normal",
			name: "Normal",
			period: "11 sampai 20 Jan",
			individu: 25e3,
			tim: 3e4
		},
		{
			id: "last",
			name: "Last Call dan Extended",
			period: "21 sampai 30 Jan",
			individu: 34e3,
			tim: 39e3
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
			if (now > end) {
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
	function filterTopics() {
		const q = (search?.value || "").trim().toLowerCase();
		let shown = 0;
		items.forEach((el) => {
			const match = !q || (el.dataset.text || "").includes(q);
			el.classList.toggle("hidden", !match);
			if (match) shown++;
			if (q && match && shown === 1) el.open = true;
			if (!q) el.open = false;
		});
		const count = $("#topic-count");
		if (count) count.textContent = q ? `${shown} kategori cocok` : `${items.length} kategori`;
		$("#topic-empty")?.classList.toggle("hidden", shown !== 0);
	}
	search?.addEventListener("input", filterTopics);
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

})();
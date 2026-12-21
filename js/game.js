/* ==========================================================================
   Gjett selskapet – spillogikk
   ========================================================================== */

(function () {
  const MAX = 6;
  const COMPANIES = window.COMPANIES;
  const EPOCH = Date.UTC(2026, 0, 1); // dag #1 for «Dagens selskap»

  const $ = (id) => document.getElementById(id);
  const els = {
    title: $("round-title"),
    pointsLeft: $("points-left"),
    dots: $("score-dots"),
    hints: $("hint-list"),
    form: $("guess-form"),
    input: $("guess-input"),
    suggestions: $("suggestions"),
    skip: $("skip-btn"),
    giveup: $("giveup-btn"),
    guesses: $("guesses"),
    result: $("result"),
    stats: $("stats"),
    statsTitle: $("stats-title"),
  };

  let mode = "daily";
  let round = null; // { company, guesses: [{type, name}], finished, won }
  let activeSuggestion = -1;
  let currentSuggestions = [];
  let countdownTimer = null;

  /* ---------- Dato og «dagens» selskap ---------- */

  function todayKey() {
    return new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD i lokal tid
  }
  function dayNumber() {
    const d = new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  function puzzleNumber() {
    return dayNumber() - Math.floor(EPOCH / 86400000) + 1;
  }
  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toLocaleDateString("sv-SE");
  }

  // Enkel deterministisk tilfeldighetsgenerator, slik at alle får samme selskap samme dag
  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(n, seed) {
    const rand = mulberry32(seed);
    const arr = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function dailyCompany() {
    const n = COMPANIES.length;
    const day = dayNumber();
    const cycle = Math.floor(day / n);
    const order = shuffled(n, 9001 + cycle); // ny rekkefølge for hver runde gjennom listen
    return COMPANIES[order[day % n]];
  }

  /* ---------- Søk ---------- */

  function norm(s) {
    return s.toLowerCase().replace(/[.\-'’]/g, "").replace(/\s+/g, " ").trim();
  }
  function searchCompanies(query) {
    const q = norm(query);
    if (!q) return [];
    const scored = [];
    for (const c of COMPANIES) {
      const keys = [c.name, c.ticker, ...(c.aliases || [])].map(norm);
      let score = -1;
      for (const k of keys) {
        if (k === q) score = Math.max(score, 3);
        else if (k.startsWith(q)) score = Math.max(score, 2);
        else if (k.split(" ").some((w) => w.startsWith(q))) score = Math.max(score, 1);
        else if (k.includes(q)) score = Math.max(score, 0);
      }
      if (score >= 0) scored.push({ c, score });
    }
    scored.sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name, "nb"));
    return scored.slice(0, 8).map((s) => s.c);
  }
  function alreadyGuessed(name) {
    return round.guesses.some((g) => g.type === "guess" && g.name === name);
  }

  /* ---------- Runder ---------- */

  function startDaily() {
    const company = dailyCompany();
    const saved = Store.get("gs:daily", null);
    if (saved && saved.date === todayKey() && saved.company === company.name) {
      round = { company, guesses: saved.guesses, finished: saved.finished, won: saved.won };
    } else {
      round = { company, guesses: [], finished: false, won: false };
    }
  }

  function startPractice() {
    const last = Store.get("gs:practice-last", null);
    let company;
    do {
      company = COMPANIES[Math.floor(Math.random() * COMPANIES.length)];
    } while (COMPANIES.length > 1 && company.name === last);
    Store.set("gs:practice-last", company.name);
    round = { company, guesses: [], finished: false, won: false };
  }

  function saveDaily() {
    if (mode !== "daily") return;
    Store.set("gs:daily", {
      date: todayKey(),
      company: round.company.name,
      guesses: round.guesses,
      finished: round.finished,
      won: round.won,
    });
  }

  // Under spill: poeng du får hvis neste gjetning er riktig. Etter seier: poengene du fikk.
  function points() {
    const g = round.guesses.length;
    return round.won ? MAX - g + 1 : MAX - g;
  }

  function makeGuess(company) {
    if (round.finished) return;
    if (alreadyGuessed(company.name)) {
      showToast("Du har allerede gjettet " + company.name);
      return;
    }
    const correct = company.name === round.company.name;
    round.guesses.push({ type: "guess", name: company.name, correct });
    if (correct) finish(true);
    else if (round.guesses.length >= MAX) finish(false);
    else {
      els.form.classList.remove("shake");
      void els.form.offsetWidth; // restart animasjon
      els.form.classList.add("shake");
    }
    afterMove();
  }

  function skip() {
    if (round.finished) return;
    round.guesses.push({ type: "skip" });
    if (round.guesses.length >= MAX) finish(false);
    afterMove();
  }

  function giveUp() {
    if (round.finished) return;
    if (!confirm("Vil du gi opp og se svaret?")) return;
    finish(false);
    afterMove();
  }

  function finish(won) {
    round.finished = true;
    round.won = won;
    recordStats(won);
  }

  function afterMove() {
    els.input.value = "";
    hideSuggestions();
    saveDaily();
    render(true);
  }

  /* ---------- Statistikk ---------- */

  function recordStats(won) {
    if (mode === "daily") {
      const s = Store.get("gs:stats", {
        played: 0, wins: 0, streak: 0, maxStreak: 0, totalPoints: 0,
        lastDate: null, lastWinDate: null, dist: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
      });
      if (s.lastDate === todayKey()) return; // allerede registrert i dag
      s.played++;
      s.lastDate = todayKey();
      if (won) {
        s.wins++;
        s.streak = s.lastWinDate === yesterdayKey() ? s.streak + 1 : 1;
        s.maxStreak = Math.max(s.maxStreak, s.streak);
        s.lastWinDate = todayKey();
        s.totalPoints += points();
        s.dist[points()] = (s.dist[points()] || 0) + 1;
      } else {
        s.streak = 0;
      }
      Store.set("gs:stats", s);
    } else {
      const p = Store.get("gs:practice", { played: 0, wins: 0, totalPoints: 0 });
      p.played++;
      if (won) {
        p.wins++;
        p.totalPoints += points();
      }
      Store.set("gs:practice", p);
    }
  }

  function renderStats() {
    if (mode === "daily") {
      els.statsTitle.textContent = "Din statistikk – dagens selskap";
      const s = Store.get("gs:stats", null);
      if (!s || !s.played) {
        els.stats.innerHTML = `<p class="muted small" style="margin:0">Spill dagens selskap for å begynne å samle statistikk.</p>`;
        return;
      }
      const winPct = Math.round((s.wins / s.played) * 100);
      const maxDist = Math.max(1, ...Object.values(s.dist));
      const highlight = round.finished && round.won ? points() : null;
      els.stats.innerHTML = `
        <div class="stats-grid">
          <div><div class="n">${s.played}</div><div class="l">Spilt</div></div>
          <div><div class="n">${winPct}%</div><div class="l">Vunnet</div></div>
          <div><div class="n">${s.streak}</div><div class="l">På rad</div></div>
          <div><div class="n">${s.maxStreak}</div><div class="l">Beste rekke</div></div>
        </div>
        <p class="small muted" style="margin-bottom:0.4rem">Poengfordeling</p>
        <div class="dist">
          ${[6, 5, 4, 3, 2, 1]
            .map((p) => {
              const n = s.dist[p] || 0;
              const w = Math.max(8, (n / maxDist) * 100);
              return `<div class="dist-row"><span class="k">${p} poeng</span>
                <span class="b ${p === highlight ? "hl" : ""}" style="width:${w}%">${n}</span></div>`;
            })
            .join("")}
        </div>`;
    } else {
      els.statsTitle.textContent = "Øvingsmodus";
      const p = Store.get("gs:practice", { played: 0, wins: 0, totalPoints: 0 });
      const avg = p.wins ? (p.totalPoints / p.played).toFixed(1).replace(".", ",") : "–";
      els.stats.innerHTML = `
        <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr)">
          <div><div class="n">${p.played}</div><div class="l">Spilt</div></div>
          <div><div class="n">${p.wins}</div><div class="l">Riktige</div></div>
          <div><div class="n">${avg}</div><div class="l">Snitt poeng</div></div>
        </div>
        <button class="btn btn-ghost small" id="reset-practice" style="width:100%">Nullstill øvingsstatistikk</button>`;
      $("reset-practice").addEventListener("click", () => {
        Store.set("gs:practice", { played: 0, wins: 0, totalPoints: 0 });
        renderStats();
      });
    }
  }

  /* ---------- Visning ---------- */

  function render(animateNew) {
    const g = round.guesses.length;
    const revealed = round.finished ? MAX : Math.min(g + 1, MAX);

    els.title.textContent = mode === "daily" ? `Dagens selskap #${puzzleNumber()}` : "Øvingsrunde";
    els.pointsLeft.textContent = round.finished
      ? round.won ? `${points()} av ${MAX} poeng` : `0 av ${MAX} poeng`
      : `Spiller for ${points()} poeng`;

    // Poengindikator
    els.dots.innerHTML = Array.from({ length: MAX }, (_, i) => {
      let cls = "";
      const guess = round.guesses[i];
      if (guess && guess.correct) cls = "win";
      else if (guess) cls = "used";
      else if (i === g && !round.finished) cls = "current";
      return `<span class="${cls}"></span>`;
    }).join("");

    // Hint
    els.hints.innerHTML = round.company.hints
      .slice(0, MAX)
      .map((h, i) => {
        if (i < revealed) {
          const isNew = animateNew && i === revealed - 1 && !round.finished;
          return `<li class="hint ${isNew ? "new" : ""}">
            <span class="num">${i + 1}</span>
            <div><div class="label">${escapeHtml(h.label)}</div><div class="text">${escapeHtml(h.text)}</div></div>
          </li>`;
        }
        return `<li class="hint locked"><span class="num">${i + 1}</span>
          <div class="small">Låses opp etter ${i} feil gjetning${i === 1 ? "" : "er"}</div></li>`;
      })
      .join("");

    // Tidligere gjetninger
    els.guesses.innerHTML = round.guesses
      .map((x) =>
        x.type === "skip"
          ? `<span class="guess-chip skip">Hoppet over</span>`
          : `<span class="guess-chip ${x.correct ? "right" : ""}">${x.correct ? "✓" : "✗"} ${escapeHtml(x.name)}</span>`
      )
      .join("");

    // Skjema
    els.form.classList.toggle("hidden", round.finished);
    els.skip.textContent = g === MAX - 1 ? "Hopp over (siste forsøk)" : "Hopp over – vis neste hint";

    renderResult();
    renderStats();
  }

  function renderResult() {
    clearInterval(countdownTimer);
    if (!round.finished) {
      els.result.innerHTML = "";
      return;
    }
    const c = round.company;
    const won = round.won;
    const tries = round.guesses.length;
    els.result.innerHTML = `
      <div class="result ${won ? "win" : "loss"}">
        <div class="big">${won ? (tries === 1 ? "🤯" : "🎉") : "😬"}</div>
        <h2>${won ? (tries === 1 ? "Første forsøk – imponerende!" : "Riktig!") : "Ikke denne gangen"}</h2>
        <p class="muted" style="margin:0 0 0.75rem">${won ? `Du klarte det på ${tries} forsøk og fikk ${points()} poeng.` : "Svaret var:"}</p>
        <div class="company">${escapeHtml(c.name)}</div>
        <div class="ticker">${escapeHtml(c.ticker)}</div>
        <p style="margin:0.75rem auto 0; max-width:480px">${escapeHtml(c.about)}</p>
        <div class="row">
          ${mode === "daily" ? `<button class="btn btn-secondary" id="share-btn">📋 Del resultat</button>` : ""}
          ${mode === "practice"
            ? `<button class="btn" id="next-btn">Neste selskap →</button>`
            : `<button class="btn" id="to-practice">Spill øvingsmodus →</button>`}
        </div>
        ${mode === "daily" ? `<p class="small muted" style="margin:1rem 0 0">Nytt selskap om <strong id="countdown"></strong></p>` : ""}
      </div>`;

    const share = $("share-btn");
    if (share) share.addEventListener("click", shareResult);
    const next = $("next-btn");
    if (next) next.addEventListener("click", () => { startPractice(); render(false); els.input.focus(); });
    const toPractice = $("to-practice");
    if (toPractice) toPractice.addEventListener("click", () => setMode("practice"));

    if (mode === "daily") {
      const tick = () => {
        const now = new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const ms = midnight - now;
        if (ms <= 0) { setMode("daily"); return; }
        const h = Math.floor(ms / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        const s = Math.floor((ms % 60000) / 1000);
        const el = $("countdown");
        if (el) el.textContent = `${h}t ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
      };
      tick();
      countdownTimer = setInterval(tick, 1000);
    }
  }

  function shareResult() {
    const squares = round.guesses
      .map((g) => (g.type === "skip" ? "⬜" : g.correct ? "🟩" : "🟥"))
      .join("");
    const score = round.won ? `${points()}/${MAX}` : `X/${MAX}`;
    const text = `Gjett selskapet #${puzzleNumber()} – ${score}\n${squares}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Resultat kopiert til utklippstavlen"),
        () => prompt("Kopier resultatet:", text)
      );
    } else {
      prompt("Kopier resultatet:", text);
    }
  }

  /* ---------- Autofullføring ---------- */

  function showSuggestions() {
    currentSuggestions = searchCompanies(els.input.value);
    activeSuggestion = currentSuggestions.findIndex((c) => !alreadyGuessed(c.name));
    if (!currentSuggestions.length) {
      els.suggestions.innerHTML = els.input.value.trim()
        ? `<li class="disabled">Ingen treff</li>`
        : "";
      els.suggestions.classList.toggle("hidden", !els.input.value.trim());
      return;
    }
    els.suggestions.innerHTML = currentSuggestions
      .map((c, i) => {
        const used = alreadyGuessed(c.name);
        return `<li data-i="${i}" class="${i === activeSuggestion ? "active" : ""} ${used ? "disabled" : ""}">
          <span>${escapeHtml(c.name)}${used ? " (gjettet)" : ""}</span><span class="tick">${escapeHtml(c.ticker)}</span></li>`;
      })
      .join("");
    els.suggestions.classList.remove("hidden");
  }

  function hideSuggestions() {
    els.suggestions.classList.add("hidden");
    activeSuggestion = -1;
  }

  function moveActive(delta) {
    if (!currentSuggestions.length) return;
    let i = activeSuggestion;
    for (let step = 0; step < currentSuggestions.length; step++) {
      i = (i + delta + currentSuggestions.length) % currentSuggestions.length;
      if (!alreadyGuessed(currentSuggestions[i].name)) break;
    }
    activeSuggestion = i;
    [...els.suggestions.children].forEach((li, idx) => li.classList.toggle("active", idx === i));
  }

  els.input.addEventListener("input", showSuggestions);
  els.input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
    else if (e.key === "Escape") hideSuggestions();
  });
  els.input.addEventListener("blur", () => setTimeout(hideSuggestions, 150));
  els.suggestions.addEventListener("mousedown", (e) => {
    const li = e.target.closest("li[data-i]");
    if (!li || li.classList.contains("disabled")) return;
    e.preventDefault();
    makeGuess(currentSuggestions[Number(li.dataset.i)]);
  });

  els.form.addEventListener("submit", (e) => {
    e.preventDefault();
    const visible = !els.suggestions.classList.contains("hidden");
    let choice = null;
    if (visible && activeSuggestion >= 0 && currentSuggestions[activeSuggestion]) {
      choice = currentSuggestions[activeSuggestion];
    } else {
      const q = norm(els.input.value);
      choice = COMPANIES.find((c) => [c.name, c.ticker, ...(c.aliases || [])].map(norm).includes(q));
    }
    if (!choice) {
      showToast("Velg et selskap fra listen");
      els.input.focus();
      return;
    }
    makeGuess(choice);
    els.input.focus();
  });

  els.skip.addEventListener("click", skip);
  els.giveup.addEventListener("click", giveUp);

  /* ---------- Modusvalg ---------- */

  function setMode(newMode) {
    mode = newMode;
    document.querySelectorAll(".mode-tabs button").forEach((b) =>
      b.classList.toggle("active", b.dataset.mode === mode)
    );
    if (mode === "daily") startDaily();
    else startPractice();
    history.replaceState(null, "", mode === "practice" ? "#ovelse" : location.pathname);
    render(false);
  }

  document.querySelectorAll(".mode-tabs button").forEach((b) =>
    b.addEventListener("click", () => setMode(b.dataset.mode))
  );

  /* ---------- Oppstart ---------- */

  renderSiteChrome("gjett-selskapet");
  setMode(location.hash === "#ovelse" ? "practice" : "daily");
})();

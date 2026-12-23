/* ==========================================================================
   Interaktive kalkulatorer som kan brukes i leksjoner
   --------------------------------------------------------------------------
   Bruk i kursdata:  { id: "...", widget: "dcf", ... }
   Lag en ny widget ved å legge til en funksjon i WIDGETS som får et
   DOM-element (el) og fyller det med innhold.
   ========================================================================== */

window.WIDGETS = window.WIDGETS || {};

/* Hjelper: lager input-felter og kaller update() ved endring */
function buildWidget(el, title, fields, update) {
  el.innerHTML = `
    <div class="widget">
      <h4>🧮 ${title}</h4>
      <div class="widget-inputs">
        ${fields
          .map(
            (f) => `
          <div>
            <label for="w-${f.key}">${f.label}</label>
            <input type="number" id="w-${f.key}" value="${f.value}" step="${f.step || "any"}" />
          </div>`
          )
          .join("")}
      </div>
      <div class="w-out"></div>
    </div>`;
  const out = el.querySelector(".w-out");
  const read = () =>
    Object.fromEntries(fields.map((f) => [f.key, parseFloat(el.querySelector("#w-" + f.key).value) || 0]));
  const run = () => update(read(), out);
  el.querySelectorAll("input").forEach((i) => i.addEventListener("input", run));
  run();
}

function statBox(label, value, highlight) {
  return `<div class="stat ${highlight ? "highlight" : ""}"><div class="label">${label}</div><div class="value">${value}</div></div>`;
}

/* ---------- Renters rente ---------- */

WIDGETS["renters-rente"] = function (el) {
  buildWidget(
    el,
    "Renters rente-kalkulator",
    [
      { key: "start", label: "Startbeløp (kr)", value: 0, step: 1000 },
      { key: "monthly", label: "Månedlig sparing (kr)", value: 1000, step: 100 },
      { key: "rate", label: "Årlig avkastning (%)", value: 7, step: 0.5 },
      { key: "years", label: "Antall år", value: 30, step: 1 },
    ],
    (v, out) => {
      const years = Math.max(1, Math.min(60, Math.round(v.years)));
      const r = v.rate / 100 / 12;
      let balance = v.start;
      let paid = v.start;
      const series = [];
      for (let y = 1; y <= years; y++) {
        for (let m = 0; m < 12; m++) {
          balance = balance * (1 + r) + v.monthly;
          paid += v.monthly;
        }
        series.push({ y, balance, paid });
      }
      const max = Math.max(...series.map((s) => s.balance), 1);
      const doubling = v.rate > 0 ? (72 / v.rate).toFixed(1).replace(".", ",") : "–";

      out.innerHTML = `
        <div class="widget-results">
          ${statBox("Sluttverdi", fmtNum(balance) + " kr", true)}
          ${statBox("Totalt innskudd", fmtNum(paid) + " kr")}
          ${statBox("Avkastning", fmtNum(balance - paid) + " kr")}
          ${statBox("Dobling hvert (72-regelen)", doubling + " år")}
        </div>
        <div class="bar-chart" title="Utvikling per år">
          ${series
            .map(
              (s) => `<div class="bar" title="År ${s.y}: ${fmtNum(s.balance)} kr">
                <span class="paid" style="height:${(Math.min(s.paid, s.balance) / max) * 100}%"></span>
                <span class="gain" style="height:${(Math.max(0, s.balance - s.paid) / max) * 100}%"></span>
              </div>`
            )
            .join("")}
        </div>
        <div class="legend"><span><i style="background:var(--primary);opacity:.55"></i>Innskudd</span><span><i style="background:#10b981"></i>Avkastning</span><span class="spacer"></span><span>År 1 → ${years}</span></div>
        <p class="small muted" style="margin:0.75rem 0 0">Forutsetter jevn avkastning hver måned. I virkeligheten svinger aksjemarkedet mye fra år til år, og skatt og kostnader er ikke trukket fra.</p>`;
    }
  );
};

/* ---------- Enkel DCF ---------- */

WIDGETS["dcf"] = function (el) {
  buildWidget(
    el,
    "Mini-DCF",
    [
      { key: "fcf", label: "Fri kontantstrøm år 1 (MNOK)", value: 100, step: 10 },
      { key: "growth", label: "Vekst år 2–5 (%)", value: 8, step: 0.5 },
      { key: "wacc", label: "WACC (%)", value: 9, step: 0.25 },
      { key: "tg", label: "Terminalvekst (%)", value: 2, step: 0.25 },
      { key: "debt", label: "Netto rentebærende gjeld (MNOK)", value: 300, step: 50 },
      { key: "shares", label: "Antall aksjer (mill.)", value: 50, step: 1 },
    ],
    (v, out) => {
      const wacc = v.wacc / 100;
      const g = v.growth / 100;
      const tg = v.tg / 100;
      if (wacc <= tg) {
        out.innerHTML = `<div class="callout warn"><strong>WACC må være høyere enn terminalveksten.</strong><p>Ellers blir terminalverdien uendelig (eller negativ) i Gordons vekstmodell.</p></div>`;
        return;
      }
      const rows = [];
      let fcf = v.fcf;
      let sumPv = 0;
      for (let t = 1; t <= 5; t++) {
        if (t > 1) fcf *= 1 + g;
        const df = 1 / Math.pow(1 + wacc, t);
        rows.push({ t, fcf, df, pv: fcf * df });
        sumPv += fcf * df;
      }
      const tv = (rows[4].fcf * (1 + tg)) / (wacc - tg);
      const pvTv = tv * rows[4].df;
      const ev = sumPv + pvTv;
      const equity = ev - v.debt;
      const perShare = v.shares > 0 ? equity / v.shares : NaN;
      const tvShare = (pvTv / ev) * 100;

      out.innerHTML = `
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>MNOK</th>${rows.map((r) => `<th class="num">År ${r.t}</th>`).join("")}<th class="num">Terminal</th></tr></thead>
            <tbody>
              <tr><td>Fri kontantstrøm</td>${rows.map((r) => `<td class="num">${fmtNum(r.fcf, 1)}</td>`).join("")}<td class="num">${fmtNum(tv, 0)}</td></tr>
              <tr><td>Diskonteringsfaktor</td>${rows.map((r) => `<td class="num">${fmtNum(r.df, 3)}</td>`).join("")}<td class="num">${fmtNum(rows[4].df, 3)}</td></tr>
              <tr><td>Nåverdi</td>${rows.map((r) => `<td class="num">${fmtNum(r.pv, 1)}</td>`).join("")}<td class="num">${fmtNum(pvTv, 1)}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="widget-results">
          ${statBox("Nåverdi år 1–5", fmtNum(sumPv, 0) + " MNOK")}
          ${statBox("Nåverdi terminalverdi", fmtNum(pvTv, 0) + " MNOK")}
          ${statBox("Enterprise value", fmtNum(ev, 0) + " MNOK")}
          ${statBox("Egenkapitalverdi", fmtNum(equity, 0) + " MNOK")}
          ${statBox("Verdi per aksje", fmtNum(perShare, 2) + " kr", true)}
        </div>
        <p class="small muted" style="margin:0">Terminalverdien utgjør <strong>${fmtNum(tvShare, 0)} %</strong> av EV. Prøv å endre WACC og terminalvekst med ±1 prosentpoeng – du ser fort hvor følsom en DCF er for antakelsene.</p>`;
    }
  );
};

/* ---------- Nøkkeltall for en aksje ---------- */

WIDGETS["nokkeltall"] = function (el) {
  buildWidget(
    el,
    "Regn ut nøkkeltall",
    [
      { key: "price", label: "Aksjekurs (kr)", value: 200, step: 1 },
      { key: "eps", label: "Resultat per aksje (kr)", value: 16, step: 0.5 },
      { key: "book", label: "Bokført EK per aksje (kr)", value: 120, step: 1 },
      { key: "div", label: "Utbytte per aksje (kr)", value: 8, step: 0.5 },
    ],
    (v, out) => {
      const pe = v.eps ? v.price / v.eps : NaN;
      const pb = v.book ? v.price / v.book : NaN;
      const dy = v.price ? (v.div / v.price) * 100 : NaN;
      const roe = v.book ? (v.eps / v.book) * 100 : NaN;
      const payout = v.eps ? (v.div / v.eps) * 100 : NaN;
      out.innerHTML = `
        <div class="widget-results">
          ${statBox("P/E", fmtNum(pe, 1) + "x", true)}
          ${statBox("P/B", fmtNum(pb, 2) + "x")}
          ${statBox("Utbytteavkastning", fmtNum(dy, 1) + " %")}
          ${statBox("Egenkapitalavkastning (ROE)", fmtNum(roe, 1) + " %")}
          ${statBox("Utbyttegrad", fmtNum(payout, 0) + " %")}
        </div>
        <p class="small muted" style="margin:0">Med P/E på ${fmtNum(pe, 1)} betaler du ${fmtNum(pe, 1)} kroner for hver krone selskapet tjener i året. ROE er her regnet som resultat delt på bokført egenkapital.</p>`;
    }
  );
};

/* ---------- LBO-avkastning ---------- */

WIDGETS["lbo"] = function (el) {
  buildWidget(
    el,
    "Forenklet LBO",
    [
      { key: "ebitda", label: "EBITDA ved kjøp (MNOK)", value: 100, step: 10 },
      { key: "entry", label: "Inngangsmultippel (EV/EBITDA)", value: 10, step: 0.5 },
      { key: "debtPct", label: "Gjeld i % av kjøpspris", value: 60, step: 5 },
      { key: "growth", label: "Årlig EBITDA-vekst (%)", value: 8, step: 1 },
      { key: "exit", label: "Utgangsmultippel (EV/EBITDA)", value: 10, step: 0.5 },
      { key: "paydown", label: "Gjeld nedbetalt i perioden (%)", value: 50, step: 5 },
      { key: "years", label: "Holdeperiode (år)", value: 5, step: 1 },
    ],
    (v, out) => {
      const years = Math.max(1, Math.round(v.years));
      const ev0 = v.ebitda * v.entry;
      const debt0 = (ev0 * v.debtPct) / 100;
      const eq0 = ev0 - debt0;
      const ebitdaExit = v.ebitda * Math.pow(1 + v.growth / 100, years);
      const evExit = ebitdaExit * v.exit;
      const debtExit = debt0 * (1 - v.paydown / 100);
      const eqExit = evExit - debtExit;
      const moic = eq0 > 0 ? eqExit / eq0 : NaN;
      const irr = moic > 0 ? (Math.pow(moic, 1 / years) - 1) * 100 : NaN;
      out.innerHTML = `
        <div class="widget-results">
          ${statBox("Kjøpspris (EV)", fmtNum(ev0) + " MNOK")}
          ${statBox("Egenkapital inn", fmtNum(eq0) + " MNOK")}
          ${statBox("EV ved salg", fmtNum(evExit) + " MNOK")}
          ${statBox("Egenkapital ut", fmtNum(eqExit) + " MNOK")}
          ${statBox("MOIC", fmtNum(moic, 2) + "x")}
          ${statBox("IRR", fmtNum(irr, 1) + " %", true)}
        </div>
        <p class="small muted" style="margin:0">Forenklet: ingen transaksjonskostnader, renter eller utbytte i perioden. Legg merke til hvordan IRR endrer seg når du øker gjeldsandelen – det er belåningseffekten.</p>`;
    }
  );
};

/* ---------- Forsinkelsesrente (obligasjonsrett) ---------- */

WIDGETS["forsinkelsesrente"] = function (el) {
  buildWidget(
    el,
    "Forsinkelsesrente",
    [
      { key: "amount", label: "Forfalt beløp (kr)", value: 100000, step: 1000 },
      { key: "rate", label: "Forsinkelsesrente (% per år)", value: 12, step: 0.25 },
      { key: "days", label: "Dager forsinket", value: 90, step: 1 },
    ],
    (v, out) => {
      const days = Math.max(0, Math.round(v.days));
      const interest = (v.amount * (v.rate / 100) * days) / 365;
      const perDay = (v.amount * (v.rate / 100)) / 365;
      out.innerHTML = `
        <div class="widget-results">
          ${statBox("Forsinkelsesrente", fmtNum(interest) + " kr", true)}
          ${statBox("Per dag", fmtNum(perDay) + " kr")}
          ${statBox("Totalt å betale", fmtNum(v.amount + interest) + " kr")}
        </div>
        <p class="small muted" style="margin:0.75rem 0 0">Enkel rente: beløp × sats × dager / 365. Satsen er Norges Banks
        styringsrente + 8 prosentpoeng og fastsettes av Finansdepartementet for hvert halvår (forsinkelsesrenteloven § 3).
        Sjekk gjeldende sats før du regner på en reell sak. Renten løper normalt fra 30 dager etter påkrav, eller fra forfall
        hvis forfallstiden er fastsatt på forhånd (§ 2).</p>`;
    }
  );
};

/* ---------- Prisavslag, relativ metode (kjøpsloven § 38) ---------- */

WIDGETS["prisavslag"] = function (el) {
  buildWidget(
    el,
    "Prisavslag (relativ metode)",
    [
      { key: "price", label: "Avtalt pris (kr)", value: 400000, step: 1000 },
      { key: "full", label: "Verdi uten mangel (kr)", value: 500000, step: 1000 },
      { key: "defect", label: "Verdi med mangel (kr)", value: 450000, step: 1000 },
    ],
    (v, out) => {
      const ratio = v.full > 0 ? Math.max(0, Math.min(1, v.defect / v.full)) : 1;
      const cut = v.price * (1 - ratio);
      const naive = Math.max(0, v.full - v.defect);
      out.innerHTML = `
        <div class="widget-results">
          ${statBox("Prisavslag", fmtNum(cut) + " kr", true)}
          ${statBox("Ny pris", fmtNum(v.price - cut) + " kr")}
          ${statBox("Verdireduksjon", fmtNum((1 - ratio) * 100, 1) + " %")}
          ${statBox("Til sammenligning: verdiforskjell", fmtNum(naive) + " kr")}
        </div>
        <p class="small muted" style="margin:0.75rem 0 0">Kjøpsloven § 38: prisen settes ned forholdsmessig, altså med samme
        brøk som verdien er redusert med på leveringstiden. Har kjøperen gjort et godt kjøp, blir avslaget mindre enn
        verdiforskjellen, slik at forholdet mellom ytelsene består. I praksis brukes ofte utbedringskostnaden som uttrykk
        for verdireduksjonen.</p>`;
    }
  );
};

/* ---------- Aksjeverdi: forventet avkastning og verdi i dag ---------- */

WIDGETS["aksjeverdi"] = function (el) {
  buildWidget(
    el,
    "Hva er aksjen verdt? (inntjeningsmodell)",
    [
      { key: "price", label: "Kurs i dag (kr)", value: 52, step: 1 },
      { key: "eps", label: "Resultat per aksje i dag (kr)", value: 3.16, step: 0.1 },
      { key: "growth", label: "Årlig vekst i resultat/aksje (%)", value: 7, step: 0.5 },
      { key: "pe", label: "P/E ved slutten av perioden", value: 16, step: 0.5 },
      { key: "years", label: "Antall år", value: 3, step: 1 },
      { key: "div", label: "Utbytte per år (kr)", value: 1.8, step: 0.1 },
      { key: "req", label: "Avkastningskrav (%)", value: 9, step: 0.5 },
    ],
    (v, out) => {
      const n = Math.max(1, Math.min(15, Math.round(v.years)));
      const epsN = v.eps * Math.pow(1 + v.growth / 100, n);
      const priceN = epsN * v.pe;
      const flows = Array.from({ length: n }, (_, i) => v.div + (i === n - 1 ? priceN : 0));
      const npv = (r) => flows.reduce((s, cf, i) => s + cf / Math.pow(1 + r, i + 1), 0);
      // Internrente (IRR) ved halvering: finn r slik at nåverdien er lik kursen i dag
      let irr = NaN;
      if (v.price > 0 && npv(-0.99) > v.price && npv(5) < v.price) {
        let lo = -0.99, hi = 5;
        for (let i = 0; i < 100; i++) {
          const mid = (lo + hi) / 2;
          if (npv(mid) > v.price) lo = mid; else hi = mid;
        }
        irr = (lo + hi) / 2;
      }
      const value = npv(v.req / 100);
      const margin = value > 0 ? (value - v.price) / value : NaN;
      const good = isFinite(irr) && irr * 100 >= v.req;
      out.innerHTML = `
        <div class="widget-results">
          ${statBox(`Resultat/aksje om ${n} år`, fmtNum(epsN, 2) + " kr")}
          ${statBox(`Kurs om ${n} år (P/E × resultat)`, fmtNum(priceN, 1) + " kr")}
          ${statBox("Forventet årlig avkastning", isFinite(irr) ? fmtNum(irr * 100, 1) + " %" : "–", true)}
          ${statBox(`Verdi i dag ved ${fmtNum(v.req, 1)} % krav`, fmtNum(value, 1) + " kr")}
          ${statBox("Sikkerhetsmargin", isFinite(margin) ? fmtNum(margin * 100, 0) + " %" : "–")}
        </div>
        <p class="small" style="margin:0.75rem 0 0"><strong>${good ? "✅ Forventet avkastning er over avkastningskravet." : "⚠️ Forventet avkastning er under avkastningskravet."}</strong>
        Prøv med et pessimistisk og et optimistisk scenario også. Svaret er aldri sikrere enn antakelsene.</p>
        <p class="small muted" style="margin:0.35rem 0 0">Modellen antar at resultatet vokser jevnt, at utbyttet er likt hvert år, og at aksjen
        prises til valgt P/E ved slutten av perioden. Forventet avkastning er internrenten (IRR) til kontantstrømmen: kjøp i dag,
        utbytte hvert år og salg til slutt. Sikkerhetsmargin = (verdi − kurs) / verdi.</p>`;
    }
  );
};

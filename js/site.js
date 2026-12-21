/* ==========================================================================
   Finanslab – felles oppsett for hele nettsiden
   --------------------------------------------------------------------------
   Vil du legge til en ny del av nettsiden? Legg til et objekt i `sections`
   under, og lag en HTML-side med samme filnavn som `href`. Da dukker den
   automatisk opp i menyen og på forsiden.
   Valgfritt: `navTitle` (kortere navn i menyen), `kind: "map"` (fagkart –
   vises i kartbytteren øverst på kartsidene).
   ========================================================================== */

window.SITE = {
  name: "Finanslab",
  sections: [
    {
      id: "fagkart",
      title: "Fagkart: Økonomi",
      navTitle: "Økonomikart",
      kind: "map",
      href: "fagkart.html",
      icon: "🗺️",
      tag: "Oversikt",
      description:
        "Et interaktivt tre over økonomifagene. Se hvor investment banking, private equity, revisjon og makroøkonomi hører hjemme, og hvordan de henger sammen.",
    },
    {
      id: "fagkart-ki",
      title: "Fagkart: Kunstig intelligens",
      navTitle: "KI-kart",
      kind: "map",
      href: "fagkart-ki.html",
      icon: "🤖",
      tag: "Oversikt",
      description:
        "Fra søk og logikk til transformere, resonneringsmodeller og KI-agenter, med de nyeste framskrittene merket og en tidslinje over milepælene.",
    },
    {
      id: "fagkart-juss",
      title: "Fagkart: Juss",
      navTitle: "Jusskart",
      kind: "map",
      href: "fagkart-juss.html",
      icon: "⚖️",
      tag: "Oversikt",
      description:
        "Rettsområdene i norsk rett, fra kontraktsrett til EØS-rett, med en oversikt over arbeidsplasser og stillinger for jurister og hva de innebærer.",
    },
    {
      id: "gjett-selskapet",
      title: "Gjett selskapet",
      href: "gjett-selskapet.html",
      icon: "🎯",
      tag: "Spill",
      description:
        "Ett nytt børsnotert selskap hver dag. Du får hint ett for ett – klarer du å gjette selskapet med færrest mulig hint?",
    },
    {
      id: "investment-banking",
      title: "Investment banking",
      href: "investment-banking.html",
      icon: "🏦",
      tag: "Læring",
      courseId: "investment-banking",
      description:
        "Regnskap, verdsettelse (DCF, multipler), M&A, LBO og kapitalmarkeder – alt du trenger for å forstå bransjen og klare intervjuene.",
    },
    {
      id: "aksjer",
      title: "Aksjer",
      href: "aksjer.html",
      icon: "📈",
      tag: "Læring",
      courseId: "aksjer",
      description:
        "Fra «hva er en aksje?» til nøkkeltall, analyse, risiko, skatt og langsiktig sparing – med kalkulatorer underveis.",
    },
    {
      id: "juridisk-metode",
      title: "Juridisk metode",
      href: "juridisk-metode.html",
      icon: "📜",
      tag: "Læring",
      courseId: "juridisk-metode",
      description:
        "Rettskildeprinsippene, lovtolkning, rettspraksis, ulovfestet rett, EØS og EMK, og hvordan du skriver gode praktikum- og teorioppgaver. Tilpasset JUS215 ved UiB.",
    },
    {
      id: "obligasjonsrett",
      title: "Obligasjonsrett",
      href: "obligasjonsrett.html",
      icon: "🤝",
      tag: "Læring",
      courseId: "obligasjonsrett",
      description:
        "Kontraktsbrudd og misligholdsbeføyelser, § 36, direktekrav, forbrukervern, motregning, renter, foreldelse og personskifte. Tilpasset JUS231 ved UiB.",
    },
  ],
};

/* ---------- Lagring i nettleseren (localStorage) ---------- */

window.Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem("finanslab:" + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem("finanslab:" + key, JSON.stringify(value));
    } catch (e) {
      /* privat modus e.l. – ignorer */
    }
  },
};

/* ---------- Fremdrift i kurs ---------- */

window.Progress = {
  completed(courseId) {
    return new Set(Store.get("progress:" + courseId, []));
  },
  isDone(courseId, lessonId) {
    return this.completed(courseId).has(lessonId);
  },
  toggle(courseId, lessonId, done) {
    const set = this.completed(courseId);
    if (done) set.add(lessonId);
    else set.delete(lessonId);
    Store.set("progress:" + courseId, [...set]);
  },
};

/* ---------- Header, footer og småting ---------- */

function renderSiteChrome(activeId) {
  const header = document.getElementById("site-header");
  if (header) {
    // Alle fagkart (kind: "map") samles i ett menypunkt – kartsidene har egen kartbytter
    const maps = SITE.sections.filter((s) => s.kind === "map");
    const onMap = maps.some((s) => s.id === activeId);
    let mapsShown = false;
    const links = SITE.sections
      .map((s) => {
        if (s.kind === "map") {
          if (mapsShown) return "";
          mapsShown = true;
          return `<a href="${s.href}" class="${onMap ? "active" : ""}">Fagkart</a>`;
        }
        return `<a href="${s.href}" class="${s.id === activeId ? "active" : ""}">${s.navTitle || s.title}</a>`;
      })
      .join("");
    header.className = "site-header";
    header.innerHTML = `
      <div class="container">
        <a class="brand" href="index.html"><span class="brand-mark">F</span>${SITE.name}</a>
        <button class="nav-toggle" aria-label="Meny" aria-expanded="false">☰</button>
        <nav class="site-nav">
          <a href="index.html" class="${activeId === "home" ? "active" : ""}">Hjem</a>
          ${links}
        </nav>
      </div>`;
    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".site-nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container row">
        <span>© ${new Date().getFullYear()} ${SITE.name} – mitt eget læringsprosjekt</span>
        <span class="spacer"></span>
        <span>Innholdet er til læring og er ikke investeringsråd.</span>
      </div>`;
  }
}

function showToast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

/* Tallformat på norsk: 1 234 567,8 */
function fmtNum(n, decimals = 0) {
  if (!isFinite(n)) return "–";
  return n.toLocaleString("nb-NO", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

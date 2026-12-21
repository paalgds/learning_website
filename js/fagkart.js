/* ==========================================================================
   Fagkart-motor – interaktivt tre som gjenbrukes av alle fagkart
   --------------------------------------------------------------------------
   En kartside trenger bare:
     <main id="map-page" data-map="kart-id"></main>
     <script src="js/site.js"></script>
     <script src="js/data/kart-fil.js"></script>   (definerer MAPS["kart-id"])
     <script src="js/fagkart.js"></script>

   MAPS["kart-id"] = {
     sectionId     id i SITE.sections (for menyen)
     title, lead   overskrift og ingress
     root          rotnoden i treet (se node-felter i datafilene)
     quick         [node-id, ...] – snarveier øverst
     newSince      (valgfritt) årstall – noder med year >= dette merkes «nytt»
     flowTitle, flowIntro, flow   (valgfritt) eksempel/tidslinje: [{ who, id, text, when? }]
     confusionsTitle, confusions  (valgfritt) [{ title, text }]
     sections      (valgfritt) kortseksjoner, f.eks. arbeidsplasser:
                   [{ title, intro, rolesTitle, relatedTitle,
                      cards: [{ icon, title, text, examples: [...],
                                roles: [{ title, text }], related: [node-id] }] }]
     examplesTitle, papersTitle, coursesTitle   (valgfritt) overskrifter i detaljpanelet

   Ekstra nodefelter (i tillegg til title, en, desc, jobs, examples, papers, links, year):
     courses    [{ code, title, url, meta }] – emner som dekker området (lenke ut)
     checklist  [tekst, ...] – «Dette må du kunne», avkrysning lagres i nettleseren
   }
   ========================================================================== */

(function () {
  const page = document.getElementById("map-page");
  const cfg = window.MAPS[page.dataset.map];
  const ROOT = cfg.root;

  renderSiteChrome(cfg.sectionId);
  document.title = `${cfg.title} – ${SITE.name}`;

  /* ---------- Sideskjelett ---------- */

  const otherMaps = SITE.sections.filter((s) => s.kind === "map");
  const hasTimeline = (cfg.flow || []).some((s) => s.when);

  page.innerHTML = `
    <section class="map-head">
      <div class="row">
        <span class="badge">Fagkart</span>
        ${otherMaps.length > 1
          ? `<span class="map-switch">${otherMaps
              .map((s) => `<a class="chip ${s.id === cfg.sectionId ? "active" : ""}" href="${s.href}">${s.icon} ${escapeHtml(s.navTitle || s.title)}</a>`)
              .join("")}</span>`
          : ""}
      </div>
      <h1 style="margin-top: 0.6rem">${cfg.title}</h1>
      <p class="lead">${cfg.lead}</p>
    </section>

    <div class="map-layout">
      <section class="card">
        <div class="map-toolbar">
          <input type="search" id="map-search" placeholder="${escapeHtml(cfg.searchPlaceholder || "Søk …")}" />
          ${cfg.newSince ? `<button class="btn btn-secondary" id="new-only" aria-pressed="false">✨ Bare det nyeste</button>` : ""}
          <button class="btn btn-secondary" id="expand-all">Utvid alle</button>
          <button class="btn btn-secondary" id="collapse-all">Lukk alle</button>
        </div>
        <div class="quick-jumps" id="quick-jumps"></div>
        <div class="legend-row" id="legend"></div>
        <ul class="tree" id="tree"></ul>
      </section>
      <aside class="card detail" id="detail"></aside>
    </div>

    <div id="extra-sections"></div>

    ${cfg.flow
      ? `<section class="page-section">
          <h2>${cfg.flowTitle || ""}</h2>
          ${cfg.flowIntro ? `<p class="muted">${cfg.flowIntro}</p>` : ""}
          <div class="card"><ol class="flow ${hasTimeline ? "timeline" : ""}" id="flow"></ol></div>
        </section>`
      : ""}

    ${cfg.confusions
      ? `<section class="page-section">
          <h2>${cfg.confusionsTitle || "Vanlige forvekslinger"}</h2>
          <div class="compare-grid" id="compare"></div>
        </section>`
      : ""}`;

  const treeEl = document.getElementById("tree");
  const detailEl = document.getElementById("detail");
  const searchEl = document.getElementById("map-search");
  const newBtn = document.getElementById("new-only");

  /* ---------- Indeks over alle noder ---------- */

  function slugify(s) {
    return s
      .toLowerCase()
      .replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a")
      .replace(/&/g, "-og-")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  const nodes = new Map(); // id → { node, parentId, depth, color }
  (function index(node, parentId, depth, color) {
    const id = node.id || slugify(node.title);
    if (nodes.has(id)) console.warn("Fagkart: duplisert id", id);
    node.id = id;
    const c = node.color || color;
    nodes.set(id, { node, parentId, depth, color: c });
    (node.children || []).forEach((ch) => index(ch, id, depth + 1, c));
  })(ROOT, null, 0, null);

  const isNew = (node) => cfg.newSince && node.year && Number(node.year) >= cfg.newSince;

  function pathTo(id) {
    const path = [];
    for (let cur = id; cur; cur = nodes.get(cur).parentId) path.unshift(cur);
    return path;
  }

  function countDescendants(node) {
    return (node.children || []).reduce((n, ch) => n + 1 + countDescendants(ch), 0);
  }

  /* ---------- Treet ---------- */

  function renderNode(node) {
    const info = nodes.get(node.id);
    const hasKids = node.children && node.children.length;
    return `
      <li data-id="${node.id}" class="depth-${info.depth}" style="--c:${info.color || "var(--muted)"}">
        <div class="tree-row">
          <button class="twisty ${hasKids ? "" : "leaf"}" aria-label="Åpne/lukk" tabindex="${hasKids ? 0 : -1}">▶</button>
          <button class="tree-label">
            <span class="dot"></span>
            <span>${escapeHtml(node.title)}</span>
            ${node.en && node.en !== node.title ? `<span class="en">${escapeHtml(node.en)}</span>` : ""}
            ${isNew(node) ? `<span class="new-badge">✨ ${escapeHtml(String(node.year))}</span>` : ""}
            ${hasKids ? `<span class="count" title="Antall underområder">${countDescendants(node)}</span>` : ""}
            ${node.checklist && node.checklist.length ? `<span class="check-badge" title="Avkrysset i «Dette må du kunne»"></span>` : ""}
          </button>
        </div>
        ${hasKids ? `<ul>${node.children.map(renderNode).join("")}</ul>` : ""}
      </li>`;
  }
  treeEl.innerHTML = renderNode(ROOT);

  const li = (id) => treeEl.querySelector(`li[data-id="${id}"]`);

  function setOpen(id, open) {
    const el = li(id);
    if (!el || !el.querySelector(":scope > ul")) return;
    el.classList.toggle("open", open);
    el.querySelector(":scope > .tree-row .twisty").setAttribute("aria-expanded", String(open));
  }

  treeEl.addEventListener("click", (e) => {
    const item = e.target.closest("li[data-id]");
    if (!item) return;
    const id = item.dataset.id;
    if (e.target.closest(".twisty")) {
      setOpen(id, !item.classList.contains("open"));
    } else if (e.target.closest(".tree-label")) {
      select(id, { scroll: false });
      setOpen(id, true);
    }
  });

  /* ---------- Valgt node og detaljpanel ---------- */

  let selectedId = null;

  function select(id, { scroll = true, updateHash = true } = {}) {
    if (!nodes.has(id)) return;
    selectedId = id;
    const path = pathTo(id);
    path.slice(0, -1).forEach((p) => setOpen(p, true));

    treeEl.querySelectorAll("li.selected, li.in-path").forEach((el) => el.classList.remove("selected", "in-path"));
    path.forEach((p) => li(p).classList.add("in-path"));
    li(id).classList.add("selected");

    renderDetail(id, path);
    if (updateHash) history.replaceState(null, "", id === ROOT.id ? location.pathname : "#" + id);
    if (scroll) li(id).querySelector(".tree-label").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function renderDetail(id, path) {
    const { node, color } = nodes.get(id);
    const tags = (title, items) =>
      items && items.length
        ? `<h4>${title}</h4><div class="chips">${items.map((x) => `<span class="tag">${escapeHtml(x)}</span>`).join("")}</div>`
        : "";
    const sub = [node.en && node.en !== node.title ? escapeHtml(node.en) : "", node.year ? `Fra ${escapeHtml(String(node.year))}` : ""]
      .filter(Boolean)
      .join(" · ");

    detailEl.style.setProperty("--c", color || "var(--muted)");
    detailEl.innerHTML = `
      <div class="path">
        ${path
          .map((p, i) =>
            i === path.length - 1
              ? `<span>${escapeHtml(nodes.get(p).node.title)}</span>`
              : `<button data-go="${p}">${escapeHtml(nodes.get(p).node.title)}</button><span>›</span>`
          )
          .join("")}
      </div>
      <h2><span class="dot"></span>${escapeHtml(node.title)}${isNew(node) ? ` <span class="new-badge">✨ Nytt</span>` : ""}</h2>
      <div class="en">${sub}</div>
      <p>${escapeHtml(node.desc || "")}</p>
      ${node.courses && node.courses.length
        ? `<h4>${cfg.coursesTitle || "Emner"}</h4><div class="course-links">${node.courses
            .map(
              (c) => `<a class="course-link" href="${c.url}" target="_blank" rel="noopener">
                <strong>${escapeHtml(c.code)}</strong> ${escapeHtml(c.title)}
                ${c.meta ? `<span class="muted small">${escapeHtml(c.meta)}</span>` : ""}</a>`
            )
            .join("")}</div>`
        : ""}
      ${node.checklist && node.checklist.length
        ? `<h4>Dette må du kunne <span class="check-count">${checkedCount(id)}/${node.checklist.length}</span></h4>
           <ul class="checklist">${node.checklist
             .map((t, i) => `<li><label><input type="checkbox" data-check="${i}" ${checked(id).has(i) ? "checked" : ""} /><span>${escapeHtml(t)}</span></label></li>`)
             .join("")}</ul>`
        : ""}
      ${node.children && node.children.length
        ? `<h4>Underområder</h4><div class="chips">${node.children
            .map((c) => `<button class="chip" data-go="${c.id}">${escapeHtml(c.title)}${isNew(c) ? " ✨" : ""}</button>`)
            .join("")}</div>`
        : ""}
      ${tags("Typiske roller", node.jobs)}
      ${tags(cfg.examplesTitle || "Eksempler", node.examples)}
      ${node.papers && node.papers.length
        ? `<h4>${cfg.papersTitle || "Nøkkelarbeider"}</h4><ul class="papers">${node.papers.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`
        : ""}
      ${node.links && node.links.length
        ? `<h4>Lær mer her på siden</h4><div class="links">${node.links
            .map((l) => `<a class="btn btn-secondary" href="${l.href}">${escapeHtml(l.label)} →</a>`)
            .join("")}</div>`
        : ""}`;
  }

  /* ---------- Avkrysningslister («Dette må du kunne») ---------- */

  const checkKey = (id) => `fagkart:${page.dataset.map}:${id}`;
  function checked(id) {
    return new Set(Store.get(checkKey(id), []));
  }
  function checkedCount(id) {
    const n = nodes.get(id).node.checklist || [];
    return [...checked(id)].filter((i) => i < n.length).length;
  }
  function updateBadge(id) {
    const list = nodes.get(id).node.checklist;
    const badge = li(id) && li(id).querySelector(":scope > .tree-row .check-badge");
    if (!list || !badge) return;
    const n = checkedCount(id);
    badge.textContent = `☑ ${n}/${list.length}`;
    badge.classList.toggle("complete", n === list.length);
  }

  detailEl.addEventListener("change", (e) => {
    const box = e.target.closest("[data-check]");
    if (!box || !selectedId) return;
    const set = checked(selectedId);
    const i = Number(box.dataset.check);
    if (box.checked) set.add(i);
    else set.delete(i);
    Store.set(checkKey(selectedId), [...set]);
    const count = detailEl.querySelector(".check-count");
    if (count) count.textContent = `${checkedCount(selectedId)}/${nodes.get(selectedId).node.checklist.length}`;
    updateBadge(selectedId);
  });

  page.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (!go) return;
    if (go.closest("#quick-jumps")) resetFilters();
    select(go.dataset.go);
  });

  /* ---------- Søk og «bare det nyeste» ---------- */

  let newOnly = false;

  // Korte søk (1–3 tegn) må treffe starten av et ord, ellers gir «rl» treff i «world».
  function textMatches(hay, query) {
    if (query.length >= 4) return hay.includes(query);
    return hay.split(/[^a-z0-9æøå]+/).some((w) => w.startsWith(query));
  }

  function applyFilters() {
    const query = searchEl.value.trim().toLowerCase();
    const all = treeEl.querySelectorAll("li[data-id]");
    all.forEach((el) => el.classList.remove("match", "filtered-out"));
    if (!query && !newOnly) return;

    const keep = new Set();
    nodes.forEach(({ node }, id) => {
      const hay = [node.title, node.en, node.desc, ...(node.jobs || []), ...(node.examples || []), ...(node.papers || []),
        ...(node.checklist || []), ...(node.courses || []).map((c) => c.code + " " + c.title)]
        .join(" ")
        .toLowerCase();
      const ok = (!query || textMatches(hay, query)) && (!newOnly || isNew(node));
      if (ok) {
        li(id).classList.add("match");
        pathTo(id).forEach((p) => keep.add(p));
      }
    });
    all.forEach((el) => {
      const id = el.dataset.id;
      if (keep.has(id)) setOpen(id, true);
      else el.classList.add("filtered-out");
    });
  }

  function resetFilters() {
    searchEl.value = "";
    setNewOnly(false);
  }

  function setNewOnly(on) {
    newOnly = on;
    if (newBtn) {
      newBtn.setAttribute("aria-pressed", String(on));
      newBtn.classList.toggle("btn-active", on);
    }
    applyFilters();
  }

  searchEl.addEventListener("input", applyFilters);
  if (newBtn) newBtn.addEventListener("click", () => setNewOnly(!newOnly));

  /* ---------- Knapper, snarveier og forklaring av farger ---------- */

  document.getElementById("expand-all").addEventListener("click", () => nodes.forEach((_, id) => setOpen(id, true)));
  document.getElementById("collapse-all").addEventListener("click", () => {
    nodes.forEach(({ depth }, id) => setOpen(id, depth === 0));
    if (selectedId) select(selectedId, { scroll: false });
  });

  document.getElementById("quick-jumps").innerHTML =
    `<span class="muted">Hopp til:</span>` +
    (cfg.quick || [])
      .filter((id) => nodes.has(id))
      .map((id) => `<button class="chip" data-go="${id}">${escapeHtml(nodes.get(id).node.title)}</button>`)
      .join("");

  document.getElementById("legend").innerHTML =
    ROOT.children.map((c) => `<span><i style="background:${c.color}"></i>${escapeHtml(c.title)}</span>`).join("") +
    (cfg.newSince ? `<span><span class="new-badge">✨ 2024</span> = nytt siden ${cfg.newSince}</span>` : "");

  /* ---------- Eksempel/tidslinje og forvekslinger ---------- */

  if (cfg.flow) {
    document.getElementById("flow").innerHTML = cfg.flow
      .map(
        (s) => `<li>
          ${s.when ? `<span class="when">${escapeHtml(s.when)}</span>` : ""}
          <div>${nodes.has(s.id) ? `<button class="who" data-go="${s.id}">${escapeHtml(s.who)}</button>` : `<strong>${escapeHtml(s.who)}</strong>`}
          <div class="muted">${escapeHtml(s.text)}</div></div>
        </li>`
      )
      .join("");
  }

  /* ---------- Ekstra seksjoner med kort (f.eks. arbeidsplasser) ---------- */

  document.getElementById("extra-sections").innerHTML = (cfg.sections || [])
    .map(
      (sec) => `
      <section class="page-section">
        <h2>${sec.title}</h2>
        ${sec.intro ? `<p class="muted">${sec.intro}</p>` : ""}
        <div class="work-grid">
          ${sec.cards
            .map(
              (card) => `
            <div class="card work-card">
              <div class="work-head">${card.icon ? `<span class="icon">${card.icon}</span>` : ""}<h3>${escapeHtml(card.title)}</h3></div>
              <p class="muted">${escapeHtml(card.text)}</p>
              ${card.examples && card.examples.length
                ? `<div class="chips">${card.examples.map((x) => `<span class="tag">${escapeHtml(x)}</span>`).join("")}</div>`
                : ""}
              ${card.roles && card.roles.length
                ? `<h4>${sec.rolesTitle || "Stillinger"}</h4>
                   <dl class="roles">${card.roles
                     .map((r) => `<div><dt>${escapeHtml(r.title)}</dt><dd>${escapeHtml(r.text)}</dd></div>`)
                     .join("")}</dl>`
                : ""}
              ${card.related && card.related.length
                ? `<h4>${sec.relatedTitle || "Relevante områder"}</h4><div class="chips">${card.related
                    .filter((id) => nodes.has(id))
                    .map((id) => `<button class="chip" data-go="${id}">${escapeHtml(nodes.get(id).node.title)}</button>`)
                    .join("")}</div>`
                : ""}
            </div>`
            )
            .join("")}
        </div>
      </section>`
    )
    .join("");

  if (cfg.confusions) {
    document.getElementById("compare").innerHTML = cfg.confusions
      .map((c) => `<div class="card"><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.text)}</p></div>`)
      .join("");
  }

  /* ---------- Oppstart ---------- */

  nodes.forEach(({ depth }, id) => setOpen(id, depth <= 1));
  nodes.forEach((_, id) => updateBadge(id));
  const start = decodeURIComponent(location.hash.slice(1));
  select(nodes.has(start) ? start : ROOT.id, { scroll: nodes.has(start), updateHash: false });

  window.addEventListener("hashchange", () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (nodes.has(id)) select(id);
  });
})();

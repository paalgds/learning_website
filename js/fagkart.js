/* ==========================================================================
   Fagkart – interaktivt tre
   Innholdet ligger i js/data/fagkart.js
   ========================================================================== */

(function () {
  renderSiteChrome("fagkart");

  const ROOT = window.FAGKART;
  const QUICK = ["investment-banking", "private-equity", "venture-capital", "kapitalforvaltning", "hedgefond", "revisjon", "makrookonomi"];

  const treeEl = document.getElementById("tree");
  const detailEl = document.getElementById("detail");
  const searchEl = document.getElementById("map-search");

  /* ---------- Bygg indeks over alle noder ---------- */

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

  function pathTo(id) {
    const path = [];
    let cur = id;
    while (cur) {
      path.unshift(cur);
      cur = nodes.get(cur).parentId;
    }
    return path;
  }

  function countDescendants(node) {
    return (node.children || []).reduce((n, ch) => n + 1 + countDescendants(ch), 0);
  }

  /* ---------- Tegn treet ---------- */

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
            ${hasKids ? `<span class="count" title="Antall underområder">${countDescendants(node)}</span>` : ""}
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

  /* ---------- Velg node og vis detaljer ---------- */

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
    if (scroll) {
      li(id).querySelector(".tree-label").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function renderDetail(id, path) {
    const { node, color } = nodes.get(id);
    const list = (title, items) =>
      items && items.length
        ? `<h4>${title}</h4><div class="chips">${items.map((x) => `<span class="tag">${escapeHtml(x)}</span>`).join("")}</div>`
        : "";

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
      <h2><span class="dot"></span>${escapeHtml(node.title)}</h2>
      ${node.en && node.en !== node.title ? `<div class="en">${escapeHtml(node.en)}</div>` : `<div class="en"></div>`}
      <p>${escapeHtml(node.desc || "")}</p>
      ${node.children && node.children.length
        ? `<h4>Underområder</h4><div class="chips">${node.children
            .map((c) => `<button class="chip" data-go="${c.id}">${escapeHtml(c.title)}</button>`)
            .join("")}</div>`
        : ""}
      ${list("Typiske roller", node.jobs)}
      ${list("Eksempler (Norge og Norden)", node.examples)}
      ${node.links && node.links.length
        ? `<h4>Lær mer her på siden</h4><div class="links">${node.links
            .map((l) => `<a class="btn btn-secondary" href="${l.href}">${escapeHtml(l.label)} →</a>`)
            .join("")}</div>`
        : ""}`;
  }

  detailEl.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) select(go.dataset.go);
  });

  /* ---------- Søk ---------- */

  function search(q) {
    const query = q.trim().toLowerCase();
    const all = treeEl.querySelectorAll("li[data-id]");
    all.forEach((el) => el.classList.remove("match", "filtered-out"));
    if (!query) return;

    const keep = new Set();
    nodes.forEach(({ node }, id) => {
      const hay = [node.title, node.en, node.desc, ...(node.jobs || []), ...(node.examples || [])]
        .join(" ")
        .toLowerCase();
      if (hay.includes(query)) {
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
  searchEl.addEventListener("input", (e) => search(e.target.value));

  /* ---------- Knapper ---------- */

  document.getElementById("expand-all").addEventListener("click", () => nodes.forEach((_, id) => setOpen(id, true)));
  document.getElementById("collapse-all").addEventListener("click", () => {
    nodes.forEach(({ depth }, id) => setOpen(id, depth === 0));
    if (selectedId) select(selectedId, { scroll: false });
  });

  document.getElementById("quick-jumps").innerHTML =
    `<span class="muted">Hopp til:</span>` +
    QUICK.filter((id) => nodes.has(id))
      .map((id) => `<button class="chip" data-go="${id}">${escapeHtml(nodes.get(id).node.title)}</button>`)
      .join("");
  document.getElementById("quick-jumps").addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) {
      searchEl.value = "";
      search("");
      select(go.dataset.go);
    }
  });

  document.getElementById("legend").innerHTML = ROOT.children
    .map((c) => `<span><i style="background:${c.color}"></i>${escapeHtml(c.title)}</span>`)
    .join("");

  /* ---------- Eksempel og forvekslinger ---------- */

  document.getElementById("flow").innerHTML = (window.FAGKART_EKSEMPEL || [])
    .map(
      (s) => `<li><div>${nodes.has(s.id) ? `<button class="who" data-go="${s.id}">${escapeHtml(s.who)}</button>` : `<strong>${escapeHtml(s.who)}</strong>`}
        <div class="muted">${escapeHtml(s.text)}</div></div></li>`
    )
    .join("");
  document.getElementById("flow").addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) select(go.dataset.go);
  });

  document.getElementById("compare").innerHTML = (window.FAGKART_FORVEKSLINGER || [])
    .map((c) => `<div class="card"><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.text)}</p></div>`)
    .join("");

  /* ---------- Oppstart ---------- */

  // Åpne de to øverste nivåene
  nodes.forEach(({ depth }, id) => setOpen(id, depth <= 1));
  const start = decodeURIComponent(location.hash.slice(1));
  select(nodes.has(start) ? start : ROOT.id, { scroll: nodes.has(start), updateHash: false });

  window.addEventListener("hashchange", () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (nodes.has(id)) select(id);
  });
})();

/* ==========================================================================
   Kursmotor – gjenbrukes av alle læringsdeler
   --------------------------------------------------------------------------
   En kursside trenger bare:
     <div id="course" data-course="kurs-id"></div>
     <script src="js/site.js"></script>
     <script src="js/data/kurs-id.js"></script>   (definerer COURSES["kurs-id"])
     <script src="js/widgets.js"></script>        (valgfritt – kalkulatorer)
     <script src="js/learn.js"></script>

   Navigasjon skjer med URL-hash:
     #             → oversikt
     #leksjon-id   → leksjon
     #ordliste     → ordliste
   ========================================================================== */

(function () {
  const root = document.getElementById("course");
  const courseId = root.dataset.course;
  const course = window.COURSES[courseId];
  const section = SITE.sections.find((s) => s.courseId === courseId);

  renderSiteChrome(section ? section.id : courseId);
  document.title = `${course.title} – ${SITE.name}`;

  const allLessons = course.modules.flatMap((m, mi) =>
    m.lessons.map((l) => ({ ...l, module: m, moduleIndex: mi }))
  );

  root.innerHTML = `
    <div class="container course-layout">
      <aside class="card course-sidebar" id="sidebar"></aside>
      <article class="card lesson" id="main"></article>
    </div>`;
  const sidebar = document.getElementById("sidebar");
  const main = document.getElementById("main");

  /* ---------- Sidepanel ---------- */

  function renderSidebar(activeId) {
    const done = Progress.completed(courseId);
    const count = allLessons.filter((l) => done.has(l.id)).length;
    const pct = Math.round((count / allLessons.length) * 100);

    sidebar.innerHTML = `
      <a href="#" style="color:inherit"><h2>${course.icon || ""} ${course.title}</h2></a>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <div class="small muted">${count} av ${allLessons.length} leksjoner fullført</div>
      ${course.modules
        .map(
          (m, mi) => `
        <div class="module-title">Modul ${mi + 1} · ${m.title}</div>
        <ul>
          ${m.lessons
            .map(
              (l) => `
            <li><a href="#${l.id}" class="${l.id === activeId ? "active" : ""}">
              <span class="check ${done.has(l.id) ? "done" : ""}">${done.has(l.id) ? "✓" : ""}</span>
              <span>${l.title}</span>
            </a></li>`
            )
            .join("")}
        </ul>`
        )
        .join("")}
      <div class="sidebar-extra">
        <ul>
          <li><a href="#ordliste" class="${activeId === "ordliste" ? "active" : ""}">📖 <span>Ordliste</span></a></li>
        </ul>
      </div>`;
  }

  /* ---------- Oversikt ---------- */

  function renderOverview() {
    const done = Progress.completed(courseId);
    const next = allLessons.find((l) => !done.has(l.id)) || allLessons[0];
    main.innerHTML = `
      <span class="badge">Kurs</span>
      <h1 style="margin-top:0.6rem">${course.icon || ""} ${course.title}</h1>
      <div class="lesson-content">${course.intro}</div>
      <div class="row" style="margin-top:1rem">
        <a class="btn" href="#${next.id}">${done.size ? "Fortsett" : "Start"}: ${next.title} →</a>
        <a class="btn btn-secondary" href="#ordliste">📖 Ordliste</a>
      </div>
      <div class="module-overview">
        ${course.modules
          .map((m, mi) => {
            const mDone = m.lessons.filter((l) => done.has(l.id)).length;
            return `
          <div class="card">
            <div class="row">
              <strong>Modul ${mi + 1}: ${m.title}</strong>
              <span class="spacer"></span>
              <span class="badge ${mDone === m.lessons.length ? "green" : "gray"}">${mDone}/${m.lessons.length}</span>
            </div>
            ${m.description ? `<p class="small muted" style="margin:0.35rem 0 0">${m.description}</p>` : ""}
            <ol>${m.lessons.map((l) => `<li><a href="#${l.id}">${l.title}</a> <span class="small muted">· ${l.minutes} min</span></li>`).join("")}</ol>
          </div>`;
          })
          .join("")}
      </div>`;
  }

  /* ---------- Leksjon ---------- */

  function renderLesson(lesson) {
    const idx = allLessons.findIndex((l) => l.id === lesson.id);
    const prev = allLessons[idx - 1];
    const next = allLessons[idx + 1];
    const isDone = Progress.isDone(courseId, lesson.id);

    main.innerHTML = `
      <div class="crumbs">Modul ${lesson.moduleIndex + 1} · ${lesson.module.title} · ${lesson.minutes} min lesing</div>
      <h1>${lesson.title}</h1>
      <div class="lesson-content">${lesson.content}</div>
      ${lesson.widget ? `<div id="widget-slot"></div>` : ""}
      ${lesson.quiz && lesson.quiz.length ? renderQuiz(lesson.quiz) : ""}
      <div class="lesson-actions">
        ${prev ? `<a class="btn btn-secondary" href="#${prev.id}">← ${prev.title}</a>` : `<a class="btn btn-secondary" href="#">← Oversikt</a>`}
        <button class="btn ${isDone ? "btn-secondary" : "btn-success"}" id="done-btn">
          ${isDone ? "✓ Fullført (angre)" : "Marker som fullført"}
        </button>
        ${next ? `<a class="btn" href="#${next.id}">${next.title} →</a>` : `<a class="btn" href="#">Tilbake til oversikt</a>`}
      </div>`;

    if (lesson.widget) {
      const fn = window.WIDGETS && WIDGETS[lesson.widget];
      if (fn) fn(document.getElementById("widget-slot"));
    }
    if (lesson.quiz) wireQuiz(lesson);

    const doneBtn = document.getElementById("done-btn");
    doneBtn.addEventListener("click", () => {
      const nowDone = !Progress.isDone(courseId, lesson.id);
      Progress.toggle(courseId, lesson.id, nowDone);
      doneBtn.className = "btn " + (nowDone ? "btn-secondary" : "btn-success");
      doneBtn.textContent = nowDone ? "✓ Fullført (angre)" : "Marker som fullført";
      if (nowDone) showToast("Leksjon fullført 🎉");
      renderSidebar(lesson.id);
    });
  }

  function renderQuiz(quiz) {
    return `
      <section class="quiz">
        <h3>🧠 Test deg selv</h3>
        ${quiz
          .map(
            (q, qi) => `
          <div class="quiz-q" data-q="${qi}">
            <p class="q">${qi + 1}. ${q.q}</p>
            <div class="quiz-options">
              ${q.options.map((o, oi) => `<button class="quiz-option" data-o="${oi}">${o}</button>`).join("")}
            </div>
            <div class="quiz-explain hidden"></div>
          </div>`
          )
          .join("")}
        <p class="quiz-score hidden" id="quiz-score"></p>
      </section>`;
  }

  function wireQuiz(lesson) {
    let answered = 0;
    let correct = 0;
    main.querySelectorAll(".quiz-q").forEach((box) => {
      const q = lesson.quiz[Number(box.dataset.q)];
      box.querySelectorAll(".quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.o);
          const ok = chosen === q.answer;
          box.querySelectorAll(".quiz-option").forEach((b, i) => {
            b.disabled = true;
            if (i === q.answer) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });
          const ex = box.querySelector(".quiz-explain");
          ex.innerHTML = `${ok ? "✅ <strong>Riktig!</strong>" : "❌ <strong>Ikke helt.</strong>"} ${q.explain || ""}`;
          ex.classList.remove("hidden");
          answered++;
          if (ok) correct++;
          if (answered === lesson.quiz.length) {
            const score = document.getElementById("quiz-score");
            score.textContent =
              correct === answered
                ? `Alle ${answered} riktige – sterkt! Husk å markere leksjonen som fullført.`
                : `Du fikk ${correct} av ${answered} riktige. Les gjerne gjennom delen du bommet på en gang til.`;
            score.classList.remove("hidden");
          }
        });
      });
    });
  }

  /* ---------- Ordliste ---------- */

  function renderGlossary() {
    const terms = [...course.glossary].sort((a, b) => a.term.localeCompare(b.term, "nb"));
    main.innerHTML = `
      <div class="crumbs">${course.title}</div>
      <h1>📖 Ordliste</h1>
      <input type="search" id="gloss-search" placeholder="Søk etter et begrep …" />
      <dl class="glossary-list" id="gloss-list"></dl>`;
    const list = document.getElementById("gloss-list");
    const draw = (q) => {
      const query = q.toLowerCase();
      const hits = terms.filter(
        (t) => t.term.toLowerCase().includes(query) || t.def.toLowerCase().includes(query)
      );
      list.innerHTML = hits.length
        ? hits.map((t) => `<div class="glossary-item"><dt>${t.term}</dt><dd>${t.def}</dd></div>`).join("")
        : `<p class="muted">Ingen treff.</p>`;
    };
    draw("");
    document.getElementById("gloss-search").addEventListener("input", (e) => draw(e.target.value));
  }

  /* ---------- Ruting ---------- */

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const lesson = allLessons.find((l) => l.id === id);
    if (id === "ordliste") renderGlossary();
    else if (lesson) renderLesson(lesson);
    else renderOverview();
    renderSidebar(lesson ? lesson.id : id);
  }

  window.addEventListener("hashchange", () => {
    route();
    window.scrollTo({ top: 0 });
  });
  route();
})();

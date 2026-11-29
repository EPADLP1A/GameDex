/* GameDex — js/catalogo.js
   Cartões com informação básica; ao clicar abre-se a janela com a ficha completa. */
(function () {
  "use strict";
  const grid = document.getElementById("cat-grid");
  if (!grid || typeof games === "undefined") return;

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rating = (n) => Number(n).toFixed(1).replace(".", ",");
  const short = (p, max = 3) => { const l = p.split(",").map((s) => s.trim()); return l.slice(0, max).join(" · ") + (l.length > max ? " +" + (l.length - max) : ""); };

  /* ---------- Cartões (informação básica) ---------- */
  grid.innerHTML = games.map((g, i) => `
    <button type="button" class="cat-card" data-id="${g.id}" aria-haspopup="dialog" aria-label="Ver detalhes de ${esc(g.name)}">
      <span class="game-card-media">
        <img src="${esc(g.image)}" alt="Capa de ${esc(g.name)}" width="960" height="540" loading="${i < 6 ? "eager" : "lazy"}" decoding="async">
        <span class="rating">${rating(g.rating)}</span>
      </span>
      <span class="cat-body">
        <span class="cat-tags"><span class="chip">${esc(g.genre)}</span><span class="chip chip-year">${esc(g.releaseYear)}</span></span>
        <span class="cat-name">${esc(g.name)}</span>
        <span class="cat-plat">${esc(short(g.platform))}</span>
        <span class="cat-more">Ver detalhes <span aria-hidden="true">→</span></span>
      </span>
    </button>`).join("");
  const count = document.getElementById("cat-count");
  if (count) count.textContent = games.length;

  /* ---------- Janela de detalhes ---------- */
  const modal = document.createElement("div");
  modal.className = "game-modal";
  modal.hidden = true;
  modal.innerHTML = `<div class="game-modal-backdrop" data-close></div>
    <div class="game-modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">
      <button class="modal-close" type="button" data-close aria-label="Fechar detalhes">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
      </button>
      <div class="modal-body"></div>
    </div>`;
  document.body.append(modal);
  const panel = modal.querySelector(".game-modal-panel");
  const body = modal.querySelector(".modal-body");
  let lastFocus = null;

  function open(g) {
    lastFocus = document.activeElement;
    const rows = [
      ["Lançamento", g.releaseYear], ["Género", g.genre], ["Produtora", g.developer],
      ["Editora", g.publisher], ["Modos de jogo", g.modes.join(" · ")], ["Nota", rating(g.rating) + " / 10"]
    ];
    body.innerHTML = `
      <div class="modal-media">
        <img src="${esc(g.image)}" alt="Capa de ${esc(g.name)}" width="960" height="540">
      </div>
      <div class="modal-content">
        <div class="cat-tags"><span class="chip">${esc(g.genre)}</span><span class="chip chip-year">${esc(g.releaseYear)}</span></div>
        <h2 id="modal-title">${esc(g.name)}</h2>
        <p class="modal-desc">${esc(g.fullDescription)}</p>

        <h3 class="modal-h">Destaques</h3>
        <ul class="highlight-list">${g.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>

        <h3 class="modal-h">Ficha técnica</h3>
        <dl class="info-list">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>

        <h3 class="modal-h">Plataformas</h3>
        <ul class="platform-list">${g.platformsDetail.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    panel.scrollTop = 0;
    requestAnimationFrame(() => modal.classList.add("is-open"));
    modal.querySelector(".modal-close").focus();
  }

  function close() {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(() => { modal.hidden = true; }, 180);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".cat-card");
    if (!card) return;
    const g = games.find((x) => String(x.id) === card.dataset.id);
    if (g) open(g);
  });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
  modal.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    const f = panel.querySelectorAll("button");
    if (f.length === 1) { e.preventDefault(); f[0].focus(); }
  });
})();

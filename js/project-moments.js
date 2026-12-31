/* ==========================================================================
   Truzzle — Project Moments dedicated page renderer
   Reads content from SITE.projectMoments inside js/data.js
   ========================================================================== */

(function () {
  'use strict';

  const site = window.SITE;
  if (!site || !site.projectMoments) return;

  const pm = site.projectMoments;
  const contentEl = document.getElementById('pm-content');
  const topLinksEl = document.getElementById('top-links');
  const footerLinksEl = document.getElementById('footer-links');
  const footerCopyEl = document.getElementById('footer-copy');
  const titleEl = document.getElementById('pm-title');
  const taglineEl = document.getElementById('pm-tagline');

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    return /^(https?:\/\/|mailto:|\/|#|[a-z0-9._/-]+\.(html|png|jpe?g|webp|gif|svg))/i.test(trimmed) ? esc(trimmed) : '';
  }

  function renderLinks(links) {
    const valid = (links || []).filter((l) => safeUrl(l.url));
    if (!valid.length) return '';
    return `<div class="row-links">${valid
      .map((l) => `<a href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} &#8599;</a>`)
      .join('')}</div>`;
  }

  function renderNotesList(notes, emptyText) {
    if (!notes || !notes.length) {
      return `<p class="empty-line">${esc(emptyText)}</p>`;
    }
    return `<ul class="rows">${notes
      .map(
        (n) => `
          <li class="row">
            <div class="row-head">
              <h3 class="row-title">${esc(n.title)}</h3>
              ${n.meta || n.date ? `<span class="row-meta">${esc([n.date, n.meta].filter(Boolean).join(' \u00B7 '))}</span>` : ''}
            </div>
            ${n.body ? `<p class="row-desc">${esc(n.body)}</p>` : ''}
            ${renderLinks(n.links)}
          </li>
        `
      )
      .join('')}</ul>`;
  }

  function renderImageSlot() {
    const img = pm.image || {};
    const src = safeUrl(img.src);
    if (src) {
      return `
        <figure class="media-slot" aria-label="Project Moments cover image">
          <div class="media-frame media-frame--tall has-image">
            <img src="${src}" alt="${esc(img.alt || pm.title || 'Project Moments')}">
          </div>
          ${img.caption ? `<figcaption class="media-caption">${esc(img.caption)}</figcaption>` : ''}
        </figure>
      `;
    }
    return `
      <figure class="media-slot" aria-label="Project Moments image slot">
        <div class="media-frame media-frame--tall" role="img" aria-label="Cover image slot">
          <span class="media-placeholder">project moments image</span>
        </div>
      </figure>
    `;
  }

  // Chrome
  titleEl.textContent = pm.title || 'project moments';
  taglineEl.textContent = pm.tagline || '';
  footerCopyEl.textContent = site.copyright || '\u00A9 2026 truzzle';

  topLinksEl.innerHTML = (site.links || [])
    .map((l) => {
      const href = safeUrl(l.url);
      return href ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(l.label)} &#8599;</a>` : '';
    })
    .join('');

  footerLinksEl.innerHTML = (site.links || [])
    .map((l) => {
      const href = safeUrl(l.url);
      return href ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>` : '';
    })
    .join('');

  const overviewHtml = (pm.overview || []).map((p) => `<p>${esc(p)}</p>`).join('');
  const book = pm.book || {};
  const game = pm.game || {};

  contentEl.innerHTML = `
    <div class="block" id="overview">
      <h2 class="block-heading">overview</h2>
      ${renderImageSlot()}
      <div class="prose" style="margin-top:1.35rem">${overviewHtml}</div>
    </div>

    <div class="block" id="book">
      <h2 class="block-heading">the book</h2>
      <ul class="rows">
        <li class="fact-row">
          <span class="fact-label">genre</span>
          <span class="fact-value">${esc(book.genre || '')}</span>
        </li>
        <li class="fact-row">
          <span class="fact-label">status</span>
          <span class="fact-value">${esc(book.status || '')}</span>
        </li>
        <li class="fact-row">
          <span class="fact-label">summary</span>
          <span class="fact-value">${esc(book.description || '')}</span>
        </li>
      </ul>
      ${book.notes && book.notes.length ? renderNotesList(book.notes, '') : ''}
    </div>

    <div class="block" id="game">
      <h2 class="block-heading">the game</h2>
      <ul class="rows">
        <li class="row">
          <div class="row-head">
            <h3 class="row-title">${esc(game.title || '')}</h3>
            ${game.status ? `<span class="row-meta"><span class="accent">${esc(game.status)}</span></span>` : ''}
          </div>
          ${game.description ? `<p class="row-desc">${esc(game.description)}</p>` : ''}
          ${renderLinks(game.links)}
        </li>
      </ul>
      ${game.notes && game.notes.length ? renderNotesList(game.notes, '') : ''}
    </div>

    <div class="block" id="updates">
      <h2 class="block-heading">updates</h2>
      ${renderNotesList(pm.updates, 'no updates posted yet.')}
    </div>
  `;

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) target.scrollIntoView();
  }
})();

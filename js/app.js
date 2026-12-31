/* ==========================================================================
   Truzzle — Tabbed Portfolio Script
   Plain JS, hash routing (#music, #writing, #games, #mods, #about)
   ========================================================================== */

(function () {
  'use strict';

  const site = window.SITE;
  if (!site) return;

  const TABS = [
    { key: 'music', label: 'music' },
    { key: 'writing', label: 'writing' },
    { key: 'games', label: 'games' },
    { key: 'mods', label: 'mods' },
    { key: 'about', label: 'about me' }
  ];
  const TAB_KEYS = TABS.map((t) => t.key);

  const siteNameEl = document.getElementById('site-name');
  const siteBioEl = document.getElementById('site-bio');
  const siteBannerEl = document.getElementById('site-banner');
  const topLinksEl = document.getElementById('top-links');
  const tabBarEl = document.getElementById('tab-bar');
  const panelEl = document.getElementById('panel');
  const footerCopyEl = document.getElementById('footer-copy');
  const footerLinksEl = document.getElementById('footer-links');

  let activeTab = getHashTab();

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

  function getHashTab() {
    const h = window.location.hash.replace('#', '').toLowerCase();
    return TAB_KEYS.includes(h) ? h : 'music';
  }

  function renderBanner() {
    if (!siteBannerEl) return;
    const b = site.banner || {};
    const src = safeUrl(b.src);
    if (src) {
      siteBannerEl.innerHTML = `
        <div class="media-frame has-image">
          <img src="${src}" alt="${esc(b.alt || site.name)}">
        </div>
        ${b.caption ? `<figcaption class="media-caption">${esc(b.caption)}</figcaption>` : ''}
      `;
    } else {
      siteBannerEl.innerHTML = `
        <div class="media-frame" role="img" aria-label="Banner image slot">
          <span class="media-placeholder">banner image</span>
        </div>
      `;
    }
  }

  function renderChrome() {
    siteNameEl.textContent = site.name;
    siteBioEl.textContent = site.bio;
    footerCopyEl.textContent = site.copyright;
    renderBanner();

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
  }

  function renderTabs() {
    tabBarEl.innerHTML = TABS.map((tab) => {
      const selected = tab.key === activeTab;
      return `
        <button
          type="button"
          class="tab-btn"
          id="tab-${tab.key}"
          role="tab"
          aria-selected="${selected ? 'true' : 'false'}"
          aria-controls="panel"
          tabindex="${selected ? '0' : '-1'}"
          data-tab="${tab.key}"
        >${esc(tab.label)}</button>
      `;
    }).join('');

    const btns = Array.from(tabBarEl.querySelectorAll('.tab-btn'));
    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => setTab(btn.dataset.tab, true));
      btn.addEventListener('keydown', (e) => {
        let next = i;
        if (e.key === 'ArrowRight') next = (i + 1) % btns.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + btns.length) % btns.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = btns.length - 1;
        else return;
        e.preventDefault();
        setTab(btns[next].dataset.tab, true);
        btns[next].focus();
      });
    });
  }

  function setTab(key, pushHash) {
    if (!TAB_KEYS.includes(key)) return;
    activeTab = key;

    tabBarEl.querySelectorAll('.tab-btn').forEach((btn) => {
      const on = btn.dataset.tab === activeTab;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.setAttribute('tabindex', on ? '0' : '-1');
    });

    renderPanel();

    if (pushHash && window.location.hash !== `#${activeTab}`) {
      history.replaceState(null, '', `#${activeTab}`);
    }
  }

  function renderLinks(links) {
    const valid = (links || []).filter((l) => safeUrl(l.url));
    if (!valid.length) return '';
    return `<div class="row-links">${valid
      .map((l) => `<a href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} &#8599;</a>`)
      .join('')}</div>`;
  }

  function renderReadableList(items, emptyText, groupKey) {
    if (!items || !items.length) {
      return `<p class="empty-line">${esc(emptyText)}</p>`;
    }

    return `<ul class="rows">${items
      .map((item, idx) => {
        const href = safeUrl(item.url);
        const metaParts = [item.date, item.meta].filter(Boolean).map(esc).join(' \u00B7 ');
        const hasBody = Array.isArray(item.body) && item.body.length > 0;

        if (href && !hasBody) {
          return `
            <li class="row">
              <div class="row-head">
                <a class="row-title" href="${href}" target="_blank" rel="noopener noreferrer">${esc(item.title)} &#8599;</a>
                ${metaParts ? `<span class="row-meta">${metaParts}</span>` : ''}
              </div>
              ${item.summary ? `<p class="row-desc">${esc(item.summary)}</p>` : ''}
            </li>
          `;
        }

        if (hasBody) {
          const bodyId = `${groupKey}-body-${idx}`;
          const paragraphs = item.body.map((p) => `<p>${esc(p)}</p>`).join('');
          return `
            <li class="row">
              <button type="button" class="readable-trigger" aria-expanded="false" aria-controls="${bodyId}">
                <span class="row-title">${esc(item.title)}</span>
                ${metaParts ? `<span class="row-meta">${metaParts}</span>` : ''}
              </button>
              ${item.summary ? `<p class="row-desc">${esc(item.summary)}</p>` : ''}
              <div class="readable-body" id="${bodyId}">
                ${paragraphs}
                ${href ? `<p><a href="${href}" target="_blank" rel="noopener noreferrer">external link &#8599;</a></p>` : ''}
              </div>
            </li>
          `;
        }

        return `
          <li class="row">
            <div class="row-head">
              <h3 class="row-title">${esc(item.title)}</h3>
              ${metaParts ? `<span class="row-meta">${metaParts}</span>` : ''}
            </div>
            ${item.summary ? `<p class="row-desc">${esc(item.summary)}</p>` : ''}
          </li>
        `;
      })
      .join('')}</ul>`;
  }

  function renderMusic() {
    const m = site.music;
    const scHref = safeUrl(m.soundcloudUrl);
    const releasesHtml = (m.releases || [])
      .map((r) => {
        const href = safeUrl(r.url);
        return `
          <li class="row">
            <div class="row-head">
              <h3 class="row-title">${href ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(r.title)} &#8599;</a>` : esc(r.title)}</h3>
              ${r.meta ? `<span class="row-meta"><span class="accent">${esc(r.meta)}</span></span>` : ''}
            </div>
            ${r.note ? `<p class="row-desc">${esc(r.note)}</p>` : ''}
          </li>
        `;
      })
      .join('');

    return `
      <div class="block">
        <h2 class="block-heading">soundcloud</h2>
        ${scHref ? `<a class="link-row" href="${scHref}" target="_blank" rel="noopener noreferrer">${esc(m.soundcloudLabel || m.soundcloudUrl)} &#8599;</a>` : ''}
      </div>
      <div class="block">
        <h2 class="block-heading">upcoming</h2>
        <ul class="rows">${releasesHtml}</ul>
      </div>
    `;
  }

  function renderWriting() {
    const w = site.writing;
    const projectsHtml = (w.projects || [])
      .map((p) => {
        const pageHref = safeUrl(p.pageUrl);
        const titleEl = pageHref
          ? `<h3 class="codename" style="margin:0"><a class="row-link-title" href="${pageHref}"><span class="link-text">${esc(p.codename)}</span><span class="arrow" aria-hidden="true">&#8594;</span></a></h3>`
          : `<h3 class="codename" style="margin:0">${esc(p.codename)}</h3>`;
        return `
          <li class="row">
            <div class="row-head">
              ${titleEl}
              ${p.meta ? `<span class="row-meta">${esc(p.meta)}</span>` : ''}
            </div>
            ${p.description ? `<p class="row-desc">${esc(p.description)}</p>` : ''}
          </li>
        `;
      })
      .join('');

    const blogUrl = safeUrl(w.blog && w.blog.url);
    const blogLink = blogUrl
      ? `<p class="lead-line"><a href="${blogUrl}" target="_blank" rel="noopener noreferrer">open blog &#8599;</a></p>`
      : '';

    return `
      <div class="block">
        <h2 class="block-heading">projects</h2>
        <ul class="rows">${projectsHtml}</ul>
      </div>
      <div class="block" id="writing-blog">
        <h2 class="block-heading">blog</h2>
        ${blogLink}
        ${renderReadableList(w.blog && w.blog.posts, 'no posts yet.', 'blog')}
      </div>
      <div class="block" id="writing-stories">
        <h2 class="block-heading">short stories</h2>
        ${renderReadableList(w.shortStories && w.shortStories.items, 'no short stories yet.', 'story')}
      </div>
    `;
  }

  function renderGames() {
    const g = site.games;
    const itemsHtml = (g.items || [])
      .map((item) => {
        const pageHref = safeUrl(item.pageUrl);
        const titleEl = pageHref
          ? `<h3 class="row-title"><a class="row-link-title" href="${pageHref}"><span class="link-text">${esc(item.title)}</span><span class="arrow" aria-hidden="true">&#8594;</span></a></h3>`
          : `<h3 class="row-title">${esc(item.title)}</h3>`;
        return `
          <li class="row">
            <div class="row-head">
              ${titleEl}
              ${item.meta ? `<span class="row-meta"><span class="accent">${esc(item.meta)}</span></span>` : ''}
            </div>
            ${item.description ? `<p class="row-desc">${esc(item.description)}</p>` : ''}
            ${renderLinks(item.links)}
          </li>
        `;
      })
      .join('');

    return `
      <div class="block">
        <h2 class="block-heading">games</h2>
        <ul class="rows">${itemsHtml}</ul>
        ${g.footnote ? `<p class="quiet-note">${esc(g.footnote)}</p>` : ''}
      </div>
    `;
  }

  function renderMods() {
    const mods = site.mods;
    const itemsHtml = (mods.items || [])
      .map(
        (item) => `
          <li class="row">
            <div class="row-head">
              <h3 class="row-title">${esc(item.title)}</h3>
              ${item.meta ? `<span class="row-meta">${esc(item.meta)}</span>` : ''}
            </div>
            ${item.description ? `<p class="row-desc">${esc(item.description)}</p>` : ''}
            ${renderLinks(item.links)}
          </li>
        `
      )
      .join('');

    return `
      <div class="block">
        <h2 class="block-heading">minecraft mods</h2>
        <ul class="rows">${itemsHtml}</ul>
      </div>
    `;
  }

  function renderAbout() {
    const a = site.about || {};
    const hasParagraphs = Array.isArray(a.paragraphs) && a.paragraphs.length > 0;
    const hasFacts = Array.isArray(a.facts) && a.facts.length > 0;
    const hasLinks = Array.isArray(a.links) && a.links.some((l) => safeUrl(l.url));

    const bioHtml = hasParagraphs
      ? `<div class="prose">${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`
      : `<p class="empty-line">nothing here yet.</p>`;

    const factsHtml = hasFacts
      ? `
        <div class="block">
          <h2 class="block-heading">details</h2>
          <ul class="rows">
            ${a.facts
              .map(
                (f) => `
                  <li class="fact-row">
                    <span class="fact-label">${esc(f.label)}</span>
                    <span class="fact-value">${esc(f.value)}</span>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

    const linksHtml = hasLinks
      ? `
        <div class="block">
          <h2 class="block-heading">elsewhere</h2>
          ${renderLinks(a.links)}
        </div>
      `
      : '';

    return `
      <div class="block">
        <h2 class="block-heading">about me</h2>
        ${bioHtml}
      </div>
      ${factsHtml}
      ${linksHtml}
    `;
  }

  function renderPanel() {
    panelEl.setAttribute('aria-labelledby', `tab-${activeTab}`);

    if (activeTab === 'music') panelEl.innerHTML = renderMusic();
    else if (activeTab === 'writing') panelEl.innerHTML = renderWriting();
    else if (activeTab === 'games') panelEl.innerHTML = renderGames();
    else if (activeTab === 'mods') panelEl.innerHTML = renderMods();
    else if (activeTab === 'about') panelEl.innerHTML = renderAbout();

    panelEl.querySelectorAll('.readable-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.row');
        const open = !row.classList.contains('is-open');
        row.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  window.addEventListener('hashchange', () => {
    const next = getHashTab();
    if (next !== activeTab) setTab(next, false);
  });

  renderChrome();
  renderTabs();
  renderPanel();
})();

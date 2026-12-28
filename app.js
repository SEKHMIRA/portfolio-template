/**
 * ============================================================================
 * PORTFOLIO ENGINE — Rendering, i18n (FR/EN/ES), Modals & Live Customizer
 * Zero dependencies · Works directly on GitHub Pages or local file://
 * ============================================================================
 */
(() => {
  'use strict';

  const BASE_CONFIG = JSON.parse(JSON.stringify(window.PORTFOLIO_CONFIG || {}));
  let config = JSON.parse(JSON.stringify(BASE_CONFIG));

  const STORAGE_KEYS = {
    lang: 'portfolio_lang',
    theme: 'portfolio_theme',
    accent: 'portfolio_accent',
  };

  let state = {
    lang: resolveInitialLang(),
    theme: localStorage.getItem(STORAGE_KEYS.theme) || config.settings?.defaultTheme || 'light',
    accent: localStorage.getItem(STORAGE_KEYS.accent) || config.settings?.defaultAccent || 'terracotta',
    activeFilter: 'all',
    activeProjectIndex: -1,
  };

  // --- Helpers ---
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function resolveInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved && BASE_CONFIG.locales?.[saved]) return saved;
    const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    if (BASE_CONFIG.locales?.[browserLang]) return browserLang;
    return BASE_CONFIG.settings?.defaultLang || 'fr';
  }

  function getNested(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function locale() {
    return config.locales?.[state.lang] || config.locales?.fr;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  // --- Theme & Accent ---
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const metaTheme = $('#theme-color-meta');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#171513' : '#f8f5f0');
    }
  }

  function applyAccent(accent) {
    state.accent = accent;
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem(STORAGE_KEYS.accent, accent);
    $$('#accent-swatches .swatch').forEach((btn) => {
      const match = btn.dataset.accent === accent;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-checked', String(match));
    });
  }

  // --- Full Page Render ---
  function renderAll() {
    const t = locale();
    const p = config.profile;

    // Document lang & SEO metadata
    document.documentElement.setAttribute('lang', state.lang);
    document.title = (t.metaTitle || '{name}').replace('{name}', p.name);
    const metaDesc = $('meta[name="description"]');
    if (metaDesc && t.metaDescription) metaDesc.setAttribute('content', t.metaDescription);
    const skipLink = $('#skip-link');
    if (skipLink && t.skipLink) skipLink.textContent = t.skipLink;

    // Brand / Profile identity
    const monogram = p.monogram || p.name.trim().charAt(0).toUpperCase() || 'P';
    $('#brand-mark').textContent = monogram;
    $('#brand-name').textContent = p.name;
    $('#hero-location').textContent = p.location;
    $('#hero-role-caption').textContent = t.hero.roleCaption;
    const portrait = $('#hero-portrait');
    if (portrait) {
      portrait.src = p.portrait;
      portrait.alt = p.name;
    }

    // Active language button state
    $$('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Generic data-i18n bindings
    $$('[data-i18n]').forEach((el) => {
      const val = getNested(t, el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });

    // Hero
    $('#hero-availability').textContent = t.hero.availability;
    $('#hero-title').innerHTML = t.hero.titleHtml;
    $('#hero-subtitle').textContent = t.hero.subtitle;

    const metricsEl = $('#hero-metrics');
    metricsEl.innerHTML = (t.hero.metrics || [])
      .map(
        (m) => `
        <div class="metric-item">
          <dt>${escapeHtml(m.label)}</dt>
          <dd>${escapeHtml(m.value)}</dd>
        </div>`
      )
      .join('');

    // Projects & filters
    renderFilters();
    renderProjects();

    // About & capabilities
    $('#about-statement').textContent = t.about.statement;
    $('#about-body').textContent = t.about.body;
    $('#capabilities-list').innerHTML = (t.about.capabilities || [])
      .map(
        (cap) => `
        <div class="capability-row">
          <h3 class="capability-title">${escapeHtml(cap.title)}</h3>
          <p class="capability-items">${escapeHtml(cap.items)}</p>
        </div>`
      )
      .join('');

    // Experience timeline
    $('#experience-list').innerHTML = (t.experience.items || [])
      .map(
        (item) => `
        <article class="timeline-item reveal">
          <div class="timeline-period mono">${escapeHtml(item.period)}</div>
          <div>
            <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
            <p class="timeline-org">${escapeHtml(item.org)}</p>
            <p class="timeline-desc">${escapeHtml(item.description)}</p>
          </div>
        </article>`
      )
      .join('');

    // Recommendations
    $('#recommendations-grid').innerHTML = (t.recommendations.items || [])
      .map(
        (rec) => `
        <blockquote class="quote-card reveal">
          <span class="quote-mark" aria-hidden="true">“</span>
          <p class="quote-text">${escapeHtml(rec.quote)}</p>
          <footer class="quote-author">
            <p class="quote-name">${escapeHtml(rec.name)}</p>
            <p class="quote-role">${escapeHtml(rec.role)}</p>
          </footer>
        </blockquote>`
      )
      .join('');

    // Contact
    const emailLink = $('#contact-email-link');
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;

    $('#social-links').innerHTML = (p.socials || [])
      .filter((s) => s.url)
      .map(
        (s) => `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-link">
          <span>${escapeHtml(s.label)}</span>
          <span aria-hidden="true">↗</span>
        </a>`
      )
      .join('');

    // Footer
    const year = new Date().getFullYear();
    const credit = p.footerCredit ? ` · ${p.footerCredit}` : '';
    $('#footer-copy').textContent = `© ${year} ${p.name}${credit}`;

    // Re-sync modal if open
    if (state.activeProjectIndex >= 0 && $('#project-modal').classList.contains('is-open')) {
      populateModal(state.activeProjectIndex);
    }

    // Re-observe newly injected reveal elements
    observeReveals();
  }

  function renderFilters() {
    const t = locale();
    const categories = ['all', ...new Set((config.projects || []).map((p) => p.category))];
    const filterBar = $('#project-filters');
    filterBar.innerHTML = categories
      .map((cat) => {
        const label = cat === 'all' ? t.projects.allFilter : t.projects.categories?.[cat] || cat;
        const active = state.activeFilter === cat;
        return `
          <button
            type="button"
            class="filter-btn ${active ? 'is-active' : ''}"
            data-filter="${escapeHtml(cat)}"
            role="tab"
            aria-selected="${active}"
          >${escapeHtml(label)}</button>`;
      })
      .join('');

    $$('.filter-btn', filterBar).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const t = locale();
    const grid = $('#projects-grid');
    const items = (config.projects || []).map((proj, idx) => ({ proj, idx }));
    const filtered = state.activeFilter === 'all'
      ? items
      : items.filter(({ proj }) => proj.category === state.activeFilter);

    grid.innerHTML = filtered
      .map(({ proj, idx }) => {
        const title = proj.title?.[state.lang] || proj.title?.fr || '';
        const summary = proj.summary?.[state.lang] || proj.summary?.fr || '';
        const catLabel = t.projects.categories?.[proj.category] || proj.category;
        const tags = (proj.tags || [])
          .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
          .join('');

        return `
          <article class="project-card reveal is-visible" data-project-index="${idx}" tabindex="0" role="button" aria-label="${escapeHtml(title)} — ${escapeHtml(t.projects.openCaseStudy)}">
            <div class="project-thumb">
              <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(title)}" loading="lazy" width="1152" height="864" />
            </div>
            <div class="project-meta">
              <div class="project-meta-left">
                <span class="mono project-index">${escapeHtml(proj.index)}</span>
                <span>·</span>
                <span>${escapeHtml(catLabel)}</span>
              </div>
              <span class="mono">${escapeHtml(proj.year)}</span>
            </div>
            <h3 class="project-title">
              <span>${escapeHtml(title)}</span>
              <span class="project-arrow" aria-hidden="true">↗</span>
            </h3>
            <p class="project-summary">${escapeHtml(summary)}</p>
            <div class="project-tags">${tags}</div>
          </article>`;
      })
      .join('');

    $$('.project-card', grid).forEach((card) => {
      const open = () => openModal(Number(card.dataset.projectIndex));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // --- Project Case-Study Modal ---
  function openModal(index) {
    state.activeProjectIndex = index;
    populateModal(index);
    const modal = $('#project-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    $('#modal-close').focus();
  }

  function closeModal() {
    const modal = $('#project-modal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    state.activeProjectIndex = -1;
  }

  function populateModal(index) {
    const t = locale();
    const proj = config.projects[index];
    if (!proj) return;

    const title = proj.title?.[state.lang] || proj.title?.fr || '';
    const img = $('#modal-image');
    img.src = proj.image;
    img.alt = title;

    $('#modal-index').textContent = proj.index;
    $('#modal-category').textContent = t.projects.categories?.[proj.category] || proj.category;
    $('#modal-year').textContent = proj.year;
    $('#modal-title').textContent = title;
    $('#modal-summary').textContent = proj.summary?.[state.lang] || '';

    $('#modal-facts').innerHTML = `
      <div>
        <dt>${escapeHtml(t.modal.role)}</dt>
        <dd>${escapeHtml(proj.role?.[state.lang] || proj.role?.fr || '')}</dd>
      </div>
      <div>
        <dt>${escapeHtml(t.modal.client)}</dt>
        <dd>${escapeHtml(proj.client?.[state.lang] || proj.client?.fr || '')}</dd>
      </div>
      <div>
        <dt>${escapeHtml(t.modal.year)}</dt>
        <dd class="mono">${escapeHtml(proj.year)}</dd>
      </div>`;

    $('#modal-story').innerHTML = `
      <div class="story-block">
        <h4>${escapeHtml(t.modal.challenge)}</h4>
        <p>${escapeHtml(proj.challenge?.[state.lang] || '')}</p>
      </div>
      <div class="story-block">
        <h4>${escapeHtml(t.modal.solution)}</h4>
        <p>${escapeHtml(proj.solution?.[state.lang] || '')}</p>
      </div>
      <div class="story-block" style="grid-column: 1 / -1;">
        <h4>${escapeHtml(t.modal.results)}</h4>
        <p>${escapeHtml(proj.results?.[state.lang] || '')}</p>
      </div>`;

    $('#modal-tags').innerHTML = (proj.tags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');

    const actions = [];
    if (proj.liveUrl) {
      actions.push(`
        <a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>${escapeHtml(t.projects.liveDemo)}</span>
          <span aria-hidden="true">↗</span>
        </a>`);
    }
    if (proj.githubUrl) {
      actions.push(`
        <a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          <span>${escapeHtml(t.projects.sourceCode)}</span>
          <span aria-hidden="true">↗</span>
        </a>`);
    }
    $('#modal-actions').innerHTML = actions.join('');

    // Scroll panel to top when switching projects
    const panel = $('.modal-panel');
    if (panel) panel.scrollTop = 0;
  }

  function stepModal(delta) {
    if (state.activeProjectIndex < 0) return;
    const total = config.projects.length;
    const next = (state.activeProjectIndex + delta + total) % total;
    state.activeProjectIndex = next;
    populateModal(next);
  }

  // --- Quick Template Customizer Drawer ---
  function openCustomizer() {
    $('#cust-name').value = config.profile.name;
    $('#cust-email').value = config.profile.email;
    $('#cust-location').value = config.profile.location;
    $('#cust-lang').value = config.settings.defaultLang;
    applyAccent(state.accent);

    const drawer = $('#customizer-drawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeCustomizer() {
    const drawer = $('#customizer-drawer');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function bindCustomizer() {
    const openers = ['#customize-open', '#about-customize-btn', '#footer-customize-btn'];
    openers.forEach((sel) => {
      const btn = $(sel);
      if (btn) btn.addEventListener('click', openCustomizer);
    });

    $('#customizer-close').addEventListener('click', closeCustomizer);
    $('#customizer-drawer').addEventListener('click', (e) => {
      if (e.target.id === 'customizer-drawer') closeCustomizer();
    });

    $('#cust-name').addEventListener('input', (e) => {
      const val = e.target.value.trim() || BASE_CONFIG.profile.name;
      config.profile.name = val;
      config.profile.monogram = val.charAt(0).toUpperCase();
      renderAll();
    });

    $('#cust-email').addEventListener('input', (e) => {
      config.profile.email = e.target.value.trim() || BASE_CONFIG.profile.email;
      renderAll();
    });

    $('#cust-location').addEventListener('input', (e) => {
      config.profile.location = e.target.value.trim() || BASE_CONFIG.profile.location;
      renderAll();
    });

    $('#cust-lang').addEventListener('change', (e) => {
      config.settings.defaultLang = e.target.value;
      state.lang = e.target.value;
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      renderAll();
    });

    $$('#accent-swatches .swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        const accent = btn.dataset.accent;
        config.settings.defaultAccent = accent;
        applyAccent(accent);
      });
    });

    $('#download-config-btn').addEventListener('click', () => {
      const fileContent = `/**\n * Portfolio Configuration — Generated via live customizer\n */\nwindow.PORTFOLIO_CONFIG = ${JSON.stringify(config, null, 2)};\n`;
      const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'config.js';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(locale().customizer.toastDownloaded);
    });

    $('#reset-config-btn').addEventListener('click', () => {
      config = JSON.parse(JSON.stringify(BASE_CONFIG));
      state.lang = BASE_CONFIG.settings.defaultLang;
      applyTheme(BASE_CONFIG.settings.defaultTheme);
      applyAccent(BASE_CONFIG.settings.defaultAccent);
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      $('#cust-name').value = config.profile.name;
      $('#cust-email').value = config.profile.email;
      $('#cust-location').value = config.profile.location;
      $('#cust-lang').value = config.settings.defaultLang;
      renderAll();
      showToast(locale().customizer.toastReset);
    });
  }

  // --- Contact Form (Formspree optional + mailto fallback) ---
  function bindContact() {
    $('#copy-email-btn').addEventListener('click', async () => {
      const email = config.profile.email;
      const t = locale();
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      const label = $('#copy-email-label');
      label.textContent = t.contact.copied;
      showToast(t.contact.toastCopied);
      setTimeout(() => { label.textContent = locale().contact.copy; }, 1800);
    });

    $('#contact-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = locale();
      const form = e.currentTarget;
      const status = $('#form-status');
      const name = $('#input-name').value.trim();
      const email = $('#input-email').value.trim();
      const subject = $('#input-subject').value.trim() || `Contact — ${config.profile.name}`;
      const message = $('#input-message').value.trim();

      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !validEmail || !message) {
        status.textContent = t.contact.form.errorRequired;
        return;
      }

      const endpoint = config.settings?.formspreeEndpoint;
      if (endpoint) {
        status.textContent = t.contact.form.sending;
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, subject, message }),
          });
          if (res.ok) {
            status.textContent = t.contact.form.success;
            form.reset();
          } else {
            status.textContent = t.contact.form.errorSend;
          }
        } catch {
          status.textContent = t.contact.form.errorSend;
        }
      } else {
        status.textContent = t.contact.form.fallbackMail;
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        const mailto = `mailto:${encodeURIComponent(config.profile.email)}?subject=${encodeURIComponent(subject)}&body=${body}`;
        window.location.href = mailto;
      }
    });
  }

  // --- Scroll Reveal & Sticky Header ---
  let revealObserver = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }
    $$('.reveal:not(.is-visible)').forEach((el) => revealObserver.observe(el));
  }

  function bindScrollSpy() {
    const header = $('#site-header');
    const navLinks = $$('.site-nav .nav-link');
    const sections = navLinks
      .map((link) => $(link.getAttribute('href')))
      .filter(Boolean);

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
      const pos = window.scrollY + 140;
      let currentId = '';
      for (const sec of sections) {
        if (sec.offsetTop <= pos) currentId = `#${sec.id}`;
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === currentId);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Global UI Events ---
  function bindEvents() {
    // Language switchers
    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEYS.lang, state.lang);
        renderAll();
      });
    });

    // Theme toggle
    $('#theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Mobile drawer
    const mobileBtn = $('#mobile-menu-btn');
    const mobileDrawer = $('#mobile-drawer');
    const closeMobileMenu = () => {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    };
    mobileBtn.addEventListener('click', () => {
      const open = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!open));
      mobileDrawer.classList.toggle('is-open', !open);
      mobileDrawer.setAttribute('aria-hidden', String(open));
    });
    $$('.mobile-nav-link').forEach((link) => link.addEventListener('click', closeMobileMenu));

    // Modal controls
    $('#modal-close').addEventListener('click', closeModal);
    $('#project-modal').addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeModal();
    });
    $('#modal-prev').addEventListener('click', () => stepModal(-1));
    $('#modal-next').addEventListener('click', () => stepModal(1));

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#project-modal').classList.contains('is-open')) closeModal();
        if ($('#customizer-drawer').classList.contains('is-open')) closeCustomizer();
        closeMobileMenu();
      } else if ($('#project-modal').classList.contains('is-open')) {
        if (e.key === 'ArrowRight') stepModal(1);
        if (e.key === 'ArrowLeft') stepModal(-1);
      }
    });

    bindContact();
    bindCustomizer();
    bindScrollSpy();
  }

  // --- Boot ---
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    applyAccent(state.accent);
    renderAll();
    bindEvents();
  });
})();

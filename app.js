/* ==========================================================
   Artabin Blog Prototype — Interactive Behaviors (v2)
   Reads shared MARKET_TICKERS & ARTICLES from data.js
   ========================================================== */

let activeFilter = 'all';
let searchQuery = '';

/* Render Ticker */
function renderTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track || typeof MARKET_TICKERS === 'undefined') return;
  const itemsHtml = MARKET_TICKERS.map(
    (t) => `
      <span class="ticker-item">
        <strong>${t.name}</strong>
        <span class="ticker-price">${t.price}</span>
        <span class="${t.up ? 'ticker-up' : 'ticker-down'}">${t.delta}</span>
      </span>
    `
  ).join('');
  track.innerHTML = itemsHtml + itemsHtml;
}

/* Render Blog Articles */
function renderArticles() {
  const grid = document.getElementById('articlesGrid');
  const emptyState = document.getElementById('emptyState');
  if (!grid || !emptyState || typeof ARTICLES === 'undefined') return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = ARTICLES.filter((art) => {
    const matchesCategory = activeFilter === 'all' || art.category === activeFilter;
    const matchesSearch =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const isEn = (window.ArtabinI18n && window.ArtabinI18n.getLang() === 'en') || document.documentElement.lang === 'en';
  grid.innerHTML = filtered
    .map((art) => {
      const targetUrl = art.href ? art.href : `article.html?id=${art.id}`;
      const cat = isEn && art.categoryLabel_en ? art.categoryLabel_en : art.categoryLabel;
      const date = isEn && art.date_en ? art.date_en : art.date;
      const readTime = isEn && art.readTime_en ? art.readTime_en : art.readTime;
      const title = isEn && art.title_en ? art.title_en : art.title;
      const excerpt = isEn && art.excerpt_en ? art.excerpt_en : art.excerpt;
      const author = isEn && art.author_en ? art.author_en : art.author;
      const cta = isEn ? 'Read Article →' : 'مطالعه مقاله ←';
      return `
        <a href="${targetUrl}" class="article-card" aria-label="${title}">
          <div class="article-card__visual has-image ${art.visual}">
            <img src="${art.image}" alt="${title}" loading="lazy" />
            <div class="vis-overlay" aria-hidden="true"></div>
            <span class="vis-tag">${cat}</span>
            <span class="vis-code" aria-hidden="true">${art.code}</span>
          </div>
          <div class="article-card__content">
            <div class="article-card__meta">
              <span>${date}</span>
              <span>•</span>
              <span>${readTime}</span>
            </div>
            <h3 class="article-card__title">${title}</h3>
            <p class="article-card__excerpt">${excerpt}</p>
            <div class="article-card__footer">
              <span class="article-author">${author}</span>
              <span class="article-cta">${cta}</span>
            </div>
          </div>
        </a>
      `;
    })
    .join('');
}

/* Filter Controls */
function setFilter(category) {
  activeFilter = category;
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    const active = chip.dataset.filter === category;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-selected', String(active));
  });
  renderArticles();
}

/* Toast Notification */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

/* Initialize */
document.addEventListener('DOMContentLoaded', () => {
  renderTicker();
  renderArticles();
  if (window.ArtabinI18n && window.ArtabinI18n.onChange) {
    window.ArtabinI18n.onChange(() => renderArticles());
  }

  // Header scroll shadow
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 18);
  });

  // Hero spotlight click -> dedicated single article page
  const spotlight = document.querySelector('.hero-spotlight');
  if (spotlight) {
    const go = () => {
      window.location.href = `article.html?id=${spotlight.dataset.articleId || 'price-is-not-everything'}`;
    };
    spotlight.addEventListener('click', go);
    spotlight.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  }

  // Filter chips
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => setFilter(chip.dataset.filter));
  });

  // Quick filter links
  document.querySelectorAll('[data-quick-filter]').forEach((link) => {
    link.addEventListener('click', () => setFilter(link.dataset.quickFilter));
  });

  // Search
  const searchInput = document.getElementById('blogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderArticles();
    });
  }

  // Reset filters
  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      setFilter('all');
    });
  }

  // Magazine subscription form
  const magazineForm = document.getElementById('magazineForm');
  const magazineFeedback = document.getElementById('magazineFeedback');
  if (magazineForm) {
    magazineForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('magazineEmail').value.trim();
      if (!email) return;
      const en = (window.ArtabinI18n && window.ArtabinI18n.getLang() === 'en') || document.documentElement.lang === 'en';
      magazineFeedback.textContent = en
        ? `Subscribed! Monthly issues will be sent to ${email}.`
        : `ایمیل ${email} برای دریافت شماره‌های ماهانه مجله آرتابین ثبت شد.`;
      magazineForm.reset();
      showToast(en ? 'Subscribed to Artabin Magazine.' : 'عضویت شما در مجله آرتابین ثبت شد.');
    });
  }

  // Newsletter form
  const weeklyForm = document.getElementById('weeklyForm');
  const weeklyFeedback = document.getElementById('weeklyFeedback');
  if (weeklyForm) {
    weeklyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('weeklyEmail').value.trim();
      if (!email) return;
      weeklyFeedback.textContent = `ایمیل ${email} در آرتابین تاک ثبت شد.`;
      weeklyForm.reset();
      showToast('عضویت شما در آرتابین تاک با موفقیت ثبت شد.');
    });
  }

  // Players interactive selection
  document.querySelectorAll('.player-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.player-card').forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
    });
  });

  // Login CTA demo feedback
  document.getElementById('openLoginDemo')?.addEventListener('click', () => {
    showToast('صفحه ورود به بازارگاه آرتابین در مرحله بعدی اضافه می‌شود.');
  });

  // Mobile Drawer
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const closeDrawer = () => {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBtn.setAttribute('aria-expanded', 'false');
  };
  mobileBtn?.addEventListener('click', () => {
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBtn.setAttribute('aria-expanded', 'true');
  });
  document.getElementById('mobileDrawerClose')?.addEventListener('click', closeDrawer);
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeDrawer();
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));

  // Multi-Slide RFQ -> Delivery Hero Slider
  const sliderEl = document.getElementById('dealSlider');
  if (sliderEl) {
    const slides = Array.from(sliderEl.querySelectorAll('.deal-slide'));
    const tabs = Array.from(document.querySelectorAll('.stage-tab'));
    const dotsWrap = document.getElementById('sliderDots');
    let current = 0;
    let autoTimer = null;

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map((_, idx) => `<button type="button" class="slider-dot ${idx === 0 ? 'is-active' : ''}" aria-label="اسلاید ${idx + 1}" data-idx="${idx}"></button>`)
        .join('');
    }
    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.slider-dot')) : [];

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
      tabs.forEach((t, i) => {
        const active = i === current;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(() => goTo(current + 1), 5500);
    }

    function stopAuto() {
      if (autoTimer) clearInterval(autoTimer);
    }

    document.getElementById('sliderPrev')?.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    document.getElementById('sliderNext')?.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    tabs.forEach((t, i) => t.addEventListener('click', () => { goTo(i); startAuto(); }));
    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); startAuto(); }));
    sliderEl.addEventListener('mouseenter', stopAuto);
    sliderEl.addEventListener('mouseleave', startAuto);

    startAuto();
  }
});

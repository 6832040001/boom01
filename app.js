(() => {
  const STORAGE_KEYS = {
    BOOKMARKS: "bb_doujin_bookmarks",
    HISTORY: "bb_doujin_history",
    THEME: "bb_doujin_theme",
    FONT_SIZE: "bb_doujin_novel_font"
  };

  const state = {
    navFilter: "all", // all | Manhwa | Novel | Doujin | bookmark
    typeTab: "all",   // all | Manhwa | Novel | Doujin
    genre: null,
    search: "",
    heroIndex: 0,
    bookmarks: JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || "[]"),
    history: JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || "[]"),
    novelFontSize: Number(localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || 18),
    activeSeries: null,
    activeChapter: 1
  };

  const featuredSeries = SERIES_DATA.filter((s) => s.featured);
  let heroTimer = null;

  // DOM Elements
  const el = {
    html: document.documentElement,
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.getElementById("themeLabel"),
    searchInput: document.getElementById("searchInput"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    heroBackdrop: document.getElementById("heroBackdrop"),
    heroContent: document.getElementById("heroContent"),
    heroDots: document.getElementById("heroDots"),
    heroPrev: document.getElementById("heroPrev"),
    heroNext: document.getElementById("heroNext"),
    heroSection: document.getElementById("heroSection"),
    genreList: document.getElementById("genreList"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    sectionTitle: document.getElementById("sectionTitle"),
    resultCount: document.getElementById("resultCount"),
    cardsGrid: document.getElementById("cardsGrid"),
    emptyState: document.getElementById("emptyState"),
    bookmarkCount: document.getElementById("bookmarkCount"),
    historySection: document.getElementById("historySection"),
    historyList: document.getElementById("historyList"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),
    detailModal: document.getElementById("detailModal"),
    detailBody: document.getElementById("detailBody"),
    closeDetailModal: document.getElementById("closeDetailModal"),
    readerModal: document.getElementById("readerModal"),
    closeReaderModal: document.getElementById("closeReaderModal"),
    readerTitle: document.getElementById("readerTitle"),
    readerChapterLabel: document.getElementById("readerChapterLabel"),
    readerContent: document.getElementById("readerContent"),
    novelFontControls: document.getElementById("novelFontControls"),
    fontDecrease: document.getElementById("fontDecrease"),
    fontIncrease: document.getElementById("fontIncrease"),
    fontSizeDisplay: document.getElementById("fontSizeDisplay"),
    prevChapterBtn: document.getElementById("prevChapterBtn"),
    nextChapterBtn: document.getElementById("nextChapterBtn"),
    logoBtn: document.getElementById("logoBtn")
  };

  // Theme Initialization
  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
    applyTheme(savedTheme);
  }

  function applyTheme(mode) {
    const isDark = mode === "dark";
    el.html.classList.toggle("dark", isDark);
    el.themeToggle.setAttribute("aria-checked", String(isDark));
    el.themeLabel.textContent = isDark ? "DARK?" : "LIGHT";
    localStorage.setItem(STORAGE_KEYS.THEME, mode);
  }

  // Hero Carousel
  function renderHero() {
    const item = featuredSeries[state.heroIndex];
    if (!item) return;

    el.heroBackdrop.style.backgroundImage = `url("${item.backdrop}")`;

    const allCats = [...item.genres, ...(item.extraTags || [])].join(", ");
    el.heroContent.innerHTML = `
      <h1 class="hero-title">${item.title}</h1>
      <div class="hero-meta">
        <span class="hero-score">${item.rating}</span>
        <span>ประเภท: <strong>${item.type}</strong></span>
        <span>•</span>
        <span>หมวดหมู่: <strong>${allCats}</strong></span>
      </div>
      <p class="hero-synopsis">${item.synopsis}</p>
      <button type="button" class="btn-primary-red" id="heroReadBtn">
        อ่านตอนล่าสุด (ตอนที่ ${item.latestChapter}) &#8250;
      </button>
    `;

    document.getElementById("heroReadBtn").addEventListener("click", () => {
      openReader(item, item.latestChapter);
    });

    el.heroDots.innerHTML = featuredSeries
      .map(
        (_, idx) =>
          `<button type="button" class="hero-dot ${idx === state.heroIndex ? "active" : ""}" data-slide="${idx}" aria-label="สไลด์ที่ ${idx + 1}"></button>`
      )
      .join("");

    el.heroDots.querySelectorAll(".hero-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.heroIndex = Number(dot.dataset.slide);
        renderHero();
        restartHeroTimer();
      });
    });
  }

  function nextHero() {
    state.heroIndex = (state.heroIndex + 1) % featuredSeries.length;
    renderHero();
  }

  function prevHero() {
    state.heroIndex = (state.heroIndex - 1 + featuredSeries.length) % featuredSeries.length;
    renderHero();
  }

  function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(nextHero, 6000);
  }

  // Genre Bar
  function renderGenres() {
    el.genreList.innerHTML = GENRES.map(
      (g) =>
        `<button type="button" class="genre-pill ${state.genre === g ? "active" : ""}" data-genre="${g}">${g}</button>`
    ).join("");

    el.genreList.querySelectorAll(".genre-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.genre;
        state.genre = state.genre === selected ? null : selected;
        renderGenres();
        renderCatalog();
      });
    });
  }

  // Catalog Filtering & Rendering
  function getFilteredSeries() {
    const query = state.search.trim().toLowerCase();
    return SERIES_DATA.filter((item) => {
      if (state.navFilter === "bookmark" && !state.bookmarks.includes(item.id)) {
        return false;
      }
      if (
        state.navFilter !== "all" &&
        state.navFilter !== "bookmark" &&
        item.type !== state.navFilter
      ) {
        return false;
      }
      if (state.typeTab !== "all" && item.type !== state.typeTab) {
        return false;
      }
      if (state.genre && !item.genres.includes(state.genre)) {
        return false;
      }
      if (query) {
        const haystack = [
          item.title,
          item.shortLabel,
          item.type,
          ...item.genres,
          ...(item.extraTags || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function renderCatalog() {
    const items = getFilteredSeries();

    if (state.navFilter === "bookmark") {
      el.sectionTitle.textContent = "รายการ Bookmark ของคุณ";
    } else if (state.genre) {
      el.sectionTitle.textContent = `หมวดหมู่: ${state.genre}`;
    } else if (state.search.trim()) {
      el.sectionTitle.textContent = `ผลการค้นหา "${state.search.trim()}"`;
    } else {
      el.sectionTitle.textContent = "เรื่องยอดนิยม";
    }

    el.resultCount.textContent = `(${items.length} เรื่อง)`;

    if (items.length === 0) {
      el.cardsGrid.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }

    el.emptyState.classList.add("hidden");
    el.cardsGrid.innerHTML = items
      .map((item) => {
        const typeClass = item.type.toLowerCase();
        return `
          <article class="series-card" data-id="${item.id}" tabindex="0" role="button" aria-label="${item.title}">
            <div class="card-cover-wrap">
              <img class="card-cover-img" src="${item.cover}" alt="${item.title}" loading="lazy" />
              <span class="badge-type ${typeClass}">${item.type.toUpperCase()}</span>
              ${item.isColor ? '<span class="badge-color">&bull; COLOR</span>' : ""}
            </div>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-chapter">ตอนที่ ${item.latestChapter}</div>
            <div class="card-rating">
              <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>${item.rating}</span>
            </div>
          </article>
        `;
      })
      .join("");

    el.cardsGrid.querySelectorAll(".series-card").forEach((card) => {
      const open = () => {
        const series = SERIES_DATA.find((s) => s.id === card.dataset.id);
        if (series) openDetailModal(series);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Bookmarks
  function updateBookmarkBadges() {
    const count = state.bookmarks.length;
    el.bookmarkCount.textContent = count;
    document.querySelectorAll(".mobile-bm-count").forEach((node) => {
      node.textContent = count;
    });
  }

  function toggleBookmark(seriesId) {
    const idx = state.bookmarks.indexOf(seriesId);
    if (idx === -1) {
      state.bookmarks.push(seriesId);
    } else {
      state.bookmarks.splice(idx, 1);
    }
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(state.bookmarks));
    updateBookmarkBadges();
    if (state.navFilter === "bookmark") {
      renderCatalog();
    }
  }

  // History
  function saveHistory(seriesId, chapter) {
    state.history = state.history.filter((h) => h.id !== seriesId);
    state.history.unshift({ id: seriesId, chapter, updatedAt: Date.now() });
    state.history = state.history.slice(0, 8);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
    renderHistory();
  }

  function renderHistory() {
    if (state.history.length === 0) {
      el.historySection.classList.add("hidden");
      return;
    }

    el.historySection.classList.remove("hidden");
    el.historyList.innerHTML = state.history
      .map((entry) => {
        const s = SERIES_DATA.find((item) => item.id === entry.id);
        if (!s) return "";
        return `
          <div class="history-item" data-id="${s.id}" data-chapter="${entry.chapter}">
            <img class="history-thumb" src="${s.cover}" alt="${s.title}" />
            <div class="history-info">
              <h4>${s.title}</h4>
              <p>อ่านล่าสุด: ตอนที่ ${entry.chapter}</p>
            </div>
          </div>
        `;
      })
      .join("");

    el.historyList.querySelectorAll(".history-item").forEach((node) => {
      node.addEventListener("click", () => {
        const s = SERIES_DATA.find((item) => item.id === node.dataset.id);
        if (s) openReader(s, Number(node.dataset.chapter));
      });
    });
  }

  // Detail Modal
  function openDetailModal(series) {
    const isSaved = state.bookmarks.includes(series.id);
    const chapters = [];
    const startCh = Math.max(1, series.latestChapter - 11);
    for (let ch = series.latestChapter; ch >= startCh; ch--) {
      chapters.push(ch);
    }

    el.detailBody.innerHTML = `
      <div class="detail-top">
        <img class="detail-cover" src="${series.cover}" alt="${series.title}" />
        <div class="detail-info">
          <h2 id="modalTitle">${series.title}</h2>
          <div class="detail-tags">
            <span class="detail-tag">${series.type}</span>
            <span class="detail-tag">&#9733; ${series.rating}</span>
            ${series.genres.map((g) => `<span class="detail-tag">${g}</span>`).join("")}
          </div>
          <p class="detail-synopsis">${series.synopsis}</p>
          <div class="detail-actions">
            <button type="button" class="btn-primary-red" id="modalReadLatest">
              อ่านตอนล่าสุด (ตอนที่ ${series.latestChapter})
            </button>
            <button type="button" class="btn-bookmark ${isSaved ? "saved" : ""}" id="modalBookmarkBtn">
              ${isSaved ? "&#10084; บันทึกใน Bookmark แล้ว" : "&#9825; เพิ่มลง Bookmark"}
            </button>
          </div>
        </div>
      </div>
      <h3 class="chapter-list-title">รายการตอนล่าสุด</h3>
      <div class="chapter-grid">
        ${chapters
          .map(
            (ch) =>
              `<button type="button" class="chapter-btn" data-ch="${ch}">ตอนที่ ${ch}</button>`
          )
          .join("")}
      </div>
    `;

    el.detailModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    document.getElementById("modalReadLatest").addEventListener("click", () => {
      closeDetail();
      openReader(series, series.latestChapter);
    });

    const bmBtn = document.getElementById("modalBookmarkBtn");
    bmBtn.addEventListener("click", () => {
      toggleBookmark(series.id);
      const nowSaved = state.bookmarks.includes(series.id);
      bmBtn.classList.toggle("saved", nowSaved);
      bmBtn.innerHTML = nowSaved ? "&#10084; บันทึกใน Bookmark แล้ว" : "&#9825; เพิ่มลง Bookmark";
    });

    el.detailBody.querySelectorAll(".chapter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDetail();
        openReader(series, Number(btn.dataset.ch));
      });
    });
  }

  function closeDetail() {
    el.detailModal.classList.add("hidden");
    if (el.readerModal.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }

  // Reader Modal
  function openReader(series, chapter) {
    state.activeSeries = series;
    state.activeChapter = chapter;
    saveHistory(series.id, chapter);

    el.readerTitle.textContent = series.title;
    el.readerChapterLabel.textContent = `ตอนที่ ${chapter} / ${series.latestChapter}`;
    el.prevChapterBtn.disabled = chapter <= 1;
    el.nextChapterBtn.disabled = chapter >= series.latestChapter;

    if (series.type === "Novel") {
      el.novelFontControls.classList.remove("hidden");
      el.fontSizeDisplay.textContent = `${state.novelFontSize}px`;
      el.readerContent.innerHTML = `
        <div class="novel-reader-body" id="novelBody" style="font-size: ${state.novelFontSize}px;">
          <h2 style="margin-bottom: 18px;">ตอนที่ ${chapter}: จุดเปลี่ยนแห่งโชคชะตา</h2>
          <p>สายลมยามค่ำคืนพัดผ่านยอดเขาสูง เสียงใบไม้เสียดสีกันเบาๆ ราวกับกำลังกระซิบบอกเล่าเรื่องราวที่กำลังจะเกิดขึ้นในอีกไม่ช้า</p>
          <p>ตัวเอกยืนนิ่งอยู่ริมหน้าผา สายตาจับจ้องไปยังแสงไฟริบหรี่เบื้องล่าง ความทรงจำจากอดีตและพลังที่เพิ่งตื่นขึ้นภายในร่างกายกำลังหลอมรวมเป็นหนึ่งเดียวกัน</p>
          <p>"คราวนี้... ข้าจะไม่ยอมให้ประวัติศาสตร์ซ้ำรอยอีกต่อไป" เสียงแผ่วเบาแต่หนักแน่นดังขึ้นท่ามกลางความเงียบงัน</p>
          <p>ระบบหน้าต่างข้อความสีฟ้าใสปรากฏขึ้นตรงหน้า พร้อมตัวเลขค่าสถานะที่เพิ่มขึ้นอย่างรวดเร็ว นี่คือจุดเริ่มต้นของการเดินทางบทใหม่ใน ${series.title}</p>
        </div>
      `;
    } else {
      el.novelFontControls.classList.add("hidden");
      const [c1, c2, accent] = series.palette;
      const panels = [1, 2, 3, 4]
        .map(
          (p) => `
          <div class="webtoon-panel">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 420" style="display:block;width:100%;">
              <defs>
                <linearGradient id="p${p}" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="${c1}" />
                  <stop offset="100%" stop-color="${c2}" />
                </linearGradient>
              </defs>
              <rect width="680" height="420" fill="url(#p${p})" />
              <circle cx="${140 * p}" cy="180" r="110" fill="${accent}" fill-opacity="0.18" />
              <text x="340" y="195" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="800" font-family="'Noto Sans Thai', sans-serif">
                ${series.shortLabel} — ตอนที่ ${chapter}
              </text>
              <text x="340" y="235" text-anchor="middle" fill="${accent}" font-size="16" font-weight="600" font-family="'Noto Sans Thai', sans-serif">
                หน้า ${p} / 4 (โหมดอ่านแนวตั้ง)
              </text>
            </svg>
          </div>
        `
        )
        .join("");

      el.readerContent.innerHTML = `<div class="webtoon-pages">${panels}</div>`;
    }

    el.readerContent.scrollTop = 0;
    el.readerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeReader() {
    el.readerModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  // Navigation & Filter Controls
  function setNavFilter(value) {
    state.navFilter = value;
    document.querySelectorAll(".nav-link[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === value);
    });
    el.mobileNav.classList.remove("open");
    renderCatalog();
  }

  function resetAllFilters() {
    state.navFilter = "all";
    state.typeTab = "all";
    state.genre = null;
    state.search = "";
    el.searchInput.value = "";
    document.querySelectorAll(".nav-link[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === "all");
    });
    document.querySelectorAll(".type-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.type === "all");
    });
    renderGenres();
    renderCatalog();
  }

  // Event Listeners
  function bindEvents() {
    el.themeToggle.addEventListener("click", () => {
      const next = el.html.classList.contains("dark") ? "light" : "dark";
      applyTheme(next);
    });

    el.mobileMenuBtn.addEventListener("click", () => {
      el.mobileNav.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => setNavFilter(btn.dataset.nav));
    });

    el.logoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll(".type-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.typeTab = tab.dataset.type;
        document.querySelectorAll(".type-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderCatalog();
      });
    });

    el.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });

    el.resetFiltersBtn.addEventListener("click", resetAllFilters);
    el.emptyResetBtn.addEventListener("click", resetAllFilters);

    el.heroNext.addEventListener("click", () => {
      nextHero();
      restartHeroTimer();
    });
    el.heroPrev.addEventListener("click", () => {
      prevHero();
      restartHeroTimer();
    });

    el.heroSection.addEventListener("mouseenter", () => clearInterval(heroTimer));
    el.heroSection.addEventListener("mouseleave", restartHeroTimer);

    el.clearHistoryBtn.addEventListener("click", () => {
      state.history = [];
      localStorage.removeItem(STORAGE_KEYS.HISTORY);
      renderHistory();
    });

    el.closeDetailModal.addEventListener("click", closeDetail);
    el.detailModal.addEventListener("click", (e) => {
      if (e.target === el.detailModal) closeDetail();
    });

    el.closeReaderModal.addEventListener("click", closeReader);
    el.readerModal.addEventListener("click", (e) => {
      if (e.target === el.readerModal) closeReader();
    });

    el.prevChapterBtn.addEventListener("click", () => {
      if (state.activeSeries && state.activeChapter > 1) {
        openReader(state.activeSeries, state.activeChapter - 1);
      }
    });

    el.nextChapterBtn.addEventListener("click", () => {
      if (state.activeSeries && state.activeChapter < state.activeSeries.latestChapter) {
        openReader(state.activeSeries, state.activeChapter + 1);
      }
    });

    el.fontDecrease.addEventListener("click", () => {
      state.novelFontSize = Math.max(14, state.novelFontSize - 2);
      localStorage.setItem(STORAGE_KEYS.FONT_SIZE, state.novelFontSize);
      el.fontSizeDisplay.textContent = `${state.novelFontSize}px`;
      const body = document.getElementById("novelBody");
      if (body) body.style.fontSize = `${state.novelFontSize}px`;
    });

    el.fontIncrease.addEventListener("click", () => {
      state.novelFontSize = Math.min(28, state.novelFontSize + 2);
      localStorage.setItem(STORAGE_KEYS.FONT_SIZE, state.novelFontSize);
      el.fontSizeDisplay.textContent = `${state.novelFontSize}px`;
      const body = document.getElementById("novelBody");
      if (body) body.style.fontSize = `${state.novelFontSize}px`;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.readerModal.classList.contains("hidden")) closeReader();
        else if (!el.detailModal.classList.contains("hidden")) closeDetail();
      }
    });
  }

  // Init
  initTheme();
  renderHero();
  restartHeroTimer();
  renderGenres();
  updateBookmarkBadges();
  renderCatalog();
  renderHistory();
  bindEvents();
})();

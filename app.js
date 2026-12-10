(function () {
  const STORAGE_KEY = "cardrank_us_state_v2";
  const DATA = window.CARDRANK_DATA;

  // --- State ---
  function loadState() {
    const defaultSelected = DATA.cards.filter(c => c.defaultSelected).map(c => c.id);
    const defaultValuations = {};
    Object.entries(DATA.currencies).forEach(([k, v]) => {
      defaultValuations[k] = v.defaultCpp;
    });

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          selectedCardIds: defaultSelected,
          customCards: [],
          valuations: defaultValuations,
          activeCategory: "dining",
          activeSubCategory: "dining",
          foreignSpend: false,
          spendAmount: 100,
          compactCats: false,
          usedCredits: {},
          creditsFilter: "all",
          usdCny: 6.70
        };
      }
      const parsed = JSON.parse(raw);
      return {
        selectedCardIds: Array.isArray(parsed.selectedCardIds) ? parsed.selectedCardIds : defaultSelected,
        customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
        valuations: { ...defaultValuations, ...(parsed.valuations || {}) },
        activeCategory: parsed.activeCategory || "dining",
        activeSubCategory: parsed.activeSubCategory || parsed.activeCategory || "dining",
        foreignSpend: Boolean(parsed.foreignSpend),
        spendAmount: Number(parsed.spendAmount) > 0 ? Number(parsed.spendAmount) : 100,
        compactCats: Boolean(parsed.compactCats),
        usedCredits: (parsed.usedCredits && typeof parsed.usedCredits === "object") ? parsed.usedCredits : {},
        creditsFilter: parsed.creditsFilter || "all",
        usdCny: Number(parsed.usdCny) > 0 ? Number(parsed.usdCny) : 6.70
      };
    } catch {
      return {
        selectedCardIds: defaultSelected,
        customCards: [],
        valuations: defaultValuations,
        activeCategory: "dining",
        activeSubCategory: "dining",
        foreignSpend: false,
        spendAmount: 100,
        compactCats: false,
        usedCredits: {},
        creditsFilter: "all",
        usdCny: 6.70
      };
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function getAllCards() {
    return [...DATA.cards, ...state.customCards];
  }

  function getCategoryRate(card, catId) {
    if (card.rates && card.rates[catId] != null) return card.rates[catId];
    // Fallback for hotel sub-brands to generic hotels, then everyday
    if (catId.startsWith("hotel_") && card.rates && card.rates.hotels != null) {
      return card.rates.hotels;
    }
    return (card.rates && card.rates.everyday != null) ? card.rates.everyday : 1;
  }

  function getCategoryNote(card, catId) {
    if (!card.notes) return "";
    if (card.notes[catId]) return card.notes[catId];
    if (catId.startsWith("hotel_") && card.notes.hotels) return card.notes.hotels;
    if (card.notes.everyday && getCategoryRate(card, catId) === (card.rates.everyday || 1)) {
      return card.notes.everyday;
    }
    return "";
  }

  function evaluateCard(card, catId) {
    const rate = getCategoryRate(card, catId);
    const cpp = state.valuations[card.currency] ?? DATA.currencies[card.currency]?.defaultCpp ?? 1.0;
    const grossPct = rate * cpp; // e.g., 4x * 1.7cpp = 6.8%
    const ftfPenalty = state.foreignSpend ? (card.ftf || 0) : 0;
    const netPct = grossPct - ftfPenalty;
    const dollarValue = (state.spendAmount * netPct) / 100;
    const earnedPoints = state.spendAmount * rate;
    return {
      card,
      rate,
      cpp,
      grossPct,
      ftfPenalty,
      netPct,
      dollarValue,
      earnedPoints,
      currencyShort: DATA.currencies[card.currency]?.short || "pts",
      note: getCategoryNote(card, catId)
    };
  }

  // --- DOM Refs ---
  const el = {
    walletCountSubtitle: document.getElementById("walletCountSubtitle"),
    appVersionBadge: document.getElementById("appVersionBadge"),
    fxToggle: document.getElementById("fxToggle"),
    refreshAppBtn: document.getElementById("refreshAppBtn"),
    toggleAllCatsBtn: document.getElementById("toggleAllCatsBtn"),
    categoryGrid: document.getElementById("categoryGrid"),
    subCategoryBar: document.getElementById("subCategoryBar"),
    activeCatIcon: document.getElementById("activeCatIcon"),
    activeCatTitle: document.getElementById("activeCatTitle"),
    activeCatDesc: document.getElementById("activeCatDesc"),
    spendAmountInput: document.getElementById("spendAmountInput"),
    heroWinnerContainer: document.getElementById("heroWinnerContainer"),
    runnerUpHead: document.getElementById("runnerUpHead"),
    fxHintText: document.getElementById("fxHintText"),
    rankedList: document.getElementById("rankedList"),
    walletSearchInput: document.getElementById("walletSearchInput"),
    walletList: document.getElementById("walletList"),
    creditsPeriodLabel: document.getElementById("creditsPeriodLabel"),
    creditsSummary: document.getElementById("creditsSummary"),
    creditsFilterBar: document.getElementById("creditsFilterBar"),
    creditsList: document.getElementById("creditsList"),
    valuationsList: document.getElementById("valuationsList"),
    usdCnyInput: document.getElementById("usdCnyInput"),
    resetValuationsBtn: document.getElementById("resetValuationsBtn"),
    exportConfigBtn: document.getElementById("exportConfigBtn"),
    importConfigBtn: document.getElementById("importConfigBtn"),
    resetAllBtn: document.getElementById("resetAllBtn"),
    openAddCardBtn: document.getElementById("openAddCardBtn"),
    addCardModal: document.getElementById("addCardModal"),
    closeAddCardBtn: document.getElementById("closeAddCardBtn"),
    addCardForm: document.getElementById("addCardForm"),
    newCardCurrency: document.getElementById("newCardCurrency"),
    newCardBonusCat: document.getElementById("newCardBonusCat"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2200);
  }

  // --- Renderers ---
  function renderHeader() {
    el.walletCountSubtitle.textContent = `已选 ${state.selectedCardIds.length} 张美卡 · 实时回报排序`;
    el.fxToggle.setAttribute("aria-pressed", state.foreignSpend ? "true" : "false");
    el.spendAmountInput.value = state.spendAmount;
  }

  function renderCategories() {
    el.categoryGrid.classList.toggle("compact", state.compactCats);
    el.toggleAllCatsBtn.textContent = state.compactCats ? "展开全部" : "收起";

    el.categoryGrid.innerHTML = DATA.categories.map(cat => {
      const active = cat.id === state.activeCategory ? "active" : "";
      return `
        <button class="cat-btn ${active}" data-cat="${cat.id}" type="button">
          <span class="cat-emoji">${cat.emoji}</span>
          <span class="cat-label">${cat.label}</span>
        </button>
      `;
    }).join("");

    const activeCatObj = DATA.categories.find(c => c.id === state.activeCategory) || DATA.categories[0];
    if (activeCatObj.subcategories && activeCatObj.subcategories.length) {
      el.subCategoryBar.classList.remove("hidden");
      el.subCategoryBar.innerHTML = activeCatObj.subcategories.map(sub => {
        const active = sub.id === state.activeSubCategory ? "active" : "";
        return `<button class="subcat-pill ${active}" data-subcat="${sub.id}" type="button">${sub.label}</button>`;
      }).join("");
    } else {
      el.subCategoryBar.classList.add("hidden");
      el.subCategoryBar.innerHTML = "";
    }
  }

  function renderResults() {
    const activeCatObj = DATA.categories.find(c => c.id === state.activeCategory) || DATA.categories[0];
    let title = activeCatObj.label;
    if (activeCatObj.subcategories) {
      const subObj = activeCatObj.subcategories.find(s => s.id === state.activeSubCategory);
      if (subObj) title = subObj.label;
    }

    el.activeCatIcon.textContent = activeCatObj.emoji;
    el.activeCatTitle.textContent = title;
    el.activeCatDesc.textContent = activeCatObj.desc;
    el.fxHintText.textContent = state.foreignSpend ? "已扣除各卡 FTF 外币手续费" : "按当前积分估值排序";

    const selectedCards = getAllCards().filter(c => state.selectedCardIds.includes(c.id));
    if (selectedCards.length === 0) {
      el.heroWinnerContainer.innerHTML = `<div class="empty-state">钱包里还没有勾选卡片，点击底部「我的钱包」添加你的美卡。</div>`;
      el.runnerUpHead.style.display = "none";
      el.rankedList.innerHTML = "";
      return;
    }

    const ranked = selectedCards
      .map(card => evaluateCard(card, state.activeSubCategory))
      .sort((a, b) => b.netPct - a.netPct || b.rate - a.rate);

    const best = ranked[0];
    const rateLabel = best.card.currency === "cash"
      ? `${best.rate}% Cash Back`
      : `${best.rate}X ${best.currencyShort} · ${best.cpp}¢/pt`;

    const earnedLabel = best.card.currency === "cash"
      ? `返现 $${best.dollarValue.toFixed(2)}`
      : `${Math.round(best.earnedPoints).toLocaleString()} ${best.currencyShort} ≈ $${best.dollarValue.toFixed(2)}`;

    const tags = [];
    if (best.card.ftf === 0) {
      tags.push(`<span class="meta-tag">✓ 0 FTF 无外币费</span>`);
    } else if (state.foreignSpend) {
      tags.push(`<span class="meta-tag warn">⚠ 扣 ${best.card.ftf}% FTF</span>`);
    } else {
      tags.push(`<span class="meta-tag">FTF ${best.card.ftf}%</span>`);
    }
    if (best.note) {
      tags.push(`<span class="meta-tag">${escapeHtml(best.note)}</span>`);
    }

    const heroArtHtml = best.card.image
      ? `<img class="hero-card-img" src="${escapeHtml(best.card.image)}" alt="${escapeHtml(best.card.name)}" loading="eager" />`
      : `<div class="hero-card-img" style="background:${best.card.gradient}"></div>`;

    el.heroWinnerContainer.innerHTML = `
      <article class="hero-card" style="background: ${best.card.gradient}">
        <div class="hero-top">
          <span class="winner-badge">★ 最佳首选 #1</span>
          <span class="hero-issuer">${escapeHtml(best.card.issuer)}</span>
        </div>
        <div class="hero-card-art-wrap">
          ${heroArtHtml}
          <div class="hero-title-col">
            <h3 class="hero-card-name">${escapeHtml(best.card.name)}</h3>
            <div class="hero-multiplier">${rateLabel}</div>
          </div>
        </div>
        <div class="hero-return-box">
          <div class="hero-return-pct">${best.netPct.toFixed(1)}%</div>
          <div class="hero-return-sub">${earnedLabel}</div>
        </div>
        <div class="hero-meta-row">${tags.join("")}</div>
      </article>
    `;

    const others = ranked.slice(1);
    el.runnerUpHead.style.display = others.length ? "flex" : "none";
    el.rankedList.innerHTML = others.map((item, idx) => {
      const rateText = item.card.currency === "cash"
        ? `${item.rate}% 返现`
        : `${item.rate}X ${item.currencyShort}`;
      const ftfSpan = item.ftfPenalty > 0
        ? `<span class="rank-ftf">含 -${item.ftfPenalty}% FTF</span>`
        : (item.card.ftf === 0 ? `<span>0 FTF</span>` : "");
      const noteSpan = item.note ? `<span>· ${escapeHtml(item.note)}</span>` : "";
      const negClass = item.netPct < 0 ? "negative" : "";
      const swatchInner = item.card.image
        ? `<img src="${escapeHtml(item.card.image)}" alt="${escapeHtml(item.card.name)}" loading="lazy" />`
        : "";
      return `
        <div class="rank-row">
          <div class="rank-num">#${idx + 2}</div>
          <div class="mini-swatch" style="background:${item.card.gradient}">${swatchInner}</div>
          <div class="rank-info">
            <div class="rank-name">${escapeHtml(item.card.name)}</div>
            <div class="rank-sub">
              <span>${rateText}</span>
              ${ftfSpan}
              ${noteSpan}
            </div>
          </div>
          <div class="rank-score">
            <div class="rank-pct ${negClass}">${item.netPct.toFixed(1)}%</div>
            <div class="rank-dollars">$${item.dollarValue.toFixed(2)}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderWallet() {
    const q = (el.walletSearchInput.value || "").trim().toLowerCase();
    const cards = getAllCards().filter(c => {
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q);
    });

    // Selected cards first
    cards.sort((a, b) => {
      const aSel = state.selectedCardIds.includes(a.id) ? 0 : 1;
      const bSel = state.selectedCardIds.includes(b.id) ? 0 : 1;
      return aSel - bSel;
    });

    el.walletList.innerHTML = cards.map(card => {
      const selected = state.selectedCardIds.includes(card.id);
      const curr = DATA.currencies[card.currency]?.short || "pts";
      const isCustom = Boolean(card.isCustom);
      const ftfLabel = card.ftf === 0 ? "0 FTF" : `FTF ${card.ftf}%`;
      const feeLabel = card.annualFee ? `$${card.annualFee}/yr` : "$0 年费";
      const swatchInner = card.image
        ? `<img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.name)}" loading="lazy" />`
        : "";
      return `
        <div class="wallet-item ${selected ? "selected" : ""}" data-card-id="${card.id}">
          <div class="mini-swatch" style="background:${card.gradient}">${swatchInner}</div>
          <div class="wallet-meta">
            <div class="wallet-name">${escapeHtml(card.name)}</div>
            <div class="wallet-sub">${escapeHtml(card.issuer)} · ${curr} · ${ftfLabel} · ${feeLabel}</div>
          </div>
          ${isCustom ? `<button class="del-custom-btn" data-del-id="${card.id}" type="button">删除</button>` : ""}
          <div class="ios-switch" aria-hidden="true"></div>
        </div>
      `;
    }).join("");
  }

  function renderValuations() {
    el.usdCnyInput.value = state.usdCny.toFixed(2);
    el.valuationsList.innerHTML = Object.entries(DATA.currencies).map(([key, info]) => {
      const val = state.valuations[key] ?? info.defaultCpp;
      const cnyPer10k = Math.round(val * 100 * state.usdCny);
      const isCash = key === "cash";
      return `
        <div class="val-row">
          <div>
            <div class="val-name">${escapeHtml(info.name)}</div>
            <div class="val-hint">${escapeHtml(info.hint)}</div>
          </div>
          <div class="val-inputs-grid">
            <div class="val-input-wrap">
              <span class="val-unit">¢/分</span>
              <input type="number" step="0.05" min="0" max="10" data-currency="${key}" data-unit="cpp" value="${Number(val).toFixed(2)}" ${isCash ? "disabled" : ""} />
            </div>
            <div class="val-input-wrap cny">
              <span class="val-unit">¥/万分</span>
              <input type="number" step="10" min="0" max="10000" data-currency="${key}" data-unit="cny10k" value="${cnyPer10k}" ${isCash ? "disabled" : ""} />
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function populateCustomCardSelects() {
    el.newCardCurrency.innerHTML = Object.entries(DATA.currencies)
      .map(([k, v]) => `<option value="${k}">${v.name}</option>`)
      .join("");
    el.newCardBonusCat.innerHTML = DATA.categories
      .filter(c => c.id !== "everyday")
      .map(c => `<option value="${c.id}">${c.emoji} ${c.label}</option>`)
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getPeriodInfo(freq) {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth(); // 0..11
    const q = Math.floor(m / 3) + 1; // 1..4
    const h = m < 6 ? 1 : 2; // 1..2

    let key, label, endDate;
    if (freq === "monthly") {
      key = `${y}-M${String(m + 1).padStart(2, "0")}`;
      label = `${y}年${m + 1}月`;
      endDate = new Date(y, m + 1, 0, 23, 59, 59);
    } else if (freq === "quarterly") {
      key = `${y}-Q${q}`;
      label = `${y} Q${q}`;
      endDate = new Date(y, q * 3, 0, 23, 59, 59);
    } else if (freq === "semiannual") {
      key = `${y}-H${h}`;
      label = `${y} ${h === 1 ? "上半年" : "下半年"}`;
      endDate = new Date(y, h * 6, 0, 23, 59, 59);
    } else {
      key = `${y}-Y`;
      label = `${y} 年度`;
      endDate = new Date(y, 12, 0, 23, 59, 59);
    }
    const daysLeft = Math.max(0, Math.ceil((endDate - now) / 86400000));
    return { key, label, daysLeft };
  }

  function renderCredits() {
    const now = new Date();
    const q = Math.floor(now.getMonth() / 3) + 1;
    el.creditsPeriodLabel.textContent = `${now.getFullYear()} Q${q} · ${now.getMonth() + 1}月`;

    const selectedCards = getAllCards().filter(c => state.selectedCardIds.includes(c.id));
    const allItems = [];
    selectedCards.forEach(card => {
      (card.credits || []).forEach(cr => {
        const pInfo = getPeriodInfo(cr.freq);
        const stateKey = `${cr.id}::${pInfo.key}`;
        const done = Boolean(state.usedCredits[stateKey]);
        allItems.push({ card, cr, pInfo, stateKey, done });
      });
    });

    // Summary (cash-valued credits for current period)
    const cashItems = allItems.filter(x => x.cr.amount > 0);
    const totalCash = cashItems.reduce((s, x) => s + x.cr.amount, 0);
    const usedCash = cashItems.filter(x => x.done).reduce((s, x) => s + x.cr.amount, 0);
    const remainCash = totalCash - usedCash;
    const pct = totalCash > 0 ? Math.round((usedCash / totalCash) * 100) : 0;
    const fnCount = allItems.filter(x => x.cr.amount === 0 && !x.done).length;

    el.creditsSummary.innerHTML = `
      <div class="credits-summary-top">
        <div>
          <div class="credits-remaining-val">$${remainCash}</div>
          <div class="credits-remaining-label">本周期剩余待报销${fnCount > 0 ? ` · 另有 ${fnCount} 张房券待用` : ""}</div>
        </div>
        <div class="credits-used-stat">
          已用 $${usedCash} / $${totalCash}<br/>${pct}% 完成
        </div>
      </div>
      <div class="credits-progress-track">
        <div class="credits-progress-fill" style="width:${pct}%"></div>
      </div>
    `;

    // Update filter pills UI
    el.creditsFilterBar.querySelectorAll(".subcat-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.cfilter === state.creditsFilter);
    });

    const filtered = allItems.filter(item => {
      if (state.creditsFilter === "all") return true;
      if (state.creditsFilter === "unused") return !item.done;
      return item.cr.freq === state.creditsFilter;
    });

    if (filtered.length === 0) {
      el.creditsList.innerHTML = `<div class="empty-state">${allItems.length === 0 ? "当前钱包中的卡片暂无预设报销项" : "该筛选条件下没有待处理的报销 🎉"}</div>`;
      return;
    }

    const freqOrder = [
      { id: "monthly", label: "月度报销 · MONTHLY" },
      { id: "quarterly", label: "季度报销 · QUARTERLY" },
      { id: "semiannual", label: "半年度报销 · SEMI-ANNUAL" },
      { id: "annual", label: "年度报销与周年房券 · ANNUAL" }
    ];

    const htmlParts = [];
    freqOrder.forEach(group => {
      const rows = filtered.filter(x => x.cr.freq === group.id);
      if (!rows.length) return;
      // Unused first
      rows.sort((a, b) => Number(a.done) - Number(b.done));
      const pInfo = getPeriodInfo(group.id);
      htmlParts.push(`
        <div class="credit-group-title">
          <span>${group.label}</span>
          <span>${pInfo.label} · 剩 ${pInfo.daysLeft} 天</span>
        </div>
      `);
      rows.forEach(({ card, cr, pInfo: pi, stateKey, done }) => {
        const soon = !done && pi.daysLeft <= 25;
        const amtText = cr.amount > 0 ? `$${cr.amount}` : (cr.badge || "权益");
        const art = card.image
          ? `<img class="credit-mini-art" src="${escapeHtml(card.image)}" alt="" />`
          : "";
        const dueLabel = done
          ? `✓ ${pi.label} 已标记使用`
          : (soon ? `⏰ 本周期剩 ${pi.daysLeft} 天截止` : `${pi.label} 有效`);
        htmlParts.push(`
          <div class="credit-item ${done ? "done" : ""} ${soon ? "urgent" : ""}" data-credit-key="${escapeHtml(stateKey)}">
            <div class="credit-check">✓</div>
            <div class="credit-body">
              <div class="credit-head-row">
                <div class="credit-title">${escapeHtml(cr.title)}</div>
                <div class="credit-amount">${amtText}</div>
              </div>
              <div class="credit-card-row">
                ${art}
                <span>${escapeHtml(card.name)}</span>
              </div>
              <div class="credit-note">${escapeHtml(cr.note || "")}</div>
              <span class="credit-due-tag ${soon ? "soon" : ""}">${dueLabel}</span>
            </div>
          </div>
        `);
      });
    });

    el.creditsList.innerHTML = htmlParts.join("");
  }

  function renderAll() {
    renderHeader();
    renderCategories();
    renderResults();
    renderCredits();
    renderWallet();
    renderValuations();
  }

  // --- Events ---
  el.categoryGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    const catId = btn.dataset.cat;
    state.activeCategory = catId;
    state.activeSubCategory = catId;
    saveState();
    renderCategories();
    renderResults();
  });

  el.subCategoryBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".subcat-pill");
    if (!btn) return;
    state.activeSubCategory = btn.dataset.subcat;
    saveState();
    renderCategories();
    renderResults();
  });

  el.toggleAllCatsBtn.addEventListener("click", () => {
    state.compactCats = !state.compactCats;
    saveState();
    renderCategories();
  });

  el.fxToggle.addEventListener("click", () => {
    state.foreignSpend = !state.foreignSpend;
    saveState();
    renderHeader();
    renderResults();
    showToast(state.foreignSpend ? "已开启非美元消费（自动扣减 FTF）" : "已切回美元境内消费");
  });

  if (el.refreshAppBtn) {
    el.refreshAppBtn.addEventListener("click", () => {
      el.refreshAppBtn.classList.add("spinning");
      showToast("正在拉取最新版本…");
      setTimeout(() => {
        const u = new URL(window.location.href);
        u.searchParams.set("_r", String(Date.now()));
        window.location.replace(u.toString());
      }, 220);
    });
  }

  el.spendAmountInput.addEventListener("input", () => {
    const val = parseFloat(el.spendAmountInput.value);
    state.spendAmount = val > 0 ? val : 100;
    saveState();
    renderResults();
  });

  el.walletSearchInput.addEventListener("input", renderWallet);

  el.walletList.addEventListener("click", (e) => {
    const delBtn = e.target.closest(".del-custom-btn");
    if (delBtn) {
      e.stopPropagation();
      const delId = delBtn.dataset.delId;
      state.customCards = state.customCards.filter(c => c.id !== delId);
      state.selectedCardIds = state.selectedCardIds.filter(id => id !== delId);
      saveState();
      renderHeader();
      renderWallet();
      renderResults();
      showToast("已删除自定义卡片");
      return;
    }

    const row = e.target.closest(".wallet-item");
    if (!row) return;
    const cardId = row.dataset.cardId;
    if (state.selectedCardIds.includes(cardId)) {
      state.selectedCardIds = state.selectedCardIds.filter(id => id !== cardId);
    } else {
      state.selectedCardIds.push(cardId);
    }
    saveState();
    renderHeader();
    renderWallet();
    renderResults();
    renderCredits();
  });

  el.creditsFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".subcat-pill");
    if (!btn) return;
    state.creditsFilter = btn.dataset.cfilter;
    saveState();
    renderCredits();
  });

  el.creditsList.addEventListener("click", (e) => {
    const row = e.target.closest(".credit-item");
    if (!row) return;
    const key = row.dataset.creditKey;
    if (state.usedCredits[key]) {
      delete state.usedCredits[key];
      showToast("已恢复为待报销");
    } else {
      state.usedCredits[key] = true;
      showToast("已标记本周期已报销 ✓");
    }
    saveState();
    renderCredits();
  });

  el.usdCnyInput.addEventListener("input", () => {
    const fx = parseFloat(el.usdCnyInput.value);
    if (!Number.isNaN(fx) && fx > 0) {
      state.usdCny = fx;
      saveState();
      // Sync all cny10k inputs without losing focus on usdCnyInput
      el.valuationsList.querySelectorAll('input[data-unit="cny10k"]').forEach(inp => {
        const key = inp.dataset.currency;
        const cpp = state.valuations[key] ?? DATA.currencies[key]?.defaultCpp ?? 1.0;
        inp.value = Math.round(cpp * 100 * state.usdCny);
      });
    }
  });

  el.valuationsList.addEventListener("input", (e) => {
    const inp = e.target.closest("input[data-currency]");
    if (!inp) return;
    const key = inp.dataset.currency;
    const unit = inp.dataset.unit;
    const num = parseFloat(inp.value);
    if (Number.isNaN(num) || num < 0) return;

    const row = inp.closest(".val-row");
    if (unit === "cpp") {
      state.valuations[key] = num;
      const peer = row.querySelector('input[data-unit="cny10k"]');
      if (peer) peer.value = Math.round(num * 100 * state.usdCny);
    } else if (unit === "cny10k") {
      const cpp = num / (100 * state.usdCny);
      state.valuations[key] = Number(cpp.toFixed(3));
      const peer = row.querySelector('input[data-unit="cpp"]');
      if (peer) peer.value = cpp.toFixed(2);
    }
    saveState();
    renderResults();
  });

  el.resetValuationsBtn.addEventListener("click", () => {
    Object.entries(DATA.currencies).forEach(([k, v]) => {
      state.valuations[k] = v.defaultCpp;
    });
    state.usdCny = 6.70;
    saveState();
    renderValuations();
    renderResults();
    showToast("已恢复默认积分估值与汇率");
  });

  // Bottom nav tabs
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".nav-item").forEach(b => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      document.querySelectorAll(".tab-view").forEach(view => {
        view.classList.toggle("active", view.id === `tab-${target}`);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Custom Card Sheet
  el.openAddCardBtn.addEventListener("click", () => {
    el.addCardModal.classList.remove("hidden");
  });

  el.closeAddCardBtn.addEventListener("click", () => {
    el.addCardModal.classList.add("hidden");
  });

  el.addCardModal.addEventListener("click", (e) => {
    if (e.target === el.addCardModal) el.addCardModal.classList.add("hidden");
  });

  el.addCardForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newCardName").value.trim();
    const issuer = document.getElementById("newCardIssuer").value.trim();
    const currency = el.newCardCurrency.value;
    const baseRate = parseFloat(document.getElementById("newCardBaseRate").value) || 1;
    const ftf = parseFloat(document.getElementById("newCardFtf").value) || 0;
    const bonusCat = el.newCardBonusCat.value;
    const bonusRate = parseFloat(document.getElementById("newCardBonusRate").value) || baseRate;
    const note = document.getElementById("newCardNote").value.trim();

    const newCard = {
      id: "custom_" + Date.now(),
      name,
      issuer,
      currency,
      ftf,
      annualFee: 0,
      isCustom: true,
      gradient: "linear-gradient(135deg, #27374D 0%, #111827 65%, #526D82 100%)",
      rates: {
        everyday: baseRate,
        [bonusCat]: bonusRate
      },
      notes: note ? { [bonusCat]: note, everyday: note } : {}
    };

    state.customCards.push(newCard);
    state.selectedCardIds.push(newCard.id);
    saveState();
    el.addCardForm.reset();
    el.addCardModal.classList.add("hidden");
    renderHeader();
    renderWallet();
    renderResults();
    showToast(`已添加「${name}」到钱包`);
  });

  // Export / Import / Reset
  el.exportConfigBtn.addEventListener("click", async () => {
    const json = JSON.stringify(state, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      showToast("已复制配置 JSON 到剪贴板");
    } catch {
      window.prompt("复制以下配置 JSON：", json);
    }
  });

  el.importConfigBtn.addEventListener("click", () => {
    const input = window.prompt("粘贴之前导出的配置 JSON：");
    if (!input) return;
    try {
      const parsed = JSON.parse(input);
      if (!Array.isArray(parsed.selectedCardIds)) throw new Error("invalid");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      state = loadState();
      renderAll();
      showToast("配置已导入");
    } catch {
      showToast("JSON 格式无效，未导入");
    }
  });

  el.resetAllBtn.addEventListener("click", () => {
    if (!window.confirm("确定重置所有钱包勾选、自定义卡片和估值吗？")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderAll();
    showToast("已重置为默认美卡配置");
  });

  // Init
  populateCustomCardSelects();
  renderAll();
})();

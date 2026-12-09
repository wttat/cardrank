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
          compactCats: false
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
        compactCats: Boolean(parsed.compactCats)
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
        compactCats: false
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
    fxToggle: document.getElementById("fxToggle"),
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
    valuationsList: document.getElementById("valuationsList"),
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
    el.valuationsList.innerHTML = Object.entries(DATA.currencies).map(([key, info]) => {
      const val = state.valuations[key] ?? info.defaultCpp;
      return `
        <div class="val-row">
          <div>
            <div class="val-name">${escapeHtml(info.name)}</div>
            <div class="val-hint">${escapeHtml(info.hint)}</div>
          </div>
          <div class="val-input-wrap">
            <input type="number" step="0.05" min="0" max="10" data-currency="${key}" value="${val}" ${key === "cash" ? "disabled" : ""} />
            <span class="val-unit">¢</span>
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

  function renderAll() {
    renderHeader();
    renderCategories();
    renderResults();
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
  });

  el.valuationsList.addEventListener("input", (e) => {
    const inp = e.target.closest("input[data-currency]");
    if (!inp) return;
    const key = inp.dataset.currency;
    const num = parseFloat(inp.value);
    if (!Number.isNaN(num) && num >= 0) {
      state.valuations[key] = num;
      saveState();
      renderResults();
    }
  });

  el.resetValuationsBtn.addEventListener("click", () => {
    Object.entries(DATA.currencies).forEach(([k, v]) => {
      state.valuations[k] = v.defaultCpp;
    });
    saveState();
    renderValuations();
    renderResults();
    showToast("已恢复默认积分估值");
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

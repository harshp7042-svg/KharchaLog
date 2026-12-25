(() => {
  'use strict';

  const STORAGE_KEYS = {
    TRANSACTIONS: 'kharchalog_transactions',
    BUDGET: 'kharchalog_budget',
    THEME: 'kharchalog_theme',
    RASHAN: 'kharchalog_rashan'
  };

  const CATEGORIES = [
    {
      id: 'Food',
      label: 'Food',
      color: '#f97316',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>'
    },
    {
      id: 'Groceries / Sabzi',
      label: 'Groceries / Sabzi',
      color: '#22c55e',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11h14l-1.5 9h-11z"></path><path d="M8 11l3-6"></path><path d="M16 11l-3-6"></path><line x1="3" y1="11" x2="21" y2="11"></line></svg>'
    },
    {
      id: 'Travel/Fuel',
      label: 'Travel/Fuel',
      color: '#3b82f6',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="12" height="18" rx="2"></rect><path d="M15 7h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2h0"></path><line x1="6" y1="8" x2="12" y2="8"></line></svg>'
    },
    {
      id: 'Shopping',
      label: 'Shopping',
      color: '#ec4899',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>'
    },
    {
      id: 'Bills',
      label: 'Bills',
      color: '#eab308',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line><line x1="9" y1="11" x2="15" y2="11"></line></svg>'
    },
    {
      id: 'Recharge',
      label: 'Recharge',
      color: '#06b6d4',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>'
    },
    {
      id: 'Health',
      label: 'Health',
      color: '#ef4444',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>'
    },
    {
      id: 'Entertainment',
      label: 'Entertainment',
      color: '#8b5cf6',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>'
    },
    {
      id: 'Salary',
      label: 'Salary',
      color: '#16a34a',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M6 12h.01M18 12h.01"></path></svg>'
    },
    {
      id: 'Freelance',
      label: 'Freelance',
      color: '#0d9488',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>'
    },
    {
      id: 'Other',
      label: 'Other',
      color: '#64748b',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
    }
  ];

  const VALID_MODES = ['UPI', 'Cash', 'Card', 'Bank'];
  const EXPENSE_CATEGORIES = [
    'Food',
    'Groceries / Sabzi',
    'Travel/Fuel',
    'Shopping',
    'Bills',
    'Recharge',
    'Health',
    'Entertainment',
    'Other'
  ];
  const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Other'];

  const inrFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });

  const now = new Date();
  const state = {
    transactions: [],
    monthlyBudget: 0,
    rashanLists: {},
    theme: 'light',
    activeView: 'home',
    selectedYear: now.getFullYear(),
    selectedMonth: now.getMonth(),
    historyFilter: 'all',
    historySearch: '',
    formType: 'expense',
    formMode: 'UPI',
    formCategory: 'Food'
  };

  let confirmCallback = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return inrFormatter.format(num);
  }

  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getCurrentTimeHHMM() {
    const d = new Date();
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  }

  function formatDisplayTime(hhmm, createdAt) {
    let hours;
    let minutes;
    if (typeof hhmm === 'string' && /^\d{2}:\d{2}$/.test(hhmm)) {
      [hours, minutes] = hhmm.split(':').map(Number);
    } else if (Number.isFinite(createdAt)) {
      const d = new Date(createdAt);
      hours = d.getHours();
      minutes = d.getMinutes();
    } else {
      return '';
    }
    const suffix = hours >= 12 ? 'PM' : 'AM';
    const h12 = hours % 12 || 12;
    return `${h12}:${String(minutes).padStart(2, '0')} ${suffix}`;
  }

  function getCategoryMeta(catId) {
    return CATEGORIES.find((c) => c.id === catId) || CATEGORIES[CATEGORIES.length - 1];
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = $('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2600);
  }

  function loadState() {
    try {
      const rawTx = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (rawTx) {
        const parsed = JSON.parse(rawTx);
        if (Array.isArray(parsed)) {
          state.transactions = parsed.filter(isValidTransaction);
        }
      }
    } catch {
      state.transactions = [];
    }

    try {
      const rawBudget = localStorage.getItem(STORAGE_KEYS.BUDGET);
      const num = Number(rawBudget);
      state.monthlyBudget = Number.isFinite(num) && num >= 0 ? num : 0;
    } catch {
      state.monthlyBudget = 0;
    }

    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      state.theme = savedTheme === 'dark' ? 'dark' : 'light';
    } catch {
      state.theme = 'light';
    }

    try {
      const rawRashan = localStorage.getItem(STORAGE_KEYS.RASHAN);
      if (rawRashan) {
        const parsed = JSON.parse(rawRashan);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          state.rashanLists = parsed;
        }
      }
    } catch {
      state.rashanLists = {};
    }
  }

  function saveRashanLists() {
    localStorage.setItem(STORAGE_KEYS.RASHAN, JSON.stringify(state.rashanLists));
  }

  function saveTransactions() {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(state.transactions));
  }

  function saveBudget() {
    localStorage.setItem(STORAGE_KEYS.BUDGET, String(state.monthlyBudget));
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    $('theme-toggle').checked = state.theme === 'dark';
    const metaTheme = $('meta-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.theme === 'dark' ? '#0b1120' : '#0d9488');
    }
  }

  function isValidTransaction(tx) {
    if (!tx || typeof tx !== 'object') return false;
    if (tx.type !== 'income' && tx.type !== 'expense') return false;
    const amt = Number(tx.amount);
    if (!Number.isFinite(amt) || amt <= 0) return false;
    if (typeof tx.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(tx.date)) return false;
    return true;
  }

  function getMonthKey(year = state.selectedYear, month = state.selectedMonth) {
    return `${year}-${String(month + 1).padStart(2, '0')}`;
  }

  function getMonthTransactions(year = state.selectedYear, month = state.selectedMonth) {
    const prefix = getMonthKey(year, month);
    return state.transactions
      .filter((tx) => tx.date.startsWith(prefix))
      .sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        const tA = a.time || '';
        const tB = b.time || '';
        if (tA !== tB) return tB.localeCompare(tA);
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }

  function formatMonthLabel(year, month) {
    const d = new Date(year, month, 1);
    return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
  }

  function formatGroupDate(isoDate) {
    const today = getTodayISO();
    if (isoDate === today) return 'Today';

    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yestISO = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
    if (isoDate === yestISO) return 'Yesterday';

    const [y, m, d] = isoDate.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function renderHeader() {
    $('current-month-label').textContent = formatMonthLabel(state.selectedYear, state.selectedMonth);
    const switcher = $('month-switcher');
    switcher.classList.toggle('hidden', state.activeView === 'settings');
  }

  function createTxItemElement(tx) {
    const cat = getCategoryMeta(tx.category);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tx-item';
    btn.setAttribute('aria-label', `Edit ${tx.note || cat.label}`);

    const sign = tx.type === 'income' ? '+' : '-';
    const title = tx.note && tx.note.trim() ? tx.note.trim() : cat.label;

    const timeStr = formatDisplayTime(tx.time, tx.createdAt);
    const timeBadge = timeStr ? `<span>${escapeHTML(timeStr)}</span>` : '';

    const fuelBadge =
      Number(tx.fuelLitres) > 0
        ? `<span class="tx-items-badge">${tx.fuelLitres} L</span>`
        : '';

    const itemsBadge =
      Array.isArray(tx.items) && tx.items.length > 0
        ? `<span class="tx-items-badge">${tx.items.length} ${tx.items.length === 1 ? 'item' : 'items'}</span>`
        : '';

    btn.innerHTML = `
      <span class="tx-cat-icon" style="color: ${cat.color}">${cat.icon}</span>
      <div class="tx-info">
        <div class="tx-title">${escapeHTML(title)}</div>
        <div class="tx-meta">
          ${timeBadge}
          <span>${escapeHTML(cat.label)}</span>
          <span class="tx-mode-badge">${escapeHTML(tx.mode || 'UPI')}</span>
          ${fuelBadge}
          ${itemsBadge}
        </div>
      </div>
      <span class="tx-amount ${tx.type}">${sign}${formatINR(tx.amount)}</span>
    `;

    btn.addEventListener('click', () => openTxDetailModal(tx));
    return btn;
  }

  function renderHome() {
    const monthTxs = getMonthTransactions();
    let totalIncome = 0;
    let totalExpense = 0;

    for (const tx of monthTxs) {
      if (tx.type === 'income') totalIncome += Number(tx.amount);
      else totalExpense += Number(tx.amount);
    }

    const netBalance = totalIncome - totalExpense;
    const balancePrefix = netBalance < 0 ? '-' : '';
    $('home-balance').textContent = `${balancePrefix}${formatINR(Math.abs(netBalance))}`;
    $('home-income').textContent = formatINR(totalIncome);
    $('home-expense').textContent = formatINR(totalExpense);

    const isCurrentMonth =
      state.selectedYear === now.getFullYear() && state.selectedMonth === now.getMonth();
    $('home-period-badge').textContent = isCurrentMonth
      ? 'This Month'
      : formatMonthLabel(state.selectedYear, state.selectedMonth);

    // Budget progress
    const budgetCard = $('budget-card');
    const budget = state.monthlyBudget;
    const fill = $('budget-progress-fill');
    const bar = $('budget-progressbar');
    const pctBadge = $('budget-percent');
    const numbers = $('budget-numbers');
    const statusText = $('budget-status-text');

    budgetCard.classList.remove('is-warning', 'is-danger');

    if (budget <= 0) {
      numbers.textContent = `${formatINR(totalExpense)} spent · No limit set`;
      pctBadge.textContent = '0%';
      fill.style.width = '0%';
      bar.setAttribute('aria-valuenow', '0');
      statusText.textContent = 'Tap Edit to set a monthly spending budget.';
    } else {
      const rawPct = (totalExpense / budget) * 100;
      const pct = Math.round(rawPct);
      const clampedWidth = Math.min(rawPct, 100);

      numbers.textContent = `${formatINR(totalExpense)} of ${formatINR(budget)} spent`;
      pctBadge.textContent = `${pct}%`;
      fill.style.width = `${clampedWidth.toFixed(1)}%`;
      bar.setAttribute('aria-valuenow', String(Math.min(pct, 100)));

      if (rawPct >= 100) {
        budgetCard.classList.add('is-danger');
        const over = totalExpense - budget;
        statusText.textContent = over === 0
          ? 'Budget limit reached (100%).'
          : `Over budget by ${formatINR(over)}!`;
      } else if (rawPct >= 80) {
        budgetCard.classList.add('is-warning');
        const left = budget - totalExpense;
        statusText.textContent = `Heads up: ${formatINR(left)} remaining (${100 - pct}% left).`;
      } else {
        const left = budget - totalExpense;
        statusText.textContent = `${formatINR(left)} remaining for this month.`;
      }
    }

    // Recent transactions (up to 5)
    const recentContainer = $('home-recent-list');
    recentContainer.innerHTML = '';
    const recent = monthTxs.slice(0, 5);

    if (recent.length === 0) {
      recentContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-title">No transactions yet</div>
          <div class="empty-state-desc">Tap the + button to log your first kharcha or income.</div>
        </div>
      `;
    } else {
      for (const tx of recent) {
        recentContainer.appendChild(createTxItemElement(tx));
      }
    }
  }

  function renderHistoryFilters() {
    const container = $('history-filters');
    container.innerHTML = '';

    const baseFilters = [
      { id: 'all', label: 'All' },
      { id: 'expense', label: 'Expense' },
      { id: 'income', label: 'Income' }
    ];

    for (const f of baseFilters) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-chip${state.historyFilter === f.id ? ' active' : ''}`;
      btn.textContent = f.label;
      btn.addEventListener('click', () => {
        state.historyFilter = f.id;
        renderHistory();
      });
      container.appendChild(btn);
    }

    for (const cat of CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const filterKey = `cat:${cat.id}`;
      btn.className = `filter-chip${state.historyFilter === filterKey ? ' active' : ''}`;
      btn.innerHTML = `${cat.icon}<span>${escapeHTML(cat.label)}</span>`;
      btn.addEventListener('click', () => {
        state.historyFilter = state.historyFilter === filterKey ? 'all' : filterKey;
        renderHistory();
      });
      container.appendChild(btn);
    }
  }

  function renderHistory() {
    renderHistoryFilters();
    const monthTxs = getMonthTransactions();
    const query = state.historySearch.trim().toLowerCase();

    const filtered = monthTxs.filter((tx) => {
      if (state.historyFilter === 'expense' && tx.type !== 'expense') return false;
      if (state.historyFilter === 'income' && tx.type !== 'income') return false;
      if (state.historyFilter.startsWith('cat:')) {
        const targetCat = state.historyFilter.slice(4);
        if (tx.category !== targetCat) return false;
      }
      if (query) {
        const itemsText = Array.isArray(tx.items) ? tx.items.map((i) => i.name || '').join(' ') : '';
        const haystack = `${tx.note || ''} ${tx.category || ''} ${tx.mode || ''} ${itemsText}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const listEl = $('history-list');
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-title">No matching transactions</div>
          <div class="empty-state-desc">Try another search term, filter, or month.</div>
        </div>
      `;
      return;
    }

    const groups = new Map();
    for (const tx of filtered) {
      if (!groups.has(tx.date)) groups.set(tx.date, []);
      groups.get(tx.date).push(tx);
    }

    for (const [dateStr, txs] of groups.entries()) {
      const groupDiv = document.createElement('div');
      let dayNet = 0;
      for (const t of txs) {
        dayNet += t.type === 'income' ? Number(t.amount) : -Number(t.amount);
      }

      const header = document.createElement('div');
      header.className = 'date-group-header';
      const netPrefix = dayNet > 0 ? '+' : dayNet < 0 ? '-' : '';
      header.innerHTML = `
        <span>${escapeHTML(formatGroupDate(dateStr))}</span>
        <span>${netPrefix}${formatINR(Math.abs(dayNet))}</span>
      `;
      groupDiv.appendChild(header);

      const txWrap = document.createElement('div');
      txWrap.className = 'tx-list';
      for (const tx of txs) {
        txWrap.appendChild(createTxItemElement(tx));
      }
      groupDiv.appendChild(txWrap);
      listEl.appendChild(groupDiv);
    }
  }

  function renderAnalytics() {
    const monthTxs = getMonthTransactions().filter((tx) => tx.type === 'expense');
    const totalsByCat = new Map();
    let totalExpense = 0;

    for (const tx of monthTxs) {
      const amt = Number(tx.amount);
      totalExpense += amt;
      const catId = tx.category || 'Other';
      totalsByCat.set(catId, (totalsByCat.get(catId) || 0) + amt);
    }

    const sorted = Array.from(totalsByCat.entries())
      .map(([catId, amount]) => ({
        cat: getCategoryMeta(catId),
        amount,
        pct: totalExpense > 0 ? (amount / totalExpense) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount);

    $('analytics-subtitle').textContent = `${formatMonthLabel(state.selectedYear, state.selectedMonth)} spending`;
    $('analytics-total-badge').textContent = formatINR(totalExpense);
    $('donut-center-total').textContent = formatINR(totalExpense);
    $('analytics-cat-count').textContent = `${sorted.length} ${sorted.length === 1 ? 'category' : 'categories'}`;

    const segmentsGroup = $('donut-segments');
    segmentsGroup.innerHTML = '';

    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    let cumulativeOffset = 0;

    for (const item of sorted) {
      const segmentLen = (item.pct / 100) * circumference;
      if (segmentLen <= 0) continue;

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('class', 'donut-segment');
      circle.setAttribute('cx', '100');
      circle.setAttribute('cy', '100');
      circle.setAttribute('r', String(radius));
      circle.setAttribute('stroke', item.cat.color);
      circle.setAttribute('stroke-dasharray', `${segmentLen} ${circumference}`);
      circle.setAttribute('stroke-dashoffset', String(-cumulativeOffset));
      segmentsGroup.appendChild(circle);

      cumulativeOffset += segmentLen;
    }

    const listEl = $('analytics-list');
    listEl.innerHTML = '';

    if (sorted.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-title">No expenses this month</div>
          <div class="empty-state-desc">Add expenses to view category breakdown and charts.</div>
        </div>
      `;
      return;
    }

    for (const item of sorted) {
      const row = document.createElement('div');
      row.className = 'analytics-item';
      row.innerHTML = `
        <div class="analytics-item-top">
          <div class="analytics-cat-left">
            <span class="analytics-dot" style="background-color: ${item.cat.color}"></span>
            <span class="analytics-cat-icon" style="color: ${item.cat.color}">${item.cat.icon}</span>
            <span class="analytics-cat-name">${escapeHTML(item.cat.label)}</span>
          </div>
          <div class="analytics-cat-right">
            <span class="analytics-cat-amount">${formatINR(item.amount)}</span>
            <span class="analytics-cat-pct">(${item.pct.toFixed(1)}%)</span>
          </div>
        </div>
        <div class="analytics-bar-track">
          <div class="analytics-bar-fill" style="width: ${item.pct.toFixed(1)}%; background-color: ${item.cat.color}"></div>
        </div>
      `;
      listEl.appendChild(row);
    }
  }

  function renderSettings() {
    $('theme-toggle').checked = state.theme === 'dark';
    $('budget-input').value = state.monthlyBudget > 0 ? String(state.monthlyBudget) : '';
  }

  function getRashanItems(year = state.selectedYear, month = state.selectedMonth) {
    const key = getMonthKey(year, month);
    const list = state.rashanLists[key];
    return Array.isArray(list) ? list : [];
  }

  function renderRashan() {
    const items = getRashanItems();
    const monthLabel = formatMonthLabel(state.selectedYear, state.selectedMonth);
    $('rashan-subtitle').textContent = `${monthLabel} · Atta, oil, soap & essentials`;

    let totalPlanned = 0;
    let totalBought = 0;
    let boughtCount = 0;
    let unloggedBoughtCount = 0;

    for (const item of items) {
      const amt = Number(item.amount) || 0;
      totalPlanned += amt;
      if (item.bought) {
        totalBought += amt;
        boughtCount += 1;
        if (!item.logged) {
          unloggedBoughtCount += 1;
        }
      }
    }

    const totalLeft = Math.max(0, totalPlanned - totalBought);
    const pct = totalPlanned > 0 ? Math.min(100, (totalBought / totalPlanned) * 100) : 0;

    $('rashan-total-planned').textContent = formatINR(totalPlanned);
    $('rashan-total-bought').textContent = formatINR(totalBought);
    $('rashan-total-left').textContent = formatINR(totalLeft);
    $('rashan-progress-badge').textContent = `${boughtCount}/${items.length}`;
    $('rashan-progress-fill').style.width = `${pct.toFixed(1)}%`;

    const logBtn = $('rashan-log-expense-btn');
    logBtn.classList.toggle('hidden', boughtCount === 0);
    if (unloggedBoughtCount > 0) {
      logBtn.disabled = false;
      logBtn.textContent = `Log Bought (${unloggedBoughtCount}) as Expense`;
    } else {
      logBtn.disabled = true;
      logBtn.textContent = 'All Bought Logged';
    }

    const listEl = $('rashan-list');
    listEl.innerHTML = '';

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-title">No rashan items for ${escapeHTML(monthLabel)}</div>
          <div class="empty-state-desc">Add Atta, Oil, Soap, Vim Bar above or copy from last month.</div>
        </div>
      `;
      return;
    }

    for (const item of items) {
      const row = document.createElement('div');
      row.className = `rashan-item${item.bought ? ' is-bought' : ''}`;
      const qtyHtml = item.qty ? `<span class="rashan-item-qty">(${escapeHTML(item.qty)})</span>` : '';
      const loggedHtml = item.logged ? '<span class="rashan-logged-badge">Logged</span>' : '';

      row.innerHTML = `
        <label class="rashan-item-left">
          <input type="checkbox" class="rashan-checkbox" ${item.bought ? 'checked' : ''} />
          <div class="rashan-item-info">
            <span class="rashan-item-name">${escapeHTML(item.name)}</span>${qtyHtml}${loggedHtml}
          </div>
        </label>
        <div class="rashan-item-right">
          <span class="rashan-item-price">${formatINR(item.amount)}</span>
          <button type="button" class="remove-item-btn" aria-label="Remove rashan item">&times;</button>
        </div>
      `;

      row.querySelector('.rashan-checkbox').addEventListener('change', (e) => {
        item.bought = e.target.checked;
        if (!item.bought && item.logged) {
          item.logged = false;
          delete item.loggedTxId;
        }
        saveRashanLists();
        renderRashan();
      });

      row.querySelector('.remove-item-btn').addEventListener('click', () => {
        const key = getMonthKey();
        state.rashanLists[key] = getRashanItems().filter((x) => x.id !== item.id);
        saveRashanLists();
        renderRashan();
      });

      listEl.appendChild(row);
    }
  }

  function renderActiveView() {
    renderHeader();
    if (state.activeView === 'home') renderHome();
    else if (state.activeView === 'history') renderHistory();
    else if (state.activeView === 'rashan') renderRashan();
    else if (state.activeView === 'analytics') renderAnalytics();
    else if (state.activeView === 'settings') renderSettings();
  }

  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${viewName}`);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    renderActiveView();
  }

  function renderCategoryGrid() {
    const grid = $('tx-category-grid');
    grid.innerHTML = '';

    const allowedIds = state.formType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    if (!allowedIds.includes(state.formCategory)) {
      state.formCategory = allowedIds[0];
    }

    const visibleCategories = CATEGORIES.filter((cat) => allowedIds.includes(cat.id));

    for (const cat of visibleCategories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-chip${state.formCategory === cat.id ? ' active' : ''}`;
      btn.dataset.category = cat.id;
      btn.innerHTML = `${cat.icon}<span>${escapeHTML(cat.label)}</span>`;
      btn.addEventListener('click', () => {
        state.formCategory = cat.id;
        renderCategoryGrid();
      });
      grid.appendChild(btn);
    }

    $('tx-fuel-group').classList.toggle('hidden', state.formCategory !== 'Travel/Fuel');
  }

  function setFormType(type) {
    state.formType = type === 'income' ? 'income' : 'expense';
    $('type-expense-btn').classList.toggle('active', state.formType === 'expense');
    $('type-income-btn').classList.toggle('active', state.formType === 'income');
  }

  function setFormMode(mode) {
    state.formMode = VALID_MODES.includes(mode) ? mode : 'UPI';
    document.querySelectorAll('.mode-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.formMode);
    });
  }

  let activeDetailTx = null;

  function toggleItemsSection(forceOpen) {
    const section = $('tx-items-section');
    const btn = $('toggle-items-btn');
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : section.classList.contains('hidden');
    section.classList.toggle('hidden', !shouldOpen);
    btn.setAttribute('aria-expanded', String(shouldOpen));
    btn.textContent = shouldOpen ? '− Hide Item Details' : '+ Add Item Details (Optional)';
    if (shouldOpen && $('tx-items-list').children.length === 0) {
      addItemRow();
    }
  }

  function recalculateAmountFromItems() {
    const priceInputs = $('tx-items-list').querySelectorAll('.item-price-input');
    let sum = 0;
    let hasPositivePrice = false;
    priceInputs.forEach((input) => {
      const val = Number(input.value);
      if (Number.isFinite(val) && val > 0) {
        sum += val;
        hasPositivePrice = true;
      }
    });
    if (hasPositivePrice) {
      $('tx-amount').value = String(Math.round(sum * 100) / 100);
    }
  }

  const QTY_UNITS = ['kg', 'g', 'L', 'ml', 'pcs', 'pkt', ''];

  function parseQtyParts(qtyStr) {
    const raw = String(qtyStr || '').trim();
    if (!raw) return { count: '', num: '', unit: 'kg' };

    const packMatch = raw.match(/^([\d.]+)\s*[×x]\s*([\d.]+)\s*([a-zA-Z]*)$/i);
    if (packMatch) {
      const count = packMatch[1];
      const num = packMatch[2];
      const unitCandidate = packMatch[3];
      const found = QTY_UNITS.find((u) => u.toLowerCase() === unitCandidate.toLowerCase());
      return { count, num, unit: found !== undefined ? found : '' };
    }

    const match = raw.match(/^([\d.]+)\s*([a-zA-Z]*)$/);
    if (match) {
      const num = match[1];
      const unitCandidate = match[2];
      const found = QTY_UNITS.find((u) => u.toLowerCase() === unitCandidate.toLowerCase());
      return { count: '', num, unit: found !== undefined ? found : '' };
    }
    return { count: '', num: raw, unit: '' };
  }

  function formatQtyParts(numStr, unit, countStr = '') {
    const n = String(numStr || '').trim();
    const c = String(countStr || '').trim();
    const sizePart = n ? (unit ? `${n} ${unit}` : n) : '';
    if (c && sizePart) return `${c} × ${sizePart}`;
    if (sizePart) return sizePart;
    if (c) return `${c} pkt`;
    return '';
  }

  function addItemRow(item = {}) {
    const list = $('tx-items-list');
    const row = document.createElement('div');
    row.className = 'item-row';
    const { count, num, unit } = parseQtyParts(item.qty);
    const unitOptions = QTY_UNITS.map((u) => {
      const label = u || '—';
      const selected = u === unit ? ' selected' : '';
      return `<option value="${u}"${selected}>${label}</option>`;
    }).join('');

    row.innerHTML = `
      <div class="item-row-top">
        <input type="text" class="item-input item-name-input" placeholder="Item (e.g. Refine, Aloo)" maxlength="50" value="${escapeHTML(item.name || '')}" />
        <button type="button" class="remove-item-btn" aria-label="Remove item">&times;</button>
      </div>
      <div class="item-row-bottom">
        <div class="qty-unit-wrap">
          <input type="number" class="qty-num-input item-qty-num" placeholder="Size" min="0" step="any" inputmode="decimal" value="${escapeHTML(num)}" />
          <select class="unit-select item-qty-unit" aria-label="Unit">${unitOptions}</select>
        </div>
        <div class="qty-count-wrap">
          <span class="item-price-prefix">&times;</span>
          <input type="number" class="item-price-input item-qty-count" placeholder="Pkts" min="1" step="1" inputmode="numeric" value="${escapeHTML(count)}" />
        </div>
        <div class="item-price-wrap">
          <span class="item-price-prefix">₹</span>
          <input type="number" class="item-price-input" placeholder="0" min="0" step="0.01" inputmode="decimal" value="${item.price > 0 ? String(item.price) : ''}" />
        </div>
      </div>
    `;

    row.querySelector('.item-price-wrap .item-price-input').addEventListener('input', recalculateAmountFromItems);
    row.querySelector('.remove-item-btn').addEventListener('click', () => {
      row.remove();
      recalculateAmountFromItems();
    });

    list.appendChild(row);
  }

  function collectItemsFromForm() {
    const rows = $('tx-items-list').querySelectorAll('.item-row');
    const items = [];
    rows.forEach((row) => {
      const name = row.querySelector('.item-name-input').value.trim();
      const qtyNum = row.querySelector('.item-qty-num').value.trim();
      const qtyUnit = row.querySelector('.item-qty-unit').value;
      const qtyCount = row.querySelector('.item-qty-count').value.trim();
      const qty = formatQtyParts(qtyNum, qtyUnit, qtyCount);
      const priceVal = Number(row.querySelector('.item-price-wrap .item-price-input').value);
      const price = Number.isFinite(priceVal) && priceVal >= 0 ? Math.round(priceVal * 100) / 100 : 0;
      if (name || price > 0) {
        items.push({ name: name || 'Item', qty, price });
      }
    });
    return items;
  }

  function openTxDetailModal(tx) {
    activeDetailTx = tx;
    const cat = getCategoryMeta(tx.category);
    const title = tx.note && tx.note.trim() ? tx.note.trim() : cat.label;
    const sign = tx.type === 'income' ? '+' : '-';

    const iconEl = $('detail-cat-icon');
    iconEl.innerHTML = cat.icon;
    iconEl.style.color = cat.color;

    const timeStr = formatDisplayTime(tx.time, tx.createdAt);
    const fuelPart = Number(tx.fuelLitres) > 0 ? ` · ${tx.fuelLitres} L` : '';
    $('detail-title').textContent = title;
    $('detail-subtitle').textContent = `${cat.label}${fuelPart} · ${tx.mode || 'UPI'}`;
    $('detail-date').textContent = timeStr
      ? `${formatGroupDate(tx.date)}, ${timeStr}`
      : formatGroupDate(tx.date);

    const amountEl = $('detail-amount');
    amountEl.textContent = `${sign}${formatINR(tx.amount)}`;
    amountEl.className = `detail-amount ${tx.type}`;

    const itemsWrap = $('detail-items-wrap');
    const itemsList = $('detail-items-list');
    itemsList.innerHTML = '';

    if (Array.isArray(tx.items) && tx.items.length > 0) {
      itemsWrap.classList.remove('hidden');
      for (const item of tx.items) {
        const row = document.createElement('div');
        row.className = 'detail-item-row';
        const qtySpan = item.qty ? `<span class="detail-item-qty">(${escapeHTML(item.qty)})</span>` : '';
        row.innerHTML = `
          <div>
            <span class="detail-item-name">${escapeHTML(item.name || 'Item')}</span>${qtySpan}
          </div>
          <span class="detail-item-price">${formatINR(item.price || 0)}</span>
        `;
        itemsList.appendChild(row);
      }
    } else {
      itemsWrap.classList.add('hidden');
    }

    $('tx-detail-modal').classList.remove('hidden');
  }

  function closeTxDetailModal() {
    $('tx-detail-modal').classList.add('hidden');
    activeDetailTx = null;
  }

  function openTxModal(existingTx = null) {
    const isEdit = Boolean(existingTx);
    $('tx-modal-title').textContent = isEdit ? 'Edit Transaction' : 'Add Transaction';
    $('save-tx-btn').textContent = isEdit ? 'Update Transaction' : 'Save Transaction';
    $('delete-tx-btn').classList.toggle('hidden', !isEdit);
    $('tx-items-list').innerHTML = '';

    if (isEdit) {
      $('tx-id').value = existingTx.id;
      $('tx-amount').value = String(existingTx.amount);
      $('tx-note').value = existingTx.note || '';
      $('tx-date').value = existingTx.date;
      $('tx-time').value = existingTx.time || '';
      $('tx-fuel-litres').value = Number(existingTx.fuelLitres) > 0 ? String(existingTx.fuelLitres) : '';
      setFormType(existingTx.type);
      setFormMode(existingTx.mode || 'UPI');
      state.formCategory = existingTx.category || 'Other';

      if (Array.isArray(existingTx.items) && existingTx.items.length > 0) {
        toggleItemsSection(true);
        existingTx.items.forEach((item) => addItemRow(item));
      } else {
        toggleItemsSection(false);
      }
    } else {
      $('tx-id').value = '';
      $('tx-amount').value = '';
      $('tx-note').value = '';
      $('tx-date').value = getTodayISO();
      $('tx-time').value = getCurrentTimeHHMM();
      $('tx-fuel-litres').value = '';
      setFormType('expense');
      setFormMode('UPI');
      state.formCategory = 'Food';
      toggleItemsSection(false);
    }

    renderCategoryGrid();
    $('tx-modal').classList.remove('hidden');
    setTimeout(() => $('tx-amount').focus(), 60);
  }

  function closeTxModal() {
    $('tx-modal').classList.add('hidden');
  }

  function openConfirmDialog({ title, message, okLabel = 'Confirm', onConfirm }) {
    $('confirm-title').textContent = title;
    $('confirm-message').textContent = message;
    $('confirm-ok-btn').textContent = okLabel;
    confirmCallback = onConfirm;
    $('confirm-modal').classList.remove('hidden');
  }

  function closeConfirmDialog() {
    $('confirm-modal').classList.add('hidden');
    confirmCallback = null;
  }

  function handleSaveTransaction(e) {
    e.preventDefault();
    const id = $('tx-id').value.trim();
    const amount = Number($('tx-amount').value);
    const note = $('tx-note').value.trim();
    const date = $('tx-date').value;
    const time = $('tx-time').value || getCurrentTimeHHMM();

    if (!Number.isFinite(amount) || amount <= 0) {
      showToast('Please enter a valid amount');
      return;
    }
    if (!date) {
      showToast('Please select a date');
      return;
    }

    const items = collectItemsFromForm();
    const fuelVal = Number($('tx-fuel-litres').value);
    const fuelLitres =
      state.formCategory === 'Travel/Fuel' && Number.isFinite(fuelVal) && fuelVal > 0
        ? Math.round(fuelVal * 100) / 100
        : 0;

    if (id) {
      const idx = state.transactions.findIndex((t) => t.id === id);
      if (idx !== -1) {
        const updated = {
          ...state.transactions[idx],
          type: state.formType,
          amount: Math.round(amount * 100) / 100,
          note,
          date,
          time,
          mode: state.formMode,
          category: state.formCategory
        };
        if (items.length > 0) updated.items = items;
        else delete updated.items;
        if (fuelLitres > 0) updated.fuelLitres = fuelLitres;
        else delete updated.fuelLitres;
        state.transactions[idx] = updated;
        showToast('Transaction updated');
      }
    } else {
      const newTx = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        type: state.formType,
        amount: Math.round(amount * 100) / 100,
        note,
        date,
        time,
        mode: state.formMode,
        category: state.formCategory,
        createdAt: Date.now()
      };
      if (items.length > 0) newTx.items = items;
      if (fuelLitres > 0) newTx.fuelLitres = fuelLitres;
      state.transactions.push(newTx);
      showToast('Transaction added');
    }

    saveTransactions();
    closeTxModal();
    renderActiveView();
  }

  function unlinkRashanByTxId(txId) {
    if (!txId) return;
    let changed = false;
    for (const key of Object.keys(state.rashanLists)) {
      const list = state.rashanLists[key];
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (item && item.loggedTxId === txId) {
          item.logged = false;
          delete item.loggedTxId;
          changed = true;
        }
      }
    }
    if (changed) saveRashanLists();
  }

  function handleDeleteTransaction() {
    const id = $('tx-id').value.trim();
    if (!id) return;

    openConfirmDialog({
      title: 'Delete Transaction',
      message: 'Are you sure you want to delete this transaction?',
      okLabel: 'Delete',
      onConfirm: () => {
        state.transactions = state.transactions.filter((t) => t.id !== id);
        unlinkRashanByTxId(id);
        saveTransactions();
        closeTxModal();
        renderActiveView();
        showToast('Transaction deleted');
      }
    });
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportJSON() {
    const payload = {
      app: 'KharchaLog',
      version: 1,
      exportedAt: new Date().toISOString(),
      monthlyBudget: state.monthlyBudget,
      theme: state.theme,
      transactions: state.transactions,
      rashanLists: state.rashanLists
    };
    downloadFile(
      `kharchalog-backup-${getTodayISO()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    showToast('JSON backup exported');
  }

  function importJSONFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const rawList = Array.isArray(parsed) ? parsed : parsed?.transactions;

        if (!Array.isArray(rawList)) {
          showToast('Invalid backup format');
          return;
        }

        const validTxs = rawList
          .filter(isValidTransaction)
          .map((tx) => {
            const cleanTx = {
              id: tx.id ? String(tx.id) : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              type: tx.type,
              amount: Math.round(Number(tx.amount) * 100) / 100,
              note: typeof tx.note === 'string' ? tx.note.slice(0, 80) : '',
              date: tx.date,
              time: typeof tx.time === 'string' && /^\d{2}:\d{2}$/.test(tx.time) ? tx.time : '',
              mode: VALID_MODES.includes(tx.mode) ? tx.mode : 'UPI',
              category: CATEGORIES.some((c) => c.id === tx.category) ? tx.category : 'Other',
              createdAt: Number.isFinite(tx.createdAt) ? tx.createdAt : Date.now()
            };
            if (Number.isFinite(Number(tx.fuelLitres)) && Number(tx.fuelLitres) > 0) {
              cleanTx.fuelLitres = Math.round(Number(tx.fuelLitres) * 100) / 100;
            }
            if (Array.isArray(tx.items)) {
              const cleanItems = tx.items
                .filter((it) => it && typeof it === 'object' && (it.name || Number(it.price) > 0))
                .map((it) => ({
                  name: typeof it.name === 'string' ? it.name.slice(0, 50) : 'Item',
                  qty: typeof it.qty === 'string' ? it.qty.slice(0, 25) : '',
                  price: Number.isFinite(Number(it.price)) && Number(it.price) >= 0 ? Math.round(Number(it.price) * 100) / 100 : 0
                }));
              if (cleanItems.length > 0) cleanTx.items = cleanItems;
            }
            return cleanTx;
          });

        if (rawList.length > 0 && validTxs.length === 0) {
          showToast('No valid transactions found in file');
          return;
        }

        state.transactions = validTxs;
        saveTransactions();

        if (!Array.isArray(parsed) && Number.isFinite(Number(parsed.monthlyBudget)) && Number(parsed.monthlyBudget) >= 0) {
          state.monthlyBudget = Number(parsed.monthlyBudget);
          saveBudget();
        }

        if (!Array.isArray(parsed) && parsed.rashanLists && typeof parsed.rashanLists === 'object' && !Array.isArray(parsed.rashanLists)) {
          const cleanLists = {};
          for (const [k, arr] of Object.entries(parsed.rashanLists)) {
            if (!Array.isArray(arr)) continue;
            cleanLists[k] = arr
              .filter((it) => it && typeof it === 'object' && typeof it.name === 'string')
              .map((it) => {
                const cleanItem = {
                  id: it.id ? String(it.id) : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                  name: it.name.slice(0, 50),
                  qty: typeof it.qty === 'string' ? it.qty.slice(0, 30) : '',
                  amount: Number.isFinite(Number(it.amount)) && Number(it.amount) >= 0 ? Math.round(Number(it.amount) * 100) / 100 : 0,
                  bought: Boolean(it.bought),
                  logged: Boolean(it.logged)
                };
                if (cleanItem.logged && typeof it.loggedTxId === 'string' && it.loggedTxId) {
                  cleanItem.loggedTxId = it.loggedTxId;
                }
                return cleanItem;
              });
          }
          state.rashanLists = cleanLists;
          saveRashanLists();
        }

        renderActiveView();
        showToast(`Imported ${validTxs.length} transactions`);
      } catch {
        showToast('Could not parse JSON file');
      }
    };
    reader.readAsText(file);
  }

  function exportCSV() {
    if (state.transactions.length === 0) {
      showToast('No transactions to export');
      return;
    }

    const csvEscape = (val) => {
      const str = String(val ?? '');
      if (/[",\n]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const sorted = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
    const lines = ['Date,Time,Type,Category,Payment Mode,Note,Amount (INR),Items'];

    for (const tx of sorted) {
      const fuelInfo = Number(tx.fuelLitres) > 0 ? `Fuel: ${tx.fuelLitres} L` : '';
      const itemsList = Array.isArray(tx.items)
        ? tx.items
            .map((it) => `${it.name}${it.qty ? ` (${it.qty})` : ''}: ${it.price}`)
            .join('; ')
        : '';
      const itemsSummary = [fuelInfo, itemsList].filter(Boolean).join(' | ');

      lines.push(
        [
          tx.date,
          formatDisplayTime(tx.time, tx.createdAt),
          tx.type,
          tx.category || 'Other',
          tx.mode || 'UPI',
          tx.note || '',
          tx.amount,
          itemsSummary
        ]
          .map(csvEscape)
          .join(',')
      );
    }

    downloadFile(`kharchalog-report-${getTodayISO()}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
    showToast('CSV report exported');
  }

  function bindEvents() {
    // Bottom nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Month switcher
    $('prev-month-btn').addEventListener('click', () => {
      state.selectedMonth -= 1;
      if (state.selectedMonth < 0) {
        state.selectedMonth = 11;
        state.selectedYear -= 1;
      }
      renderActiveView();
    });

    $('next-month-btn').addEventListener('click', () => {
      state.selectedMonth += 1;
      if (state.selectedMonth > 11) {
        state.selectedMonth = 0;
        state.selectedYear += 1;
      }
      renderActiveView();
    });

    // Home quick links
    $('see-all-btn').addEventListener('click', () => switchView('history'));
    $('quick-edit-budget-btn').addEventListener('click', () => {
      switchView('settings');
      setTimeout(() => $('budget-input').focus(), 80);
    });

    // History search
    $('history-search').addEventListener('input', (e) => {
      state.historySearch = e.target.value;
      $('clear-search-btn').classList.toggle('hidden', !state.historySearch);
      renderHistory();
    });

    $('clear-search-btn').addEventListener('click', () => {
      state.historySearch = '';
      $('history-search').value = '';
      $('clear-search-btn').classList.add('hidden');
      renderHistory();
    });

    // FAB & Modal
    $('fab-add').addEventListener('click', () => openTxModal(null));
    $('close-tx-modal').addEventListener('click', closeTxModal);
    $('tx-modal').addEventListener('click', (e) => {
      if (e.target === $('tx-modal')) closeTxModal();
    });

    $('toggle-items-btn').addEventListener('click', () => toggleItemsSection());
    $('add-item-row-btn').addEventListener('click', () => addItemRow());

    // Detail Modal
    $('close-detail-modal').addEventListener('click', closeTxDetailModal);
    $('tx-detail-modal').addEventListener('click', (e) => {
      if (e.target === $('tx-detail-modal')) closeTxDetailModal();
    });
    $('detail-edit-btn').addEventListener('click', () => {
      const tx = activeDetailTx;
      closeTxDetailModal();
      if (tx) openTxModal(tx);
    });
    $('detail-delete-btn').addEventListener('click', () => {
      const tx = activeDetailTx;
      if (!tx) return;
      openConfirmDialog({
        title: 'Delete Transaction',
        message: 'Are you sure you want to delete this transaction?',
        okLabel: 'Delete',
        onConfirm: () => {
          state.transactions = state.transactions.filter((t) => t.id !== tx.id);
          unlinkRashanByTxId(tx.id);
          saveTransactions();
          closeTxDetailModal();
          renderActiveView();
          showToast('Transaction deleted');
        }
      });
    });

    $('type-expense-btn').addEventListener('click', () => {
      setFormType('expense');
      renderCategoryGrid();
    });

    $('type-income-btn').addEventListener('click', () => {
      setFormType('income');
      renderCategoryGrid();
    });

    document.querySelectorAll('.mode-pill').forEach((btn) => {
      btn.addEventListener('click', () => setFormMode(btn.dataset.mode));
    });

    $('tx-form').addEventListener('submit', handleSaveTransaction);
    $('delete-tx-btn').addEventListener('click', handleDeleteTransaction);

    // Settings
    $('theme-toggle').addEventListener('change', (e) => {
      applyTheme(e.target.checked ? 'dark' : 'light');
    });

    $('budget-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = Number($('budget-input').value);
      if (!Number.isFinite(val) || val < 0) {
        showToast('Enter a valid budget amount');
        return;
      }
      state.monthlyBudget = Math.round(val);
      saveBudget();
      showToast(state.monthlyBudget > 0 ? 'Monthly budget saved' : 'Budget limit cleared');
    });

    $('export-json-btn').addEventListener('click', exportJSON);
    $('import-json-btn').addEventListener('click', () => $('import-file-input').click());
    $('import-file-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importJSONFile(file);
      e.target.value = '';
    });
    $('export-csv-btn').addEventListener('click', exportCSV);

    // Rashan Monthly Budget List
    $('rashan-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('rashan-name').value.trim();
      const qtyNum = $('rashan-qty-num').value.trim();
      const qtyUnit = $('rashan-qty-unit').value;
      const qtyCount = $('rashan-qty-count').value.trim();
      const qty = formatQtyParts(qtyNum, qtyUnit, qtyCount);
      const amount = Number($('rashan-amount').value);

      if (!name) return;
      if (!Number.isFinite(amount) || amount < 0) {
        showToast('Enter a valid amount');
        return;
      }

      const key = getMonthKey();
      const current = getRashanItems();
      current.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        qty,
        amount: Math.round(amount * 100) / 100,
        bought: false
      });
      state.rashanLists[key] = current;
      saveRashanLists();

      $('rashan-name').value = '';
      $('rashan-qty-num').value = '';
      $('rashan-qty-count').value = '';
      $('rashan-amount').value = '';
      $('rashan-name').focus();
      renderRashan();
    });

    $('rashan-copy-prev-btn').addEventListener('click', () => {
      let prevMonth = state.selectedMonth - 1;
      let prevYear = state.selectedYear;
      if (prevMonth < 0) {
        prevMonth = 11;
        prevYear -= 1;
      }
      const prevItems = getRashanItems(prevYear, prevMonth);
      if (prevItems.length === 0) {
        showToast('No rashan items found in previous month');
        return;
      }
      const key = getMonthKey();
      const current = getRashanItems();
      const copied = prevItems.map((it) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: it.name,
        qty: it.qty || '',
        amount: Number(it.amount) || 0,
        bought: false
      }));
      state.rashanLists[key] = [...current, ...copied];
      saveRashanLists();
      renderRashan();
      showToast(`Copied ${copied.length} items from last month`);
    });

    $('rashan-log-expense-btn').addEventListener('click', () => {
      const boughtItems = getRashanItems().filter((it) => it.bought && !it.logged);
      if (boughtItems.length === 0) return;
      const total = boughtItems.reduce((sum, it) => sum + (Number(it.amount) || 0), 0);
      if (total <= 0) {
        showToast('Bought items have ₹0 total');
        return;
      }

      const roundedTotal = Math.round(total * 100) / 100;
      const itemWord = boughtItems.length === 1 ? 'item' : 'items';

      openConfirmDialog({
        title: 'Log Rashan Expense',
        message: `Log ${boughtItems.length} ${itemWord} totaling ${formatINR(roundedTotal)} as a Groceries / Sabzi expense?`,
        okLabel: 'Log Expense',
        onConfirm: () => {
          const txId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          const newTx = {
            id: txId,
            type: 'expense',
            amount: roundedTotal,
            note: `Monthly Rashan (${boughtItems.length} ${itemWord})`,
            date: getTodayISO(),
            time: getCurrentTimeHHMM(),
            mode: 'UPI',
            category: 'Groceries / Sabzi',
            items: boughtItems.map((it) => ({
              name: it.name,
              qty: it.qty || '',
              price: Number(it.amount) || 0
            })),
            createdAt: Date.now()
          };
          state.transactions.push(newTx);
          for (const it of boughtItems) {
            it.logged = true;
            it.loggedTxId = txId;
          }
          saveTransactions();
          saveRashanLists();
          renderRashan();
          showToast(`Logged ${formatINR(newTx.amount)} to Groceries / Sabzi`);
        }
      });
    });

    // Clear All Data
    $('clear-data-btn').addEventListener('click', () => {
      openConfirmDialog({
        title: 'Clear All Data',
        message: 'This will permanently delete all transactions, rashan lists, and reset your monthly budget. This cannot be undone.',
        okLabel: 'Clear Everything',
        onConfirm: () => {
          state.transactions = [];
          state.monthlyBudget = 0;
          state.rashanLists = {};
          saveTransactions();
          saveBudget();
          saveRashanLists();
          renderActiveView();
          showToast('All data cleared');
        }
      });
    });

    // Confirmation Dialog
    $('confirm-cancel-btn').addEventListener('click', closeConfirmDialog);
    $('confirm-modal').addEventListener('click', (e) => {
      if (e.target === $('confirm-modal')) closeConfirmDialog();
    });
    $('confirm-ok-btn').addEventListener('click', () => {
      const cb = confirmCallback;
      closeConfirmDialog();
      if (typeof cb === 'function') cb();
    });

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('confirm-modal').classList.contains('hidden')) closeConfirmDialog();
        else if (!$('tx-detail-modal').classList.contains('hidden')) closeTxDetailModal();
        else if (!$('tx-modal').classList.contains('hidden')) closeTxModal();
      }
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Ignore registration errors in unsupported/file:// contexts
        });
      });
    }
  }

  function init() {
    loadState();
    applyTheme(state.theme);
    bindEvents();
    renderActiveView();
    registerServiceWorker();
  }

  init();
})();

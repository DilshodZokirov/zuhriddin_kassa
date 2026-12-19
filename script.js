const i18n = {
    ru: {
        pageTitle: 'KassaPulse — Учет магазина',
        authSubtitle: 'Вход в личный кабинет магазина',
        tabLogin: 'Вход',
        tabRegister: 'Регистрация',
        labelLogin: 'Логин магазина',
        labelPassword: 'Пароль',
        labelShopName: 'Название магазина',
        phShopName: 'Baraka Market',
        btnLogin: 'Войти',
        btnRegister: 'Создать аккаунт',
        demoCredsPrefix: 'Демо-аккаунт:',
        btnDemoLogin: 'Войти в демо-аккаунт',
        errInvalidCreds: 'Неверный логин или пароль',
        errUserExists: 'Такой логин уже занят',
        btnLogout: 'Выйти',
        reportCurrency: 'Валюта отчета:',
        currUzsOpt: 'UZS (сум)',
        sumUnit: 'сум',
        periodDay: 'Сегодня',
        periodWeek: 'Неделя',
        periodMonth: 'Этот месяц',
        periodYear: 'Этот год',
        periodNames: { day: 'день', week: 'неделю', month: 'месяц', year: 'год' },
        profitTitle: (p) => `Чистая прибыль (за ${p})`,
        cardExpense: 'Потрачено на оптовый закуп',
        cardIncome: 'Общая выручка (продажи)',
        cardCompare: 'Сравнение с прошлым месяцем',
        statusPlus: 'Магазин в плюсе',
        statusMinus: 'Магазин в минусе',
        statusZero: 'В нуле',
        expCount: (n) => `${n} закупок`,
        incCount: (n) => `${n} поступлений`,
        noPrevMonth: 'За прошлый месяц нет записей',
        betterPrev: (pct) => `Лучше прошлого на ${pct}%`,
        worsePrev: (pct) => `Хуже прошлого на ${pct}%`,
        samePrev: 'На уровне прошлого месяца',
        formTitle: 'Добавить запись',
        labelType: 'Тип операции',
        optExpense: 'Оптовый закуп (Расход)',
        optIncome: 'Выручка / Продажи (Доход)',
        labelQty: 'Количество (штук)',
        labelUnitCost: 'Цена за 1 шт. (почем купили)',
        labelTotalIncome: 'Сумма выручки',
        labelSellPrice: 'Цена продажи за 1 шт. (по желанию)',
        labelDate: 'Дата',
        labelDesc: 'Товар / Комментарий (необязательно)',
        phAmountExpense: '25 000',
        phAmountIncome: '500 000',
        phSellPrice: '35 000',
        phDesc: 'Сахар, напитки...',
        btnSave: 'Сохранить запись',
        historyTitle: 'История операций',
        btnClear: 'Очистить всё',
        thDate: 'Дата',
        thType: 'Тип',
        thDesc: 'Описание',
        thAmount: 'Сумма',
        emptyState: 'Пока нет записей за выбранный период.',
        badgeIncome: 'Доход',
        badgeExpense: 'Закуп',
        deleteTitle: 'Удалить',
        totalCostHint: (unit, qty, total) => `Всего ушло: <strong>${total}</strong> (${unit} × ${qty})`,
        totalFromSell: (total, profit, isPos) =>
            `Всего с продажи: <strong>${total}</strong> (<span class="${isPos ? 'profit-pos' : 'profit-neg'}">${isPos ? '+' : ''}${profit}</span>)`,
        monthSummaryTitle: 'Сводка по месяцам:',
        prevMonthLabel: 'Прошлый месяц:',
        thisMonthLabel: 'Этот месяц:',
        diffLabel: 'Разница:',
        buyMeta: (qty, unit) => `${qty} шт. × ${unit}`,
        sellMeta: (unit, total) => `Продажа: ${unit}/шт (всего ${total})`,
        confirmClear: 'Точно удалить все записи в этом аккаунте?'
    },
    uz: {
        pageTitle: 'KassaPulse — Do‘kon hisobi',
        authSubtitle: 'Do‘kon shaxsiy kabinetiga kirish',
        tabLogin: 'Kirish',
        tabRegister: 'Ro‘yxatdan o‘tish',
        labelLogin: 'Do‘kon logini',
        labelPassword: 'Parol',
        labelShopName: 'Do‘kon nomi',
        phShopName: 'Baraka Market',
        btnLogin: 'Kirish',
        btnRegister: 'Akkount yaratish',
        demoCredsPrefix: 'Demo akkount:',
        btnDemoLogin: 'Demo akkountga kirish',
        errInvalidCreds: 'Login yoki parol noto‘g‘ri',
        errUserExists: 'Bu login band',
        btnLogout: 'Chiqish',
        reportCurrency: 'Hisobot valyutasi:',
        currUzsOpt: "UZS (so'm)",
        sumUnit: "so'm",
        periodDay: 'Bugun',
        periodWeek: 'Hafta',
        periodMonth: 'Bu oy',
        periodYear: 'Bu yil',
        periodNames: { day: 'kun', week: 'hafta', month: 'oy', year: 'yil' },
        profitTitle: (p) => `Sof foyda (bu ${p})`,
        cardExpense: 'Ulgurji xaridga ketgan summa',
        cardIncome: 'Umumiy tushum (sotuv)',
        cardCompare: 'O‘tgan oy bilan taqqoslash',
        statusPlus: 'Do‘kon foydada',
        statusMinus: 'Do‘kon zararda',
        statusZero: 'Nolda',
        expCount: (n) => `${n} ta xarid`,
        incCount: (n) => `${n} ta tushum`,
        noPrevMonth: 'O‘tgan oy uchun yozuvlar yo‘q',
        betterPrev: (pct) => `O‘tgan oydan ${pct}% yaxshiroq`,
        worsePrev: (pct) => `O‘tgan oydan ${pct}% kamroq`,
        samePrev: 'O‘tgan oy bilan teng',
        formTitle: 'Yozuv qo‘shish',
        labelType: 'Operatsiya turi',
        optExpense: 'Ulgurji xarid (Xarajat)',
        optIncome: 'Tushum / Sotuv (Daromad)',
        labelQty: 'Soni (dona)',
        labelUnitCost: '1 dona narxi (qanchadan oldingiz)',
        labelTotalIncome: 'Tushum summasi',
        labelSellPrice: '1 dona sotish narxi (ixtiyoriy)',
        labelDate: 'Sana',
        labelDesc: 'Mahsulot / Izoh (ixtiyoriy)',
        phAmountExpense: '25 000',
        phAmountIncome: '500 000',
        phSellPrice: '35 000',
        phDesc: 'Shakar, ichimliklar...',
        btnSave: 'Saqlash',
        historyTitle: 'Operatsiyalar tarixi',
        btnClear: 'Hammasini tozalash',
        thDate: 'Sana',
        thType: 'Turi',
        thDesc: 'Tavsif',
        thAmount: 'Summa',
        emptyState: 'Tanlangan davr uchun hozircha yozuvlar yo‘q.',
        badgeIncome: 'Daromad',
        badgeExpense: 'Xarid',
        deleteTitle: 'O‘chirish',
        totalCostHint: (unit, qty, total) => `Jami ketdi: <strong>${total}</strong> (${unit} × ${qty})`,
        totalFromSell: (total, profit, isPos) =>
            `Sotuvdan jami: <strong>${total}</strong> (<span class="${isPos ? 'profit-pos' : 'profit-neg'}">${isPos ? '+' : ''}${profit}</span>)`,
        monthSummaryTitle: 'Oylar bo‘yicha qisqa hisobot:',
        prevMonthLabel: 'O‘tgan oy:',
        thisMonthLabel: 'Bu oy:',
        diffLabel: 'Farq:',
        buyMeta: (qty, unit) => `${qty} dona × ${unit}`,
        sellMeta: (unit, total) => `Sotuv: ${unit}/dona (jami ${total})`,
        confirmClear: 'Bu akkountdagi barcha yozuvlarni o‘chirmoqchimisiz?'
    }
};

function formatNumberWithSpaces(raw) {
    const cleaned = String(raw).replace(/[^\d.,]/g, '').replace(',', '.');
    if (!cleaned) return '';
    const parts = cleaned.split('.');
    const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    if (parts.length > 1) {
        return `${intPart}.${parts[1].slice(0, 2)}`;
    }
    return intPart;
}

function parseFormattedNumber(val) {
    if (typeof val === 'number') return val;
    const cleaned = String(val).replace(/\s+/g, '').replace(',', '.');
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? num : 0;
}

function attachSpaceFormatter(inputEl) {
    inputEl.addEventListener('input', () => {
        const formatted = formatNumberWithSpaces(inputEl.value);
        if (inputEl.value !== formatted) {
            inputEl.value = formatted;
        }
    });
}

function getDemoTransactions() {
    const now = new Date();
    const fmt = (y, m, d) => new Date(y, m, d).toISOString().split('T')[0];
    const y = now.getFullYear(), m = now.getMonth(), d = now.getDate();

    return [
        { id: 1, type: 'expense', amount: 1200, unitCost: 12, currency: 'USD', date: fmt(y, m - 1, 5), desc: 'Ichimliklar', qty: 100, sellPrice: 15 },
        { id: 2, type: 'income', amount: 19500000, unitCost: 19500000, currency: 'UZS', date: fmt(y, m - 1, 20), desc: 'Tushum' },
        { id: 3, type: 'expense', amount: 125000, unitCost: 25000, currency: 'UZS', date: fmt(y, m, Math.max(1, d - 3)), desc: '', qty: 5, sellPrice: 35000 },
        { id: 4, type: 'expense', amount: 300, unitCost: 10, currency: 'USD', date: fmt(y, m, Math.max(1, d - 1)), desc: 'Xo‘jalik mollari', qty: 30, sellPrice: 14 },
        { id: 5, type: 'income', amount: 16200000, unitCost: 16200000, currency: 'UZS', date: fmt(y, m, d), desc: 'Do‘kon tushumi' }
    ];
}

function seedKassaPulseDefaults(username) {
    const slug = String(username || 'demo').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '_') || 'demo';
    const inventoryKey = 'kassapulse_inventory_v1_' + slug;
    const customerKey = 'kassapulse_customers_v1_' + slug;
    const txKey = 'shop_tx_' + slug;
    const readList = (key) => { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
    const demoProducts = [
        {id:'kp-demo-001',name:'Coca-Cola 1.5L',barcode:'4780012345011',category:'Ichimliklar',cost:9000,price:12000,stock:24,min:5},
        {id:'kp-demo-002',name:'Mineral suv 1L',barcode:'4780012345012',category:'Ichimliklar',cost:2500,price:4000,stock:40,min:8},
        {id:'kp-demo-003',name:'Shakar 1 kg',barcode:'4780012345013',category:'Oziq-ovqat',cost:11000,price:14000,stock:18,min:5},
        {id:'kp-demo-004',name:'Guruch 1 kg',barcode:'4780012345014',category:'Oziq-ovqat',cost:14000,price:18000,stock:12,min:5},
        {id:'kp-demo-005',name:'Shokolad',barcode:'4780012345015',category:'Shirinliklar',cost:6000,price:8500,stock:3,min:5},
        {id:'kp-demo-006',name:'Idish yuvish geli',barcode:'4780012345016',category:'Maishiy kimyo',cost:15000,price:20000,stock:9,min:3}
    ];
    if (localStorage.getItem(inventoryKey + '_demo_seeded_v2') !== '1') {
        const items = readList(inventoryKey);
        const known = new Set(items.map(p => String(p.id || '')).concat(items.map(p => String(p.name || '').toLowerCase())));
        demoProducts.forEach(p => { if (!known.has(String(p.id)) && !known.has(p.name.toLowerCase())) items.push({...p}); });
        localStorage.setItem(inventoryKey, JSON.stringify(items));
        localStorage.setItem(inventoryKey + '_demo_seeded_v2', '1');
    }
    const demoCustomers = [
        {id:'kp-demo-customer-1',name:'Aziz Karimov',phone:'+998 90 123 45 67',debt:150000},
        {id:'kp-demo-customer-2',name:'Malika Savdo',phone:'+998 91 234 56 78',debt:75000},
        {id:'kp-demo-customer-3',name:'Naqd xaridor',phone:'',debt:0}
    ];
    if (localStorage.getItem(customerKey + '_demo_seeded_v2') !== '1') {
        const customers = readList(customerKey);
        const known = new Set(customers.map(c => String(c.id || '')).concat(customers.map(c => String(c.name || '').toLowerCase())));
        demoCustomers.forEach(c => { if (!known.has(String(c.id)) && !known.has(c.name.toLowerCase())) customers.push({...c}); });
        localStorage.setItem(customerKey, JSON.stringify(customers));
        localStorage.setItem(customerKey + '_demo_seeded_v2', '1');
    }
    if (localStorage.getItem(txKey + '_demo_seeded_v2') !== '1') {
        const transactions = readList(txKey);
        if (transactions.length === 0) {
            const demo = getDemoTransactions().map((t, i) => ({...t, id:'kp-demo-tx-' + (i + 1), desc:t.desc || (t.type === 'income' ? 'Demo: do‘kon tushumi' : 'Demo: mahsulot xaridi')}));
            localStorage.setItem(txKey, JSON.stringify(demo));
        }
        localStorage.setItem(txKey + '_demo_seeded_v2', '1');
    }
}

function getUsers() {
    const saved = JSON.parse(localStorage.getItem('shop_users')) || {};
    if (!saved.demo) {
        saved.demo = { password: '1234', shopName: 'Demo Market' };
        localStorage.setItem('shop_users', JSON.stringify(saved));
    }
    if (!localStorage.getItem('shop_tx_demo')) {
        localStorage.setItem('shop_tx_demo', JSON.stringify(getDemoTransactions()));
    }
    return saved;
}

function saveUsers(users) {
    localStorage.setItem('shop_users', JSON.stringify(users));
}

function getTxKey(username) {
    const slug = String(username || 'demo').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '_') || 'demo';
    return `shop_tx_${slug}`;
}

function loadUserTransactions(username) {
    const key = getTxKey(username);
    let saved = localStorage.getItem(key);
    // Migrate older data stored with the original, un-normalized username key.
    const legacyKey = `shop_tx_${username}`;
    if (saved === null && legacyKey !== key) {
        const legacy = localStorage.getItem(legacyKey);
        if (legacy !== null) {
            saved = legacy;
            localStorage.setItem(key, legacy);
        }
    }
    try {
        const list = JSON.parse(saved || 'null');
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
}

function saveUserTransactions(username, list) {
    localStorage.setItem(getTxKey(username), JSON.stringify(list));
}

let users = getUsers();
// При запуске (Go Live / обновление страницы) всегда сначала открываем экран входа/регистрации
let currentUser = localStorage.getItem('shop_current_user');
let authMode = 'login';
let transactions = [];
let currentPeriod = 'month';
let currentLang = localStorage.getItem('shop_lang') || 'ru';
let currentTheme = localStorage.getItem('shop_theme') || 'light';
let displayCurrency = localStorage.getItem('shop_currency') || 'UZS';
let usdRate = Number(localStorage.getItem('shop_usd_rate')) || 12800;

const authScreen = document.getElementById('authScreen');
const appScreen = document.getElementById('appScreen');
const authForm = document.getElementById('authForm');
const authLogin = document.getElementById('authLogin');
const authPassword = document.getElementById('authPassword');
const authShopName = document.getElementById('authShopName');
const shopNameGroup = document.getElementById('shopNameGroup');
const authError = document.getElementById('authError');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const demoLoginBtn = document.getElementById('demoLoginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const currentShopLabel = document.getElementById('currentShopLabel');
const authThemeBtn = document.getElementById('authThemeBtn');
const appThemeBtn = document.getElementById('appThemeBtn');

const txForm = document.getElementById('txForm');
const txType = document.getElementById('txType');
const qtyGroup = document.getElementById('qtyGroup');
const sellPriceGroup = document.getElementById('sellPriceGroup');
const amountLabel = document.getElementById('amountLabel');
const txQty = document.getElementById('txQty');
const txAmount = document.getElementById('txAmount');
const txCurrency = document.getElementById('txCurrency');
const txSellPrice = document.getElementById('txSellPrice');
const txDate = document.getElementById('txDate');
const txDesc = document.getElementById('txDesc');
const totalCostHint = document.getElementById('totalCostHint');
const sellTotalHint = document.getElementById('sellTotalHint');
const displayCurrencyEl = document.getElementById('displayCurrency');
const usdRateEl = document.getElementById('usdRate');
const periodTabs = document.getElementById('periodTabs');
const txList = document.getElementById('txList');
const emptyState = document.getElementById('emptyState');

attachSpaceFormatter(txAmount);
attachSpaceFormatter(txSellPrice);
attachSpaceFormatter(usdRateEl);

txDate.valueAsDate = new Date();
displayCurrencyEl.value = displayCurrency;
usdRateEl.value = formatNumberWithSpaces(usdRate);

function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    const icon = currentTheme === 'dark' ? '☀️' : '🌙';
    authThemeBtn.textContent = icon;
    appThemeBtn.textContent = icon;
    localStorage.setItem('shop_theme', currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme();
}

authThemeBtn.addEventListener('click', toggleTheme);
appThemeBtn.addEventListener('click', toggleTheme);

function loginAs(username) {
    currentUser = username;
    localStorage.setItem('shop_current_user', username);
    seedKassaPulseDefaults(username);
    transactions = loadUserTransactions(username);
    showScreen();
    render();
    window.dispatchEvent(new CustomEvent('kassapulse:user-changed', { detail: username }));
}

function showScreen() {
    if (currentUser && users[currentUser]) {
        authScreen.style.display = 'none';
        appScreen.style.display = 'flex';
        currentShopLabel.textContent = `${users[currentUser].shopName} (@${currentUser})`;
    } else {
        currentUser = null;
        localStorage.removeItem('shop_current_user');
        authScreen.style.display = 'flex';
        appScreen.style.display = 'none';
    }
}

function saveSettings() {
    localStorage.setItem('shop_lang', currentLang);
    localStorage.setItem('shop_currency', displayCurrency);
    localStorage.setItem('shop_usd_rate', usdRate);
}

function convert(amount, fromCurr, toCurr = displayCurrency) {
    if (fromCurr === toCurr) return amount;
    if (fromCurr === 'USD' && toCurr === 'UZS') return amount * usdRate;
    if (fromCurr === 'UZS' && toCurr === 'USD') return amount / usdRate;
    return amount;
}

function formatMoney(amount, curr = displayCurrency) {
    const rounded = curr === 'UZS' ? Math.round(amount) : Number(amount.toFixed(2));
    const formatted = rounded.toLocaleString('ru-RU');
    const unit = currentLang === 'uz' ? "so'm" : 'сум';
    return curr === 'UZS' ? `${formatted} ${unit}` : `$${formatted}`;
}

function applyLanguage() {
    const t = i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (typeof t[key] === 'string') {
            el.textContent = t[key];
        }
    });

    authShopName.placeholder = t.phShopName;
    authSubmitBtn.textContent = authMode === 'login' ? t.btnLogin : t.btnRegister;
    txSellPrice.placeholder = t.phSellPrice;
    txDesc.placeholder = t.phDesc;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    updateFormMode();
    updateHints();
    if (currentUser) render();
    window.dispatchEvent(new Event('kassapulse:language-changed'));
}

function updateFormMode() {
    const t = i18n[currentLang];
    const isExpense = txType.value === 'expense';
    qtyGroup.style.display = isExpense ? 'block' : 'none';
    sellPriceGroup.style.display = isExpense ? 'block' : 'none';
    amountLabel.textContent = isExpense ? t.labelUnitCost : t.labelTotalIncome;
    txAmount.placeholder = isExpense ? t.phAmountExpense : t.phAmountIncome;
    updateHints();
}

function updateHints() {
    const t = i18n[currentLang];
    if (txType.value !== 'expense') {
        totalCostHint.innerHTML = '';
        sellTotalHint.innerHTML = '';
        return;
    }

    const qty = Math.max(1, parseInt(txQty.value, 10) || 1);
    const unitCost = parseFormattedNumber(txAmount.value);
    const totalCost = unitCost * qty;
    const sellPrice = parseFormattedNumber(txSellPrice.value);
    const curr = txCurrency.value;

    if (unitCost > 0) {
        totalCostHint.innerHTML = t.totalCostHint(
            formatMoney(unitCost, curr),
            qty,
            formatMoney(totalCost, curr)
        );
    } else {
        totalCostHint.innerHTML = '';
    }

    if (sellPrice > 0) {
        const totalSell = sellPrice * qty;
        const expectedProfit = totalSell - totalCost;
        sellTotalHint.innerHTML = t.totalFromSell(
            formatMoney(totalSell, curr),
            formatMoney(expectedProfit, curr),
            expectedProfit >= 0
        );
    } else {
        sellTotalHint.innerHTML = '';
    }
}

function isInPeriod(dateStr, period) {
    const d = new Date(dateStr + 'T00:00:00');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (period === 'day') return d.getTime() === today.getTime();
    if (period === 'week') {
        const weekAgo = new Date(today);
        weekAgo.setDate(today.getDate() - 6);
        return d >= weekAgo && d <= today;
    }
    if (period === 'month') {
        return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    }
    if (period === 'year') return d.getFullYear() === today.getFullYear();
    return true;
}

function getMonthStats(monthOffset = 0) {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const tMonth = target.getMonth();
    const tYear = target.getFullYear();

    let income = 0, expense = 0;
    transactions.forEach(tx => {
        const d = new Date(tx.date + 'T00:00:00');
        if (d.getMonth() === tMonth && d.getFullYear() === tYear) {
            const val = convert(tx.amount, tx.currency);
            if (tx.type === 'income') income += val;
            else expense += val;
        }
    });
    return { income, expense, profit: income - expense };
}

function render() {
    const t = i18n[currentLang];
    document.getElementById('profitTitle').textContent = t.profitTitle(t.periodNames[currentPeriod]);

    const filtered = transactions
        .filter(tx => isInPeriod(tx.date, currentPeriod))
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    let totalIncome = 0, totalExpense = 0;
    let incCount = 0, expCount = 0;

    filtered.forEach(tx => {
        const val = convert(tx.amount, tx.currency);
        if (tx.type === 'income') {
            totalIncome += val;
            incCount++;
        } else {
            totalExpense += val;
            expCount++;
        }
    });

    const profit = totalIncome - totalExpense;

    document.getElementById('profitValue').textContent = formatMoney(profit);
    const profitStatus = document.getElementById('profitStatus');
    if (profit > 0) {
        profitStatus.textContent = t.statusPlus;
        profitStatus.className = 'stat-sub plus';
    } else if (profit < 0) {
        profitStatus.textContent = t.statusMinus;
        profitStatus.className = 'stat-sub minus';
    } else {
        profitStatus.textContent = t.statusZero;
        profitStatus.className = 'stat-sub neutral';
    }

    document.getElementById('expenseValue').textContent = formatMoney(totalExpense);
    document.getElementById('expenseCount').textContent = t.expCount(expCount);

    document.getElementById('incomeValue').textContent = formatMoney(totalIncome);
    document.getElementById('incomeCount').textContent = t.incCount(incCount);

    const thisMonth = getMonthStats(0);
    const prevMonth = getMonthStats(-1);
    const diff = thisMonth.profit - prevMonth.profit;

    const compareValue = document.getElementById('compareValue');
    const compareStatus = document.getElementById('compareStatus');
    const detailBox = document.getElementById('monthDetailBox');

    compareValue.textContent = (diff > 0 ? '+' : '') + formatMoney(diff);

    if (prevMonth.income === 0 && prevMonth.expense === 0) {
        compareStatus.textContent = t.noPrevMonth;
        compareStatus.className = 'stat-sub neutral';
    } else if (diff > 0) {
        const pct = prevMonth.profit !== 0 ? Math.round((diff / Math.abs(prevMonth.profit)) * 100) : 100;
        compareStatus.textContent = t.betterPrev(pct);
        compareStatus.className = 'stat-sub plus';
    } else if (diff < 0) {
        const pct = prevMonth.profit !== 0 ? Math.round((Math.abs(diff) / Math.abs(prevMonth.profit)) * 100) : 100;
        compareStatus.textContent = t.worsePrev(pct);
        compareStatus.className = 'stat-sub minus';
    } else {
        compareStatus.textContent = t.samePrev;
        compareStatus.className = 'stat-sub neutral';
    }

    detailBox.innerHTML = `
        <strong>${t.monthSummaryTitle}</strong><br>
        • ${t.prevMonthLabel} <b>${formatMoney(prevMonth.profit)}</b><br>
        • ${t.thisMonthLabel} <b>${formatMoney(thisMonth.profit)}</b><br>
        • ${t.diffLabel} <b style="color:${diff >= 0 ? 'var(--green)' : 'var(--red)'}">${diff >= 0 ? '+' : ''}${formatMoney(diff)}</b>
    `;

    txList.innerHTML = '';
    if (filtered.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        filtered.forEach(tx => {
            const tr = document.createElement('tr');
            const isInc = tx.type === 'income';
            const convertedStr = tx.currency !== displayCurrency
                ? `<div class="tx-meta">≈ ${formatMoney(convert(tx.amount, tx.currency))}</div>`
                : '';

            let descHtml = tx.desc || '—';
            if (!isInc && tx.qty && tx.qty > 1) {
                const unitCost = tx.unitCost || (tx.amount / tx.qty);
                descHtml += `<div class="tx-meta">${t.buyMeta(tx.qty, formatMoney(unitCost, tx.currency))}</div>`;
            }
            if (!isInc && tx.sellPrice && tx.sellPrice > 0) {
                const qty = tx.qty || 1;
                const totalSell = tx.sellPrice * qty;
                descHtml += `<div class="tx-meta">${t.sellMeta(formatMoney(tx.sellPrice, tx.currency), formatMoney(totalSell, tx.currency))}</div>`;
            }

            tr.innerHTML = `
                <td>${tx.date}</td>
                <td><span class="badge ${isInc ? 'plus' : 'minus'}">${isInc ? t.badgeIncome : t.badgeExpense}</span></td>
                <td>${descHtml}</td>
                <td>
                    <strong style="color:${isInc ? 'var(--green)' : 'var(--red)'}">
                        ${isInc ? '+' : '-'}${formatMoney(tx.amount, tx.currency)}
                    </strong>
                    ${convertedStr}
                </td>
                <td><button class="btn-del" title="${t.deleteTitle}" onclick="deleteTx(${tx.id})">✕</button></td>
            `;
            txList.appendChild(tr);
        });
    }
}

window.deleteTx = function(id) {
    transactions = transactions.filter(tx => tx.id !== id);
    saveUserTransactions(currentUser, transactions);
    render();
};

document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
        tab.classList.add('active');
        authMode = tab.dataset.authMode;
        shopNameGroup.style.display = authMode === 'register' ? 'block' : 'none';
        authSubmitBtn.textContent = authMode === 'login' ? i18n[currentLang].btnLogin : i18n[currentLang].btnRegister;
        authError.textContent = '';
    });
});

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = i18n[currentLang];
    const login = authLogin.value.trim().toLowerCase();
    const pass = authPassword.value;
    authError.textContent = '';

    if (authMode === 'login') {
        if (!users[login] || users[login].password !== pass) {
            authError.textContent = t.errInvalidCreds;
            return;
        }
        loginAs(login);
    } else {
        if (users[login]) {
            authError.textContent = t.errUserExists;
            return;
        }
        const shopName = authShopName.value.trim() || login;
        users[login] = { password: pass, shopName };
        saveUsers(users);
        saveUserTransactions(login, []);
        loginAs(login);
    }
    authForm.reset();
});

demoLoginBtn.addEventListener('click', () => {
    users = getUsers();
    loginAs('demo');
});

logoutBtn.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('shop_current_user');
    showScreen();
});

txForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isExpense = txType.value === 'expense';
    const qty = isExpense ? Math.max(1, parseInt(txQty.value, 10) || 1) : 1;
    const inputAmount = parseFormattedNumber(txAmount.value);
    if (inputAmount <= 0) return;

    const totalAmount = isExpense ? inputAmount * qty : inputAmount;
    const sellPrice = isExpense ? parseFormattedNumber(txSellPrice.value) : 0;

    const newTx = {
        id: Date.now(),
        type: txType.value,
        amount: totalAmount,
        unitCost: isExpense ? inputAmount : totalAmount,
        currency: txCurrency.value,
        date: txDate.value,
        desc: txDesc.value.trim(),
        qty,
        sellPrice
    };
    transactions.push(newTx);
    saveUserTransactions(currentUser, transactions);
    txForm.reset();
    txQty.value = 1;
    txDate.valueAsDate = new Date();
    updateFormMode();
    render();
});

txType.addEventListener('change', updateFormMode);
txQty.addEventListener('input', updateHints);
txAmount.addEventListener('input', updateHints);
txCurrency.addEventListener('change', updateHints);
txSellPrice.addEventListener('input', updateHints);

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentLang = btn.dataset.lang;
        saveSettings();
        applyLanguage();
    });
});

displayCurrencyEl.addEventListener('change', (e) => {
    displayCurrency = e.target.value;
    saveSettings();
    render();
});

usdRateEl.addEventListener('input', (e) => {
    const val = parseFormattedNumber(e.target.value);
    if (val > 0) {
        usdRate = val;
        saveSettings();
        render();
    }
});

periodTabs.addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab-btn')) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentPeriod = e.target.dataset.period;
    render();
});

document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm(i18n[currentLang].confirmClear)) {
        transactions = [];
        saveUserTransactions(currentUser, transactions);
        render();
    }
});

if (currentUser && users[currentUser]) { transactions = loadUserTransactions(currentUser); } else { currentUser = null; localStorage.removeItem('shop_current_user'); }
applyTheme();
showScreen();
applyLanguage();
window.addEventListener('kassapulse:transactions-updated', () => { if (currentUser && users[currentUser]) { transactions = loadUserTransactions(currentUser); render(); } });
/* ============================================================================
 * Configurator — interactive PC builder with live compatibility checks
 * ========================================================================== */

(function() {
  const $ = (id) => document.getElementById(id);

  // ---------- state ----------
  const state = {
    selected: { cpu:null, mb:null, ram:null, gpu:null, ssd:null, psu:null, case:null, cooler:null },
    activeCategory: 'cpu',
    sort: 'price-asc',
    brandFilter: 'all',
    priceMin: 0,
    priceMax: 100000
  };

  // ---------- persist ----------
  const STORAGE_KEY = 'byteforge.build.v1';
  function persist() {
    try {
      const ids = Object.fromEntries(Object.entries(state.selected).map(([k,v]) => [k, v ? v.id : null]));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch(_) {}
  }
  function restore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const ids = JSON.parse(raw);
      let any = false;
      for (const cat of Object.keys(state.selected)) {
        const id = ids[cat];
        if (id) {
          const part = (window.COMPONENTS[cat] || []).find(p => p.id === id);
          if (part) { state.selected[cat] = part; any = true; }
        }
      }
      return any;
    } catch(_) { return false; }
  }

  function loadPreset(presetId) {
    const preset = window.READY_BUILDS.find(b => b.id === presetId);
    if (!preset) return;
    for (const cat of Object.keys(state.selected)) {
      const id = preset.parts[cat];
      state.selected[cat] = id ? (window.COMPONENTS[cat] || []).find(p => p.id === id) : null;
    }
    persist();
  }

  // ---------- compatibility per part ----------
  function isPartCompatible(cat, part) {
    const s = state.selected;
    if (cat === 'mb' && s.cpu && !window.compat.socketMatch(s.cpu, part)) return false;
    if (cat === 'cpu' && s.mb && !window.compat.socketMatch(part, s.mb)) return false;
    if (cat === 'ram') {
      if (s.mb && !window.compat.ramMatch(part, s.mb)) return false;
      if (s.cpu && !window.compat.ramCpuMatch(part, s.cpu)) return false;
    }
    if (cat === 'cooler' && s.cpu && !window.compat.coolerSocketMatch(part, s.cpu)) return false;
    if (cat === 'case') {
      if (s.gpu && !window.compat.caseGpuMatch(part, s.gpu)) return false;
      if (s.cooler && !window.compat.caseCoolerMatch(part, s.cooler)) return false;
      if (s.mb && !window.compat.caseMbMatch(part, s.mb)) return false;
    }
    if (cat === 'gpu' && s.case && !window.compat.caseGpuMatch(s.case, part)) return false;
    return true;
  }

  // ---------- category nav ----------
  function renderCategoryNav() {
    const nav = $('categoryNav');
    nav.innerHTML = window.CATEGORIES.map((c, i) => {
      const selected = state.selected[c.id];
      const isActive = state.activeCategory === c.id;
      const isOptional = c.id === 'gpu' || c.id === 'cooler';
      const cls = isActive ? 'active' : (selected ? 'done' : '');
      return `
        <button data-cat="${c.id}" class="step-pill ${cls}">
          <span class="num">${i+1}</span>
          <span>${c.icon}</span>
          <span>${c.label}${isOptional && !selected ? ' <span class="text-slate-500 text-xs">· опционально</span>' : ''}</span>
          ${selected ? '<span class="text-lime-400">✓</span>' : ''}
        </button>`;
    }).join('');
    nav.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.cat;
        // reset filters when switching category
        state.brandFilter = 'all';
        renderAll();
      });
    });
  }

  // ---------- part list ----------
  function partSpecs(cat, p) {
    switch (cat) {
      case 'cpu':    return `<strong>${p.cores}</strong>я / <strong>${p.threads}</strong>п · <strong>${p.boost}</strong> ГГц · <strong>${p.socket}</strong> · TDP <strong>${p.tdp}</strong>W`;
      case 'mb':     return `<strong>${p.socket}</strong> · <strong>${p.ramType}</strong> · <strong>${p.formFactor}</strong>`;
      case 'ram':    return `<strong>${p.size}</strong>GB <strong>${p.type}</strong> · <strong>${p.speed}</strong> МГц · ${p.kit}`;
      case 'gpu':    return `<strong>${p.vram}</strong>GB · TDP <strong>${p.tdp}</strong>W · длина <strong>${p.length}</strong>мм`;
      case 'ssd':    return `<strong>${p.size}</strong>GB · ${p.nvme ? '<strong>NVMe</strong> M.2' : 'SATA 2.5"'}`;
      case 'psu':    return `<strong>${p.watt}</strong>W · ${p.cert} · ${p.modular ? 'модульный' : 'фикс. кабели'}`;
      case 'case':   return `до <strong>${p.maxGpu}</strong>мм GPU · до <strong>${p.maxCooler}</strong>мм кулер · ${p.formFactor}`;
      case 'cooler': return `${p.type === 'aio' ? 'СВО' : 'воздух'} · до <strong>${p.tdp}</strong>W · высота <strong>${p.height}</strong>мм`;
      default: return '';
    }
  }

  function renderPartList() {
    const cat = state.activeCategory;
    const catMeta = window.CATEGORIES.find(c => c.id === cat);
    const all = window.COMPONENTS[cat] || [];
    const brands = Array.from(new Set(all.map(p => p.brand))).sort();

    // filter & sort
    let list = all.slice();
    if (state.brandFilter !== 'all') list = list.filter(p => p.brand === state.brandFilter);
    list = list.filter(p => p.price >= state.priceMin && p.price <= state.priceMax);
    const sorters = {
      'price-asc': (a,b) => a.price - b.price,
      'price-desc':(a,b) => b.price - a.price,
      'perf-desc': (a,b) => (b.perf || b.watt || b.size || 0) - (a.perf || a.watt || a.size || 0)
    };
    list.sort(sorters[state.sort] || sorters['price-asc']);

    const isOptional = cat === 'gpu' || cat === 'cooler';

    $('partList').innerHTML = `
      <div class="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-2xl">${catMeta.icon}</span>
            <h2 class="text-2xl font-extrabold tracking-tight">${catMeta.label}</h2>
          </div>
          <p class="text-sm text-slate-400 mt-1">${getCategoryHint(cat)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 text-sm">
          <select id="sortSelect" class="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
            <option value="price-asc" ${state.sort==='price-asc'?'selected':''}>Сначала дешёвые</option>
            <option value="price-desc" ${state.sort==='price-desc'?'selected':''}>Сначала дорогие</option>
            <option value="perf-desc" ${state.sort==='perf-desc'?'selected':''}>По мощности</option>
          </select>
          ${state.selected[cat] ? `<button id="clearPart" class="px-3 py-2 rounded-lg bg-accent-500/15 text-accent-500 border border-accent-500/30 text-sm">Убрать выбранный</button>` : ''}
          ${isOptional ? `<span class="tag new">опционально</span>` : ''}
        </div>
      </div>

      <div class="mt-4 flex flex-wrap gap-2 items-center">
        <span class="text-xs font-mono text-slate-500">Бренд:</span>
        <button data-brand="all" class="brand-chip chip ${state.brandFilter==='all'?'active':''}">Все</button>
        ${brands.map(b => `<button data-brand="${b}" class="brand-chip chip ${state.brandFilter===b?'active':''}">${b}</button>`).join('')}
      </div>

      <div class="mt-6 grid md:grid-cols-2 gap-3">
        ${list.length ? list.map(p => renderPartCard(cat, p)).join('') : `<div class="col-span-2 text-center py-16 text-slate-500">Нет вариантов под текущие фильтры</div>`}
      </div>

      <div class="mt-6 flex justify-between text-xs text-slate-500 font-mono">
        <span>${list.length} вариантов · показано из ${all.length}</span>
        <span>Найдена нужная позиция? Жми «Выбрать»</span>
      </div>
    `;

    // wire up part cards
    $('partList').querySelectorAll('.part-card[data-id]').forEach(card => {
      card.addEventListener('click', () => {
        if (card.classList.contains('incompatible')) return;
        const partId = card.dataset.id;
        const part = (window.COMPONENTS[cat] || []).find(p => p.id === partId);
        // toggle if same
        if (state.selected[cat]?.id === partId) state.selected[cat] = null;
        else state.selected[cat] = part;
        persist();
        // auto-advance to next empty category
        if (state.selected[cat]) advanceCategory();
        renderAll();
      });
    });
    const sortEl = $('sortSelect');
    if (sortEl) sortEl.addEventListener('change', (e) => { state.sort = e.target.value; renderPartList(); });
    const clearBtn = $('clearPart');
    if (clearBtn) clearBtn.addEventListener('click', () => { state.selected[cat] = null; persist(); renderAll(); });
    $('partList').querySelectorAll('.brand-chip').forEach(btn => {
      btn.addEventListener('click', () => { state.brandFilter = btn.dataset.brand; renderPartList(); });
    });
  }

  function renderPartCard(cat, p) {
    const selected = state.selected[cat]?.id === p.id;
    const compatible = isPartCompatible(cat, p);
    return `
      <div data-id="${p.id}" class="part-card ${selected ? 'selected' : ''} ${!compatible ? 'incompatible' : ''}">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[11px] font-mono uppercase tracking-wider text-slate-500">${p.brand}</div>
            <div class="font-bold text-base mt-0.5 truncate">${p.name}</div>
          </div>
          <div class="text-right whitespace-nowrap">
            <div class="text-lg font-extrabold">${p.price.toLocaleString('ru-RU')} <span class="text-xs text-slate-400">BYN</span></div>
          </div>
        </div>
        <div class="specs mt-2 leading-relaxed">${partSpecs(cat, p)}</div>
        <div class="mt-3 flex items-center justify-between">
          <span class="text-xs ${selected ? 'text-lime-400 font-bold' : 'text-slate-500'}">${selected ? '✓ Выбрано' : 'Кликни чтобы выбрать'}</span>
          <span class="text-[10px] font-mono uppercase ${p.tier === 'top' ? 'text-accent-500' : p.tier === 'high' ? 'text-neon-400' : p.tier === 'mid' ? 'text-lime-400' : 'text-slate-500'}">${({budget:'базовый',mid:'средний',high:'топ',top:'премиум'})[p.tier] || ''}</span>
        </div>
      </div>`;
  }

  function getCategoryHint(cat) {
    const s = state.selected;
    switch (cat) {
      case 'cpu': return 'Сердце системы. Больше ядер — лучше для рендера/стримов; выше частота — лучше для игр.';
      case 'mb': return s.cpu ? `Подходят платы с сокетом ${s.cpu.socket} и поддержкой ${s.cpu.ramType}.` : 'Выбери сначала процессор — сократим список.';
      case 'ram': {
        const bits = [];
        if (s.mb) bits.push(`плата требует ${s.mb.ramType}`);
        if (s.cpu) bits.push(`CPU: ${s.cpu.ramType}`);
        return bits.length ? bits.join(', ') + '.' : 'Минимум 16 GB для игр, 32 GB для рендера.';
      }
      case 'gpu': return s.cpu?.integrated ? 'У процессора есть встройка — видеокарту можно не брать.' : 'Главный фактор FPS. Длина важна для корпуса.';
      case 'ssd': return 'NVMe в 5–10 раз быстрее SATA. 1TB — минимум комфорта в 2026.';
      case 'psu': {
        const rec = window.compat.recommendedPsuWatt(s.cpu, s.gpu);
        return `Берём с запасом 20%. Рекомендация для текущей сборки: ≥ ${rec}W.`;
      }
      case 'case': return s.gpu ? `Карта длиной ${s.gpu.length}мм — нужен корпус с зазором.` : 'Корпус определяет шум и температуры. ATX — стандарт.';
      case 'cooler': return s.cpu ? `Под TDP ${s.cpu.tdp}W нужен кулер с запасом по теплоотводу.` : 'Чем выше TDP CPU, тем серьёзнее нужен кулер.';
      default: return '';
    }
  }

  function advanceCategory() {
    const order = window.CATEGORIES.map(c => c.id);
    for (const cat of order) {
      if (!state.selected[cat] && cat !== 'gpu' && cat !== 'cooler') {
        state.activeCategory = cat;
        return;
      }
    }
    // fall back to first unselected of any kind
    for (const cat of order) {
      if (!state.selected[cat]) { state.activeCategory = cat; return; }
    }
  }

  // ---------- summary ----------
  function renderSummary() {
    const list = $('summaryList');
    const items = window.CATEGORIES.map(c => {
      const p = state.selected[c.id];
      if (!p) return `
        <div class="flex items-center justify-between text-sm py-1.5">
          <span class="text-slate-500 flex items-center gap-2"><span>${c.icon}</span>${c.label}</span>
          <span class="text-slate-600 italic text-xs">не выбрано</span>
        </div>`;
      return `
        <div class="flex items-center justify-between text-sm py-1.5 gap-3">
          <span class="text-slate-300 flex items-center gap-2 min-w-0"><span>${c.icon}</span><span class="truncate">${p.name}</span></span>
          <span class="font-mono text-slate-200 whitespace-nowrap">${p.price.toLocaleString('ru-RU')}</span>
        </div>`;
    }).join('');
    list.innerHTML = items;

    const total = Object.values(state.selected).reduce((sum, p) => sum + (p ? p.price : 0), 0);
    $('totalPrice').textContent = total.toLocaleString('ru-RU');

    const rec = window.compat.recommendedPsuWatt(state.selected.cpu, state.selected.gpu);
    $('recPsu').textContent = rec || '—';

    const issues = window.getBuildIssues(state.selected);
    const hasCpu = !!state.selected.cpu;
    const hasMb = !!state.selected.mb;
    const hasRam = !!state.selected.ram;
    const hasSsd = !!state.selected.ssd;
    const hasPsu = !!state.selected.psu;
    const hasCase = !!state.selected.case;
    const minRequired = hasCpu && hasMb && hasRam && hasSsd && hasPsu && hasCase;

    const compatStatus = $('compatStatus');
    if (issues.length) {
      compatStatus.innerHTML = `
        <div class="rounded-xl badge-compat-bad px-3 py-2">
          <div class="font-bold text-sm mb-1">⚠ Несовместимость (${issues.length})</div>
          <ul class="text-xs space-y-1">${issues.map(i => `<li>· ${i.text}</li>`).join('')}</ul>
        </div>`;
      $('readyDot').className = 'w-2 h-2 rounded-full bg-accent-500';
    } else if (!minRequired) {
      compatStatus.innerHTML = `
        <div class="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
          <div class="text-sm text-slate-300">Добавь обязательные компоненты, чтобы завершить сборку.</div>
        </div>`;
      $('readyDot').className = 'w-2 h-2 rounded-full bg-yellow-400';
    } else {
      compatStatus.innerHTML = `
        <div class="rounded-xl badge-compat-ok px-3 py-2">
          <div class="font-bold text-sm">✓ Сборка готова и совместима</div>
          <div class="text-xs mt-1 opacity-80">Все компоненты подобраны корректно.</div>
        </div>`;
      $('readyDot').className = 'w-2 h-2 rounded-full bg-lime-400 animate-pulse';
    }

    renderAdvice(issues, total);
  }

  function renderAdvice(issues, total) {
    const s = state.selected;
    const el = $('advice');
    if (issues.length) {
      el.innerHTML = '⚠ Проверь несовместимости слева — система пометила их красным.';
      return;
    }
    if (!s.cpu) { el.innerHTML = 'Начни с процессора — это определит сокет платы и тип памяти.'; return; }
    if (!s.gpu && !s.cpu.integrated) { el.innerHTML = `<strong>${s.cpu.name}</strong> без встройки — без видеокарты система не запустится. Возьми хотя бы базовую (от 549 BYN).`; return; }
    // balance check
    if (s.cpu && s.gpu) {
      const ratio = s.cpu.perf / s.gpu.perf;
      if (ratio < 0.7) { el.innerHTML = `🔥 CPU слабее GPU. <strong>${s.gpu.name}</strong> не раскроется на <strong>${s.cpu.name}</strong>. Подумай об апгрейде процессора.`; return; }
      if (ratio > 1.6) { el.innerHTML = `📊 Процессор сильно мощнее видеокарты — упор в FPS будет в GPU. Если бюджет позволяет, апгрейд видеокарты даст больше.`; return; }
    }
    if (s.cpu && !s.cooler) { el.innerHTML = `Под <strong>${s.cpu.name}</strong> (TDP ${s.cpu.tdp}W) добавь подходящий кулер.`; return; }
    if (total > 0) {
      el.innerHTML = `Отличный баланс. Если хочешь сэкономить — попробуй уменьшить SSD или взять прошлое поколение GPU. Если хочешь больше FPS — повысь категорию видеокарты.`;
    }
  }

  // ---------- wizard ----------
  const WIZARD_STEPS = [
    {
      q: 'Для чего собираем ПК?',
      opts: [
        { v:'office',    label:'🏢 Работа и учёба',     hint:'Документы, браузер, видеозвонки' },
        { v:'gaming',    label:'🎮 Игры',               hint:'FullHD / 2K / 4K' },
        { v:'streaming', label:'📡 Стриминг',           hint:'Twitch, YouTube' },
        { v:'workstation',label:'🎬 Творчество / монтаж', hint:'Photo, Video, 3D' }
      ]
    },
    {
      q: 'Какой бюджет?',
      opts: [
        { v:'low',  label:'💸 до 2 000 BYN', hint:'Базовый уровень' },
        { v:'mid',  label:'💎 2 000–5 000 BYN', hint:'Золотая середина' },
        { v:'high', label:'🚀 5 000–9 000 BYN', hint:'Топовая система' },
        { v:'top',  label:'👑 от 9 000 BYN', hint:'Без компромиссов' }
      ]
    }
  ];
  const wizardAnswers = {};
  let wizardIdx = 0;

  function openWizard() {
    wizardIdx = 0;
    Object.keys(wizardAnswers).forEach(k => delete wizardAnswers[k]);
    $('wizardModal').classList.remove('hidden');
    $('wizardModal').classList.add('flex');
    renderWizardStep();
  }
  function closeWizard() {
    $('wizardModal').classList.add('hidden');
    $('wizardModal').classList.remove('flex');
  }
  function renderWizardStep() {
    const body = $('wizardBody');
    if (wizardIdx >= WIZARD_STEPS.length) {
      const presetId = pickPreset(wizardAnswers);
      body.innerHTML = `
        <div class="text-center py-4 fade-in">
          <div class="text-5xl">🎯</div>
          <h4 class="mt-3 text-xl font-extrabold">Рекомендуем: ${window.READY_BUILDS.find(b=>b.id===presetId).name}</h4>
          <p class="mt-2 text-sm text-slate-400">${window.READY_BUILDS.find(b=>b.id===presetId).tagline}</p>
          <button id="applyPreset" class="mt-6 w-full px-4 py-3 rounded-xl bg-lime-400 text-ink-950 font-bold">Применить и продолжить</button>
        </div>`;
      $('applyPreset').addEventListener('click', () => {
        loadPreset(presetId);
        closeWizard();
        state.activeCategory = 'cpu';
        renderAll();
      });
      return;
    }
    const step = WIZARD_STEPS[wizardIdx];
    body.innerHTML = `
      <div class="text-xs font-mono text-slate-500 mb-2">Шаг ${wizardIdx+1} из ${WIZARD_STEPS.length}</div>
      <div class="text-xl font-bold">${step.q}</div>
      <div class="mt-4 grid grid-cols-2 gap-3 fade-in">
        ${step.opts.map(o => `
          <button data-v="${o.v}" class="wopt text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-500 hover:bg-neon-500/5 transition">
            <div class="font-bold">${o.label}</div>
            <div class="text-xs text-slate-400 mt-1">${o.hint}</div>
          </button>
        `).join('')}
      </div>`;
    body.querySelectorAll('.wopt').forEach(b => {
      b.addEventListener('click', () => {
        wizardAnswers[wizardIdx === 0 ? 'use' : 'budget'] = b.dataset.v;
        wizardIdx++;
        renderWizardStep();
      });
    });
  }

  function pickPreset({ use, budget }) {
    const map = {
      'office|low':'office-essentials',  'office|mid':'office-plus',         'office|high':'silent-workstation', 'office|top':'silent-workstation',
      'gaming|low':'starter-gaming',     'gaming|mid':'sweetspot-2k',        'gaming|high':'phantom-rtx',         'gaming|top':'apex-4k',
      'streaming|low':'stream-starter',  'streaming|mid':'stream-starter',   'streaming|high':'phantom-rtx',      'streaming|top':'apex-4k',
      'workstation|low':'office-plus',   'workstation|mid':'silent-workstation','workstation|high':'creator-pro',  'workstation|top':'creator-pro'
    };
    return map[`${use}|${budget}`] || 'sweetspot-2k';
  }

  // ---------- render orchestrator ----------
  function renderAll() {
    renderCategoryNav();
    renderPartList();
    renderSummary();
  }

  // ---------- url preset ----------
  function applyUrlPreset() {
    const params = new URLSearchParams(location.search);
    const id = params.get('preset');
    if (id && window.READY_BUILDS.find(b => b.id === id)) {
      loadPreset(id);
      return true;
    }
    return false;
  }

  // ---------- wiring ----------
  document.addEventListener('DOMContentLoaded', () => {
    if (!applyUrlPreset()) restore();
    renderAll();

    document.querySelectorAll('#presetChips [data-preset]').forEach(chip => {
      chip.addEventListener('click', () => {
        loadPreset(chip.dataset.preset);
        state.activeCategory = 'cpu';
        renderAll();
      });
    });

    $('presetReset').addEventListener('click', () => {
      for (const k of Object.keys(state.selected)) state.selected[k] = null;
      persist();
      state.activeCategory = 'cpu';
      renderAll();
    });

    $('presetWizard').addEventListener('click', openWizard);
    $('closeWizard').addEventListener('click', closeWizard);
    $('wizardModal').addEventListener('click', (e) => { if (e.target === $('wizardModal')) closeWizard(); });

    $('saveBuild').addEventListener('click', () => {
      persist();
      toast('💾 Сборка сохранена в этом браузере');
    });

    $('shareBuild').addEventListener('click', () => {
      const ids = Object.entries(state.selected).filter(([,v]) => v).map(([k,v]) => `${k}=${v.id}`).join('&');
      const url = `${location.origin}${location.pathname}?${ids}`;
      navigator.clipboard?.writeText(url).then(() => toast('🔗 Ссылка скопирована')).catch(() => toast('Скопируйте: ' + url));
    });

    $('orderBuild').addEventListener('click', () => {
      const issues = window.getBuildIssues(state.selected);
      if (issues.length) { toast('Сначала исправь несовместимости'); return; }
      const required = ['cpu','mb','ram','ssd','psu','case'];
      if (required.some(k => !state.selected[k])) { toast('Не хватает обязательных компонентов'); return; }
      $('orderModal').classList.remove('hidden');
      $('orderModal').classList.add('flex');
    });
    $('closeOrder').addEventListener('click', closeOrder);
    $('orderModal').addEventListener('click', (e) => { if (e.target === $('orderModal')) closeOrder(); });
    $('orderForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeOrder();
      toast('✅ Заявка принята. Менеджер свяжется с вами в течение 15 минут.');
    });

    // shareable URL ids
    const params = new URLSearchParams(location.search);
    let touched = false;
    for (const cat of Object.keys(state.selected)) {
      const id = params.get(cat);
      if (id) {
        const part = (window.COMPONENTS[cat] || []).find(p => p.id === id);
        if (part) { state.selected[cat] = part; touched = true; }
      }
    }
    if (touched) { persist(); renderAll(); }
  });

  function closeOrder() {
    $('orderModal').classList.add('hidden');
    $('orderModal').classList.remove('flex');
  }

  // ---------- toast ----------
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-ink-800 border border-white/10 text-white font-semibold text-sm shadow-2xl transition-opacity';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(t._t);
    t._t = setTimeout(() => { t.style.opacity = '0'; }, 2800);
  }
})();

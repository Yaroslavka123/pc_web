/* ============================================================================
 * Home page logic: render ready-made builds, filter tabs
 * ========================================================================== */

(function() {
  const grid = document.getElementById('builds-grid');
  if (!grid) return;

  const ACCENTS = {
    neon: { bar:'from-neon-500 to-neon-400', text:'text-neon-400' },
    lime: { bar:'from-lime-400 to-lime-500',  text:'text-lime-400' },
    accent: { bar:'from-accent-500 to-accent-600', text:'text-accent-500' }
  };

  function buildPartList(parts) {
    return [
      parts.cpu  && { icon:'🧠', label:'CPU',  text: parts.cpu.name },
      parts.gpu  && { icon:'🎮', label:'GPU',  text: parts.gpu.name },
      parts.ram  && { icon:'⚡', label:'RAM',  text: `${parts.ram.size}GB ${parts.ram.type} ${parts.ram.speed}` },
      parts.ssd  && { icon:'💾', label:'SSD',  text: `${parts.ssd.size}GB ${parts.ssd.nvme ? 'NVMe' : 'SATA'}` },
      parts.psu  && { icon:'🔌', label:'PSU',  text: `${parts.psu.watt}W ${parts.psu.cert}` }
    ].filter(Boolean);
  }

  function perfBar(label, value, color) {
    return `
      <div>
        <div class="flex justify-between text-xs text-slate-400 mb-1"><span>${label}</span><span class="font-mono text-slate-300">${value}/100</span></div>
        <div class="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r ${color}" style="width:${value}%"></div>
        </div>
      </div>`;
  }

  function renderBuild(build) {
    const hydrated = window.hydrateBuild(build);
    const accent = ACCENTS[build.accent] || ACCENTS.neon;
    const parts = buildPartList(hydrated.parts);
    return `
      <article class="card p-6 fade-in" data-category="${build.category}">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="tag ${build.badgeClass}">${build.badge}</span>
            <h3 class="mt-3 text-2xl font-extrabold tracking-tight">${build.name}</h3>
            <p class="mt-1 text-sm text-slate-400">${build.tagline}</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-white/5 grid place-items-center text-2xl">${{office:'🏢',gaming:'🎮',workstation:'🛠️',streaming:'📡'}[build.category] || '⚙️'}</div>
        </div>
        <div class="mt-5 space-y-2">
          ${parts.map(p => `
            <div class="flex items-center gap-3 text-sm">
              <div class="w-7 h-7 rounded-lg bg-white/5 grid place-items-center">${p.icon}</div>
              <div class="text-slate-300 truncate"><span class="font-mono text-xs text-slate-500 mr-2">${p.label}</span>${p.text}</div>
            </div>`).join('')}
        </div>
        <div class="mt-5 space-y-3">
          ${perfBar('Игры',      build.perf.gaming, accent.bar)}
          ${perfBar('Работа',    build.perf.work,   accent.bar)}
          ${perfBar('Рендер/AI', build.perf.render, accent.bar)}
        </div>
        <ul class="mt-5 flex flex-wrap gap-2">
          ${build.highlights.map(h => `<li class="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-300">✓ ${h}</li>`).join('')}
        </ul>
        <div class="mt-6 pt-5 border-t border-white/10 flex items-end justify-between">
          <div>
            <div class="text-xs text-slate-500">Цена сборки</div>
            <div class="text-2xl font-extrabold">${hydrated.total.toLocaleString('ru-RU')} <span class="text-sm text-slate-400">BYN</span></div>
          </div>
          <a href="configurator.html?preset=${build.id}" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition">
            Кастомизировать →
          </a>
        </div>
      </article>`;
  }

  function render(filter) {
    const builds = filter === 'all' ? window.READY_BUILDS : window.READY_BUILDS.filter(b => b.category === filter);
    grid.innerHTML = builds.map(renderBuild).join('');
  }

  document.querySelectorAll('#build-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#build-filters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  render('all');
})();

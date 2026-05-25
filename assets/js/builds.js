/* ============================================================================
 * Ready-made builds. Each references components by ID from data.js
 * ========================================================================== */

window.READY_BUILDS = [
  {
    id: 'office-essentials',
    name: 'Office Essentials',
    tagline: 'Документы, 1С, видеоконференции — без тормозов.',
    category: 'office',
    badge: 'Хит',
    badgeClass: 'top',
    accent: 'neon',
    parts: {
      cpu:'cpu-i3-12100f', mb:'mb-b660m-ddr4', ram:'ram-ddr4-16-3200',
      gpu:null, ssd:'ssd-500-sata', psu:'psu-500', case:'case-mb510', cooler:'cool-stock'
    },
    highlights: ['Тихая работа', 'Готов под бухгалтерию', 'Гарантия 3 года'],
    perf: { gaming: 20, work: 55, render: 25 }
  },
  {
    id: 'starter-gaming',
    name: 'Starter Gaming',
    tagline: 'FullHD-гейминг 60+ FPS в любимых играх.',
    category: 'gaming',
    badge: 'Новое',
    badgeClass: 'new',
    accent: 'lime',
    parts: {
      cpu:'cpu-r5-5600', mb:'mb-b550m', ram:'ram-ddr4-16-3200',
      gpu:'gpu-3050', ssd:'ssd-1tb-nvme', psu:'psu-650', case:'case-h510', cooler:'cool-dr4'
    },
    highlights: ['FullHD 60+ FPS', 'NVMe SSD 1TB', 'Бесплатный апгрейд через год'],
    perf: { gaming: 60, work: 55, render: 40 }
  },
  {
    id: 'sweetspot-2k',
    name: 'Sweetspot 2K',
    tagline: '2K-ультра, 144 Гц, ни одного провала по FPS.',
    category: 'gaming',
    badge: 'Топ',
    badgeClass: 'top',
    accent: 'neon',
    parts: {
      cpu:'cpu-i5-13600kf', mb:'mb-b760-ddr5', ram:'ram-ddr5-32-6000',
      gpu:'gpu-4070', ssd:'ssd-2tb-nvme', psu:'psu-850', case:'case-4000d', cooler:'cool-peerless'
    },
    highlights: ['2K @ 144 FPS', 'DDR5 6000', 'Тихая работа'],
    perf: { gaming: 85, work: 78, render: 70 }
  },
  {
    id: 'phantom-rtx',
    name: 'Phantom RTX',
    tagline: 'Флагманский гейминг и стриминг в одной коробке.',
    category: 'streaming',
    badge: 'Sale',
    badgeClass: 'hot',
    accent: 'accent',
    parts: {
      cpu:'cpu-r7-7800x3d', mb:'mb-b650-ddr5', ram:'ram-ddr5-32-6000',
      gpu:'gpu-4070s', ssd:'ssd-2tb-nvme', psu:'psu-850', case:'case-lance2', cooler:'cool-aio240'
    },
    highlights: ['2K Ultra 165+ FPS', 'OBS без потери FPS', 'RGB-комплект'],
    perf: { gaming: 92, work: 85, render: 80 }
  },
  {
    id: 'creator-pro',
    name: 'Creator Pro',
    tagline: 'Premiere, DaVinci, Blender — рендеры за минуты.',
    category: 'workstation',
    badge: 'Топ',
    badgeClass: 'top',
    accent: 'lime',
    parts: {
      cpu:'cpu-r9-7950x', mb:'mb-x670e', ram:'ram-ddr5-64-6000',
      gpu:'gpu-4070s', ssd:'ssd-4tb-nvme', psu:'psu-1000', case:'case-o11', cooler:'cool-aio360'
    },
    highlights: ['16 ядер / 32 потока', '64 GB DDR5', '4TB PCIe 5.0'],
    perf: { gaming: 90, work: 100, render: 98 }
  },
  {
    id: 'apex-4k',
    name: 'Apex 4K',
    tagline: 'Бескомпромиссный 4K, луч и AI без оглядки на цену.',
    category: 'gaming',
    badge: 'Премиум',
    badgeClass: 'new',
    accent: 'neon',
    parts: {
      cpu:'cpu-i9-14900k', mb:'mb-z790-ddr5', ram:'ram-ddr5-64-6000',
      gpu:'gpu-4090', ssd:'ssd-4tb-nvme', psu:'psu-1200', case:'case-o11', cooler:'cool-aio360'
    },
    highlights: ['4K Ultra 120+ FPS', 'Ray Tracing на максималке', 'AI/LLM-ready'],
    perf: { gaming: 100, work: 95, render: 100 }
  },
  {
    id: 'silent-workstation',
    name: 'Silent Workstation',
    tagline: 'Тишина 28 дБ для дизайнеров и аналитиков.',
    category: 'workstation',
    badge: 'Quiet',
    badgeClass: 'top',
    accent: 'lime',
    parts: {
      cpu:'cpu-r7-7700x', mb:'mb-b650-ddr5', ram:'ram-ddr5-32-6000',
      gpu:'gpu-4060', ssd:'ssd-2tb-nvme', psu:'psu-750', case:'case-pop', cooler:'cool-nh-d15'
    },
    highlights: ['28 дБ под нагрузкой', 'Noctua NH-D15', 'Двойной NVMe слот'],
    perf: { gaming: 75, work: 90, render: 78 }
  },
  {
    id: 'stream-starter',
    name: 'Stream Starter',
    tagline: 'Старт на Twitch и YouTube без лагов.',
    category: 'streaming',
    badge: 'Хит',
    badgeClass: 'top',
    accent: 'accent',
    parts: {
      cpu:'cpu-i5-12400f', mb:'mb-b660m-ddr4', ram:'ram-ddr4-32-3600',
      gpu:'gpu-4060ti', ssd:'ssd-1tb-nvme', psu:'psu-750', case:'case-h510', cooler:'cool-peerless'
    },
    highlights: ['Стрим 1080p60', '32 GB RAM', 'Тихая работа'],
    perf: { gaming: 75, work: 70, render: 60 }
  },
  {
    id: 'office-plus',
    name: 'Office Plus',
    tagline: 'Универсальный офис с заделом под лёгкие игры.',
    category: 'office',
    badge: 'Бизнес',
    badgeClass: 'new',
    accent: 'neon',
    parts: {
      cpu:'cpu-r5-7600', mb:'mb-b650-ddr5', ram:'ram-ddr5-16-5200',
      gpu:null, ssd:'ssd-1tb-nvme', psu:'psu-500', case:'case-mb510', cooler:'cool-dr4'
    },
    highlights: ['DDR5 5200', 'Интегрированная графика', 'NVMe 1TB'],
    perf: { gaming: 30, work: 70, render: 40 }
  }
];

/* Helper: hydrate a build's parts and compute total + issues -------------- */
window.hydrateBuild = function(build) {
  const parts = {};
  let total = 0;
  for (const [cat, partId] of Object.entries(build.parts)) {
    if (!partId) { parts[cat] = null; continue; }
    const p = (window.COMPONENTS[cat] || []).find(c => c.id === partId);
    parts[cat] = p || null;
    if (p) total += p.price;
  }
  return { ...build, parts, total, issues: window.getBuildIssues(parts) };
};

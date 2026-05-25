/* ============================================================================
 * BYTEFORGE — components database
 * Prices in BYN (Belarusian rubles), approximate Minsk retail (May 2026)
 * Categories: cpu, mb (motherboard), ram, gpu, ssd, psu, case, cooler
 * ========================================================================== */

window.CATEGORIES = [
  { id: 'cpu',    label: 'Процессор',         icon: '🧠', short: 'CPU' },
  { id: 'mb',     label: 'Материнская плата', icon: '🪛', short: 'MB' },
  { id: 'ram',    label: 'Оперативная память',icon: '⚡', short: 'RAM' },
  { id: 'gpu',    label: 'Видеокарта',        icon: '🎮', short: 'GPU' },
  { id: 'ssd',    label: 'Накопитель',        icon: '💾', short: 'SSD' },
  { id: 'psu',    label: 'Блок питания',      icon: '🔌', short: 'PSU' },
  { id: 'case',   label: 'Корпус',            icon: '📦', short: 'CASE' },
  { id: 'cooler', label: 'Охлаждение CPU',    icon: '❄️',  short: 'COOL' }
];

window.COMPONENTS = {
  cpu: [
    { id:'cpu-i3-12100f',   brand:'Intel',  name:'Core i3-12100F',     price: 339,  socket:'LGA1700', ramType:'DDR4/DDR5', tdp: 89,  cores:4,  threads:8,  base:3.3, boost:4.3, integrated:false, perf:60,  tier:'budget' },
    { id:'cpu-i5-12400f',   brand:'Intel',  name:'Core i5-12400F',     price: 539,  socket:'LGA1700', ramType:'DDR4/DDR5', tdp:117,  cores:6,  threads:12, base:2.5, boost:4.4, integrated:false, perf:75,  tier:'mid' },
    { id:'cpu-i5-13600kf',  brand:'Intel',  name:'Core i5-13600KF',    price: 879,  socket:'LGA1700', ramType:'DDR4/DDR5', tdp:181,  cores:14, threads:20, base:3.5, boost:5.1, integrated:false, perf:88,  tier:'mid' },
    { id:'cpu-i7-13700k',   brand:'Intel',  name:'Core i7-13700K',     price:1290,  socket:'LGA1700', ramType:'DDR4/DDR5', tdp:253,  cores:16, threads:24, base:3.4, boost:5.4, integrated:true,  perf:94,  tier:'high' },
    { id:'cpu-i9-14900k',   brand:'Intel',  name:'Core i9-14900K',     price:2090,  socket:'LGA1700', ramType:'DDR4/DDR5', tdp:253,  cores:24, threads:32, base:3.2, boost:6.0, integrated:true,  perf:100, tier:'top' },
    { id:'cpu-r5-5500',     brand:'AMD',    name:'Ryzen 5 5500',       price: 299,  socket:'AM4',     ramType:'DDR4',      tdp: 65,  cores:6,  threads:12, base:3.6, boost:4.2, integrated:false, perf:62,  tier:'budget' },
    { id:'cpu-r5-5600',     brand:'AMD',    name:'Ryzen 5 5600',       price: 419,  socket:'AM4',     ramType:'DDR4',      tdp: 65,  cores:6,  threads:12, base:3.5, boost:4.4, integrated:false, perf:70,  tier:'budget' },
    { id:'cpu-r5-7600',     brand:'AMD',    name:'Ryzen 5 7600',       price: 729,  socket:'AM5',     ramType:'DDR5',      tdp:105,  cores:6,  threads:12, base:3.8, boost:5.1, integrated:true,  perf:80,  tier:'mid' },
    { id:'cpu-r7-7700x',    brand:'AMD',    name:'Ryzen 7 7700X',      price:1090,  socket:'AM5',     ramType:'DDR5',      tdp:105,  cores:8,  threads:16, base:4.5, boost:5.4, integrated:true,  perf:90,  tier:'high' },
    { id:'cpu-r7-7800x3d',  brand:'AMD',    name:'Ryzen 7 7800X3D',    price:1390,  socket:'AM5',     ramType:'DDR5',      tdp:120,  cores:8,  threads:16, base:4.2, boost:5.0, integrated:true,  perf:96,  tier:'high' },
    { id:'cpu-r9-7950x',    brand:'AMD',    name:'Ryzen 9 7950X',      price:1890,  socket:'AM5',     ramType:'DDR5',      tdp:170,  cores:16, threads:32, base:4.5, boost:5.7, integrated:true,  perf:98,  tier:'top' }
  ],

  mb: [
    { id:'mb-b660m-ddr4',    brand:'MSI',     name:'B660M-A WiFi DDR4',   price: 349,  socket:'LGA1700', ramType:'DDR4', formFactor:'mATX', tier:'budget' },
    { id:'mb-b760-ddr5',     brand:'Gigabyte',name:'B760 Aorus Elite DDR5',price: 549, socket:'LGA1700', ramType:'DDR5', formFactor:'ATX',  tier:'mid' },
    { id:'mb-z790-ddr5',     brand:'ASUS',    name:'ROG Strix Z790-A DDR5',price:1190, socket:'LGA1700', ramType:'DDR5', formFactor:'ATX',  tier:'high' },
    { id:'mb-b550m',         brand:'MSI',     name:'B550M Pro-VDH WiFi',  price: 309,  socket:'AM4',     ramType:'DDR4', formFactor:'mATX', tier:'budget' },
    { id:'mb-x570',          brand:'ASUS',    name:'TUF Gaming X570-Plus',price: 559,  socket:'AM4',     ramType:'DDR4', formFactor:'ATX',  tier:'mid' },
    { id:'mb-b650-ddr5',     brand:'MSI',     name:'MAG B650 Tomahawk',   price: 619,  socket:'AM5',     ramType:'DDR5', formFactor:'ATX',  tier:'mid' },
    { id:'mb-x670e',         brand:'ASUS',    name:'ROG Strix X670E-E',   price:1490,  socket:'AM5',     ramType:'DDR5', formFactor:'ATX',  tier:'top' }
  ],

  ram: [
    { id:'ram-ddr4-16-3200', brand:'Kingston',name:'Fury Beast 16GB (2×8) 3200',  price: 169, type:'DDR4', size:16, speed:3200, kit:'2x8',  tier:'budget' },
    { id:'ram-ddr4-32-3600', brand:'G.Skill', name:'Ripjaws V 32GB (2×16) 3600',  price: 319, type:'DDR4', size:32, speed:3600, kit:'2x16', tier:'mid' },
    { id:'ram-ddr5-16-5200', brand:'Kingston',name:'Fury Beast 16GB (2×8) 5200',  price: 229, type:'DDR5', size:16, speed:5200, kit:'2x8',  tier:'budget' },
    { id:'ram-ddr5-32-6000', brand:'G.Skill', name:'Trident Z5 32GB (2×16) 6000', price: 489, type:'DDR5', size:32, speed:6000, kit:'2x16', tier:'mid' },
    { id:'ram-ddr5-64-6000', brand:'Corsair', name:'Vengeance 64GB (2×32) 6000',  price: 919, type:'DDR5', size:64, speed:6000, kit:'2x32', tier:'high' }
  ],

  gpu: [
    { id:'gpu-1650',     brand:'MSI',     name:'GeForce GTX 1650 Ventus',     price: 549,  vram:4,  tdp: 75, length:200, perf:25, tier:'budget' },
    { id:'gpu-3050',     brand:'Palit',   name:'GeForce RTX 3050 Dual',       price: 769,  vram:8,  tdp:130, length:240, perf:38, tier:'budget' },
    { id:'gpu-4060',     brand:'Gigabyte',name:'GeForce RTX 4060 Gaming OC',  price:1090,  vram:8,  tdp:115, length:280, perf:55, tier:'mid' },
    { id:'gpu-4060ti',   brand:'ASUS',    name:'GeForce RTX 4060 Ti Dual',    price:1390,  vram:8,  tdp:165, length:280, perf:65, tier:'mid' },
    { id:'gpu-4070',     brand:'MSI',     name:'GeForce RTX 4070 Ventus 3X',  price:1890,  vram:12, tdp:200, length:308, perf:78, tier:'high' },
    { id:'gpu-4070s',    brand:'Gigabyte',name:'GeForce RTX 4070 SUPER',      price:2290,  vram:12, tdp:220, length:310, perf:84, tier:'high' },
    { id:'gpu-4080s',    brand:'ASUS',    name:'GeForce RTX 4080 SUPER TUF',  price:3690,  vram:16, tdp:320, length:348, perf:94, tier:'top' },
    { id:'gpu-4090',     brand:'Palit',   name:'GeForce RTX 4090 GameRock',   price:5990,  vram:24, tdp:450, length:355, perf:100,tier:'top' },
    { id:'gpu-7600',     brand:'Sapphire',name:'Radeon RX 7600 Pulse',        price: 939,  vram:8,  tdp:165, length:240, perf:48, tier:'mid' },
    { id:'gpu-7800xt',   brand:'PowerC',  name:'Radeon RX 7800 XT',           price:1690,  vram:16, tdp:263, length:310, perf:75, tier:'high' }
  ],

  ssd: [
    { id:'ssd-500-sata',    brand:'Kingston',name:'A400 500GB SATA',          price: 109, size:500,  format:'2.5"',  nvme:false, tier:'budget' },
    { id:'ssd-1tb-nvme',    brand:'WD',      name:'Blue SN580 1TB NVMe',      price: 219, size:1000, format:'M.2',   nvme:true,  tier:'mid' },
    { id:'ssd-2tb-nvme',    brand:'Samsung', name:'990 PRO 2TB NVMe PCIe 4.0',price: 539, size:2000, format:'M.2',   nvme:true,  tier:'high' },
    { id:'ssd-4tb-nvme',    brand:'Crucial', name:'T700 4TB PCIe 5.0',        price:1290, size:4000, format:'M.2',   nvme:true,  tier:'top' }
  ],

  psu: [
    { id:'psu-500',  brand:'Chieftec',name:'GPE-500S 500W 80+ Bronze',     price: 139, watt:500,  cert:'80+ Bronze', modular:false, tier:'budget' },
    { id:'psu-650',  brand:'Corsair', name:'CV650 650W 80+ Bronze',        price: 219, watt:650,  cert:'80+ Bronze', modular:false, tier:'budget' },
    { id:'psu-750',  brand:'be quiet',name:'Pure Power 12 M 750W Gold',    price: 369, watt:750,  cert:'80+ Gold',   modular:true,  tier:'mid' },
    { id:'psu-850',  brand:'Corsair', name:'RM850e 850W 80+ Gold',         price: 459, watt:850,  cert:'80+ Gold',   modular:true,  tier:'mid' },
    { id:'psu-1000', brand:'Seasonic',name:'Focus GX-1000 1000W Gold',     price: 689, watt:1000, cert:'80+ Gold',   modular:true,  tier:'high' },
    { id:'psu-1200', brand:'be quiet',name:'Dark Power 13 1200W Platinum', price: 949, watt:1200, cert:'80+ Platinum',modular:true, tier:'top' }
  ],

  case: [
    { id:'case-mb510',  brand:'DeepCool',name:'MATREXX 55 V3',             price: 179, formFactor:'ATX',  maxGpu:380, maxCooler:168, fans:1, tier:'budget' },
    { id:'case-h510',   brand:'NZXT',    name:'H510 Flow',                 price: 269, formFactor:'ATX',  maxGpu:381, maxCooler:165, fans:2, tier:'mid' },
    { id:'case-pop',    brand:'Fractal', name:'Pop Air RGB',               price: 329, formFactor:'ATX',  maxGpu:405, maxCooler:170, fans:3, tier:'mid' },
    { id:'case-4000d',  brand:'Corsair', name:'4000D Airflow',             price: 369, formFactor:'ATX',  maxGpu:360, maxCooler:170, fans:2, tier:'mid' },
    { id:'case-lance2', brand:'Lian Li', name:'Lancool 216 RGB',           price: 459, formFactor:'ATX',  maxGpu:392, maxCooler:180, fans:3, tier:'high' },
    { id:'case-o11',    brand:'Lian Li', name:'O11 Dynamic EVO',           price: 619, formFactor:'EATX', maxGpu:426, maxCooler:167, fans:0, tier:'high' }
  ],

  cooler: [
    { id:'cool-stock',     brand:'OEM',      name:'Боксовый кулер (комплект)',  price:  0,  height:60,  type:'air', tdp: 95, sockets:['LGA1700','AM4','AM5'], tier:'budget' },
    { id:'cool-dr4',       brand:'DeepCool', name:'AK400',                       price: 129, height:155, type:'air', tdp:220, sockets:['LGA1700','AM4','AM5'], tier:'budget' },
    { id:'cool-peerless',  brand:'Thermal',  name:'Peerless Assassin 120 SE',    price: 189, height:157, type:'air', tdp:245, sockets:['LGA1700','AM4','AM5'], tier:'mid' },
    { id:'cool-nh-d15',    brand:'Noctua',   name:'NH-D15',                      price: 379, height:165, type:'air', tdp:260, sockets:['LGA1700','AM4','AM5'], tier:'high' },
    { id:'cool-aio240',    brand:'DeepCool', name:'LS520 SE AIO 240мм',          price: 359, height:27,  type:'aio', tdp:250, sockets:['LGA1700','AM4','AM5'], tier:'mid' },
    { id:'cool-aio360',    brand:'NZXT',     name:'Kraken Elite 360 RGB',        price: 869, height:27,  type:'aio', tdp:300, sockets:['LGA1700','AM4','AM5'], tier:'top' }
  ]
};

/* Compatibility helpers ---------------------------------------------------- */
window.compat = {
  socketMatch(cpu, mb) {
    if (!cpu || !mb) return true;
    return cpu.socket === mb.socket;
  },
  ramMatch(ram, mb) {
    if (!ram || !mb) return true;
    return mb.ramType.includes(ram.type);
  },
  ramCpuMatch(ram, cpu) {
    if (!ram || !cpu) return true;
    return cpu.ramType.includes(ram.type);
  },
  coolerSocketMatch(cooler, cpu) {
    if (!cooler || !cpu) return true;
    return cooler.sockets.includes(cpu.socket);
  },
  coolerTdpMatch(cooler, cpu) {
    if (!cooler || !cpu) return true;
    return cooler.tdp >= cpu.tdp;
  },
  caseGpuMatch(kase, gpu) {
    if (!kase || !gpu) return true;
    return kase.maxGpu >= gpu.length;
  },
  caseCoolerMatch(kase, cooler) {
    if (!kase || !cooler) return true;
    if (cooler.type === 'aio') return true;
    return kase.maxCooler >= cooler.height;
  },
  caseMbMatch(kase, mb) {
    if (!kase || !mb) return true;
    const order = { 'mATX': 1, 'ATX': 2, 'EATX': 3 };
    return order[kase.formFactor] >= order[mb.formFactor];
  },
  /** rough recommended PSU wattage = cpu.tdp + gpu.tdp + 150W headroom, rounded up */
  recommendedPsuWatt(cpu, gpu) {
    const cpuTdp = cpu ? cpu.tdp : 0;
    const gpuTdp = gpu ? gpu.tdp : 0;
    return Math.ceil((cpuTdp + gpuTdp + 150) / 50) * 50;
  },
  psuMatch(psu, cpu, gpu) {
    if (!psu) return true;
    const rec = this.recommendedPsuWatt(cpu, gpu);
    return psu.watt >= rec;
  }
};

/* Get full compatibility report for a build ------------------------------- */
window.getBuildIssues = function(build) {
  const issues = [];
  const { cpu, mb, ram, gpu, ssd, psu, case: kase, cooler } = build;

  if (cpu && mb && !window.compat.socketMatch(cpu, mb))
    issues.push({ level:'error', text:`Сокет процессора (${cpu.socket}) не совпадает с платой (${mb.socket})` });
  if (ram && mb && !window.compat.ramMatch(ram, mb))
    issues.push({ level:'error', text:`Память ${ram.type} не подходит к плате (${mb.ramType})` });
  if (ram && cpu && !window.compat.ramCpuMatch(ram, cpu))
    issues.push({ level:'error', text:`Память ${ram.type} не поддерживается процессором` });
  if (cooler && cpu && !window.compat.coolerSocketMatch(cooler, cpu))
    issues.push({ level:'error', text:`Кулер не поддерживает сокет ${cpu.socket}` });
  if (cooler && cpu && !window.compat.coolerTdpMatch(cooler, cpu))
    issues.push({ level:'warn', text:`Кулер рассчитан на ${cooler.tdp}W, а процессор может потреблять до ${cpu.tdp}W` });
  if (kase && gpu && !window.compat.caseGpuMatch(kase, gpu))
    issues.push({ level:'error', text:`Видеокарта (${gpu.length}мм) не поместится в корпус (макс ${kase.maxGpu}мм)` });
  if (kase && cooler && !window.compat.caseCoolerMatch(kase, cooler))
    issues.push({ level:'error', text:`Кулер (${cooler.height}мм) слишком высокий для корпуса (макс ${kase.maxCooler}мм)` });
  if (kase && mb && !window.compat.caseMbMatch(kase, mb))
    issues.push({ level:'error', text:`Плата формата ${mb.formFactor} не поместится в корпус ${kase.formFactor}` });
  if (psu && (cpu || gpu)) {
    const rec = window.compat.recommendedPsuWatt(cpu, gpu);
    if (psu.watt < rec)
      issues.push({ level:'error', text:`Блок питания слабоват: ${psu.watt}W, рекомендуется ≥ ${rec}W` });
  }

  return issues;
};

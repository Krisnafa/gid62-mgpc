if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
    const rad = typeof r === 'number' ? r : (Array.isArray(r) ? (r[0] || 0) : 0);
    const radius = Math.min(Math.max(0, rad), Math.abs(w) / 2, Math.abs(h) / 2);
    this.moveTo(x + radius, y);
    this.arcTo(x + w, y, x + w, y + h, radius);
    this.arcTo(x + w, y + h, x, y + h, radius);
    this.arcTo(x, y + h, x, y, radius);
    this.arcTo(x, y, x + w, y, radius);
    this.closePath();
    return this;
  };
}

// MotoGP Career 2D v52 - Season Finale (Round 8) Animated Podium with Front-View MotoGP Bike & Rider - By Gamer ID 62
const STORAGE_KEY = 'motogp_career_2d_save_v56';

const TEAM_COLORS = [
  { name: 'Merah Balap', main: '#ef4444', trim: '#ffffff' },
  { name: 'Biru Kobalt', main: '#2563eb', trim: '#38bdf8' },
  { name: 'Hijau Emerald', main: '#16a34a', trim: '#facc15' },
  { name: 'Oranye Api', main: '#f97316', trim: '#0f172a' },
  { name: 'Ungu Neon', main: '#8b5cf6', trim: '#f472b6' },
  { name: 'Cyan Siber', main: '#06b6d4', trim: '#f8fafc' },
  { name: 'Kuning Emas', main: '#eab308', trim: '#111827' },
  { name: 'Pink Racing', main: '#ec4899', trim: '#fef08a' },
  { name: 'Toska Mint', main: '#14b8a6', trim: '#0f172a' },
  { name: 'Merah Marun', main: '#b91c1c', trim: '#fde047' },
  { name: 'Biru Indigo', main: '#4f46e5', trim: '#67e8f9' },
  { name: 'Perak Metalik', main: '#94a3b8', trim: '#ef4444' }
];
let selectedColorObj = TEAM_COLORS[0];

const CIRCUITS = [
  { id: 'mandalika', name: 'Pertamina Mandalika', country: 'IDN', laps: 12, type: 'Teknis & Tikungan Cepat', speedBias: 0.45, cornerBias: 0.55, shape: 'mandalika', theme: 'tropical' },
  { id: 'sepang', name: 'Sepang International', country: 'MYS', laps: 13, type: '2 Straight Panjang & Hairpin', speedBias: 0.65, cornerBias: 0.35, shape: 'sepang', theme: 'tropical' },
  { id: 'motegi', name: 'Twin Ring Motegi', country: 'JPN', laps: 12, type: 'Stop & Go Hard Braking', speedBias: 0.55, cornerBias: 0.45, shape: 'motegi', theme: 'forest' },
  { id: 'phillip', name: 'Phillip Island', country: 'AUS', laps: 14, type: 'High-Speed Sweeping Corners', speedBias: 0.40, cornerBias: 0.60, shape: 'phillip', theme: 'coastal' },
  { id: 'mugello', name: 'Autodromo del Mugello', country: 'ITA', laps: 13, type: 'Top Speed Ekstrem & Chicane', speedBias: 0.70, cornerBias: 0.30, shape: 'mugello', theme: 'forest' },
  { id: 'assen', name: 'TT Circuit Assen', country: 'NLD', laps: 14, type: 'Cathedral of Speed (Flowing)', speedBias: 0.35, cornerBias: 0.65, shape: 'assen', theme: 'forest' },
  { id: 'redbull', name: 'Red Bull Ring', country: 'AUT', laps: 12, type: 'Akselerasi & Top Speed', speedBias: 0.75, cornerBias: 0.25, shape: 'redbull', theme: 'alpine' },
  { id: 'valencia', name: 'Circuit Ricardo Tormo', country: 'ESP', laps: 15, type: 'Final Penentuan & Teknis Ketat', speedBias: 0.30, cornerBias: 0.70, shape: 'valencia', theme: 'desert' }
];

const AI_TEAMS = [
  { name: 'Ducati Lenovo GP', color: '#dc2626', trim: '#111827', bike: 86, riders: [
    { id: 'ai1', name: 'F. Bagnaia', short: 'BAG', num: '1', pace: 89, corner: 87, wet: 82, cons: 86 },
    { id: 'ai2', name: 'M. Marquez', short: 'MAR', num: '93', pace: 91, corner: 90, wet: 92, cons: 81 }
  ]},
  { name: 'Aprilia Factory', color: '#16a34a', trim: '#a855f7', bike: 81, riders: [
    { id: 'ai3', name: 'J. Martin', short: 'MRT', num: '89', pace: 88, corner: 86, wet: 80, cons: 83 },
    { id: 'ai4', name: 'M. Bezzecchi', short: 'BEZ', num: '72', pace: 82, corner: 81, wet: 84, cons: 80 }
  ]},
  { name: 'Yamaha Monster', color: '#1d4ed8', trim: '#22c55e', bike: 78, riders: [
    { id: 'ai5', name: 'F. Quartararo', short: 'QUA', num: '20', pace: 86, corner: 88, wet: 79, cons: 85 },
    { id: 'ai6', name: 'A. Rins', short: 'RIN', num: '42', pace: 80, corner: 82, wet: 81, cons: 78 }
  ]},
  { name: 'KTM Red Bull', color: '#ea580c', trim: '#1e3a8a', bike: 82, riders: [
    { id: 'ai7', name: 'P. Acosta', short: 'ACO', num: '37', pace: 87, corner: 85, wet: 85, cons: 79 },
    { id: 'ai8', name: 'B. Binder', short: 'BIN', num: '33', pace: 84, corner: 83, wet: 88, cons: 82 }
  ]}
];

const SOLO_RIDER = {
  id: 'p1', name: 'Krisnafa', short: 'KRI', num: '25',
  pace: 79, corner: 81, wet: 78, cons: 82, morale: 88, salary: 45, fee: 0
};

let state = null;
let raceSim = null;
let animFrameId = null;

function setupHiDPICanvas(canvas, cssW, cssH) {
  const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.4), 1.75);
  const targetW = Math.round(cssW * dpr);
  const targetH = Math.round(cssH * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'medium';
  return ctx;
}

function getUniformFitTransform(points, viewW, viewH, padLeft = 24, padRight = 24, padTop = 24, padBottom = 24) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of points) {
    if (p[0] < minX) minX = p[0];
    if (p[0] > maxX) maxX = p[0];
    if (p[1] < minY) minY = p[1];
    if (p[1] > maxY) maxY = p[1];
  }
  const trackW = Math.max(1, maxX - minX);
  const trackH = Math.max(1, maxY - minY);
  const availW = Math.max(20, viewW - padLeft - padRight);
  const availH = Math.max(20, viewH - padTop - padBottom);

  const scale = Math.min(availW / trackW, availH / trackH);
  const offsetX = padLeft + (availW - trackW * scale) / 2 - minX * scale;
  const offsetY = padTop + (availH - trackH * scale) / 2 - minY * scale;
  return { scale, offsetX, offsetY };
}

function drawMotoBike(ctx, x, y, angle, mainColor, trimColor, tireColor, leanAngle, isPlayer, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  const leanOffset = leanAngle * 2.6;

  ctx.fillStyle = 'rgba(2, 6, 23, 0.42)';
  ctx.beginPath();
  ctx.ellipse(-0.3, leanOffset * 1.15 + 1.5, 10.2, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, leanOffset);

  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.roundRect(-10.0, -2.2, 5.2, 4.4, 1.6);
  ctx.fill();
  ctx.fillStyle = tireColor;
  ctx.fillRect(-8.1, -2.1, 1.3, 4.2);

  ctx.fillStyle = '#475569';
  ctx.fillRect(-8.8, -2.35, 3.8, 0.9);
  ctx.fillRect(-8.8, 1.45, 3.8, 0.9);

  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.roundRect(5.2, -1.7, 4.6, 3.4, 1.5);
  ctx.fill();
  ctx.fillStyle = tireColor;
  ctx.fillRect(6.7, -1.6, 1.2, 3.2);

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(4.2, -1.5); ctx.lineTo(6.2, -1.1);
  ctx.moveTo(4.2, 1.5);  ctx.lineTo(6.2, 1.1);
  ctx.stroke();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(3.3, -4.1);
  ctx.lineTo(3.3, 4.1);
  ctx.stroke();

  ctx.fillStyle = mainColor;
  ctx.beginPath();
  ctx.moveTo(8.2, 0);
  ctx.bezierCurveTo(6.4, -2.2, 4.5, -3.1, 1.6, -3.0);
  ctx.lineTo(-3.6, -2.3);
  ctx.lineTo(-8.4, -1.4);
  ctx.lineTo(-8.4, 1.4);
  ctx.lineTo(-3.6, 2.3);
  ctx.lineTo(1.6, 3.0);
  ctx.bezierCurveTo(4.5, 3.1, 6.4, 2.2, 8.2, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = trimColor;
  ctx.beginPath();
  ctx.moveTo(4.8, -2.7);
  ctx.lineTo(6.3, -4.2);
  ctx.lineTo(6.9, -2.4);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(4.8, 2.7);
  ctx.lineTo(6.3, 4.2);
  ctx.lineTo(6.9, 2.4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = trimColor;
  ctx.beginPath();
  ctx.moveTo(6.8, 0);
  ctx.lineTo(2.4, -1.5);
  ctx.lineTo(-5.6, -0.8);
  ctx.lineTo(-5.6, 0.8);
  ctx.lineTo(2.4, 1.5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.beginPath();
  ctx.ellipse(3.6, 0, 2.1, 1.45, 0, 0, Math.PI * 2);
  ctx.fill();

  const hangOff = leanAngle * 2.1;
  ctx.strokeStyle = mainColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(3.3, -3.6);
  ctx.lineTo(0.2, -2.3 + hangOff * 0.6);
  ctx.moveTo(3.3, 3.6);
  ctx.lineTo(0.2, 2.3 + hangOff * 0.6);
  ctx.stroke();

  ctx.fillStyle = mainColor;
  ctx.beginPath();
  ctx.ellipse(-1.4, hangOff * 0.85, 3.2, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 0.55;
  ctx.stroke();

  ctx.fillStyle = isPlayer ? '#facc15' : '#f8fafc';
  ctx.beginPath();
  ctx.arc(1.2, hangOff * 1.15, 2.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#090d16';
  ctx.fillRect(2.1, hangOff * 1.15 - 1.1, 1.0, 2.2);

  ctx.restore();
}

function buildShortCode(fullName) {
  const clean = (fullName || 'RDR').trim().toUpperCase().replace(/[^A-Z\s]/g, '');
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[parts.length - 1].slice(0, 3)).padEnd(3, 'X');
  }
  return (clean.slice(0, 3) || 'RDR').padEnd(3, 'X');
}

function updateTitlePreviewLabel() {
  renderTitleLiveryPreview();
}

const SETTINGS_KEY = 'motogp_career_2d_settings_v26';

function getGameSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        defaultSpeed: [1, 2, 3].includes(Number(parsed.defaultSpeed)) ? Number(parsed.defaultSpeed) : 1,
        autoWet: parsed.autoWet !== false
      };
    }
  } catch (e) {}
  return { defaultSpeed: 1, autoWet: true };
}

function saveSettingsFromUI() {
  const spEl = document.getElementById('settingSpeedSelect');
  const wetEl = document.getElementById('settingAutoWetCheck');
  const msgEl = document.getElementById('settingStatusMsg');
  const nextCfg = {
    defaultSpeed: spEl ? Number(spEl.value) : 1,
    autoWet: wetEl ? Boolean(wetEl.checked) : true
  };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(nextCfg));
  if (msgEl) msgEl.textContent = 'Pengaturan tersimpan.';
}

function clearSavedCareer() {
  localStorage.removeItem(STORAGE_KEY);
  const msgEl = document.getElementById('settingStatusMsg');
  if (msgEl) msgEl.textContent = 'Data save karier dihapus.';
  const loadBtn = document.getElementById('loadBtn');
  if (loadBtn) loadBtn.disabled = true;
}

function showTitleSubView(viewId) {
  ['mainMenuBox', 'settingBox', 'creationBox'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = (id === viewId) ? 'flex' : 'none';
  });
  if (viewId === 'creationBox') {
    initCreationScreen();
  } else if (viewId === 'settingBox') {
    const cfg = getGameSettings();
    const spEl = document.getElementById('settingSpeedSelect');
    const wetEl = document.getElementById('settingAutoWetCheck');
    const msgEl = document.getElementById('settingStatusMsg');
    if (spEl) spEl.value = String(cfg.defaultSpeed);
    if (wetEl) wetEl.checked = cfg.autoWet;
    if (msgEl) msgEl.textContent = '';
  }
}

function openCreationScreen() {
  showTitleSubView('creationBox');
}

function openSettingScreen() {
  showTitleSubView('settingBox');
}

function backToMainMenu() {
  showTitleSubView('mainMenuBox');
  const saved = localStorage.getItem(STORAGE_KEY);
  const loadBtn = document.getElementById('loadBtn');
  if (loadBtn) loadBtn.disabled = !saved;
}

function updateTitlePreviewLabel() {
  const lbl = document.getElementById('selectedColorName');
  if (lbl && selectedColorObj && selectedColorObj.name) {
    lbl.textContent = selectedColorObj.name;
  }
  renderTitleLiveryPreview();
}

function renderTitleLiveryPreview() {
  const c = document.getElementById('liveryPreviewCanvas');
  if (!c) return;
  const cssW = c.clientWidth || 320;
  const cssH = 104;
  const ctx = setupHiDPICanvas(c, cssW, cssH);
  ctx.clearRect(0, 0, cssW, cssH);

  drawFlat2DGarageBackdrop(ctx, cssW, cssH, selectedColorObj.main);

  const rName = ((document.getElementById('riderNameInput') ? document.getElementById('riderNameInput').value : 'Krisnafa') || 'Krisnafa').trim() || 'Krisnafa';
  const rNum = Math.max(1, Math.min(99, parseInt((document.getElementById('riderNumInput') ? document.getElementById('riderNumInput').value : '25') || '25', 10) || 25));
  const tName = (document.getElementById('teamNameInput')?.value || 'Nusantara GP Racing').trim() || 'Nusantara GP Racing';

  const bikeCx = 76;
  const textX = 136;
  const maxTextW = Math.max(110, cssW - textX - 12);

  drawMotoSideView(ctx, bikeCx, 50, selectedColorObj.main, selectedColorObj.trim, rNum, 0.96, true);

  ctx.fillStyle = 'rgba(11, 16, 27, 0.78)';
  ctx.beginPath();
  ctx.roundRect(textX - 6, 18, maxTextW + 4, 58, 6);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#facc15';
  ctx.font = '900 12.5px system-ui';
  ctx.fillText(`#${rNum} ${rName}`, textX, 34, maxTextW);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 11px system-ui';
  ctx.fillText(tName, textX, 52, maxTextW);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 10px system-ui';
  ctx.fillText(`Livery: ${selectedColorObj.name || 'Custom'}`, textX, 68, maxTextW);
}

function initCreationScreen() {
  const picker = document.getElementById('colorPicker');
  if (picker) {
    picker.innerHTML = '';
    TEAM_COLORS.forEach(cObj => {
      const el = document.createElement('button');
      el.type = 'button';
      const isSel = cObj.main === selectedColorObj.main;
      el.title = cObj.name;
      el.style.cssText = `width:32px;height:28px;border-radius:6px;background:${cObj.main};cursor:pointer;position:relative;overflow:hidden;border:${isSel ? '2.5px solid #ffffff' : '1.5px solid #334155'};box-shadow:${isSel ? '0 0 0 1.5px #0f172a' : 'none'};`;
      el.innerHTML = `<div style="position:absolute;right:0;bottom:0;width:10px;height:10px;background:${cObj.trim};"></div>`;
      el.onclick = () => {
        selectedColorObj = cObj;
        initCreationScreen();
      };
      picker.appendChild(el);
    });
  }
  const lbl = document.getElementById('selectedColorName');
  if (lbl) lbl.textContent = selectedColorObj.name || 'Merah Balap';
  renderTitleLiveryPreview();
}

function initTitleScreen() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const loadBtn = document.getElementById('loadBtn');
  if (loadBtn) loadBtn.disabled = !saved;
  showTitleSubView('mainMenuBox');
}

function selectRaceStyle(styleKey) {
  const hiddenEl = document.getElementById('riderStyleSelect');
  if (hiddenEl) hiddenEl.value = styleKey;
  document.querySelectorAll('.race-style-card').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-style') === styleKey);
  });
}

function startNewGame() {
  const nameVal = document.getElementById('teamNameInput').value.trim() || 'Nusantara GP Racing';
  const riderNameVal = (document.getElementById('riderNameInput') ? document.getElementById('riderNameInput').value : 'Krisnafa').trim() || 'Krisnafa';
  const rawNum = parseInt((document.getElementById('riderNumInput') ? document.getElementById('riderNumInput').value : '25') || '25', 10);
  const riderNumVal = String(Math.max(1, Math.min(99, isNaN(rawNum) ? 25 : rawNum)));
  const styleVal = (document.getElementById('riderStyleSelect') ? document.getElementById('riderStyleSelect').value : 'ALL') || 'ALL';

  const baseStats = {
    ALL:    { pace: 80, corner: 80, wet: 79, cons: 81 },
    PACE:   { pace: 84, corner: 78, wet: 77, cons: 79 },
    CORNER: { pace: 78, corner: 84, wet: 78, cons: 80 },
    WET:    { pace: 78, corner: 79, wet: 85, cons: 80 }
  }[styleVal] || { pace: 80, corner: 80, wet: 79, cons: 81 };

  const customRider = {
    id: 'p1',
    name: riderNameVal,
    short: buildShortCode(riderNameVal),
    num: riderNumVal,
    pace: baseStats.pace,
    corner: baseStats.corner,
    wet: baseStats.wet,
    cons: baseStats.cons,
    morale: 90,
    salary: 45,
    fee: 0
  };

  state = {
    teamName: nameVal,
    teamColor: selectedColorObj.main,
    teamTrim: selectedColorObj.trim,
    cash: 1200,
    seasonYear: 2026,
    selectedSeasonView: 2026,
    round: 0,
    roundWeathers: {},
    forecast: rollWeather(),
    bike: { engine: 72, aero: 70, chassis: 73, electronics: 71 },
    rider: customRider,
    riders: [customRider],
    staff: [
      { id: 'eng', group: 'mechanic', role: 'Chief Mechanic', name: 'Budi Santoso', level: 1, max: 5, salary: 25, desc: 'Diskon biaya upgrade motor R&D' },
      { id: 'pit', group: 'mechanic', role: 'Kepala Pit Crew', name: 'Raka Pratama', level: 1, max: 5, salary: 20, desc: 'Durasi pit stop lebih cepat' },
      { id: 'str', group: 'success', role: 'Race Strategist', name: 'Elena Rostova', level: 1, max: 5, salary: 20, desc: 'Akurasi strategi & manajemen ban' },
      { id: 'com', group: 'success', role: 'Sponsor & PR Manager', name: 'Hendra Wijaya', level: 1, max: 5, salary: 18, desc: 'Pemasukan sponsor & bonus podium' }
    ],
    trophies: {
      wins: 0,
      podiums: 0,
      top6: 0,
      worldTitles: 0,
      history: []
    },
    pastSeasons: [],
    points: {},
    results: [],
    news: [`#${riderNumVal} ${riderNameVal} bersama tim ${nameVal} resmi memulai debut musim MotoGP 2026!`]
  };

  state.riders.forEach(r => state.points[r.id] = 0);
  AI_TEAMS.forEach(t => t.riders.forEach(r => state.points[r.id] = 0));

  saveGame();
  document.getElementById('titleOverlay').classList.remove('active');
  renderAll();
  requestAnimationFrame(() => {
    renderGarageBikePreview();
    if (state && state.round < CIRCUITS.length) {
      renderTrackMiniPreview(CIRCUITS[state.round]);
    }
  });
}

function loadCareer() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  state = JSON.parse(raw);
  if (!state.teamTrim) state.teamTrim = '#ffffff';
  if (!state.rider && Array.isArray(state.riders) && state.riders[0]) {
    state.rider = state.riders[0];
  }
  if (state.rider) {
    state.riders = [state.rider];
  }
  if (!state.seasonYear) state.seasonYear = 2026;
  if (!state.selectedSeasonView) state.selectedSeasonView = state.seasonYear;
  if (!state.pastSeasons) state.pastSeasons = [];
  if (!state.trophies) state.trophies = { wins: 0, podiums: 0, top6: 0, worldTitles: 0, history: [] };
  if (state.staff && state.staff.length < 4) {
    state.staff = [
      { id: 'eng', group: 'mechanic', role: 'Chief Mechanic', name: 'Budi Santoso', level: state.staff[0]?.level || 1, max: 5, salary: 25, desc: 'Diskon biaya upgrade motor R&D' },
      { id: 'pit', group: 'mechanic', role: 'Kepala Pit Crew', name: 'Raka Pratama', level: state.staff[1]?.level || 1, max: 5, salary: 20, desc: 'Durasi pit stop lebih cepat' },
      { id: 'str', group: 'success', role: 'Race Strategist', name: 'Elena Rostova', level: 1, max: 5, salary: 20, desc: 'Akurasi strategi & manajemen ban' },
      { id: 'com', group: 'success', role: 'Sponsor & PR Manager', name: 'Hendra Wijaya', level: state.staff[2]?.level || 1, max: 5, salary: 18, desc: 'Pemasukan sponsor & bonus podium' }
    ];
  }
  document.getElementById('titleOverlay').classList.remove('active');
  renderAll();
}

function saveGame() {
  if (state) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function rollWeather() {
  const r = Math.random();
  if (r < 0.62) return 'CERAH';
  if (r < 0.84) return 'MENDUNG';
  return 'HUJAN';
}

function getLockedCircuitWeather(circuitId) {
  if (!state.roundWeathers) state.roundWeathers = {};
  if (!state.roundWeathers[circuitId]) {
    state.roundWeathers[circuitId] = state.forecast || rollWeather();
  }
  return state.roundWeathers[circuitId];
}

function getBikeOVR() {
  const b = state.bike;
  return Math.round((b.engine + b.aero + b.chassis + b.electronics) / 4);
}

function switchTab(tabId, btnEl) {
  const raceOv = document.getElementById('raceOverlay');
  if (tabId !== 'race' && raceOv && raceOv.classList.contains('active')) {
    raceOv.classList.remove('active');
  }

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const targetScreen = document.getElementById('tab-' + tabId);
  if (targetScreen) targetScreen.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => {
    const fnStr = b.getAttribute('onclick') || '';
    b.classList.toggle('active', fnStr.includes(`'${tabId}'`) || b === btnEl);
  });
  renderAll();

  if (tabId === 'race' && typeof raceSim !== 'undefined' && raceSim && raceOv) {
    raceOv.classList.add('active');
    raceSim.lastTime = performance.now();
    if (!animFrameId) {
      animFrameId = requestAnimationFrame(raceLoop);
    }
  }
}

function getStaffLevel(id, fallbackIdx = 0) {
  if (!state || !Array.isArray(state.staff)) return 1;
  const found = state.staff.find(s => s.id === id) || state.staff[fallbackIdx];
  return found ? found.level : 1;
}

function renderAll() {
  if (!state) return;
  if (!state.seasonYear) state.seasonYear = 2026;
  document.getElementById('headerColorDot').style.background = state.teamColor;
  document.getElementById('headerTeamName').textContent = state.teamName;
  document.getElementById('headerCash').textContent = `$${state.cash.toLocaleString()}K`;

  const isSeasonOver = state.round >= CIRCUITS.length;
  const circuit = isSeasonOver ? CIRCUITS[CIRCUITS.length - 1] : CIRCUITS[state.round];
  if (!isSeasonOver) {
    state.forecast = getLockedCircuitWeather(circuit.id);
  }
  document.getElementById('headerRoundText').textContent = isSeasonOver
    ? `Musim ${state.seasonYear} Selesai!`
    : `Musim ${state.seasonYear} • Seri ${state.round + 1}/${CIRCUITS.length}`;

  renderGarage();
  renderTeam();
  renderStandings();
  renderRaceTab(circuit, isSeasonOver);
}

function drawMotoSideView(ctx, cx, cy, mainColor, trimColor, riderNum, scale = 1.0, withRider = false) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 23, 52, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const rearX = -32, frontX = 32, wheelY = 12, wheelR = 13;

  [rearX, frontX].forEach((wx) => {
    ctx.fillStyle = '#0b0f17';
    ctx.beginPath();
    ctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = trimColor || '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(wx, wheelY, wheelR - 3.6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(wx, wheelY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(wx, wheelY, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(rearX, wheelY);
  ctx.lineTo(-8, 7);
  ctx.stroke();

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-4, 14);
  ctx.lineTo(-22, 10);
  ctx.stroke();
  ctx.fillStyle = '#475569';
  ctx.fillRect(-25, 8, 5, 4);

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(frontX, wheelY);
  ctx.lineTo(18, -12);
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(-12, -2, 22, 14, 3);
  ctx.fill();

  if (withRider) {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-12, -7);
    ctx.lineTo(-4, 3);
    ctx.lineTo(-13, 10);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-16, -7);
    ctx.quadraticCurveTo(-5, -22, 12, -17);
    ctx.lineTo(13, -10);
    ctx.lineTo(-10, -4);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = trimColor || '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-13, -8);
    ctx.quadraticCurveTo(-3, -19, 10, -15);
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(8, -15);
    ctx.lineTo(18, -9);
    ctx.stroke();

    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.arc(13, -21, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = trimColor || '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#070a10';
    ctx.beginPath();
    ctx.roundRect(14, -23.5, 6.5, 4.2, 1.5);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(15, -22.7, 4, 1);
  }

  ctx.fillStyle = mainColor;
  ctx.beginPath();
  ctx.moveTo(-22, -9);
  ctx.lineTo(-39, -15);
  ctx.lineTo(-35, -8);
  ctx.lineTo(-18, -3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = mainColor;
  ctx.beginPath();
  ctx.moveTo(-16, -6);
  ctx.quadraticCurveTo(-4, -15, 12, -11);
  ctx.lineTo(27, -4);
  ctx.quadraticCurveTo(30, 3, 21, 11);
  ctx.lineTo(-6, 12);
  ctx.lineTo(-15, 2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = trimColor || '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-12, -1);
  ctx.lineTo(25, -2);
  ctx.lineTo(22, 3);
  ctx.lineTo(-10, 4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(18, -3);
  ctx.lineTo(28, -1);
  ctx.lineTo(25, 2);
  ctx.lineTo(16, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
  ctx.beginPath();
  ctx.moveTo(11, -11);
  ctx.lineTo(21, -17);
  ctx.lineTo(25, -8);
  ctx.lineTo(18, -7);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(14, -9, 10, 7, 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 5.5px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(riderNum || '27'), 19, -5.3);

  ctx.beginPath();
  ctx.arc(frontX, wheelY, wheelR + 1.5, -Math.PI * 0.85, -Math.PI * 0.25);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = mainColor;
  ctx.stroke();

  ctx.restore();
}

function drawFlat2DGarageBackdrop(ctx, cssW, cssH, accentColor) {
  ctx.fillStyle = '#141c2b';
  ctx.fillRect(0, 0, cssW, cssH);

  ctx.fillStyle = '#1b2538';
  for (let x = 14; x < cssW; x += 88) {
    ctx.fillRect(x, 0, 8, cssH - 22);
  }

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 20, cssW, 12);
  ctx.fillStyle = accentColor || '#ef4444';
  ctx.fillRect(0, 32, cssW, 3);

  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(8, cssH - 54, 24, 32);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(8, cssH - 56, 24, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let dy = cssH - 49; dy <= cssH - 28; dy += 7) {
    ctx.fillRect(11, dy, 18, 2);
  }

  ctx.fillStyle = '#0b0f17';
  ctx.beginPath();
  ctx.arc(cssW - 18, cssH - 30, 8, 0, Math.PI * 2);
  ctx.arc(cssW - 31, cssH - 30, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(cssW - 18, cssH - 30, 3.5, 0, Math.PI * 2);
  ctx.arc(cssW - 31, cssH - 30, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e0f2fe';
  for (let lx = 36; lx < cssW - 40; lx += 96) {
    ctx.fillRect(lx, 4, 38, 3);
  }

  const floorY = cssH - 22;
  ctx.fillStyle = '#253044';
  ctx.fillRect(0, floorY, cssW, 22);

  ctx.fillStyle = '#334155';
  ctx.fillRect(0, floorY, cssW, 2);
  for (let sx = 0; sx < cssW; sx += 16) {
    ctx.fillStyle = (sx / 16) % 2 === 0 ? '#facc15' : '#0f172a';
    ctx.fillRect(sx, cssH - 4, 16, 4);
  }
}

function renderGarageBikePreview() {
  const c = document.getElementById('garageBikeCanvas');
  if (!c || !state) return;
  const cssW = c.clientWidth || 340;
  const cssH = 96;
  const ctx = setupHiDPICanvas(c, cssW, cssH);
  ctx.clearRect(0, 0, cssW, cssH);

  drawFlat2DGarageBackdrop(ctx, cssW, cssH, state.teamColor);

  const soloR = state.rider || state.riders[0];
  const line1 = `#${soloR.num} ${soloR.name}`;
  const line2 = `${state.teamName} • ${state.seasonYear}`;
  const line3 = `ENG ${state.bike.engine} • AERO ${state.bike.aero} • CHS ${state.bike.chassis} • ELC ${state.bike.electronics}`;

  ctx.font = '800 12.5px system-ui';
  const w1 = ctx.measureText(line1).width;
  ctx.font = '700 10.5px system-ui';
  const w2 = ctx.measureText(line2).width;
  ctx.font = '600 9.5px system-ui';
  const w3 = ctx.measureText(line3).width;

  const bikeScale = cssW < 340 ? 0.92 : 1.02;
  const bikeHalfW = 46 * bikeScale;
  const gap = 14;
  const rawTextW = Math.max(w1, w2, w3);
  const maxTextW = Math.max(115, cssW - (bikeHalfW * 2 + gap + 20));
  const usedTextW = Math.min(rawTextW, maxTextW);

  const groupW = bikeHalfW * 2 + gap + usedTextW;
  const startX = Math.max(10, (cssW - groupW) / 2);
  const bikeCx = startX + bikeHalfW;
  const textX = startX + bikeHalfW * 2 + gap;

  drawMotoSideView(ctx, bikeCx, 49, state.teamColor, state.teamTrim || '#ffffff', soloR.num, bikeScale, true);

  ctx.fillStyle = 'rgba(11, 16, 27, 0.78)';
  ctx.beginPath();
  ctx.roundRect(textX - 6, 16, usedTextW + 12, 60, 6);
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 12.5px system-ui';
  ctx.fillText(line1, textX, 33, maxTextW);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 10.5px system-ui';
  ctx.fillText(line2, textX, 51, maxTextW);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 9.5px system-ui';
  ctx.fillText(line3, textX, 69, maxTextW);
}

function renderGarage() {
  renderGarageBikePreview();
  document.getElementById('bikeRatingBadge').textContent = `OVR ${getBikeOVR()}`;
  const engDiscount = (getStaffLevel('eng', 0) - 1) * 15;
  const parts = [
    { key: 'engine', label: 'Engine (Top Speed)', val: state.bike.engine },
    { key: 'aero', label: 'Aerodynamics (Downforce)', val: state.bike.aero },
    { key: 'chassis', label: 'Chassis (Cornering)', val: state.bike.chassis },
    { key: 'electronics', label: 'Electronics (Tire & Wet)', val: state.bike.electronics }
  ];

  const list = document.getElementById('bikePartsList');
  list.innerHTML = parts.map(p => {
    const cost = Math.max(80, Math.round((p.val - 60) * 14) - engDiscount);
    const maxed = p.val >= 95;
    return `
      <div class="stat-row">
        <div style="flex:1;">
          <div style="font-weight:700; font-size:12px;">${p.label}</div>
          <div class="bar-bg" style="width:100%; max-width:165px; margin-top:3px;">
            <div class="bar-fill" style="width:${p.val}%; background:${p.val >= 85 ? '#4ade80' : '#38bdf8'};"></div>
          </div>
        </div>
        <div style="text-align:right; margin-right:8px; font-weight:800; font-size:12px;">${p.val}</div>
        <button class="btn btn-sm" ${maxed || state.cash < cost ? 'disabled' : ''} onclick="upgradePart('${p.key}', ${cost})">
          ${maxed ? 'MAX' : `+$${cost}K`}
        </button>
      </div>
    `;
  }).join('');

  const tr = state.trophies || { wins: 0, podiums: 0, top6: 0, worldTitles: 0, history: [] };
  const totalTrophies = tr.worldTitles + tr.wins + tr.podiums;
  document.getElementById('trophyCountBadge').textContent = `${totalTrophies} Trofi`;

  const shelfItems = [
    { icon: '👑', title: 'Juara Dunia', count: tr.worldTitles, sub: 'Klasemen #1 Musim' },
    { icon: '🥇', title: 'Trofi Juara Seri', count: tr.wins, sub: 'Finis P1 Grand Prix' },
    { icon: '🏆', title: 'Trofi Podium', count: tr.podiums, sub: 'Finis P1–P3' },
    { icon: '🎖️', title: 'Top 6 Finisher', count: tr.top6, sub: 'Target Sponsor' }
  ];

  document.getElementById('trophyCabinetList').innerHTML = shelfItems.map(item => `
    <div class="trophy-item ${item.count > 0 ? 'earned' : ''}">
      <div style="font-size:20px; line-height:1;">${item.icon}</div>
      <div>
        <div style="font-weight:800; font-size:11.5px; color:${item.count > 0 ? '#facc15' : '#94a3b8'};">${item.title} (${item.count})</div>
        <div style="font-size:10px; color:#64748b;">${item.sub}</div>
      </div>
    </div>
  `).join('');

  const histEl = document.getElementById('trophyHistoryList');
  if (!tr.history || tr.history.length === 0) {
    histEl.innerHTML = `<div style="color:#64748b; font-size:11px; text-align:center; padding:6px;">Belum ada trofi podium. Raih finis P1–P3 di tab RACE untuk mengisi lemari trofi!</div>`;
  } else {
    histEl.innerHTML = tr.history.slice(0, 6).map(h => `
      <div style="padding:5px 8px; background:#101520; border-left:3px solid #facc15; border-radius:4px; color:#e2e8f0;">${h}</div>
    `).join('');
  }
}

function upgradePart(key, cost) {
  if (state.cash < cost || state.bike[key] >= 95) return;
  state.cash -= cost;
  state.bike[key] = Math.min(95, state.bike[key] + 2);
  state.news.unshift(`Mekanik meng-upgrade ${key.toUpperCase()} motor ke level ${state.bike[key]}.`);
  saveGame();
  renderAll();
}

function renderTeam() {
  const soloR = state.rider || state.riders[0];
  state.rider = soloR;
  state.riders = [soloR];
  const rList = document.getElementById('activeRidersList');
  rList.innerHTML = `
    <div class="person-box" style="margin-bottom:0;">
      <div class="person-head">
        <span class="person-name">#${soloR.num} ${soloR.name} <span class="badge badge-red">MAIN RIDER</span></span>
        <span style="font-size:11px; color:#facc15; font-weight:700;">Gaji $${soloR.salary}K/seri</span>
      </div>
      <div style="font-size:11px; color:#94a3b8; display:flex; justify-content:space-between; margin-bottom:6px;">
        <span>Pace: <b style="color:#fff">${soloR.pace}</b></span>
        <span>Corner: <b style="color:#fff">${soloR.corner}</b></span>
        <span>Wet: <b style="color:#fff">${soloR.wet}</b></span>
        <span>Morale: <b style="color:#4ade80">${soloR.morale}%</b></span>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="btn btn-dark btn-sm" style="flex:1;" ${state.cash < 50 ? 'disabled' : ''} onclick="trainRider(0)">Latihan Fisik (-$50K)</button>
        <button class="btn btn-dark btn-sm" style="flex:1;" ${state.cash < 40 ? 'disabled' : ''} onclick="boostMorale(0)">Bonus Morale (-$40K)</button>
      </div>
    </div>
  `;

  const successList = document.getElementById('successTeamList');
  successList.innerHTML = state.staff
    .map((s, idx) => ({ s, idx }))
    .filter(x => x.s.group === 'success')
    .map(({ s, idx }) => {
      const upCost = s.level * 120;
      const maxed = s.level >= s.max;
      return `
        <div class="person-box" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-weight:700; font-size:12px;">${s.name} <span class="badge badge-blue">Lv.${s.level}</span></div>
            <div style="font-size:10px; color:#94a3b8;">${s.role} • ${s.desc} ($${s.salary}K/seri)</div>
          </div>
          <button class="btn btn-sm" ${maxed || state.cash < upCost ? 'disabled' : ''} onclick="upgradeStaff(${idx}, ${upCost})">
            ${maxed ? 'MAX' : `Upgrade $${upCost}K`}
          </button>
        </div>
      `;
    }).join('');

  const riderWages = state.riders.reduce((a, b) => a + b.salary, 0);
  const staffWages = state.staff.reduce((a, b) => a + b.salary, 0);
  const totalExp = riderWages + staffWages;
  const sponsorBase = 160 + (getStaffLevel('com', 3) - 1) * 35;

  document.getElementById('financeSummary').innerHTML = `
    <div class="stat-row"><span>Pemasukan Sponsor / Seri</span><strong style="color:#38bdf8;">+$${sponsorBase}K</strong></div>
    <div class="stat-row"><span>Total Gaji Tim &amp; Mekanik / Seri</span><strong style="color:#f87171;">-$${totalExp}K</strong></div>
    <div class="stat-row">
      <span>Net Cashflow Dasar</span>
      <strong style="color:${sponsorBase - totalExp >= 0 ? '#4ade80' : '#f87171'};">
        ${sponsorBase - totalExp >= 0 ? '+' : ''}$${sponsorBase - totalExp}K / seri
      </strong>
    </div>
  `;

  const pitTime = Math.max(1.7, 3.4 - (getStaffLevel('pit', 1) - 1) * 0.28).toFixed(2);
  document.getElementById('staffBonusText').textContent = `Pit: ${pitTime}s`;

  const mechList = document.getElementById('mechanicList');
  mechList.innerHTML = state.staff
    .map((s, idx) => ({ s, idx }))
    .filter(x => x.s.group === 'mechanic')
    .map(({ s, idx }) => {
      const upCost = s.level * 120;
      const maxed = s.level >= s.max;
      return `
        <div class="person-box" style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-weight:700; font-size:12px;">${s.name} <span class="badge badge-green">Lv.${s.level}</span></div>
            <div style="font-size:10px; color:#94a3b8;">${s.role} • ${s.desc} ($${s.salary}K/seri)</div>
          </div>
          <button class="btn btn-sm" ${maxed || state.cash < upCost ? 'disabled' : ''} onclick="upgradeStaff(${idx}, ${upCost})">
            ${maxed ? 'MAX' : `Latih $${upCost}K`}
          </button>
        </div>
      `;
    }).join('');
}

function trainRider(idx) {
  if (state.cash < 50) return;
  state.cash -= 50;
  const r = state.riders[idx];
  r.pace = Math.min(95, r.pace + 1);
  r.corner = Math.min(95, r.corner + 1);
  state.news.unshift(`${r.name} menjalani sesi latihan simulator & fisik intensif.`);
  saveGame();
  renderAll();
}

function boostMorale(idx) {
  if (state.cash < 40) return;
  state.cash -= 40;
  state.riders[idx].morale = Math.min(100, state.riders[idx].morale + 10);
  saveGame();
  renderAll();
}

function upgradeStaff(idx, cost) {
  const s = state.staff[idx];
  if (state.cash < cost || s.level >= s.max) return;
  state.cash -= cost;
  s.level += 1;
  s.salary += 6;
  state.news.unshift(`${s.name} (${s.role}) naik ke Level ${s.level}!`);
  saveGame();
  renderAll();
}

function buildSeasonStandingsRows(pointsMap) {
  const allRiders = [];
  state.riders.forEach(r => allRiders.push({
    id: r.id,
    name: r.name,
    short: r.short || 'KRI',
    num: r.num || '25',
    team: state.teamName,
    color: state.teamColor || '#dc2626',
    trim: state.teamTrim || '#facc15',
    isPlayer: true,
    pts: pointsMap[r.id] || 0
  }));
  AI_TEAMS.forEach(t => t.riders.forEach(r => allRiders.push({
    id: r.id,
    name: r.name,
    short: r.short || r.name.slice(0, 3).toUpperCase(),
    num: r.num || '99',
    team: t.name,
    color: t.color || '#3b82f6',
    trim: t.trim || '#f8fafc',
    isPlayer: false,
    pts: pointsMap[r.id] || 0
  })));
  allRiders.sort((a, b) => b.pts - a.pts);
  return allRiders;
}

function onSeasonSelectChange() {
  const sel = document.getElementById('seasonSelect');
  if (!sel || !state) return;
  state.selectedSeasonView = parseInt(sel.value, 10) || state.seasonYear;
  renderStandings();
}

let seasonPodiumAnimId = null;
let seasonPodiumLastDraw = 0;

function drawFrontMotoAndRider(ctx, cx, baseY, bikeColor, trimColor, riderNum, isFirstPlace, animT, scale = 1, phaseOffset = 0) {
  const sway = Math.sin(animT * 2.3 + phaseOffset) * 1.0;

  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);

  // Ground shadow on podium block
  ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.fillRect(-26, -2, 52, 4);

  // Front slick tire
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-8.5, -28, 17, 28);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-2.5, -26, 5, 24);
  ctx.fillStyle = trimColor || '#facc15';
  ctx.fillRect(-9.5, -19, 2, 10);
  ctx.fillRect(7.5, -19, 2, 10);

  ctx.save();
  ctx.translate(0, sway * 0.4);

  // Gold USD forks & brake rotors
  ctx.fillStyle = '#eab308';
  ctx.fillRect(-11, -50, 3.2, 23);
  ctx.fillRect(7.8, -50, 3.2, 23);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(-11.5, -24, 2.2, 7.5);
  ctx.fillRect(9.3, -24, 2.2, 7.5);

  // Front fender
  ctx.fillStyle = bikeColor;
  ctx.fillRect(-9.5, -34, 19, 5);

  // Front nose fairing
  ctx.fillStyle = bikeColor;
  ctx.beginPath();
  ctx.moveTo(-17.5, -50);
  ctx.lineTo(-12, -68);
  ctx.lineTo(12, -68);
  ctx.lineTo(17.5, -50);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Aero winglets
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-27, -54, 10, 3.5);
  ctx.fillRect(17, -54, 10, 3.5);

  // Fairing stripes & racing number
  ctx.fillStyle = trimColor || '#ffffff';
  ctx.fillRect(-10, -64, 2.5, 11.5);
  ctx.fillRect(7.5, -64, 2.5, 11.5);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-5.5, -59, 11, 6.5);
  ctx.fillStyle = isFirstPlace ? '#facc15' : '#f8fafc';
  ctx.font = '900 7.5px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText(`#${isFirstPlace ? 1 : riderNum}`, 0, -43);

  // Tinted bubble windscreen
  ctx.fillStyle = 'rgba(186, 230, 253, 0.36)';
  ctx.beginPath();
  ctx.moveTo(-10, -68);
  ctx.lineTo(0, -78);
  ctx.lineTo(10, -68);
  ctx.closePath();
  ctx.fill();

  // Handlebars
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-21, -61);
  ctx.lineTo(-11.5, -64);
  ctx.moveTo(21, -61);
  ctx.lineTo(11.5, -64);
  ctx.stroke();

  // Rider torso in full racing leathers
  ctx.save();
  ctx.translate(0, sway * 0.4);
  ctx.fillStyle = bikeColor;
  ctx.fillRect(-11, -92, 22, 24);
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 1.3;
  ctx.strokeRect(-11, -92, 22, 24);

  ctx.fillStyle = trimColor || '#ffffff';
  ctx.fillRect(-2.5, -91, 5, 17);

  // Left arm on handlebar
  ctx.strokeStyle = bikeColor;
  ctx.lineWidth = 4.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, -87);
  ctx.lineTo(-19, -63);
  ctx.stroke();

  // Right arm (P1 raises champion trophy, P2/P3 wave or hold bar)
  if (isFirstPlace) {
    const lift = Math.sin(animT * 3.4 + phaseOffset) * 2.5;
    ctx.beginPath();
    ctx.moveTo(11, -87);
    ctx.lineTo(19.5, -105 + lift);
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(16, -114 + lift, 8, 7);
    ctx.fillRect(19, -107 + lift, 2, 3.5);
  } else {
    const wave = Math.sin(animT * 2.8 + phaseOffset) * 3.0;
    ctx.beginPath();
    ctx.moveTo(11, -87);
    ctx.lineTo(18.5, -98 + wave);
    ctx.stroke();
  }

  // Helmet & dark visor
  ctx.fillStyle = isFirstPlace ? '#facc15' : (trimColor || '#f8fafc');
  ctx.beginPath();
  ctx.arc(0, -101, 9.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-7, -103.5, 14, 5);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
  ctx.fillRect(-5, -102.5, 7.5, 1.8);

  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawDynamicBlurTeamBackdrop(ctx, w, h, winnerTeamName, animT) {
  const label = (winnerTeamName || 'MOTOGP CHAMPION').toUpperCase();
  const drift = Math.sin(animT * 0.9) * 14;

  ctx.save();
  // Diagonal stadium light gradient on dark gray surface
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#313c4d');
  grad.addColorStop(0.55, '#252e3c');
  grad.addColorStop(1, '#1c2430');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal speed-camera pan lines
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.fillRect(0, 34, w, 2);
  ctx.fillRect(0, 76, w, 3);
  ctx.fillRect(0, 118, w, 2);

  // Dynamic camera motion-blurred winning team typography in background
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = Math.max(22, Math.min(34, Math.round(w * 0.088)));
  ctx.font = `900 italic ${fontSize}px system-ui`;

  if ('filter' in ctx) {
    ctx.save();
    ctx.filter = 'blur(3.2px)';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.13)';
    ctx.fillText(label, w * 0.5 + drift, 56);
    ctx.font = `900 italic ${Math.round(fontSize * 0.62)}px system-ui`;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.12)';
    ctx.fillText(`WORLD CHAMPION TEAM • ${label}`, w * 0.5 - drift * 0.8, 92);
    ctx.restore();
  }

  // Layered directional motion-blur echoes (works everywhere including Android WebView)
  const offsets = [-9, -5, -2, 0, 2, 5, 9];
  for (let i = 0; i < offsets.length; i++) {
    const ox = offsets[i];
    const alpha = ox === 0 ? 0.09 : 0.032;
    ctx.fillStyle = `rgba(241, 245, 249, ${alpha})`;
    ctx.font = `900 italic ${fontSize}px system-ui`;
    ctx.fillText(label, w * 0.5 + drift + ox, 56);
  }
  ctx.restore();
}

function openSeasonEndModal() {
  if (!state) return;
  const overlay = document.getElementById('seasonPodiumOverlay');
  if (!overlay) {
    renderAll();
    return;
  }

  const toShortTag = (r) => {
    if (r && r.short) return String(r.short).toUpperCase();
    const clean = (r && r.name ? String(r.name) : 'RDR').replace(/[^A-Za-z0-9 ]+/g, ' ').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[parts.length - 1].slice(0, 3)).toUpperCase();
    return (clean.slice(0, 3) || 'RDR').toUpperCase();
  };

  const standings = buildSeasonStandingsRows(state.points || {}).map(r => ({
    ...r,
    short: toShortTag(r)
  }));
  const playerIdx = standings.findIndex(r => r.isPlayer);
  const playerRank = playerIdx >= 0 ? playerIdx + 1 : standings.length;
  const playerRow = standings[playerIdx] || {
    name: state.rider ? state.rider.name : 'Rider',
    short: (state.rider && state.rider.short) ? state.rider.short.toUpperCase() : 'KRI',
    num: state.rider ? state.rider.num : 25,
    team: state.teamName,
    color: state.teamColor || '#dc2626',
    trim: state.teamTrim || '#facc15',
    pts: 0
  };
  const isChampion = playerRank === 1;
  const p1 = standings[0] || playerRow;
  const p2 = standings[1] || playerRow;
  const p3 = standings[2] || playerRow;

  document.getElementById('seasonPodiumSeasonTag').textContent = `SEASON ${state.seasonYear || 2026} FINALE • SERI ${CIRCUITS.length}/${CIRCUITS.length}`;
  document.getElementById('seasonPodiumMainTitle').textContent = isChampion
    ? `JUARA DUNIA MOTOGP ${state.seasonYear || 2026}`
    : `PODIUM AKHIR MUSIM ${state.seasonYear || 2026}`;
  document.getElementById('seasonPodiumSubTitle').textContent = isChampion
    ? `${playerRow.name} (${p1.team}) • ${playerRow.pts} Poin`
    : `${playerRow.name} • Peringkat #${playerRank} (${playerRow.pts} Poin) • Juara: ${p1.name} (${p1.team})`;

  const boxEl = document.getElementById('seasonPodiumStandingsBox');
  boxEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
      <span style="font-size:11px; font-weight:900; color:#facc15;">KLASEMEN AKHIR 3 BESAR</span>
      <span class="badge ${isChampion ? 'badge-green' : 'badge-blue'}">KAMU #${playerRank} • ${playerRow.pts} PTS</span>
    </div>
    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; text-align:center;">
      <div style="background:#1e2634; border:1px solid #3c4a5e; border-radius:6px; padding:6px 4px;">
        <div style="font-size:10px; font-weight:900; color:#cbd5e1;">P2</div>
        <div style="font-size:11px; font-weight:800; color:${p2.isPlayer ? '#facc15' : '#f8fafc'};">${p2.short}</div>
        <div style="font-size:9.5px; color:#94a3b8;">${p2.pts} Pts</div>
      </div>
      <div style="background:#29261b; border:1px solid #facc15; border-radius:6px; padding:6px 4px;">
        <div style="font-size:10px; font-weight:900; color:#facc15;">P1</div>
        <div style="font-size:11px; font-weight:800; color:#facc15;">${p1.short}</div>
        <div style="font-size:9.5px; color:#fde047;">${p1.pts} Pts</div>
      </div>
      <div style="background:#1e2634; border:1px solid #3c4a5e; border-radius:6px; padding:6px 4px;">
        <div style="font-size:10px; font-weight:900; color:#d97706;">P3</div>
        <div style="font-size:11px; font-weight:800; color:${p3.isPlayer ? '#facc15' : '#f8fafc'};">${p3.short}</div>
        <div style="font-size:9.5px; color:#94a3b8;">${p3.pts} Pts</div>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  playAudioCue('podium');

  if (seasonPodiumAnimId) {
    cancelAnimationFrame(seasonPodiumAnimId);
    seasonPodiumAnimId = null;
  }
  seasonPodiumLastDraw = 0;

  const canvas = document.getElementById('seasonPodiumCanvas');
  const confetti = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 41) % 100,
    y: (i * 29) % 100,
    sp: 15 + (i % 4) * 5,
    sz: 3 + (i % 2),
    col: i % 3 === 0 ? '#facc15' : i % 3 === 1 ? (p1.color || '#ef4444') : '#38bdf8',
    phase: i * 0.65
  }));

  const startMs = performance.now();
  function renderSeasonPodiumFrame(now) {
    if (!overlay.classList.contains('active')) {
      seasonPodiumAnimId = null;
      return;
    }
    if ((now - seasonPodiumLastDraw) >= 32) {
      seasonPodiumLastDraw = now;
      const t = (now - startMs) / 1000;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width || 340));
      const h = 226;
      const ctx = setupHiDPICanvas(canvas, w, h);

      // Dark slate-gray stage backdrop + blurred winning team name
      drawDynamicBlurTeamBackdrop(ctx, w, h, p1.team, t);

      // Top header bar on stage
      ctx.fillStyle = 'rgba(22, 28, 38, 0.85)';
      ctx.fillRect(0, 0, w, 20);
      ctx.fillStyle = isChampion ? '#facc15' : '#cbd5e1';
      ctx.font = '800 9px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(
        `CHAMPION ${state.seasonYear || 2026} • ${p1.team.toUpperCase()} (${p1.short})`,
        w * 0.5,
        13
      );

      // Stage floor
      const floorY = h - 14;
      ctx.fillStyle = '#18202c';
      ctx.fillRect(0, floorY, w, 14);
      ctx.fillStyle = '#3c4a5e';
      ctx.fillRect(0, floorY, w, 1.5);

      const drawPodiumPedestal = (bx, bw, bh, topCol, rankLabel, riderShort, ptsVal, highlight) => {
        const by = floorY - bh;
        ctx.fillStyle = highlight ? '#2b3545' : '#222b38';
        ctx.fillRect(bx - bw * 0.5, by, bw, bh);
        ctx.strokeStyle = highlight ? '#facc15' : '#3c4a5e';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx - bw * 0.5, by, bw, bh);
        ctx.fillStyle = topCol;
        ctx.fillRect(bx - bw * 0.5, by, bw, 3);

        ctx.fillStyle = highlight ? '#facc15' : '#f8fafc';
        ctx.font = '900 9px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(`${rankLabel} ${riderShort}`, bx, by + 13);

        if (bh >= 26) {
          ctx.fillStyle = '#94a3b8';
          ctx.font = '700 7.5px system-ui';
          ctx.fillText(`${ptsVal} pts`, bx, by + 22);
        }
        return by;
      };

      const p2X = w * 0.19;
      const p1X = w * 0.50;
      const p3X = w * 0.81;

      const p2TopY = drawPodiumPedestal(p2X, 76, 26, '#cbd5e1', 'P2', p2.short, p2.pts, p2.isPlayer);
      const p1TopY = drawPodiumPedestal(p1X, 86, 36, '#facc15', 'P1', p1.short, p1.pts, p1.isPlayer);
      const p3TopY = drawPodiumPedestal(p3X, 76, 20, '#d97706', 'P3', p3.short, p3.pts, p3.isPlayer);

      // Draw all 3 podium riders + MotoGP bikes from front view on their respective podium blocks!
      drawFrontMotoAndRider(ctx, p2X, p2TopY, p2.color, p2.trim, p2.num, false, t, 0.78, 1.1);
      drawFrontMotoAndRider(ctx, p3X, p3TopY, p3.color, p3.trim, p3.num, false, t, 0.76, 2.3);
      drawFrontMotoAndRider(ctx, p1X, p1TopY, p1.color, p1.trim, p1.num, true, t, 0.94, 0.0);

      for (let i = 0; i < confetti.length; i++) {
        const c = confetti[i];
        const cx = ((c.x / 100) * w + Math.sin(t * 1.8 + c.phase) * 8 + w) % w;
        const cy = ((c.y / 100) * h + t * c.sp) % (h - 10);
        ctx.fillStyle = c.col;
        ctx.fillRect(cx, cy, c.sz, c.sz * 0.65);
      }
    }

    seasonPodiumAnimId = requestAnimationFrame(renderSeasonPodiumFrame);
  }

  seasonPodiumAnimId = requestAnimationFrame(renderSeasonPodiumFrame);
}

function confirmSeasonFinalePodium() {
  if (seasonPodiumAnimId) {
    cancelAnimationFrame(seasonPodiumAnimId);
    seasonPodiumAnimId = null;
  }
  const overlay = document.getElementById('seasonPodiumOverlay');
  if (overlay) overlay.classList.remove('active');
  startNextSeason();
}

function startNextSeason() {
  if (!state || state.round < CIRCUITS.length) return;
  const currentStandings = buildSeasonStandingsRows(state.points || {});
  const playerRank = currentStandings.findIndex(r => r.isPlayer) + 1;
  const playerPts = (currentStandings.find(r => r.isPlayer) || { pts: 0 }).pts;

  if (!state.pastSeasons) state.pastSeasons = [];
  state.pastSeasons.push({
    year: state.seasonYear,
    standings: currentStandings,
    playerRank,
    playerPts
  });

  if (playerRank === 1) {
    state.trophies.worldTitles = (state.trophies.worldTitles || 0) + 1;
    state.trophies.history.unshift(`👑 Juara Dunia MotoGP ${state.seasonYear} (${playerPts} Poin)`);
  } else if (playerRank <= 3) {
    state.trophies.history.unshift(`🏆 Peringkat #${playerRank} Klasemen Akhir ${state.seasonYear} (${playerPts} Poin)`);
  }

  state.seasonYear += 1;
  state.selectedSeasonView = state.seasonYear;
  state.round = 0;
  state.results = [];
  state.roundWeathers = {};
  state.points = {};
  state.riders.forEach(r => state.points[r.id] = 0);
  AI_TEAMS.forEach(t => t.riders.forEach(r => state.points[r.id] = 0));
  state.forecast = rollWeather();
  state.news.unshift(`Musim baru MotoGP ${state.seasonYear} resmi dimulai!`);

  saveGame();
  renderAll();
}

function renderStandings() {
  const curYear = state.seasonYear || 2026;
  const past = state.pastSeasons || [];
  const availableYears = [...past.map(p => p.year), curYear];
  if (!availableYears.includes(state.selectedSeasonView)) {
    state.selectedSeasonView = curYear;
  }

  const sel = document.getElementById('seasonSelect');
  if (sel) {
    sel.innerHTML = availableYears.map(y => `<option value="${y}" ${y === state.selectedSeasonView ? 'selected' : ''}>Seri ${y}</option>`).join('');
  }

  document.getElementById('standingsSeasonTitle').textContent = `Klasemen Seri ${state.selectedSeasonView}`;

  const bannerEl = document.getElementById('seasonActionBanner');
  const isCurrentSeasonOver = state.round >= CIRCUITS.length;
  if (state.selectedSeasonView === curYear && isCurrentSeasonOver) {
    bannerEl.innerHTML = `
      <div style="background:#101520; border:1px solid #facc15; border-radius:6px; padding:8px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="font-size:11px; color:#facc15; font-weight:700;">Musim ${curYear} selesai! Lanjut ke musim ${curYear + 1}?</div>
        <button class="btn btn-green btn-sm" onclick="startNextSeason()">LANJUT ${curYear + 1}</button>
      </div>
    `;
  } else if (state.selectedSeasonView !== curYear) {
    bannerEl.innerHTML = `<div style="font-size:10.5px; color:#94a3b8;">Arsip Klasemen Akhir Musim ${state.selectedSeasonView}</div>`;
  } else {
    bannerEl.innerHTML = `<div style="font-size:10.5px; color:#94a3b8;">Musim ${curYear} berjalan • Seri ${state.round + 1}/${CIRCUITS.length}</div>`;
  }

  let rows = [];
  if (state.selectedSeasonView === curYear) {
    rows = buildSeasonStandingsRows(state.points || {});
  } else {
    const archived = past.find(p => p.year === state.selectedSeasonView);
    rows = archived ? archived.standings : [];
  }

  document.getElementById('riderStandingsBody').innerHTML = rows.map((r, i) => `
    <tr style="${r.isPlayer ? 'background:#1e293b; font-weight:700; color:#facc15;' : ''}">
      <td>${i + 1}</td>
      <td>${r.name}</td>
      <td>${r.team}</td>
      <td>${r.pts}</td>
    </tr>
  `).join('');
}

function renderTrackMiniPreview(circuit) {
  const c = document.getElementById('trackPreviewCanvas');
  if (!c) return;
  const cssW = c.clientWidth || 430;
  const cssH = 145;
  const ctx = setupHiDPICanvas(c, cssW, cssH);
  ctx.clearRect(0, 0, cssW, cssH);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < cssW; gx += 25) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, cssH); ctx.stroke();
  }
  for (let gy = 0; gy < cssH; gy += 25) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(cssW, gy); ctx.stroke();
  }

  const rawPts = getTrackWaypoints(circuit.shape);
  const smoothPts = buildUniformTrackLookup(rawPts).pts;
  const fit = getUniformFitTransform(smoothPts, cssW, cssH, 22, 22, 16, 16);

  ctx.save();
  ctx.translate(fit.offsetX, fit.offsetY);
  ctx.scale(fit.scale, fit.scale);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  smoothPts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
  ctx.closePath();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 44;
  ctx.stroke();

  ctx.beginPath();
  smoothPts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
  ctx.closePath();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 28;
  ctx.stroke();

  ctx.beginPath();
  smoothPts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
  ctx.closePath();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  const sf = smoothPts[0];
  const sfNext = smoothPts[1];
  const ang = Math.atan2(sfNext[1] - sf[1], sfNext[0] - sf[0]);
  ctx.save();
  ctx.translate(sf[0], sf[1]);
  ctx.rotate(ang);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(-3, -15, 6, 30);
  ctx.restore();

  ctx.restore();
}

function getRoundSetup(circuitId) {
  if (!state.roundSetups) state.roundSetups = {};
  if (!state.roundSetups[circuitId]) {
    state.roundSetups[circuitId] = { gear: 0, aero: 0, brake: 0 };
  }
  return state.roundSetups[circuitId];
}

function getSetupBonusFactor(circuit, setup) {
  const s = setup || { gear: 0, aero: 0, brake: 0 };
  const sb = circuit ? (circuit.speedBias || 0.5) : 0.5;
  const cb = circuit ? (circuit.cornerBias || 0.5) : 0.5;
  const gearScore = s.gear * (sb - 0.45) * 0.018 + Math.abs(s.gear) * 0.002;
  const aeroScore = s.aero * (cb - 0.45) * 0.018 - s.aero * (sb - 0.5) * 0.006;
  const brakeScore = s.brake * (cb - 0.42) * 0.015;
  return {
    paceMult: 1 + (s.gear * 0.0045) - (s.aero * 0.0025) + gearScore * 0.5,
    cornerMult: 1 + (s.aero * 0.0055) + (s.brake * 0.004) + aeroScore * 0.5 + brakeScore * 0.5,
    totalBonus: gearScore + aeroScore + brakeScore
  };
}

function adjustRoundSetup(key, delta) {
  if (!state || state.round >= CIRCUITS.length) return;
  const circuit = CIRCUITS[state.round];
  const setup = getRoundSetup(circuit.id);
  setup[key] = Math.max(-3, Math.min(3, (setup[key] || 0) + delta));
  if (state.roundQuali && state.roundQuali[circuit.id]) {
    delete state.roundQuali[circuit.id];
  }
  saveGame();
  updateSetupUI(circuit);
  updateQualiUI(circuit);
}

function updateSetupUI(circuit) {
  if (!circuit || state.round >= CIRCUITS.length) return;
  const setup = getRoundSetup(circuit.id);
  const gearEl = document.getElementById('setupGearVal');
  const aeroEl = document.getElementById('setupAeroVal');
  const brakeEl = document.getElementById('setupBrakeVal');
  const badgeEl = document.getElementById('setupMatchBadge');

  if (gearEl) {
    gearEl.textContent = setup.gear > 0 ? `LONG +${setup.gear}` : setup.gear < 0 ? `SHORT ${setup.gear}` : 'BALANCED';
  }
  if (aeroEl) {
    aeroEl.textContent = setup.aero > 0 ? `HIGH +${setup.aero}` : setup.aero < 0 ? `LOW ${setup.aero}` : 'MID (0)';
  }
  if (brakeEl) {
    const frontPct = 50 + setup.brake * 3;
    brakeEl.textContent = `${frontPct}:${100 - frontPct}`;
  }
  if (badgeEl) {
    const b = getSetupBonusFactor(circuit, setup);
    const pct = Math.round(b.totalBonus * 1000) / 10;
    if (pct > 0.2) {
      badgeEl.className = 'badge badge-green';
      badgeEl.textContent = `Match +${pct.toFixed(1)}%`;
    } else if (pct < -0.2) {
      badgeEl.className = 'badge badge-red';
      badgeEl.textContent = `Kurang Pas ${pct.toFixed(1)}%`;
    } else {
      badgeEl.className = 'badge badge-blue';
      badgeEl.textContent = 'Setup Netral';
    }
  }
}

function updateQualiUI(circuit) {
  const detailEl = document.getElementById('qualiResultDetail');
  const qBtn = document.getElementById('quickQualiBtn');
  if (!detailEl || !qBtn || !circuit || state.round >= CIRCUITS.length) return;
  const qData = state.roundQuali && state.roundQuali[circuit.id];
  if (qData) {
    detailEl.innerHTML = `<span style="color:#facc15;font-weight:800;">GRID P${qData.playerPos}</span> • Best Lap <b style="color:#4ade80;">${qData.bestLapStr}</b>`;
    qBtn.textContent = 'RE-RUN QUALI';
  } else {
    detailEl.textContent = 'Belum dijalankan • Grid otomatis jika langsung mulai';
    qBtn.textContent = 'QUICK QUALI';
  }
}

function formatLapSec(sec) {
  const mins = Math.floor(sec / 60);
  const rem = (sec % 60).toFixed(3).padStart(6, '0');
  return `${mins}:${rem}`;
}

function runQuickQualifying() {
  if (!state || state.round >= CIRCUITS.length) return;
  const circuit = CIRCUITS[state.round];
  const soloR = state.rider || state.riders[0];
  const tire = (document.getElementById('r1TireSelect') && document.getElementById('r1TireSelect').value) || 'MEDIUM';
  const setup = getRoundSetup(circuit.id);
  const setupFactor = getSetupBonusFactor(circuit, setup);
  const bikeOVR = getBikeOVR();
  const engLv = getStaffLevel('eng', 0);

  const tireQualiBonus = tire === 'SOFT' ? 0.58 : tire === 'MEDIUM' ? 0.15 : tire === 'WET' && state.forecast === 'HUJAN' ? 0.45 : -0.25;
  const baseLap = 82 + (circuit.laps || 12) * 0.45 + (circuit.speedBias || 0.5) * 3.2;

  const entries = [];
  const playerScore = (
    soloR.pace * (0.55 + (circuit.speedBias || 0.5) * 0.65) * setupFactor.paceMult +
    soloR.corner * (0.55 + (circuit.cornerBias || 0.5) * 0.65) * setupFactor.cornerMult +
    bikeOVR * 1.45 +
    (engLv - 1) * 1.6 +
    6.5
  );
  const playerLap = Math.max(66, baseLap - (playerScore - 155) * 0.075 - tireQualiBonus + (Math.random() - 0.5) * 0.35);
  entries.push({ id: soloR.id, short: soloR.short, isPlayer: true, lap: playerLap });

  AI_TEAMS.forEach((t, tIdx) => {
    t.riders.forEach((r, rIdx) => {
      const aiScore = (
        r.pace * (0.55 + (circuit.speedBias || 0.5) * 0.65) +
        r.corner * (0.55 + (circuit.cornerBias || 0.5) * 0.65) +
        t.bike * 1.25 - 1.5
      );
      const jitter = ((tIdx * 3 + rIdx * 5 + state.round * 7) % 11 - 5) * 0.08 + (Math.random() - 0.5) * 0.4;
      const aiLap = Math.max(66, baseLap - (aiScore - 155) * 0.072 + jitter);
      entries.push({ id: r.id, short: r.short, isPlayer: false, lap: aiLap });
    });
  });

  entries.sort((a, b) => a.lap - b.lap);
  const gridOrder = entries.map(e => e.id);
  const pIdx = entries.findIndex(e => e.isPlayer);
  const playerPos = pIdx >= 0 ? pIdx + 1 : entries.length;
  const bestLapStr = formatLapSec(pIdx >= 0 ? entries[pIdx].lap : playerLap);

  if (!state.roundQuali) state.roundQuali = {};
  state.roundQuali[circuit.id] = {
    gridOrder,
    playerPos,
    bestLapStr,
    top3: entries.slice(0, 3).map((e, i) => `P${i + 1} ${e.short} (${formatLapSec(e.lap)})`)
  };
  state.news.unshift(`Quick Qualifying ${circuit.name}: ${soloR.short} #${soloR.num} meraih Grid P${playerPos} (${bestLapStr}).`);
  saveGame();
  updateQualiUI(circuit);
}

function renderRaceTab(circuit, isSeasonOver) {
  const curYear = state.seasonYear || 2026;
  document.getElementById('raceTabSeasonLabel').textContent = `Seri MotoGP ${curYear}`;
  const fcBadge = document.getElementById('nextForecastBadge');
  fcBadge.textContent = `Forecast: ${state.forecast}`;
  fcBadge.className = 'badge ' + (state.forecast === 'HUJAN' ? 'badge-blue' : state.forecast === 'MENDUNG' ? '' : 'badge-green');

  document.getElementById('nextCircuitName').textContent = isSeasonOver ? `Musim ${curYear} Selesai` : `${circuit.name} (${circuit.country})`;
  document.getElementById('nextCircuitMeta').textContent = isSeasonOver
    ? 'Buka tab Klasemen untuk lanjut ke musim berikutnya'
    : `${circuit.laps} Laps • ${circuit.type}`;

  const sponsorBonus = 180 + (getStaffLevel('com', 3) - 1) * 40;
  document.getElementById('sponsorTargetText').textContent = `Finis Top 6 (+$${sponsorBonus}K)`;

  renderTrackMiniPreview(circuit);

  const soloR = state.rider || state.riders[0];
  document.getElementById('r1ShortName').textContent = soloR.short;

  if (state.forecast === 'HUJAN') {
    document.getElementById('r1TireSelect').value = 'WET';
  }

  if (!isSeasonOver && circuit) {
    updateSetupUI(circuit);
    updateQualiUI(circuit);
  }

  const startBtn = document.getElementById('startRaceBtn');
  if (startBtn) {
    startBtn.disabled = isSeasonOver;
    startBtn.textContent = isSeasonOver
      ? `MUSIM ${curYear} SELESAI (CEK KLASEMEN)`
      : `MULAI SERI ${state.round + 1}: ${circuit.name.toUpperCase()}`;
  }

  document.getElementById('circuitProgressBadge').textContent = `${Math.min(state.round, CIRCUITS.length)}/${CIRCUITS.length} Seri`;
  document.getElementById('calendarList').innerHTML = CIRCUITS.map((c, idx) => {
    const done = state.results[idx];
    const isNext = idx === state.round;
    return `
      <div class="person-box" style="display:flex; justify-content:space-between; align-items:center; ${isNext ? 'border-color:#ef4444;' : ''}">
        <div>
          <div style="font-weight:700; font-size:12px;">Seri ${idx + 1}: ${c.name} <span style="color:#64748b; font-weight:600;">(${c.country})</span></div>
          <div style="font-size:10px; color:#94a3b8;">${c.laps} Laps • ${c.type}</div>
        </div>
        <span class="badge ${done ? 'badge-green' : isNext ? 'badge-red' : ''}">
          ${done ? `P${done.bestPos} (${done.weather})` : isNext ? 'NEXT RACE' : 'SCHEDULED'}
        </span>
      </div>
    `;
  }).join('');
}

function getTrackWaypoints(shape) {
  const tracks = {
    mandalika: [
      [360, 960], [940, 960], [1340, 940], [1450, 790], [1370, 610],
      [1180, 610], [1090, 740], [900, 690], [860, 420], [650, 330],
      [510, 490], [380, 360], [200, 480], [190, 780]
    ],
    sepang: [
      [340, 970], [1270, 970], [1440, 840], [1270, 700], [650, 710],
      [580, 560], [1230, 530], [1370, 330], [940, 230], [670, 390],
      [440, 280], [210, 460], [200, 800]
    ],
    motegi: [
      [370, 960], [1170, 960], [1400, 830], [1310, 640], [1020, 670],
      [970, 400], [1270, 340], [1170, 210], [690, 240], [610, 480],
      [360, 400], [200, 650]
    ],
    phillip: [
      [390, 950], [1190, 950], [1430, 780], [1370, 450], [1080, 300],
      [870, 490], [690, 280], [420, 280], [210, 540], [220, 820]
    ],
    mugello: [
      [320, 970], [1300, 970], [1440, 810], [1280, 610], [1340, 390],
      [1100, 240], [850, 410], [680, 240], [450, 340], [490, 600], [240, 700]
    ],
    assen: [
      [370, 960], [1110, 960], [1380, 820], [1410, 560], [1200, 390],
      [1010, 560], [810, 300], [560, 250], [430, 490], [220, 600], [220, 830]
    ],
    redbull: [
      [350, 960], [1270, 960], [1430, 790], [1170, 400], [860, 250],
      [760, 540], [490, 400], [220, 590]
    ],
    valencia: [
      [370, 970], [1250, 970], [1430, 810], [1330, 610], [930, 650],
      [880, 430], [1230, 350], [1130, 210], [580, 240], [450, 480],
      [220, 590], [210, 810]
    ]
  };
  return tracks[shape] || tracks.mandalika;
}

function buildUniformTrackLookup(rawPts) {
  const dense = [];
  const n = rawPts.length;
  const sub = 50;
  for (let i = 0; i < n; i++) {
    const p0 = rawPts[(i - 1 + n) % n];
    const p1 = rawPts[i];
    const p2 = rawPts[(i + 1) % n];
    const p3 = rawPts[(i + 2) % n];

    for (let step = 0; step < sub; step++) {
      const t = step / sub;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * (
        (2 * p1[0]) +
        (-p0[0] + p2[0]) * t +
        (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
        (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3
      );
      const y = 0.5 * (
        (2 * p1[1]) +
        (-p0[1] + p2[1]) * t +
        (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
        (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
      );
      dense.push([x, y]);
    }
  }

  const cumLen = [0];
  let total = 0;
  for (let i = 0; i < dense.length; i++) {
    const a = dense[i];
    const b = dense[(i + 1) % dense.length];
    total += Math.hypot(b[0] - a[0], b[1] - a[1]);
    cumLen.push(total);
  }

  const sampleCount = 600;
  const pts = [];
  let ptr = 0;
  for (let k = 0; k < sampleCount; k++) {
    const targetD = (k / sampleCount) * total;
    while (ptr < dense.length - 1 && cumLen[ptr + 1] < targetD) ptr++;
    const a = dense[ptr];
    const b = dense[(ptr + 1) % dense.length];
    const segLen = Math.max(0.0001, cumLen[ptr + 1] - cumLen[ptr]);
    const alpha = (targetD - cumLen[ptr]) / segLen;
    pts.push([a[0] + (b[0] - a[0]) * alpha, a[1] + (b[1] - a[1]) * alpha]);
  }

  const tangents = [];
  const rawCurv = [];
  for (let i = 0; i < sampleCount; i++) {
    const prev = pts[(i - 5 + sampleCount) % sampleCount];
    const curr = pts[i];
    const next = pts[(i + 5) % sampleCount];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    tangents.push(Math.atan2(dy, dx));

    const a1 = Math.atan2(curr[1] - prev[1], curr[0] - prev[0]);
    const a2 = Math.atan2(next[1] - curr[1], next[0] - curr[0]);
    let dAng = a2 - a1;
    while (dAng > Math.PI) dAng -= Math.PI * 2;
    while (dAng < -Math.PI) dAng += Math.PI * 2;
    rawCurv.push(Math.max(-1, Math.min(1, dAng * 3.8)));
  }

  const curvatures = [];
  const win = 5;
  for (let i = 0; i < sampleCount; i++) {
    let sum = 0;
    for (let w = -win; w <= win; w++) {
      sum += rawCurv[(i + w + sampleCount) % sampleCount];
    }
    curvatures.push(sum / (win * 2 + 1));
  }

  return { pts, tangents, curvatures, total, count: sampleCount };
}

function lerpAngle(a, b, t) {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

function sampleTrack(lookup, distNorm) {
  const n = lookup.count;
  const fIdx = (((distNorm % 1) + 1) % 1) * n;
  const i0 = Math.floor(fIdx) % n;
  const i1 = (i0 + 1) % n;
  const t = fIdx - Math.floor(fIdx);

  const p0 = lookup.pts[i0];
  const p1 = lookup.pts[i1];
  return {
    x: p0[0] + (p1[0] - p0[0]) * t,
    y: p0[1] + (p1[1] - p0[1]) * t,
    angle: lerpAngle(lookup.tangents[i0], lookup.tangents[i1], t),
    curvature: lookup.curvatures[i0] + (lookup.curvatures[i1] - lookup.curvatures[i0]) * t
  };
}

function generateScenery(lookup, theme) {
  const items = [];
  const grandstands = [];
  const occupied = [];

  const canPlace = (x, y, minSep) => {
    for (let j = 0; j < lookup.count; j += 4) {
      if (Math.hypot(x - lookup.pts[j][0], y - lookup.pts[j][1]) < 84) return false;
    }
    for (const o of occupied) {
      if (Math.hypot(x - o.x, y - o.y) < minSep + o.r) return false;
    }
    return true;
  };

  const sf = sampleTrack(lookup, 0.03);
  items.push({ type: 'pitbuilding', x: sf.x + 40, y: sf.y + 66, angle: sf.angle });
  grandstands.push({ x: sf.x + 55, y: sf.y - 74, angle: sf.angle, rows: 4, cols: 26 });
  grandstands.push({ x: sf.x + 255, y: sf.y - 74, angle: sf.angle, rows: 4, cols: 24 });
  occupied.push({ x: sf.x + 40, y: sf.y + 66, r: 120 }, { x: sf.x + 155, y: sf.y - 74, r: 165 });

  let grandCount = 2;
  for (let i = 0; i < lookup.count; i += 24) {
    const curv = lookup.curvatures[i];
    if (Math.abs(curv) > 0.25) {
      const outDir = curv > 0 ? -1 : 1;
      const ang = lookup.tangents[i];
      const gx = lookup.pts[i][0] - Math.sin(ang) * 62 * outDir;
      const gy = lookup.pts[i][1] + Math.cos(ang) * 62 * outDir;

      let overlapsTrack = false;
      for (let j = 0; j < lookup.count; j += 3) {
        if (Math.hypot(gx - lookup.pts[j][0], gy - lookup.pts[j][1]) < 48) {
          overlapsTrack = true;
          break;
        }
      }

      if (!overlapsTrack && canPlace(gx, gy, 48)) {
        items.push({ type: 'sandtrap', x: gx, y: gy, rx: 44, ry: 26, angle: ang });
        occupied.push({ x: gx, y: gy, r: 46 });
      }

      const entryIdx = (i - 16 + lookup.count) % lookup.count;
      const eAng = lookup.tangents[entryIdx];
      const bx = lookup.pts[entryIdx][0] - Math.sin(eAng) * 44 * outDir;
      const by = lookup.pts[entryIdx][1] + Math.cos(eAng) * 44 * outDir;
      items.push({ type: 'brakeboard', x: bx, y: by, angle: eAng });

      if (grandCount < 4 && Math.abs(curv) > 0.36) {
        const sx = lookup.pts[i][0] - Math.sin(ang) * 112 * outDir;
        const sy = lookup.pts[i][1] + Math.cos(ang) * 112 * outDir;
        if (canPlace(sx, sy, 60)) {
          grandstands.push({ x: sx, y: sy, angle: ang, rows: 3, cols: 16 });
          occupied.push({ x: sx, y: sy, r: 65 });
          grandCount++;
        }
      }
    }
  }

  let seed = 108;
  const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

  let sandPatchCount = 0;
  for (let attempt = 0; attempt < 160 && sandPatchCount < 8; attempt++) {
    const sx = 90 + rand() * 1420;
    const sy = 90 + rand() * 1020;
    const rx = 38 + rand() * 24;
    const ry = 24 + rand() * 16;
    if (canPlace(sx, sy, Math.max(rx, ry) + 28)) {
      items.push({
        type: 'sandpatch',
        x: sx,
        y: sy,
        rx,
        ry,
        rot: rand() * Math.PI
      });
      occupied.push({ x: sx, y: sy, r: Math.max(rx, ry) + 14 });
      sandPatchCount++;
    }
  }

  for (let attempt = 0; attempt < 260 && items.length < 130; attempt++) {
    const tx = 45 + rand() * 1510;
    const ty = 45 + rand() * 1110;
    const sz = 12 + rand() * 9;
    if (canPlace(tx, ty, sz + 14)) {
      items.push({
        type: theme === 'tropical' ? 'palm' : theme === 'desert' ? 'shrub' : 'tree',
        x: tx,
        y: ty,
        size: sz
      });
      occupied.push({ x: tx, y: ty, r: sz + 6 });
    }
  }

  const clouds = [];
  for (let c = 0; c < 12; c++) {
    const puffs = [];
    const puffCount = 4 + (c % 3);
    for (let p = 0; p < puffCount; p++) {
      const ang = (p / puffCount) * Math.PI * 2 + c * 0.4;
      const dist = p === 0 ? 0 : 12 + ((p * 7 + c * 3) % 14);
      puffs.push({
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist * 0.72,
        r: p === 0 ? 22 + (c % 3) * 5 : 13 + ((p + c) % 4) * 4,
        evapOffset: p * 0.14
      });
    }
    clouds.push({
      x: (c * 195) % 1720,
      y: 120 + ((c * 149) % 960),
      vx: 6.5 + (c % 4) * 2.0,
      vy: ((c % 3) - 1) * 1.4,
      life: (c * 0.37) % 1,
      evapSpeed: 0.042 + (c % 3) * 0.012,
      puffs
    });
  }

  return { items, grandstands, clouds };
}

function bakeGrandstandSprite(gs) {
  const rows = gs.rows || 4;
  const cols = gs.cols || 24;
  const gw = cols * 6.5 + 12;
  const gh = rows * 6.5 + 10;
  const scale = 1.75;
  const c = document.createElement('canvas');
  c.width = Math.ceil((gw + 4) * scale);
  c.height = Math.ceil((gh + 4) * scale);
  const ctx = c.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, (gw * 0.5 + 2) * scale, (gh * 0.5 + 2) * scale);
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(-gw / 2, -gh / 2, gw, gh, 4);
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  const crowdColors = ['#ef4444', '#facc15', '#38bdf8', '#ffffff', '#4ade80', '#f472b6'];
  for (let ci = 0; ci < crowdColors.length; ci++) {
    ctx.fillStyle = crowdColors[ci];
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        if (((r * 7 + col * 3) % crowdColors.length) !== ci) continue;
        ctx.fillRect(-gw / 2 + 5.3 + col * 6.5, -gh / 2 + 4.3 + r * 6.5, 3.4, 3.4);
      }
    }
  }
  gs._sprite = c;
  gs._halfW = gw * 0.5 + 2;
  gs._halfH = gh * 0.5 + 2;
}

function buildSpatialWorld(circuit, trackLookup, scenery, weather, grandstands) {
  const bgMap = {
    tropical: weather === 'HUJAN' ? '#2c5e43' : '#3d8254',
    forest: weather === 'HUJAN' ? '#2e6145' : '#438a56',
    coastal: weather === 'HUJAN' ? '#2b5e61' : '#3d887e',
    alpine: weather === 'HUJAN' ? '#33614d' : '#4a8c67',
    desert: weather === 'HUJAN' ? '#6e5a41' : '#9c8056'
  };

  const pts = trackLookup.pts;
  const n = pts.length;
  const step = 8;
  const segments = [];
  for (let i = 0; i < n; i += step) {
    const slice = [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let j = 0; j <= step; j++) {
      const p = pts[(i + j) % n];
      slice.push(p);
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    segments.push({
      pts: slice,
      minX: minX - 65,
      maxX: maxX + 65,
      minY: minY - 65,
      maxY: maxY + 65
    });
  }

  if (Array.isArray(grandstands)) {
    for (let i = 0; i < grandstands.length; i++) {
      bakeGrandstandSprite(grandstands[i]);
    }
  }

  return {
    bgColor: bgMap[circuit.theme] || '#3d8254',
    segments,
    scenery
  };
}

function drawCrispWorldInView(ctx, world, trackLookup, entrants, camX, camY, zoom, cssW, cssH, weather, state) {
  const halfW = (cssW * 0.5) / Math.max(0.1, zoom) + 120;
  const halfH = (cssH * 0.5) / Math.max(0.1, zoom) + 120;
  const viewMinX = camX - halfW;
  const viewMaxX = camX + halfW;
  const viewMinY = camY - halfH;
  const viewMaxY = camY + halfH;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  const stripeStartY = Math.floor((viewMinY - 200) / 36) * 36;
  const stripeEndY = Math.ceil((viewMaxY + 200) / 36) * 36;
  const stripeW = Math.ceil((viewMaxX - viewMinX) + 400) | 0;
  const stripeX = (viewMinX - 200) | 0;
  for (let gy = stripeStartY; gy < stripeEndY; gy += 36) {
    ctx.fillRect(stripeX, gy | 0, stripeW, 18);
  }

  const drawFoliageDetail = zoom >= 0.32;
  const shadowBatch = new Path2D();
  const baseGreenBatch = new Path2D();
  const baseLimeBatch = new Path2D();
  const hiGreenBatch = new Path2D();
  const hiLimeBatch = new Path2D();
  const palmFrondsBatch = new Path2D();

  for (let i = 0; i < world.scenery.length; i++) {
    const item = world.scenery[i];
    if (item.x < viewMinX || item.x > viewMaxX || item.y < viewMinY || item.y > viewMaxY) continue;

    if (item.type === 'sandtrap' || item.type === 'sandpatch') {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.type === 'sandtrap' ? item.angle : item.rot);
      ctx.fillStyle = item.type === 'sandtrap' ? '#e5c88e' : '#d8ba82';
      ctx.beginPath();
      ctx.ellipse(0, 0, item.rx, item.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#b69254';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    } else if (item.type === 'brakeboard') {
      if (!drawFoliageDetail) continue;
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-3, -6, 6, 12);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-3, -2, 6, 4);
      ctx.restore();
    } else if (item.type === 'pitbuilding') {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-140, -18, 280, 36);
      const bayColors = ['#dc2626', '#16a34a', '#1d4ed8', '#ea580c', state.teamColor];
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = bayColors[b];
        ctx.fillRect(-130 + b * 54, -18, 46, 6);
      }
      ctx.restore();
    } else if (item.type === 'palm') {
      if (!drawFoliageDetail) continue;
      shadowBatch.moveTo(item.x + 4 + item.size, item.y + 4);
      shadowBatch.arc(item.x + 4, item.y + 4, item.size, 0, Math.PI * 2);
      for (let a = 0; a < 6; a++) {
        const ang = (a * Math.PI) / 3;
        palmFrondsBatch.moveTo(item.x, item.y);
        palmFrondsBatch.lineTo(item.x + Math.cos(ang) * item.size * 1.35, item.y + Math.sin(ang) * item.size * 1.35);
      }
    } else {
      if (!drawFoliageDetail) continue;
      shadowBatch.moveTo(item.x + 4 + item.size, item.y + 4);
      shadowBatch.arc(item.x + 4, item.y + 4, item.size, 0, Math.PI * 2);
      const rHi = item.size * 0.58;
      if (item.type === 'shrub') {
        baseLimeBatch.moveTo(item.x + item.size, item.y);
        baseLimeBatch.arc(item.x, item.y, item.size, 0, Math.PI * 2);
        hiLimeBatch.moveTo(item.x - 3 + rHi, item.y - 3);
        hiLimeBatch.arc(item.x - 3, item.y - 3, rHi, 0, Math.PI * 2);
      } else {
        baseGreenBatch.moveTo(item.x + item.size, item.y);
        baseGreenBatch.arc(item.x, item.y, item.size, 0, Math.PI * 2);
        hiGreenBatch.moveTo(item.x - 3 + rHi, item.y - 3);
        hiGreenBatch.arc(item.x - 3, item.y - 3, rHi, 0, Math.PI * 2);
      }
    }
  }

  if (drawFoliageDetail) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fill(shadowBatch);
    ctx.fillStyle = '#22c55e';
    ctx.fill(baseGreenBatch);
    ctx.fillStyle = '#84cc16';
    ctx.fill(baseLimeBatch);
    ctx.fillStyle = '#4ade80';
    ctx.fill(hiGreenBatch);
    ctx.fillStyle = '#a3e635';
    ctx.fill(hiLimeBatch);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3.2;
    ctx.stroke(palmFrondsBatch);
  }

  if (world.segments && world.segments.length) {
    const segPath = new Path2D();
    let hasSeg = false;
    for (let i = 0; i < world.segments.length; i++) {
      const seg = world.segments[i];
      if (seg.maxX < viewMinX || seg.minX > viewMaxX || seg.maxY < viewMinY || seg.minY > viewMaxY) continue;
      const s = seg.pts;
      if (!s.length) continue;
      segPath.moveTo(s[0][0], s[0][1]);
      for (let k = 1; k < s.length; k++) {
        segPath.lineTo(s[k][0], s[k][1]);
      }
      hasSeg = true;
    }

    if (hasSeg) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const strokeLayer = (color, width, dashed = false) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (dashed) ctx.setLineDash([14, 14]);
        ctx.stroke(segPath);
        if (dashed) ctx.setLineDash([]);
      };

      strokeLayer('#0f172a', 84);
      strokeLayer(weather === 'HUJAN' ? '#1e3a5f' : '#1d4ed8', 76);
      strokeLayer('#dc2626', 64);
      strokeLayer('#f8fafc', 64, true);
      strokeLayer('#f8fafc', 54);
      strokeLayer(weather === 'HUJAN' ? '#1e293b' : '#2d3748', 50);
      strokeLayer(weather === 'HUJAN' ? 'rgba(9, 13, 22, 0.55)' : 'rgba(15, 23, 42, 0.35)', 22);
    }
  }

  const sf = sampleTrack(trackLookup, 0);
  if (sf.x > viewMinX && sf.x < viewMaxX && sf.y > viewMinY && sf.y < viewMaxY) {
    ctx.save();
    ctx.translate(sf.x, sf.y);
    ctx.rotate(sf.angle);
    for (let row = -24; row < 24; row += 4) {
      for (let col = -6; col < 6; col += 4) {
        const isWhite = (Math.floor((row + 24) / 4) + Math.floor((col + 6) / 4)) % 2 === 0;
        ctx.fillStyle = isWhite ? '#ffffff' : '#090d16';
        ctx.fillRect(col, row, 4, 4);
      }
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.4;
    const padLanes = [-11, 0, 11];
    for (let slot = 0; slot < entrants.length; slot++) {
      const rIdx = Math.floor(slot / 3);
      const cIdx = slot % 3;
      const backDist = 18 + rIdx * 22;
      const padLon = -backDist;
      const padLat = padLanes[cIdx];

      ctx.fillStyle = 'rgba(15, 23, 42, 0.52)';
      ctx.fillRect(padLon - 6.5, padLat - 3.6, 13, 7.2);

      ctx.strokeStyle = 'rgba(248, 250, 252, 0.88)';
      ctx.lineWidth = 1.1;
      ctx.strokeRect(padLon - 6.5, padLat - 3.6, 13, 7.2);

      ctx.fillStyle = '#facc15';
      ctx.fillRect(padLon + 5.2, padLat - 3.2, 1.3, 6.4);
    }

    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fillRect(14, 24, 54, 14);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(14, 24, 54, 14);

    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(8, 22);
    ctx.lineTo(14, 24);
    ctx.moveTo(68, 38);
    ctx.lineTo(78, 22);
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.font = '800 5.5px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('PIT STOP', 41, 33);

    ctx.restore();
  }
}

function drawTopDownEvaporatingCloud(ctx, cl, weather) {
  let fadeEnv = 1;
  if (cl.life < 0.22) {
    fadeEnv = cl.life / 0.22;
  } else if (cl.life > 0.68) {
    fadeEnv = Math.max(0, 1 - (cl.life - 0.68) / 0.32);
  }
  const smoothFade = fadeEnv * fadeEnv * (3 - 2 * fadeEnv);
  const baseAlpha = weather === 'HUJAN' ? 0.45 : weather === 'MENDUNG' ? 0.5 : 0.56;
  const alpha = baseAlpha * smoothFade;
  if (alpha <= 0.02) return;

  ctx.fillStyle = weather === 'HUJAN'
    ? `rgba(226, 232, 240, ${(alpha * 0.85).toFixed(2)})`
    : `rgba(248, 250, 252, ${(alpha * 0.88).toFixed(2)})`;
  ctx.beginPath();
  for (let i = 0; i < cl.puffs.length; i++) {
    const pf = cl.puffs[i];
    const puffEvap = Math.max(0, Math.min(1, (cl.life - 0.62 - pf.evapOffset * 0.35) / 0.38));
    const shrink = 1 - puffEvap * 0.45;
    const driftOut = 1 + puffEvap * 0.28;
    const r = Math.max(2, pf.r * shrink);
    const px = cl.x + pf.dx * driftOut;
    const py = cl.y + pf.dy * driftOut;
    ctx.moveTo(px + r * 1.15, py);
    ctx.ellipse(px, py, r * 1.15, r * 0.9, 0, 0, Math.PI * 2);
  }
  ctx.fill();
}

let audioCtx = null;
let audioMuted = false;
let lastAudioCueAt = 0;

function ensureAudioContext() {
  if (audioMuted) return null;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch (e) {
    return null;
  }
}

function syncRaceMenuSoundUI() {
  const badge = document.getElementById('raceMenuSoundBadge');
  const lbl = document.getElementById('raceMenuSoundLabel');
  if (badge) {
    badge.textContent = audioMuted ? 'MUTE' : 'SFX ON';
    badge.className = 'badge ' + (audioMuted ? 'badge-red' : 'badge-green');
  }
  if (lbl) {
    lbl.textContent = audioMuted ? 'MATI (MUTE)' : 'AKTIF';
    lbl.style.color = audioMuted ? '#f87171' : '#4ade80';
  }
}

function openLobbyMenuPopup() {
  openRaceMenuPopup();
}

function openRaceMenuPopup() {
  ensureAudioContext();
  playAudioCue('click');
  syncRaceMenuSoundUI();
  const saveLbl = document.getElementById('raceMenuSaveStatus');
  if (saveLbl) saveLbl.textContent = 'SIMPAN';
  const el = document.getElementById('raceMenuPopup');
  if (el) el.classList.add('active');
}

function closeRaceMenuPopup() {
  const el = document.getElementById('raceMenuPopup');
  if (el) el.classList.remove('active');
}

function toggleAudioFromRaceMenu() {
  audioMuted = !audioMuted;
  syncRaceMenuSoundUI();
  if (!audioMuted) {
    ensureAudioContext();
    playAudioCue('click');
  }
}

function saveGameFromRaceMenu() {
  saveGame();
  playAudioCue('pit');
  const saveLbl = document.getElementById('raceMenuSaveStatus');
  if (saveLbl) {
    saveLbl.textContent = 'TERSIMPAN ✓';
    saveLbl.style.color = '#4ade80';
  }
  if (typeof renderHeader === 'function') renderHeader();
}

function returnToMainMenuFromRace() {
  closeRaceMenuPopup();
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
  raceSim = null;
  pendingRaceFinish = null;
  const podEl = document.getElementById('podiumOverlay');
  if (podEl) podEl.classList.remove('active');
  const raceEl = document.getElementById('raceOverlay');
  if (raceEl) raceEl.classList.remove('active');
  document.querySelectorAll('.nav-item').forEach(b => {
    b.disabled = false;
    b.style.pointerEvents = 'auto';
    b.style.opacity = '1';
  });
  backToMainMenu();
}

function toggleAudioMute() {
  audioMuted = !audioMuted;
  const btn = document.getElementById('audioBtn');
  if (btn) {
    btn.textContent = audioMuted ? 'MUTE' : 'SFX';
    btn.style.color = audioMuted ? '#f87171' : '#4ade80';
  }
  if (!audioMuted) {
    ensureAudioContext();
    playAudioCue('click');
  }
}

function playAudioCue(type) {
  if (audioMuted) return;
  const nowMs = performance.now();
  if (type !== 'countdown' && type !== 'go' && type !== 'podium' && (nowMs - lastAudioCueAt) < 130) {
    return;
  }
  const ctx = ensureAudioContext();
  if (!ctx) return;
  lastAudioCueAt = nowMs;

  try {
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'countdown') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, t0);
      gain.gain.setValueAtTime(0.045, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.13);
    } else if (type === 'go') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(660, t0);
      osc.frequency.exponentialRampToValueAtTime(990, t0 + 0.18);
      gain.gain.setValueAtTime(0.055, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.23);
    } else if (type === 'pit') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, t0);
      osc.frequency.setValueAtTime(587, t0 + 0.06);
      gain.gain.setValueAtTime(0.04, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.16);
    } else if (type === 'overtake') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587, t0);
      osc.frequency.exponentialRampToValueAtTime(784, t0 + 0.11);
      gain.gain.setValueAtTime(0.035, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.13);
    } else if (type === 'podium') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, t0);
      osc.frequency.setValueAtTime(659.25, t0 + 0.1);
      osc.frequency.setValueAtTime(783.99, t0 + 0.2);
      gain.gain.setValueAtTime(0.05, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.4);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, t0);
      gain.gain.setValueAtTime(0.025, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.06);
    }
  } catch (e) {}
}

function startRaceWeekend() {
  if (state.round >= CIRCUITS.length) return;
  ensureAudioContext();
  playAudioCue('countdown');
  const circuit = CIRCUITS[state.round];
  const r1Tire = document.getElementById('r1TireSelect').value;
  if (!state.roundQuali || !state.roundQuali[circuit.id]) {
    runQuickQualifying();
  }
  const qData = state.roundQuali && state.roundQuali[circuit.id];
  const gridRankMap = new Map();
  if (qData && Array.isArray(qData.gridOrder)) {
    qData.gridOrder.forEach((id, idx) => gridRankMap.set(id, idx));
  }
  const roundSetup = getRoundSetup(circuit.id);

  const trackPts = getTrackWaypoints(circuit.shape);
  const trackLookup = buildUniformTrackLookup(trackPts);
  const env = generateScenery(trackLookup, circuit.theme);

  const entrants = [];
  const bikeOVR = getBikeOVR();

  const soloR = state.rider || state.riders[0];
  [soloR].forEach((r, idx) => {
    const tire = r1Tire;
    entrants.push({
      id: r.id,
      name: r.name,
      short: r.short,
      num: r.num,
      team: state.teamName,
      color: state.teamColor,
      trim: state.teamTrim,
      isPlayer: true,
      playerIdx: 0,
      pace: r.pace,
      corner: r.corner,
      wet: r.wet,
      cons: r.cons,
      bike: bikeOVR,
      bikeParts: {
        engine: state.bike.engine,
        aero: state.bike.aero,
        chassis: state.bike.chassis,
        electronics: state.bike.electronics
      },
      engLv: getStaffLevel('eng', 0),
      pitLv: getStaffLevel('pit', 1),
      comLv: getStaffLevel('com', 2),
      tire: tire,
      tireWear: 100,
      fuel: 100,
      mode: 'BAL',
      progress: 0,
      braking: 0,
      pitTimer: 0,
      crashed: false,
      baseLane: idx === 0 ? -8.5 : 8.5,
      currentLane: idx === 0 ? -8.5 : 8.5,
      smoothLean: 0,
      trail: [],
      finishedRace: false,
      finishTime: null,
      lastRank: null,
      warnedLowTire: false,
      warnedLowFuel: false,
      lastBrakingCall: 0
    });
  });

  let gridSlot = 0;
  AI_TEAMS.forEach(t => {
    t.riders.forEach(r => {
      gridSlot++;
      const bLane = (gridSlot % 3 - 1) * 9.5;
      entrants.push({
        id: r.id,
        name: r.name,
        short: r.short,
        num: r.num,
        team: t.name,
        color: t.color,
        trim: t.trim,
        isPlayer: false,
        pace: r.pace,
        corner: r.corner,
        wet: r.wet,
        cons: r.cons,
        bike: t.bike,
        tire: state.forecast === 'HUJAN' ? 'WET' : (gridSlot % 2 === 0 ? 'MEDIUM' : 'SOFT'),
        tireWear: 100,
        fuel: 100,
        mode: 'BAL',
        progress: 0,
        braking: 0,
        pitTimer: 0,
        crashed: false,
        baseLane: bLane,
        currentLane: bLane,
        smoothLean: 0,
        trail: [],
        finishedRace: false,
        finishTime: null
      });
    });
  });

  entrants.sort((a, b) => {
    const ra = gridRankMap.has(a.id) ? gridRankMap.get(a.id) : 99;
    const rb = gridRankMap.has(b.id) ? gridRankMap.get(b.id) : 99;
    if (ra !== rb) return ra - rb;
    return (b.pace + b.bike) - (a.pace + a.bike);
  });

  const approxTrackPx = Math.max(800, trackLookup.total || 2600);
  const rowBackPx = 22;
  const laneOffsets = [-11, 0, 11];
  entrants.forEach((e, i) => {
    const rowIdx = Math.floor(i / 3);
    const colIdx = i % 3;
    const backDistPx = 18 + rowIdx * rowBackPx;
    e.roundSetup = e.isPlayer ? { ...roundSetup } : { gear: 0, aero: 0, brake: 0 };
    e.qualiPos = i + 1;
    e.gridRow = rowIdx;
    e.gridCol = colIdx;
    e.gridLane = laneOffsets[colIdx];
    e.progress = -(backDistPx / approxTrackPx);
    e.baseLane = e.gridLane;
    e.currentLane = e.gridLane;
    e.lastRank = i + 1;
  });

  const spatialWorld = buildSpatialWorld(circuit, trackLookup, env.items, state.forecast, env.grandstands, entrants);
  const p1Start = sampleTrack(trackLookup, 0);

  raceSim = {
    circuit,
    trackLookup,
    scenery: env.items,
    grandstands: env.grandstands,
    clouds: env.clouds,
    spatialWorld,
    sprayParticles: [],
    animClock: 0,
    weather: state.forecast,
    weatherChanged: false,
    speedMult: 1,
    camMode: 1,
    riderZoom: 1.05,
    mapZoom: null,
    camX: p1Start.x,
    camY: p1Start.y,
    camZoom: 1.05,
    finished: false,
    countdownActive: true,
    countdownTimer: 3.3,
    countdownText: '3',
    raceClock: 0,
    finishOrder: [],
    winnerFinishTime: null,
    finalLapAnnounced: false,
    lastLeaderId: null,
    entrants,
    lastTime: performance.now(),
    logs: [`Pembalap sudah menempati starting pad di ${circuit.name} (${circuit.laps} lap). Bersiap untuk countdown!`]
  };

  document.getElementById('raceTrackTitle').textContent = circuit.name;
  updateWeatherBadge();
  document.getElementById('speedBtn').textContent = '1x';
  const r1 = raceSim.entrants.find(e => e.isPlayer && e.playerIdx === 0);
  document.getElementById('camBtn').textContent = `CAM: ${r1 ? r1.short : 'R1'}`;
  document.getElementById('zoomControls').classList.add('visible');
  document.getElementById('finishRaceBtn').style.display = 'none';
  renderRaceControls();
  renderCommentary();

  document.getElementById('raceOverlay').classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => {
    const fnStr = b.getAttribute('onclick') || '';
    b.classList.toggle('active', fnStr.includes("'race'"));
    b.disabled = true;
    b.style.pointerEvents = 'none';
    b.style.opacity = '0.55';
  });
  animFrameId = requestAnimationFrame(raceLoop);
}

function updateWeatherBadge() {
  const b = document.getElementById('raceWeatherBadge');
  b.textContent = raceSim.weather;
  b.className = 'badge ' + (raceSim.weather === 'HUJAN' ? 'badge-blue' : raceSim.weather === 'MENDUNG' ? '' : 'badge-green');
}

function cycleRaceSpeed() {
  if (!raceSim) return;
  raceSim.speedMult = raceSim.speedMult === 1 ? 2 : raceSim.speedMult === 2 ? 4 : 1;
  document.getElementById('speedBtn').textContent = `${raceSim.speedMult}x`;
}

function syncZoomControlsVisibility() {
  const zoomCtrl = document.getElementById('zoomControls');
  if (!zoomCtrl) return;
  if (raceSim && !raceSim.finished) {
    zoomCtrl.classList.add('visible');
  } else {
    zoomCtrl.classList.remove('visible');
  }
}

function cycleCameraMode() {
  if (!raceSim) return;
  raceSim.camMode = raceSim.camMode === 1 ? 0 : 1;
  const r1 = raceSim.entrants.find(e => e.isPlayer);
  document.getElementById('camBtn').textContent = raceSim.camMode === 1
    ? `CAM: ${r1 ? r1.short : 'RIDER'}`
    : 'CAM: MAP';
  syncZoomControlsVisibility();
}

function adjustRiderZoom(delta) {
  if (!raceSim || raceSim.finished) return;
  if (raceSim.camMode === 0) {
    const baseMapZoom = raceSim.mapZoom || 0.35;
    raceSim.mapZoom = Math.max(0.18, Math.min(1.45, baseMapZoom + delta * 0.55));
  } else {
    raceSim.riderZoom = Math.max(0.55, Math.min(2.1, raceSim.riderZoom + delta));
  }
}

function setRiderMode(playerIdx, mode) {
  if (!raceSim) return;
  const r = raceSim.entrants.find(e => e.isPlayer && e.playerIdx === playerIdx);
  if (r && !r.crashed) {
    r.mode = mode;
    renderRaceControls();
  }
}

function callPitStop(playerIdx, newTire) {
  if (!raceSim || raceSim.finished) return;
  const r = raceSim.entrants.find(e => e.isPlayer && e.playerIdx === playerIdx);
  if (!r || r.crashed || r.pitPending || r.pitServicing || r.pitTimer > 0) return;
  r.pitPending = true;
  r.pitTargetTire = newTire;
  r.pitPostFinishSlowdown = false;
  r.pitApproachFactor = 1.0;
  r.pitWatchLap = Math.floor(r.progress);
  addRaceLog(`BOX BOX! ${r.short} siap masuk Pit Stop setelah melewati garis finis.`, 'PIT');
  renderRaceControls();
}

function addRaceLog(msg, tag = 'INFO') {
  if (!raceSim) return;
  const lapTag = raceSim.countdownActive
    ? 'GRID'
    : `L${Math.min(raceSim.circuit.laps, Math.max(1, Math.floor(Math.max(0, ...(raceSim.entrants || []).map(x => x.progress))) + 1))}`;
  raceSim.logs.unshift({ text: msg, tag, lapTag });
  if (raceSim.logs.length > 35) raceSim.logs.pop();
  renderCommentary();
}

function renderCommentary() {
  const el = document.getElementById('raceCommentary');
  if (!el || !raceSim) return;
  el.innerHTML = raceSim.logs.map(item => {
    const entry = typeof item === 'string' ? { text: item, tag: 'INFO', lapTag: 'RACE' } : item;
    let color = '#cbd5e1';
    let badgeColor = '#38bdf8';
    if (entry.tag === 'OVERTAKE') { color = '#facc15'; badgeColor = '#facc15'; }
    else if (entry.tag === 'CRASH') { color = '#f87171'; badgeColor = '#ef4444'; }
    else if (entry.tag === 'PIT') { color = '#93c5fd'; badgeColor = '#3b82f6'; }
    else if (entry.tag === 'ALERT') { color = '#fb923c'; badgeColor = '#f97316'; }
    else if (entry.tag === 'FINISH') { color = '#4ade80'; badgeColor = '#22c55e'; }
    return `<div style="padding:2px 0; border-bottom:1px solid rgba(148,163,184,0.08); color:${color};"><span style="color:${badgeColor}; font-weight:800; margin-right:5px;">[${entry.lapTag}]</span>${entry.text}</div>`;
  }).join('');
}

function renderRaceControls() {
  const container = document.getElementById('raceRiderControls');
  if (!container || !raceSim) return;
  const sorted = [...raceSim.entrants].sort((a, b) => {
    if (a.crashed !== b.crashed) return a.crashed ? 1 : -1;
    if (a.finishedRace && b.finishedRace) return a.finishTime - b.finishTime;
    if (a.finishedRace) return -1;
    if (b.finishedRace) return 1;
    return b.progress - a.progress;
  });
  const pRiders = raceSim.entrants.filter(e => e.isPlayer);

  pRiders.forEach(r => {
    const pos = sorted.findIndex(x => x.id === r.id) + 1;
    const statusText = r.crashed
      ? '<span style="color:#ef4444;font-weight:800;">DNF</span>'
      : r.pitServicing
      ? `<span style="color:#facc15;font-weight:800;">PIT ${r.pitTimer.toFixed(1)}s</span>`
      : r.pitPending
      ? `<span style="color:#38bdf8;font-weight:800;">TO PIT (${r.pitTargetTire ? r.pitTargetTire[0] : 'M'})</span>`
      : `${r.tire[0]} <b>${Math.round(r.tireWear)}%</b> • F <b>${Math.round(r.fuel)}%</b>`;

    let card = document.getElementById(`riderCtrlCard_${r.playerIdx}`);
    if (!card) {
      card = document.createElement('div');
      card.id = `riderCtrlCard_${r.playerIdx}`;
      card.className = 'rider-control-card';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:10.5px;">
          <span><strong id="riderPos_${r.playerIdx}" style="color:#facc15;">P${pos}</strong> <b>${r.short}</b></span>
          <span id="riderStatus_${r.playerIdx}">${statusText}</span>
        </div>
        <div class="mode-group">
          <button id="modeBtn_PUSH_${r.playerIdx}" class="mode-btn" onclick="setRiderMode(${r.playerIdx}, 'PUSH')">PUSH</button>
          <button id="modeBtn_BAL_${r.playerIdx}" class="mode-btn" onclick="setRiderMode(${r.playerIdx}, 'BAL')">BAL</button>
          <button id="modeBtn_SAVE_${r.playerIdx}" class="mode-btn" onclick="setRiderMode(${r.playerIdx}, 'SAVE')">SAVE</button>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; margin-top:6px;">
          <button class="btn btn-dark btn-sm" style="padding:6px 4px; font-size:10px; font-weight:800;" onclick="callPitStop(${r.playerIdx}, 'SOFT')">PIT SOFT</button>
          <button class="btn btn-dark btn-sm" style="padding:6px 4px; font-size:10px; font-weight:800;" onclick="callPitStop(${r.playerIdx}, 'MEDIUM')">PIT MED</button>
          <button class="btn btn-blue btn-sm" style="padding:6px 4px; font-size:10px; font-weight:800;" onclick="callPitStop(${r.playerIdx}, 'WET')">PIT WET</button>
        </div>
      `;
      container.innerHTML = '';
      container.appendChild(card);
    }

    const posEl = document.getElementById(`riderPos_${r.playerIdx}`);
    const stEl = document.getElementById(`riderStatus_${r.playerIdx}`);
    if (posEl) posEl.textContent = `P${pos}`;
    if (stEl) stEl.innerHTML = statusText;

    const btnPush = document.getElementById(`modeBtn_PUSH_${r.playerIdx}`);
    const btnBal = document.getElementById(`modeBtn_BAL_${r.playerIdx}`);
    const btnSave = document.getElementById(`modeBtn_SAVE_${r.playerIdx}`);
    if (btnPush) btnPush.className = `mode-btn ${r.mode === 'PUSH' ? 'active-push' : ''}`;
    if (btnBal) btnBal.className = `mode-btn ${r.mode === 'BAL' ? 'active-bal' : ''}`;
    if (btnSave) btnSave.className = `mode-btn ${r.mode === 'SAVE' ? 'active-save' : ''}`;
  });
}

let uiSyncTimer = 0;

function raceLoop(now) {
  if (!raceSim) return;
  const rawDt = Math.min(0.033, Math.max(0.004, (now - raceSim.lastTime) / 1000));
  raceSim.lastTime = now;
  const dt = rawDt * raceSim.speedMult;

  raceSim.animClock += rawDt;
  raceSim.clouds.forEach(cl => {
    cl.x += cl.vx * rawDt;
    cl.y += cl.vy * rawDt;
    cl.life += cl.evapSpeed * rawDt;
    if (cl.life >= 1.0) {
      cl.life = 0;
      cl.x = -140 + Math.random() * 1750;
      cl.y = 110 + Math.random() * 980;
    }
    if (cl.x > 1820) cl.x = -150;
  });

  updateRacePhysics(dt);
  updateSprayParticles(rawDt);
  drawTrackAndRiders(rawDt);

  uiSyncTimer += rawDt;
  if (uiSyncTimer >= 0.42) {
    uiSyncTimer = 0;
    renderRaceControls();
  }

  animFrameId = requestAnimationFrame(raceLoop);
}

function spawnSprayFromBike(x, y, angle) {
  if (!raceSim || raceSim.sprayParticles.length > 130) return;
  const backX = x - Math.cos(angle) * 7.5;
  const backY = y - Math.sin(angle) * 7.5;
  const baseBackAng = angle + Math.PI;

  const spread = (Math.random() - 0.5) * 0.9;
  const spd = 26 + Math.random() * 34;
  const ang = baseBackAng + spread;
  raceSim.sprayParticles.push({
    x: backX + (Math.random() - 0.5) * 2.2,
    y: backY + (Math.random() - 0.5) * 2.2,
    vx: Math.cos(ang) * spd,
    vy: Math.sin(ang) * spd,
    ang: ang,
    len: 2.6 + Math.random() * 2.2,
    radius: 0.85 + Math.random() * 0.75,
    life: 0.22 + Math.random() * 0.16,
    maxLife: 0.38
  });
}

function updateSprayParticles(rawDt) {
  if (!raceSim) return;
  const arr = raceSim.sprayParticles;
  for (let i = arr.length - 1; i >= 0; i--) {
    const p = arr[i];
    p.x += p.vx * rawDt;
    p.y += p.vy * rawDt;
    p.vx *= 0.9;
    p.vy *= 0.9;
    p.life -= rawDt;
    if (p.life <= 0) arr.splice(i, 1);
  }
}

function updateRacePhysics(dt) {
  const { circuit, trackLookup, entrants } = raceSim;

  if (raceSim.countdownActive) {
    raceSim.countdownTimer -= dt;
    if (raceSim.countdownTimer > 2.25) {
      raceSim.countdownText = '3';
      document.getElementById('raceLapText').textContent = 'START IN 3';
    } else if (raceSim.countdownTimer > 1.35) {
      raceSim.countdownText = '2';
      document.getElementById('raceLapText').textContent = 'START IN 2';
    } else if (raceSim.countdownTimer > 0.45) {
      raceSim.countdownText = '1';
      document.getElementById('raceLapText').textContent = 'START IN 1';
    } else if (raceSim.countdownTimer > 0) {
      raceSim.countdownText = 'GO!';
      document.getElementById('raceLapText').textContent = 'GO!';
    } else {
      raceSim.countdownActive = false;
      document.getElementById('raceLapText').textContent = `LAP 1/${circuit.laps}`;
      addRaceLog(`LIGHTS OUT! Balapan ${circuit.name} (${circuit.laps} lap) resmi dimulai!`);
    }

    entrants.forEach(e => {
      e.currentLane = e.gridLane;
    });
    return;
  }

  raceSim.raceClock += dt;

  let leader = entrants[0];
  for (let i = 1; i < entrants.length; i++) {
    const cand = entrants[i];
    if (cand.finishedRace && leader.finishedRace) {
      if (cand.finishTime < leader.finishTime) leader = cand;
    } else if (cand.finishedRace) {
      leader = cand;
    } else if (!leader.finishedRace && cand.progress > leader.progress) {
      leader = cand;
    }
  }
  const currentLap = Math.min(circuit.laps, Math.max(1, Math.floor(leader.progress) + 1));

  if (!raceSim.finished) {
    document.getElementById('raceLapText').textContent = `LAP ${currentLap}/${circuit.laps}`;
    if (currentLap === circuit.laps && !raceSim.finalLapAnnounced && leader.progress >= circuit.laps - 1) {
      raceSim.finalLapAnnounced = true;
      addRaceLog(`FINAL LAP! Putaran terakhir dimulai di ${circuit.name}, ${leader.name} memimpin lomba!`, 'ALERT');
    }
    if (leader && raceSim.lastLeaderId && raceSim.lastLeaderId !== leader.id) {
      addRaceLog(`PERGANTIAN PIMPINAN! ${leader.name} (${leader.team}) mengambil alih posisi terdepan!`, 'OVERTAKE');
    }
    if (leader) raceSim.lastLeaderId = leader.id;
  }

  entrants.forEach(e => {
    if (e.crashed) return;

    if (!e.isPlayer && !raceSim.finished && !e.pitPending && !e.pitServicing && e.pitTimer <= 0) {
      const pitStint1Lap = Math.max(3, Math.round(circuit.laps * 0.45));
      const pitStint2Lap = Math.max(pitStint1Lap + 2, Math.round(circuit.laps * 0.82));
      const slotMod = (e.num ? parseInt(e.num, 10) % 2 : 0);
      const targetWindow1 = pitStint1Lap + (slotMod === 0 ? 1 : 0);
      const targetWindow2 = pitStint2Lap + (slotMod === 0 ? 1 : 0);

      if (!e.didStint1Pit && currentLap >= targetWindow1 && currentLap < circuit.laps) {
        e.didStint1Pit = true;
        e.pitPending = true;
        e.pitWatchLap = Math.floor(e.progress);
        e.pitTargetTire = raceSim.weather === 'HUJAN' ? 'WET' : (e.tire === 'SOFT' ? 'MEDIUM' : 'SOFT');
        addRaceLog(`${e.short} (${e.team}) masuk antrean pit window Lap ${targetWindow1} untuk ganti ban ${e.pitTargetTire}.`, 'PIT');
      } else if (!e.didStint2Pit && currentLap >= targetWindow2 && currentLap < circuit.laps && e.tireWear < 58) {
        e.didStint2Pit = true;
        e.pitPending = true;
        e.pitWatchLap = Math.floor(e.progress);
        e.pitTargetTire = raceSim.weather === 'HUJAN' ? 'WET' : 'SOFT';
        addRaceLog(`${e.short} (${e.team}) masuk pit stop akhir Lap ${targetWindow2} (${e.pitTargetTire}).`, 'PIT');
      } else if (raceSim.weather === 'HUJAN' && e.tire !== 'WET' && e.tireWear < 92) {
        e.pitPending = true;
        e.pitWatchLap = Math.floor(e.progress);
        e.pitTargetTire = 'WET';
        addRaceLog(`${e.short} (${e.team}) menuju pit lane setelah garis finis untuk ban WET.`, 'PIT');
      } else if (raceSim.weather !== 'HUJAN' && e.tire === 'WET' && e.tireWear < 92) {
        e.pitPending = true;
        e.pitWatchLap = Math.floor(e.progress);
        e.pitTargetTire = 'MEDIUM';
      } else if (e.tireWear < 28 || e.fuel < 20) {
        e.pitPending = true;
        e.pitWatchLap = Math.floor(e.progress);
        e.pitTargetTire = raceSim.weather === 'HUJAN' ? 'WET' : 'MEDIUM';
        addRaceLog(`${e.short} (${e.team}) melambat menuju Pit Stop setelah garis finis.`, 'PIT');
      }
    }

    if (e.pitServicing) {
      e.pitTimer -= dt;
      e.braking = 0;
      e.currentLane += (26 - e.currentLane) * Math.min(1, dt * 8);
      if (e.pitTimer <= 0) {
        e.pitTimer = 0;
        e.pitServicing = false;
        e.pitPending = false;
        e.tire = e.pitTargetTire || e.tire;
        e.tireWear = 100;
        e.fuel = 100;
        e.outLapBoostTimer = 2.6;
        playAudioCue('pit');
        addRaceLog(`${e.short} selesai pit stop (${e.tire}) dan meluncur keluar pit box!`, 'PIT');
      }
    } else {
      if (!e.isPlayer) {
        const gapToLeader = leader.progress - e.progress;
        if (gapToLeader > 0.16 && e.tireWear > 35 && e.fuel > 25) {
          e.mode = 'PUSH';
        } else if (gapToLeader < 0.02 && e.tireWear < 45) {
          e.mode = 'SAVE';
        } else {
          e.mode = 'BAL';
        }
      }

      const parts = e.bikeParts || { engine: e.bike, aero: e.bike, chassis: e.bike, electronics: e.bike };
      const engLv = e.engLv || 1;
      const pitLv = e.pitLv || 1;
      const comLv = e.comLv || 1;

      const posNow = sampleTrack(trackLookup, e.progress);
      const posAhead = sampleTrack(trackLookup, e.progress + 0.035);
      const cornerLoad = Math.max(Math.abs(posNow.curvature), Math.abs(posAhead.curvature) * 0.85);

      const chassisFactor = Math.max(0.55, 1 - ((e.corner + (parts.chassis - 70) * 0.75 + (parts.aero - 70) * 0.35 + (engLv - 1) * 1.5) - 70) * 0.011);
      const cornerSlowdown = Math.min(0.24, cornerLoad * 0.25 * chassisFactor);
      const straightness = Math.max(0, 1 - Math.min(1, cornerLoad * 1.35));
      const engineStraightGain = ((parts.engine - 70) * 0.0022 + (parts.aero - 70) * 0.0012 + (engLv - 1) * 0.005) * (0.45 + circuit.speedBias * 0.8);
      const straightBoost = straightness * (0.04 + engineStraightGain);

      const upcomingCurv = Math.abs(posAhead.curvature);
      const isBrakingNow = upcomingCurv > Math.abs(posNow.curvature) && upcomingCurv > 0.22;
      const targetBrake = isBrakingNow ? Math.min(1, upcomingCurv * 1.6) : (Math.abs(posNow.curvature) > 0.35 ? Math.abs(posNow.curvature) * 0.45 : 0);
      e.braking += (targetBrake - e.braking) * Math.min(1, dt * 10);

      const weightedBikeStat =
        parts.engine * (0.25 + circuit.speedBias * 0.35) +
        parts.chassis * (0.25 + circuit.cornerBias * 0.35) +
        parts.aero * 0.22 +
        parts.electronics * 0.20 +
        (engLv - 1) * 1.8 +
        (comLv - 1) * 0.9;

      const engineOverBase = Math.max(0, parts.engine - 72);
      const pitCrewOverBase = Math.max(0, pitLv - 1);
      const setupMod = e.isPlayer ? getSetupBonusFactor(circuit, e.roundSetup) : { paceMult: 1, cornerMult: 1 };
      const effectivePace = (e.pace + (e.isPlayer ? 6.5 + engineOverBase * 0.95 + (engLv - 1) * 1.8 + pitCrewOverBase * 0.9 : -1.8)) * setupMod.paceMult;
      const effectiveCorner = (e.corner + (e.isPlayer ? 5.5 + (parts.chassis - 72) * 0.6 + (parts.aero - 72) * 0.4 + pitCrewOverBase * 0.6 : -1.8)) * setupMod.cornerMult;
      const skillScore = (
        effectivePace * (0.55 + circuit.speedBias * 0.65) +
        effectiveCorner * (0.55 + circuit.cornerBias * 0.65) +
        weightedBikeStat * 1.65
      ) / 225;

      const qualiLaunchBonus = (e.isPlayer && e.qualiPos && e.qualiPos <= 3 && raceSim.raceClock < 8) ? 1.025 : 1.0;
      const baseTempoScale = 0.76;
      let speed = ((0.0778 + (skillScore - 0.72) * 0.058) * (1 - cornerSlowdown + straightBoost + (e.isPlayer ? 0.012 + engineOverBase * 0.0016 : 0)) * qualiLaunchBonus) * baseTempoScale;

      if (e.outLapBoostTimer && e.outLapBoostTimer > 0) {
        e.outLapBoostTimer = Math.max(0, e.outLapBoostTimer - dt);
        speed *= 1.055;
      }

      const gapBehindLeader = leader.progress - e.progress;
      if (gapBehindLeader > 0.015) {
        const draftCap = e.isPlayer ? 0.07 : 0.045;
        const draftBonus = Math.min(draftCap, gapBehindLeader * 0.15);
        speed *= (1 + draftBonus);
      }

      if (!e.isPlayer && gapBehindLeader > 0.48 && !e.pitServicing && !e.pitPending) {
        speed = Math.max(speed, 0.078 * (1 - cornerSlowdown * 0.6));
      }

      const elecSave = Math.max(0.72, 1 - Math.max(0, parts.electronics - 70) * 0.008 - (engLv - 1) * 0.025);
      let wearRate = 1.25 * elecSave;
      let fuelRate = 1.2 * Math.max(0.8, 1 - Math.max(0, parts.electronics - 70) * 0.004);
      let crashRisk = 0.00042 * Math.max(0.65, 1 - Math.max(0, parts.chassis - 70) * 0.006 - (pitLv - 1) * 0.04);

      if (e.mode === 'PUSH') {
        speed *= 1.072;
        wearRate *= 1.5;
        fuelRate *= 1.42;
        crashRisk *= 2.0;
      } else if (e.mode === 'SAVE') {
        speed *= 0.95;
        wearRate *= 0.56;
        fuelRate *= 0.56;
        crashRisk *= 0.35;
      }

      if (raceSim.weather === 'HUJAN') {
        if (e.tire === 'WET') {
          const wetBonus = (e.wet - 72) * 0.002 + Math.max(0, parts.electronics - 70) * 0.0022;
          speed *= (1.01 + wetBonus);
        } else {
          speed *= 0.80;
          crashRisk *= 5.0;
        }
      } else {
        if (e.tire === 'WET') {
          speed *= 0.84;
          wearRate *= 2.4;
        } else if (e.tire === 'SOFT') {
          speed *= 1.045;
          wearRate *= 1.38;
        } else if (e.tire === 'HARD') {
          speed *= 0.988;
          wearRate *= 0.64;
        }
      }

      if (e.tireWear < 25) speed *= 0.94;
      if (e.tireWear <= 5) {
        speed *= 0.87;
        crashRisk *= 2.6;
      }
      if (e.fuel <= 0) speed *= 0.85;

      if (e.pitPending && e.pitPostFinishSlowdown) {
        e.pitApproachFactor = (e.pitApproachFactor || 1.0);
        e.pitApproachFactor = Math.max(0.45, e.pitApproachFactor - dt * 0.5);
        speed *= e.pitApproachFactor;
        e.braking = Math.max(e.braking, 0.45);
      } else {
        e.pitApproachFactor = 1.0;
      }

      e.tireWear = Math.max(0, e.tireWear - wearRate * dt);
      e.fuel = Math.max(0, e.fuel - fuelRate * dt);
      e.progress += speed * dt;

      const lapFrac = (((e.progress % 1) + 1) % 1);
      if (e.pitPending && !e.pitPostFinishSlowdown) {
        const watchLap = (typeof e.pitWatchLap === 'number') ? e.pitWatchLap : Math.floor(e.progress - speed * dt);
        if (Math.floor(e.progress) > watchLap || (e.progress >= 0 && lapFrac < 0.065 && watchLap < 0)) {
          e.pitPostFinishSlowdown = true;
          e.pitApproachFactor = 1.0;
        }
      }

      if (e.pitPending && e.pitPostFinishSlowdown && lapFrac >= 0.02 && lapFrac <= 0.065) {
        e.pitPending = false;
        e.pitPostFinishSlowdown = false;
        e.pitServicing = true;
        e.pitApproachFactor = 1.0;
        const pitDur = e.isPlayer
          ? Math.max(1.15, 2.15 - (pitLv - 1) * 0.24 - Math.max(0, parts.electronics - 70) * 0.01)
          : 1.85;
        e.pitTimer = pitDur;
        e.braking = 0;
        addRaceLog(`PIT STOP: ${e.short} masuk pit box setelah garis finis (${pitDur.toFixed(1)}s).`, 'PIT');
      }

      const pos = e._pos || sampleTrack(trackLookup, e.progress);
      e._pos = pos;
      e.smoothLean += (pos.curvature - e.smoothLean) * Math.min(1, dt * 8.5);

      const apexShift = e.smoothLean * 12.0;
      const targetLane = (e.pitPending && e.pitPostFinishSlowdown)
        ? 26
        : Math.max(-15.5, Math.min(15.5, e.baseLane * 0.65 + apexShift));
      e.currentLane += (targetLane - e.currentLane) * Math.min(1, dt * ((e.pitPending && e.pitPostFinishSlowdown) ? 6.5 : 6.0));

      const perpX = -Math.sin(pos.angle) * e.currentLane;
      const perpY = Math.cos(pos.angle) * e.currentLane;
      const bx = pos.x + perpX;
      const by = pos.y + perpY;

      e.trail.push({ x: bx, y: by, lean: Math.abs(e.smoothLean), braking: e.braking });
      if (e.trail.length > 16) e.trail.shift();

      if (raceSim.weather === 'HUJAN' && Math.random() < 0.42) {
        spawnSprayFromBike(bx, by, pos.angle);
      }

      if (!e.finishedRace && e.progress >= circuit.laps) {
        e.finishedRace = true;
        e.finishTime = raceSim.raceClock;
        if (raceSim.winnerFinishTime === null) {
          raceSim.winnerFinishTime = e.finishTime;
        }
        const gapSec = e.finishTime - raceSim.winnerFinishTime;
        raceSim.finishOrder.push({
          id: e.id,
          name: e.name,
          short: e.short,
          num: e.num,
          team: e.team,
          color: e.color,
          isPlayer: e.isPlayer,
          finishTime: e.finishTime,
          gapSec: gapSec
        });

        if (!raceSim.finished) {
          raceSim.finished = true;
          document.getElementById('raceLapText').textContent = 'FINISHED!';
          document.getElementById('finishRaceBtn').style.display = 'block';
          syncZoomControlsVisibility();
          addRaceLog(`CHEQUERED FLAG! ${e.name} memenangkan ${circuit.name}!`);
          renderRaceControls();
        } else {
          addRaceLog(`P${raceSim.finishOrder.length} ${e.short} melewati garis finis (+${gapSec.toFixed(2)}s).`, 'FINISH');
        }
      }

      if (e.isPlayer && !e.crashed && !e.finishedRace) {
        if (!e.warnedLowTire && e.tireWear <= 25) {
          e.warnedLowTire = true;
          if (e.isPlayer) {
            addRaceLog(`PERINGATAN BAN! Ban ${e.tire} ${e.short} mulai aus (${Math.round(e.tireWear)}%), cengkeraman menurun!`, 'ALERT');
          }
        }
        if (!e.warnedLowFuel && e.fuel <= 18) {
          e.warnedLowFuel = true;
          if (e.isPlayer) {
            addRaceLog(`BBM MENIPIS! Sisa bahan bakar ${e.short} tinggal ${Math.round(e.fuel)}% — pertimbangkan SAVE atau Pit Stop.`, 'ALERT');
          }
        }
        if (e.isPlayer && e.braking > 0.72 && (raceSim.raceClock - (e.lastBrakingCall || 0)) > 5.5) {
          e.lastBrakingCall = raceSim.raceClock;
          addRaceLog(`HARD BRAKING! ${e.short} mengerem keras menjelang tikungan dengan mode ${e.mode}!`, 'INFO');
        }
      }

      if (e.finishedRace) {
        e.mode = 'SAVE';
        e.tireWear = Math.max(15, e.tireWear);
        e.fuel = Math.max(10, e.fuel);
      } else if (Math.random() < crashRisk * dt) {
        e.crashed = true;
        e.crashX = bx;
        e.crashY = by;
        const reason = raceSim.weather === 'HUJAN' && e.tire !== 'WET'
          ? 'kehilangan traksi di aspal basah memakai ban slick'
          : (e.tireWear <= 10 ? 'ban habis saat menikung keras' : 'lowside di tikungan');
        addRaceLog(`CRASH / DNF! ${e.name} (#${e.num} ${e.team}) terjatuh & DNF karena ${reason}!`, 'CRASH');
      }
    }
  });

  if (!raceSim.countdownActive && !raceSim.finished) {
    const ranked = [...entrants].sort((a, b) => {
      if (a.crashed !== b.crashed) return a.crashed ? 1 : -1;
      if (a.finishedRace && b.finishedRace) return a.finishTime - b.finishTime;
      if (a.finishedRace) return -1;
      if (b.finishedRace) return 1;
      return b.progress - a.progress;
    });
    ranked.forEach((rider, idx) => {
      const currentRank = idx + 1;
      if (rider.lastRank && currentRank < rider.lastRank && !rider.crashed) {
        const passedRider = ranked[idx + 1];
        if (rider.isPlayer) {
          addRaceLog(
            `SALIP MANIS! ${rider.name} menyalip ${passedRider ? passedRider.short : 'lawan'} untuk naik ke P${currentRank}!`,
            'OVERTAKE'
          );
        } else if (passedRider && passedRider.isPlayer) {
          addRaceLog(
            `TERSALIP! ${rider.short} (${rider.team}) menyalip ${passedRider.short} ke P${currentRank}.`,
            'ALERT'
          );
        } else if (currentRank <= 3 && Math.random() < 0.35) {
          addRaceLog(
            `BATTLE P${currentRank}! ${rider.short} (${rider.team}) merebut posisi ${currentRank} besar!`,
            'OVERTAKE'
          );
        }
      }
      rider.lastRank = currentRank;
    });
  }
}

function getTireHex(compound) {
  if (compound === 'SOFT') return '#ef4444';
  if (compound === 'MEDIUM') return '#facc15';
  if (compound === 'HARD') return '#f8fafc';
  return '#38bdf8';
}

function drawTrackAndRiders(rawDt) {
  const canvas = document.getElementById('raceCanvas');
  const cssW = canvas.clientWidth || 480;
  const cssH = canvas.clientHeight || 360;
  const ctx = setupHiDPICanvas(canvas, cssW, cssH);

  const { trackLookup, grandstands, clouds, spatialWorld, sprayParticles, entrants, weather, camMode } = raceSim;

  ctx.fillStyle = spatialWorld.bgColor;
  ctx.fillRect(0, 0, cssW, cssH);

  if (!raceSim.fitCache || raceSim.fitCache.w !== cssW || raceSim.fitCache.h !== cssH) {
    const f = getUniformFitTransform(trackLookup.pts, cssW, cssH, 24, 24, 24, 24);
    raceSim.fitCache = { w: cssW, h: cssH, fit: f };
  }
  const fit = raceSim.fitCache.fit;
  if (raceSim.mapZoom === null) {
    raceSim.mapZoom = fit.scale;
  }
  const mapCenterX = (cssW / 2 - fit.offsetX) / fit.scale;
  const mapCenterY = (cssH / 2 - fit.offsetY) / fit.scale;

  let targetCamX = mapCenterX;
  let targetCamY = mapCenterY;
  let targetZoom = raceSim.mapZoom;

  if (camMode === 1) {
    const targetRider = entrants.find(e => e.isPlayer);
    if (targetRider) {
      const tPos = sampleTrack(trackLookup, targetRider.progress);
      targetCamX = tPos.x + Math.cos(tPos.angle) * 44;
      targetCamY = tPos.y + Math.sin(tPos.angle) * 44;
      targetZoom = raceSim.riderZoom;
    }
  } else {
    targetCamX = mapCenterX;
    targetCamY = mapCenterY;
    targetZoom = raceSim.mapZoom;
  }

  if (raceSim.finished) {
    targetZoom = raceSim.camZoom;
  }

  const camLerp = Math.min(1, rawDt * 7.5);
  raceSim.camX += (targetCamX - raceSim.camX) * camLerp;
  raceSim.camY += (targetCamY - raceSim.camY) * camLerp;
  if (!raceSim.finished) {
    raceSim.camZoom += (targetZoom - raceSim.camZoom) * Math.min(1, rawDt * 8.5);
  }

  ctx.save();
  ctx.translate(cssW / 2, cssH / 2);
  ctx.scale(raceSim.camZoom, raceSim.camZoom);
  ctx.translate(-raceSim.camX, -raceSim.camY);

  drawCrispWorldInView(ctx, spatialWorld, trackLookup, entrants, raceSim.camX, raceSim.camY, raceSim.camZoom, cssW, cssH, weather, state);

  const viewHalfW = (cssW * 0.5) / Math.max(0.1, raceSim.camZoom) + 180;
  const viewHalfH = (cssH * 0.5) / Math.max(0.1, raceSim.camZoom) + 180;
  const vMinX = raceSim.camX - viewHalfW;
  const vMaxX = raceSim.camX + viewHalfW;
  const vMinY = raceSim.camY - viewHalfH;
  const vMaxY = raceSim.camY + viewHalfH;

  for (let gi = 0; gi < grandstands.length; gi++) {
    const gs = grandstands[gi];
    if (gs.x < vMinX || gs.x > vMaxX || gs.y < vMinY || gs.y > vMaxY) continue;
    if (gs._sprite) {
      ctx.save();
      ctx.translate(gs.x, gs.y);
      ctx.rotate(gs.angle);
      ctx.drawImage(gs._sprite, -gs._halfW, -gs._halfH, gs._halfW * 2, gs._halfH * 2);
      ctx.restore();
    }
  }

  entrants.forEach(e => {
    if (e.crashed || e.trail.length < 3) return;
    if (weather !== 'HUJAN' && (e.mode === 'PUSH' || e.braking > 0.35)) {
      ctx.strokeStyle = 'rgba(9, 13, 22, 0.38)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      let started = false;
      e.trail.forEach(pt => {
        if (pt.lean > 0.25 || pt.braking > 0.35) {
          if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
          else ctx.lineTo(pt.x, pt.y);
        } else {
          started = false;
        }
      });
      ctx.stroke();
    }
  });

  if (sprayParticles.length) {
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.52)';
    ctx.beginPath();
    for (let i = 0; i < sprayParticles.length; i++) {
      const p = sprayParticles[i];
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + Math.cos(p.ang) * p.len, p.y + Math.sin(p.ang) * p.len);
    }
    ctx.stroke();
  }

  entrants.forEach(e => {
    if (e.crashed && e.crashX) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(e.crashX, e.crashY, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#090d16';
      ctx.font = 'bold 10px system-ui';
      ctx.fillText('!', e.crashX - 2, e.crashY + 3.5);
    }
  });

  const sortedDraw = [...entrants].sort((a, b) => (a.isPlayer === b.isPlayer ? 0 : a.isPlayer ? 1 : -1));
  const isMapView = camMode === 0;
  const invZoom = 1 / Math.max(0.15, raceSim.camZoom);

  sortedDraw.forEach(e => {
    if (e.crashed) return;
    const pos = sampleTrack(trackLookup, e.progress);
    const perpX = -Math.sin(pos.angle) * e.currentLane;
    const perpY = Math.cos(pos.angle) * e.currentLane;
    const rx = pos.x + perpX;
    const ry = pos.y + perpY;

    if (e.braking > 0.22) {
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(pos.angle);
      ctx.fillStyle = `rgba(248, 113, 113, ${Math.min(0.9, e.braking * 0.95)})`;
      ctx.beginPath();
      ctx.arc(-8.5, 0, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const tireColor = getTireHex(e.tire);
    const bikeScale = isMapView ? 1.55 : (e.isPlayer ? 0.90 : 0.84);
    drawMotoBike(ctx, rx, ry, pos.angle, e.color, e.trim || '#ffffff', tireColor, e.smoothLean, e.isPlayer, bikeScale);

    const lineLen = (isMapView ? 38 : 26) * invZoom;
    const tipX = rx;
    const tipY = ry - lineLen;

    ctx.save();
    ctx.strokeStyle = e.isPlayer ? '#facc15' : e.color;
    ctx.lineWidth = 1.0 * invZoom;
    ctx.beginPath();
    ctx.moveTo(rx, ry - 4 * bikeScale);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    const fontPx = Math.round((isMapView ? 10 : 7.5) * invZoom);
    ctx.font = `800 ${fontPx}px system-ui`;
    ctx.textAlign = 'center';

    const labelStr = e.short;
    const boxW = (labelStr.length * (fontPx * 0.56)) + 4.5 * invZoom;
    const boxH = fontPx + 2.5 * invZoom;
    const bx = tipX - boxW / 2;
    const by = tipY - boxH;

    ctx.fillStyle = e.isPlayer ? 'rgba(11, 16, 27, 0.92)' : 'rgba(9, 13, 22, 0.78)';
    ctx.fillRect(bx, by, boxW, boxH);

    ctx.fillStyle = e.isPlayer ? '#facc15' : '#f8fafc';
    ctx.fillText(labelStr, tipX, by + fontPx * 0.86);
    ctx.restore();
  });

  for (let ci = 0; ci < clouds.length; ci++) {
    const cl = clouds[ci];
    if (cl.x < vMinX || cl.x > vMaxX || cl.y < vMinY || cl.y > vMaxY) continue;
    drawTopDownEvaporatingCloud(ctx, cl, weather);
  }

  ctx.restore();

  if (weather === 'HUJAN') {
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.32)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    const fallY = raceSim.animClock * 460;
    const driftX = -raceSim.animClock * 115;
    for (let i = 0; i < 28; i++) {
      const rx = ((((i * 97 + driftX) % cssW) + cssW) % cssW);
      const ry = ((((i * 61 + fallY) % cssH) + cssH) % cssH);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3.5, ry + 9);
    }
    ctx.stroke();
  }

  if (!raceSim.finished) {
    const stand = [...entrants].sort((a, b) => b.progress - a.progress);
    const leaderProg = stand[0].progress;

    ctx.fillStyle = 'rgba(11, 16, 27, 0.88)';
    ctx.beginPath();
    ctx.roundRect(6, 6, 114, 92, 4);
    ctx.fill();
    ctx.strokeStyle = '#2b384e';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.font = '700 8.5px system-ui';
    ctx.textAlign = 'left';
    stand.slice(0, 6).forEach((s, idx) => {
      const rowY = 18 + idx * 14;
      ctx.fillStyle = s.color;
      ctx.fillRect(9, rowY - 7, 3, 9);

      ctx.fillStyle = s.isPlayer ? '#facc15' : '#f1f5f9';
      ctx.fillText(`P${idx + 1} ${s.short}`, 15, rowY);

      ctx.fillStyle = s.crashed ? '#ef4444' : '#94a3b8';
      const gapSec = ((leaderProg - s.progress) * 12.0).toFixed(1);
      const rightTxt = s.crashed ? 'OUT' : idx === 0 ? 'LDR' : `+${gapSec}s`;
      ctx.fillText(rightTxt, 86, rowY);
    });
  } else {
    const dnfList = entrants.filter(e => e.crashed);
    const totalRows = Math.max(1, raceSim.finishOrder.length + dnfList.length);
    const boxW = Math.min(310, cssW - 36);
    const headerH = 26;
    const rowH = 18;
    const boxH = headerH + totalRows * rowH + 10;
    const bx = (cssW - boxW) / 2;
    const by = Math.max(12, (cssH - boxH) / 2);

    ctx.save();
    ctx.fillStyle = 'rgba(11, 16, 27, 0.90)';
    ctx.beginPath();
    ctx.roundRect(bx, by, boxW, boxH, 7);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = 'rgba(30, 41, 59, 0.92)';
    ctx.beginPath();
    ctx.roundRect(bx + 1, by + 1, boxW - 2, headerH - 2, [6, 6, 0, 0]);
    ctx.fill();

    ctx.font = '800 10px system-ui';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#facc15';
    ctx.fillText('HASIL FINIS — ' + raceSim.circuit.name.toUpperCase(), bx + 10, by + 16);

    const activeCount = entrants.filter(e => !e.crashed && !e.finishedRace).length;
    ctx.textAlign = 'right';
    ctx.fillStyle = activeCount > 0 ? '#38bdf8' : '#4ade80';
    ctx.fillText(activeCount > 0 ? `${raceSim.finishOrder.length}/${entrants.length - dnfList.length} FINIS` : 'ALL FINISHED', bx + boxW - 10, by + 16);

    const formatRaceTime = (sec) => {
      const m = Math.floor(sec / 60);
      const s = (sec % 60).toFixed(2).padStart(5, '0');
      return `${m}:${s}`;
    };

    raceSim.finishOrder.forEach((f, idx) => {
      const ry = by + headerH + 14 + idx * rowH;

      if (f.isPlayer) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.12)';
        ctx.fillRect(bx + 6, ry - 11, boxW - 12, rowH - 2);
      }

      ctx.fillStyle = f.color;
      ctx.fillRect(bx + 10, ry - 9, 3.5, 11);

      ctx.textAlign = 'left';
      ctx.font = '800 10px system-ui';
      ctx.fillStyle = f.isPlayer ? '#facc15' : '#f8fafc';
      ctx.fillText(`P${idx + 1}`, bx + 18, ry);

      ctx.font = f.isPlayer ? '800 10px system-ui' : '600 10px system-ui';
      ctx.fillText(`${f.name}`, bx + 42, ry);

      ctx.textAlign = 'right';
      ctx.font = '700 10px system-ui';
      ctx.fillStyle = idx === 0 ? '#4ade80' : '#cbd5e1';
      const timeStr = idx === 0 ? formatRaceTime(f.finishTime) : `+${f.gapSec.toFixed(2)}s`;
      ctx.fillText(timeStr, bx + boxW - 10, ry);
    });

    dnfList.forEach((d, dIdx) => {
      const rowIdx = raceSim.finishOrder.length + dIdx;
      const ry = by + headerH + 14 + rowIdx * rowH;

      ctx.fillStyle = d.color;
      ctx.fillRect(bx + 10, ry - 9, 3.5, 11);

      ctx.textAlign = 'left';
      ctx.font = '700 10px system-ui';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('NC', bx + 18, ry);
      ctx.fillText(`${d.name}`, bx + 42, ry);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#ef4444';
      ctx.fillText('DNF', bx + boxW - 10, ry);
    });

    ctx.restore();
  }
  drawCountdownOverlay(ctx, cssW, cssH);
}

function drawCountdownOverlay(ctx, cssW, cssH) {
  if (!raceSim || !raceSim.countdownActive) return;
  const txt = raceSim.countdownText || '3';
  const isGo = txt === 'GO!';

  ctx.save();
  const pillW = isGo ? 116 : 84;
  const pillH = 54;
  const px = (cssW - pillW) / 2;
  const py = Math.max(16, cssH * 0.24);

  ctx.fillStyle = 'rgba(11, 16, 27, 0.88)';
  ctx.beginPath();
  ctx.roundRect(px, py, pillW, pillH, 10);
  ctx.fill();

  ctx.strokeStyle = isGo ? '#4ade80' : '#facc15';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '900 26px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isGo ? '#4ade80' : '#facc15';
  ctx.fillText(txt, cssW / 2, py + pillH / 2 + 1);
  ctx.restore();
}

let pendingRaceFinish = null;

function closeRaceSummary() {
  if (!raceSim) return;
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }

  const finalStandings = [...raceSim.entrants].sort((a, b) => {
    if (a.crashed !== b.crashed) return a.crashed ? 1 : -1;
    if (a.finishedRace && b.finishedRace) return a.finishTime - b.finishTime;
    if (a.finishedRace) return -1;
    if (b.finishedRace) return 1;
    return b.progress - a.progress;
  });

  const circuit = CIRCUITS[state.round];
  pendingRaceFinish = {
    finalStandings,
    circuit,
    weather: raceSim.weather
  };

  const p1 = finalStandings[0] || { short: 'P1', name: 'Pembalap 1', team: '-' };
  const p2 = finalStandings[1] || { short: 'P2', name: 'Pembalap 2', team: '-' };
  const p3 = finalStandings[2] || { short: 'P3', name: 'Pembalap 3', team: '-' };

  const playerIdx = finalStandings.findIndex(e => e.isPlayer);
  const playerPos = playerIdx >= 0 ? playerIdx + 1 : finalStandings.length;
  const playerEntry = playerIdx >= 0 ? finalStandings[playerIdx] : null;
  const onPodium = playerPos <= 3;

  document.getElementById('podiumCircuitTitle').textContent = `PODIUM — ${circuit.name.toUpperCase()}`;
  document.getElementById('podiumSubTitle').textContent = onPodium
    ? `Selamat! Kamu naik podium di posisi P${playerPos}!`
    : `Podium 3 Besar (Kamu finis di P${playerPos} — tetap tampil di scene podium)`;

  const stageEl = document.getElementById('podiumStage');
  const slots = [
    { rank: 2, rider: p2, h: 68, bg: '#cbd5e1', medal: '🥈 P2' },
    { rank: 1, rider: p1, h: 94, bg: '#facc15', medal: '🥇 P1' },
    { rank: 3, rider: p3, h: 52, bg: '#d97706', medal: '🥉 P3' }
  ];

  stageEl.innerHTML = slots.map(s => {
    const isP = s.rider && s.rider.isPlayer;
    return `
      <div class="podium-col">
        <div class="podium-rider-tag" style="color:${isP ? '#facc15' : '#f8fafc'};">
          #${s.rider.num || s.rank} ${s.rider.short}<br>
          <span style="font-size:9px; color:#94a3b8; font-weight:700;">${s.rider.team || ''}</span>
        </div>
        <div class="podium-step" style="height:${s.h}px; background:${s.bg}; ${isP ? 'box-shadow:0 0 0 2px #f8fafc;' : ''}">
          <span style="font-size:12px;">${s.medal}</span>
          <span style="font-size:9px; opacity:0.85;">${s.rider.short}</span>
        </div>
      </div>
    `;
  }).join('');

  const pBox = document.getElementById('podiumPlayerBox');
  pBox.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div>
        <div style="font-size:10px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Posisi Pembalap Kamu</div>
        <div style="font-size:14px; font-weight:900; color:${onPodium ? '#4ade80' : '#facc15'};">
          P${playerPos} • ${playerEntry ? playerEntry.name : (state.rider ? state.rider.name : 'Rider')}
        </div>
      </div>
      <span class="badge ${onPodium ? 'badge-green' : 'badge-blue'}">${onPodium ? 'PODIUM' : `FINIS P${playerPos}`}</span>
    </div>
    <div style="font-size:11px; color:#cbd5e1; margin-top:5px;">
      ${onPodium
        ? 'Pembalapmu berdiri di podium kehormatan seri ini!'
        : 'Belum masuk 3 besar kali ini, tapi upacara podium tetap ditampilkan sebelum lanjut ke rekap musim.'}
    </div>
  `;

  playAudioCue('podium');
  document.getElementById('podiumOverlay').classList.add('active');
}

function confirmFinishFromPodium() {
  if (!pendingRaceFinish) {
    document.getElementById('podiumOverlay').classList.remove('active');
    document.getElementById('raceOverlay').classList.remove('active');
    return;
  }

  const { finalStandings, circuit, weather } = pendingRaceFinish;
  pendingRaceFinish = null;

  const pointsTable = [25, 20, 16, 13, 11, 10, 9, 8, 7, 6];
  let bestPlayerPos = 10;
  let prizeMoney = 0;

  finalStandings.forEach((e, idx) => {
    if (!e.crashed) {
      const pts = pointsTable[idx] || 0;
      state.points[e.id] = (state.points[e.id] || 0) + pts;
    }
    if (e.isPlayer) {
      const pos = idx + 1;
      if (pos < bestPlayerPos) bestPlayerPos = pos;
      prizeMoney += Math.max(30, (11 - pos) * 28);
    }
  });

  const comLv = (state.staff.find(s => s.id === 'com') || state.staff[state.staff.length - 1] || { level: 1 }).level;
  const sponsorBase = 160 + (comLv - 1) * 35;
  const targetBonus = bestPlayerPos <= 6 ? (180 + (comLv - 1) * 40) : 0;
  const riderWages = state.riders.reduce((a, b) => a + b.salary, 0);
  const staffWages = state.staff.reduce((a, b) => a + b.salary, 0);
  const net = sponsorBase + prizeMoney + targetBonus - riderWages - staffWages;

  state.cash += net;
  state.results.push({ bestPos: bestPlayerPos, weather });
  if (!state.trophies) state.trophies = { wins: 0, podiums: 0, top6: 0, worldTitles: 0, history: [] };
  if (bestPlayerPos === 1) {
    state.trophies.wins += 1;
    state.trophies.podiums += 1;
    state.trophies.top6 += 1;
    state.trophies.history.unshift(`🥇 Juara 1 GP ${circuit.name} (${state.seasonYear || 2026})`);
  } else if (bestPlayerPos <= 3) {
    state.trophies.podiums += 1;
    state.trophies.top6 += 1;
    state.trophies.history.unshift(`🏆 Podium P${bestPlayerPos} GP ${circuit.name} (${state.seasonYear || 2026})`);
  } else if (bestPlayerPos <= 6) {
    state.trophies.top6 += 1;
  }
  state.news.unshift(
    `Hasil ${circuit.name}: Terbaik P${bestPlayerPos}. Net kas ${net >= 0 ? '+' : ''}$${net}K${targetBonus > 0 ? ' (Target Sponsor Tercapai!)' : ''}.`
  );

  state.round += 1;
  if (state.round < CIRCUITS.length) {
    const nextC = CIRCUITS[state.round];
    if (!state.roundWeathers) state.roundWeathers = {};
    if (!state.roundWeathers[nextC.id]) {
      state.roundWeathers[nextC.id] = rollWeather();
    }
    state.forecast = state.roundWeathers[nextC.id];
  }
  raceSim = null;

  saveGame();
  document.getElementById('podiumOverlay').classList.remove('active');
  document.getElementById('raceOverlay').classList.remove('active');
  document.querySelectorAll('.nav-item').forEach(b => {
    b.disabled = false;
    b.style.pointerEvents = 'auto';
    b.style.opacity = '1';
  });

  if (state.round >= CIRCUITS.length) {
    openSeasonEndModal();
  } else {
    renderAll();
  }
}

(function bindCanvasZoomGestures() {
  const c = document.getElementById('raceCanvas');
  if (!c) return;
  let lastPinchDist = 0;

  c.addEventListener('wheel', (ev) => {
    if (!raceSim || raceSim.finished) return;
    ev.preventDefault();
    adjustRiderZoom(ev.deltaY < 0 ? 0.14 : -0.14);
  }, { passive: false });

  c.addEventListener('touchstart', (ev) => {
    if (ev.touches.length === 2) {
      lastPinchDist = Math.hypot(
        ev.touches[0].clientX - ev.touches[1].clientX,
        ev.touches[0].clientY - ev.touches[1].clientY
      );
    }
  }, { passive: true });

  c.addEventListener('touchmove', (ev) => {
    if (!raceSim || raceSim.finished || ev.touches.length !== 2) return;
    const dist = Math.hypot(
      ev.touches[0].clientX - ev.touches[1].clientX,
      ev.touches[0].clientY - ev.touches[1].clientY
    );
    if (lastPinchDist > 0) {
      const diff = (dist - lastPinchDist) * 0.006;
      adjustRiderZoom(diff);
    }
    lastPinchDist = dist;
  }, { passive: true });
})();

initTitleScreen();

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const DEVICE_CATALOG = Array.isArray(window.HEMATIN_DATASET) ? window.HEMATIN_DATASET : [];

const AUTH_KEYS = { users: "hematin.users.v3", session: "hematin.session.v3" };
const LEGACY_KEYS = { devices: "hematin.devices.v2", tariff: "hematin.tariff.v2" };
const DEFAULT_TARIFF = 1444.70;

let currentUser = null;
let devices = [];
let editingDeviceId = null;

const money = (n) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(Math.max(0, Number(n) || 0));

const fmt = (n) => Number(n || 0).toLocaleString("id-ID", {
  minimumFractionDigits: 2, maximumFractionDigits: 2
});

const normalize = (value) => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function userStorageKey(type) {
  const suffix = encodeURIComponent((currentUser?.email || "guest").toLowerCase());
  return `hematin.${type}.v4.${suffix}`;
}

function tariff() {
  return Math.max(0, Number($("#tariff")?.value) || 0);
}

function hashPassword(password) {
  if (!window.crypto?.subtle || !window.TextEncoder) {
    return Promise.reject(new Error("Fitur keamanan browser tidak tersedia. Jalankan website melalui VS Code Live Server atau localhost."));
  }
  return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(password))
    .then(buffer => [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, "0")).join(""));
}

function getUsers() {
  const users = readJSON(AUTH_KEYS.users, []);
  return Array.isArray(users) ? users : [];
}

function saveUsers(users) {
  writeJSON(AUTH_KEYS.users, users);
}

function showAuthView(view) {
  $$(".auth-view").forEach(section => section.hidden = section.id !== `${view}View`);
  $$(".auth-message").forEach(message => {
    message.textContent = "";
    message.classList.remove("success");
  });
  if (view === "forgot") {
    $("#resetPasswordForm").hidden = true;
    $("#forgotEmailForm").hidden = false;
  }
}

function setMessage(selector, message, success = false) {
  const element = $(selector);
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("success", success);
}

function showApp() {
  $("#authScreen").hidden = true;
  $("#appShell").hidden = false;
  $("#sidebarUserName").textContent = currentUser.name;
  $("#sidebarUserEmail").textContent = currentUser.email;
  $("#userAvatar").textContent = (currentUser.name || "H").trim().charAt(0).toUpperCase();
  $("#welcomeHeading").textContent = `Halo, ${currentUser.name.split(/\s+/)[0]}!`;
  $("#todayDate").textContent = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(new Date());
  loadUserState();
  navigateTo("dashboard");
}

function showLogin() {
  currentUser = null;
  devices = [];
  $("#appShell").hidden = true;
  $("#authScreen").hidden = false;
  $("#loginPassword").value = "";
  showAuthView("login");
  closeLogoutModal();
}

function loadUserState() {
  const storedDevices = readJSON(userStorageKey("devices"), null);
  const storedTariff = Number(readJSON(userStorageKey("tariff"), DEFAULT_TARIFF));

  if (storedDevices === null) {
    const legacyDevices = readJSON(LEGACY_KEYS.devices, []);
    devices = cleanSavedDevices(legacyDevices);
  } else {
    devices = cleanSavedDevices(storedDevices);
  }

  const selectedTariff = Number.isFinite(storedTariff) && storedTariff > 0 ? storedTariff : DEFAULT_TARIFF;
  $("#tariff").value = selectedTariff;
  update();
}

function saveState() {
  if (!currentUser) return;
  try {
    writeJSON(userStorageKey("devices"), devices);
    writeJSON(userStorageKey("tariff"), tariff());
  } catch (error) {}
}

function cleanSavedDevices(value) {
  if (!Array.isArray(value)) return [];
  return value.map((device, index) => {
    if (!device || typeof device.name !== "string") return null;
    const catalogItem = device.catalogId ? DEVICE_CATALOG.find(item => item.id === device.catalogId) : null;
    const calculationMode = device.calculationMode || catalogItem?.calculationMode || "power_time";
    const dailyKwh = Number(device.dailyKwh || catalogItem?.defaultDailyKwh || 0);
    const hours = Number(device.hours || 0);
    const watt = Number(device.watt || catalogItem?.defaultWatt || 0);
    const qty = Number(device.qty || 0);
    const validUsage = calculationMode === "daily_kwh" ? dailyKwh > 0 : hours > 0 && hours <= 24;
    if (watt <= 0 || qty <= 0 || !validUsage) return null;
    return {
      id: device.id || `device-${Date.now()}-${index}`,
      name: String(device.name).slice(0, 60),
      watt, qty,
      hours: calculationMode === "daily_kwh" ? null : hours,
      dailyKwh: calculationMode === "daily_kwh" ? dailyKwh : null,
      calculationMode,
      category: device.category || inferCategory(device.name),
      catalogId: device.catalogId || null,
      source: device.source || catalogItem?.source || "Input pengguna"
    };
  }).filter(Boolean);
}

function deviceKwh(device) {
  if (device.calculationMode === "daily_kwh") {
    return Number(device.dailyKwh || 0) * device.qty * 30;
  }
  return device.watt * device.qty * device.hours * 30 / 1000;
}

function totalEnergy(list = devices) {
  return list.reduce((sum, device) => sum + deviceKwh(device), 0);
}

function findCatalogDevice(name) {
  const query = normalize(name);
  if (!query) return null;
  return DEVICE_CATALOG.find(item =>
    normalize(item.name) === query ||
    (item.aliases || []).some(alias => normalize(alias) === query)
  ) || null;
}

function inferCategory(name) {
  const value = normalize(name);
  if (/lampu|light/.test(value)) return "penerangan";
  if (/ac|kulkas|pendingin|kipas|fan/.test(value)) return "pendingin";
  if (/tv|televisi|monitor|komputer|pc|laptop|charger|router|wifi|modem/.test(value)) return "elektronik";
  if (/rice cooker|penanak|microwave|dispenser|blender/.test(value)) return "dapur";
  if (/mesin cuci|setrika|laundry/.test(value)) return "laundry";
  if (/pompa|water heater|pemanas air/.test(value)) return "air";
  if (/hair dryer|pengering rambut/.test(value)) return "perawatan";
  return "lainnya";
}

const CATEGORY_LABELS = {
  penerangan: "Penerangan",
  pendingin: "Pendingin",
  elektronik: "Elektronik",
  dapur: "Dapur",
  laundry: "Laundry",
  air: "Peralatan air",
  perawatan: "Perawatan",
  lainnya: "Lainnya"
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function truncateLabel(value, max = 14) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function populateCatalog() {
  $("#deviceCatalogList").innerHTML = DEVICE_CATALOG.map(item =>
    `<option value="${escapeHtml(item.name)}">${item.defaultWatt} W · ${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</option>`
  ).join("");
  if (!DEVICE_CATALOG.length) {
    $("#catalogHelp").textContent = "Dataset belum berhasil dimuat. Periksa file data/perangkat.js.";
  }
}

function configureCalculationFields(item) {
  const useDailyEnergy = item?.calculationMode === "daily_kwh";
  $("#hoursField").hidden = useDailyEnergy;
  $("#deviceHours").disabled = useDailyEnergy;
  $("#deviceHours").required = !useDailyEnergy;
  $("#dailyEnergyField").hidden = !useDailyEnergy;
  $("#dailyEnergyHelp").hidden = !useDailyEnergy;
  $("#deviceDailyKwh").disabled = !useDailyEnergy;
  $("#deviceDailyKwh").required = useDailyEnergy;
  $("#deviceWattLabelText").textContent = useDailyEnergy ? "Daya nominal (W, informasi)" : "Daya (Watt)";
}

function handleCatalogSelection() {
  const item = findCatalogDevice($("#deviceName").value);
  configureCalculationFields(item);
  if (!item) {
    $("#catalogHelp").textContent = "Pilih perangkat dari daftar agar daya awal terisi otomatis. Nilai bisa disesuaikan dengan label perangkat.";
    return;
  }
  $("#deviceWatt").value = item.defaultWatt;
  if (item.calculationMode === "daily_kwh") {
    $("#deviceDailyKwh").value = item.defaultDailyKwh;
    $("#deviceDailyKwh").min = item.minDailyKwh;
    $("#deviceDailyKwh").max = item.maxDailyKwh;
    $("#catalogHelp").textContent = `${item.name}: konsumsi awal ${item.defaultDailyKwh} kWh/hari (rentang ${item.minDailyKwh}–${item.maxDailyKwh} kWh/hari). ${item.note}`;
  } else {
    const range = item.minWatt !== null && item.maxWatt !== null
      ? `rentang referensi ${item.minWatt}–${item.maxWatt} W`
      : "contoh nominal dari sumber (bukan rentang universal)";
    $("#catalogHelp").textContent = `${item.name}: daya awal ${item.defaultWatt} W, ${range}. ${item.note}`;
  }
}

function recommendationFor(device) {
  const category = device.category || inferCategory(device.name);
  const kwh = deviceKwh(device);
  if (kwh <= 0) return null;

  const rules = {
    penerangan: {
      title: `Atur penggunaan ${device.name}`,
      desc: "Matikan lampu saat ruangan kosong dan manfaatkan cahaya alami pada siang hari.",
      rate: device.hours >= 5 ? 0.20 : 0.10
    },
    pendingin: {
      title: `Optimalkan penggunaan ${device.name}`,
      desc: /ac/i.test(device.name)
        ? "Atur suhu AC sekitar 25°C, tutup pintu dan jendela, serta bersihkan filter secara berkala."
        : /kulkas/i.test(device.name)
          ? "Hindari terlalu sering membuka pintu kulkas, pastikan karet pintu rapat, dan beri ruang sirkulasi udara."
          : "Matikan kipas atau perangkat pendingin saat ruangan tidak digunakan.",
      rate: /kulkas/i.test(device.name) ? 0.05 : 0.10
    },
    elektronik: {
      title: `Kurangi waktu siaga ${device.name}`,
      desc: "Matikan perangkat sepenuhnya ketika tidak digunakan dan aktifkan mode hemat daya jika tersedia.",
      rate: 0.08
    },
    dapur: {
      title: `Gunakan ${device.name} sesuai kebutuhan`,
      desc: "Hindari membiarkan perangkat menyala lebih lama dari yang diperlukan. Untuk rice cooker, evaluasi durasi mode menghangatkan.",
      rate: 0.08
    },
    laundry: {
      title: `Efisienkan penggunaan ${device.name}`,
      desc: "Gunakan perangkat saat muatan optimal dan hindari pengulangan proses yang tidak diperlukan.",
      rate: 0.08
    },
    air: {
      title: `Atur pemakaian ${device.name}`,
      desc: "Gunakan sesuai kebutuhan dan matikan perangkat ketika tidak diperlukan. Periksa kebocoran atau pemakaian air berlebihan.",
      rate: 0.07
    },
    perawatan: {
      title: `Batasi durasi ${device.name}`,
      desc: "Gunakan seperlunya dan hindari membiarkan perangkat tetap menyala setelah selesai digunakan.",
      rate: 0.07
    },
    lainnya: {
      title: `Pantau pola penggunaan ${device.name}`,
      desc: "Catat durasi pemakaian dan matikan perangkat ketika tidak diperlukan.",
      rate: 0.05
    }
  };

  const rule = rules[category] || rules.lainnya;
  return {
    title: rule.title,
    desc: rule.desc,
    kwh: kwh * rule.rate,
    rate: rule.rate,
    deviceId: device.id
  };
}

function recommendations() {
  return devices.map(recommendationFor).filter(Boolean).sort((a, b) => b.kwh - a.kwh);
}

function renderDevices() {
  $("#deviceCount").textContent = devices.length;
  $("#navDeviceCount").textContent = devices.length;
  $("#listCounter").textContent = `${devices.length} perangkat`;
  const search = normalize($("#deviceSearch").value);
  const visible = devices.filter(device => normalize(device.name).includes(search));

  if (!visible.length) {
    $("#deviceList").innerHTML = devices.length
      ? '<div class="empty-state"><span>⌕</span><b>Perangkat tidak ditemukan</b><small>Coba kata pencarian yang berbeda.</small></div>'
      : '<div class="empty-state"><span>⌁</span><b>Belum ada perangkat</b><small>Tambahkan perangkat untuk memulai perhitungan.</small></div>';
    $("#listSummary").textContent = devices.length ? "Tidak ada hasil pencarian" : "Belum ada perangkat ditambahkan";
    return;
  }

  $("#deviceList").innerHTML = visible.map(device => `
    <div class="device-item">
      <div class="device-item-main">
        <b>${escapeHtml(device.name)}</b>
        <small>${device.calculationMode === "daily_kwh"
          ? `${device.watt} W nominal · ${device.qty} unit · ${fmt(device.dailyKwh)} kWh/hari`
          : `${device.watt} W · ${device.qty} unit · ${device.hours} jam/hari`}</small>
        <span class="device-category">${escapeHtml(CATEGORY_LABELS[device.category] || "Lainnya")}</span>
      </div>
      <div class="device-energy">${fmt(deviceKwh(device))}<small>kWh / bulan</small></div>
      <div class="device-actions">
        <button class="icon-action" type="button" data-edit="${escapeHtml(device.id)}" title="Edit perangkat" aria-label="Edit ${escapeHtml(device.name)}">✎</button>
        <button class="icon-action delete" type="button" data-remove="${escapeHtml(device.id)}" title="Hapus perangkat" aria-label="Hapus ${escapeHtml(device.name)}">×</button>
      </div>
    </div>
  `).join("");

  $("#listSummary").textContent = `Menampilkan ${visible.length} dari ${devices.length} perangkat`;
  $$("#deviceList [data-remove]").forEach(button => button.addEventListener("click", () => {
    devices = devices.filter(device => String(device.id) !== button.dataset.remove);
    if (editingDeviceId === button.dataset.remove) resetDeviceForm();
    update();
  }));
  $$("#deviceList [data-edit]").forEach(button => button.addEventListener("click", () => beginEdit(button.dataset.edit)));
}

function renderRecommendations(recs) {
  const visible = recs.slice(0, 12);
  $("#recommendationSubtitle").textContent = recs.length
    ? `${recs.length} saran dihasilkan berdasarkan kategori perangkat yang tercatat.`
    : "Tambahkan perangkat agar sistem dapat memberikan saran.";
  $("#recommendationCount").textContent = recs.length;

  $("#recommendationList").innerHTML = visible.length
    ? visible.map((item, index) => `
      <article class="recommendation">
        <div class="recommendation-icon">${["☼", "↘", "⌁", "ϟ", "✓", "⌂"][index % 6]}</div>
        <div>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.desc)}</p>
          <span class="saving-hint">Potensi simulasi: ${fmt(item.kwh)} kWh / bulan (${Math.round(item.rate * 100)}%)</span>
        </div>
      </article>
    `).join("")
    : '<div class="empty-recs">Belum ada rekomendasi. Tambahkan perangkat terlebih dahulu pada menu Perangkat.</div>';
}

function renderUsageChart() {
  const chartEl = $("#usageChart");
  const insightEl = $("#chartInsight");
  const sorted = devices.map(device => ({
    name: device.name,
    kwh: deviceKwh(device)
  })).sort((a, b) => b.kwh - a.kwh).slice(0, 6);

  if (!sorted.length) {
    chartEl.innerHTML = '<div class="empty-chart">Tambahkan perangkat untuk menampilkan grafik konsumsi.</div>';
    insightEl.textContent = "Perangkat dengan konsumsi tertinggi akan tampil pada grafik ini.";
    return;
  }

  const max = Math.max(...sorted.map(item => item.kwh), 1);
  const niceMax = Math.ceil(max / 5) * 5 || 5;
  const width = 760;
  const height = 320;
  const margin = { top: 26, right: 18, bottom: 82, left: 58 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const stepCount = 5;
  const barArea = plotWidth / sorted.length;
  const barWidth = Math.min(70, barArea * 0.52);

  let grid = "";
  for (let i = 0; i <= stepCount; i += 1) {
    const value = (niceMax / stepCount) * i;
    const y = margin.top + plotHeight - (value / niceMax) * plotHeight;
    grid += `
      <line class="grid-line" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"></line>
      <text class="axis-label" x="${margin.left - 10}" y="${y + 4}" text-anchor="end">${fmt(value)}</text>
    `;
  }

  const bars = sorted.map((item, index) => {
    const valueHeight = Math.max(8, (item.kwh / niceMax) * plotHeight);
    const x = margin.left + index * barArea + (barArea - barWidth) / 2;
    const y = margin.top + plotHeight - valueHeight;
    const labelX = x + barWidth / 2;
    return `
      <g>
        <rect class="bar-rect" x="${x}" y="${y}" width="${barWidth}" height="${valueHeight}" rx="12" ry="12"></rect>
        <text class="bar-value" x="${labelX}" y="${y - 10}" text-anchor="middle">${fmt(item.kwh)}</text>
        <text class="bar-name" x="${labelX}" y="${height - 42}" text-anchor="middle">${escapeHtml(truncateLabel(item.name, 16))}</text>
      </g>
    `;
  }).join("");

  const peak = sorted[0];
  chartEl.innerHTML = `
    <div class="chart-wrapper">
      <div class="chart-meta">
        <div class="chart-badge"><i></i> Visual konsumsi listrik bulanan</div>
        <div class="chart-summary">Menampilkan ${sorted.length} perangkat dengan konsumsi terbesar.</div>
      </div>
      <div class="chart-canvas">
        <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik konsumsi listrik per perangkat">
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#6bca8d"></stop>
              <stop offset="100%" stop-color="#28704d"></stop>
            </linearGradient>
          </defs>
          <line class="axis-line" x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + plotHeight}"></line>
          <line class="axis-line" x1="${margin.left}" y1="${margin.top + plotHeight}" x2="${width - margin.right}" y2="${margin.top + plotHeight}"></line>
          ${grid}
          ${bars}
        </svg>
      </div>
    </div>
  `;
  insightEl.innerHTML = `<b>${escapeHtml(peak.name)}</b> saat ini menjadi perangkat dengan konsumsi tertinggi, sekitar <b>${fmt(peak.kwh)} kWh / bulan</b>. Perangkat ini paling potensial untuk dievaluasi agar penghematan lebih terasa.`;
}

function update() {
  const kwh = totalEnergy();
  const cost = kwh * tariff();
  const recs = recommendations();
  const savedKwh = Math.min(kwh, recs.reduce((sum, item) => sum + item.kwh, 0));
  const afterKwh = Math.max(0, kwh - savedKwh);
  const savedCost = savedKwh * tariff();
  const percentage = kwh > 0 ? (savedKwh / kwh) * 100 : 0;

  $("#totalKwh").textContent = fmt(kwh);
  $("#totalCost").textContent = money(cost);
  $("#potentialSave").textContent = money(savedCost);
  $("#recommendationSaving").textContent = money(savedCost);
  $("#beforeCost").textContent = money(cost);
  $("#beforeEnergy").textContent = `${fmt(kwh)} kWh / bulan`;
  $("#afterCost").textContent = money(afterKwh * tariff());
  $("#afterEnergy").textContent = `${fmt(afterKwh)} kWh / bulan`;
  $("#savingPercent").textContent = `${Math.round(percentage)}%`;
  $("#savingBar").style.width = `${Math.min(100, percentage)}%`;
  $("#savingAmount").textContent = money(savedCost);

  renderDevices();
  renderRecommendations(recs);
  renderUsageChart();
  saveState();
}

function createDeviceId() {
  return `device-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function resetDeviceForm() {
  editingDeviceId = null;
  $("#deviceForm").reset();
  $("#deviceQty").value = 1;
  $("#deviceFormTitle").textContent = "Tambah perangkat";
  $("#submitDeviceButton").textContent = "+ Tambahkan perangkat";
  $("#cancelEditButton").hidden = true;
  $("#catalogHelp").textContent = "Pilih perangkat dari daftar agar daya awal terisi otomatis. Nilai dapat disesuaikan dengan label perangkat.";
  configureCalculationFields(null);
}

function beginEdit(id) {
  const device = devices.find(item => String(item.id) === String(id));
  if (!device) return;
  editingDeviceId = device.id;
  $("#deviceName").value = device.name;
  $("#deviceWatt").value = device.watt;
  $("#deviceQty").value = device.qty;
  if (device.calculationMode === "daily_kwh") {
    const catalogItem = findCatalogDevice(device.name);
    configureCalculationFields(catalogItem);
    $("#deviceDailyKwh").value = device.dailyKwh;
  } else {
    configureCalculationFields(null);
    $("#deviceHours").value = device.hours;
  }
  $("#deviceFormTitle").textContent = "Edit perangkat";
  $("#submitDeviceButton").textContent = "Simpan perubahan";
  $("#cancelEditButton").hidden = false;
  $("#catalogHelp").textContent = "Ubah nilai yang diperlukan, lalu simpan perubahan.";
  $("#deviceName").scrollIntoView({ behavior: "smooth", block: "center" });
}

function navigateTo(page) {
  const validPages = ["dashboard", "devices", "recommendations"];
  if (!validPages.includes(page)) page = "dashboard";
  $$(".app-page").forEach(section => {
    const active = section.id === `${page}Page`;
    section.classList.toggle("active", active);
    section.hidden = !active;
  });
  $$(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  const titles = { dashboard: "Dashboard", devices: "Perangkat", recommendations: "Rekomendasi" };
  $("#pageBreadcrumb").textContent = titles[page];
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function openLogoutModal() {
  $("#logoutModal").hidden = false;
}

function closeLogoutModal() {
  $("#logoutModal").hidden = true;
}

async function registerAccount(event) {
  event.preventDefault();
  const name = $("#registerName").value.trim();
  const email = normalize($("#registerEmail").value);
  const password = $("#registerPassword").value;
  const confirm = $("#registerConfirm").value;
  if (name.length < 2) return setMessage("#registerMessage", "Nama minimal 2 karakter.");
  if (password.length < 8) return setMessage("#registerMessage", "Password minimal 8 karakter.");
  if (password !== confirm) return setMessage("#registerMessage", "Konfirmasi password belum sama.");
  const users = getUsers();
  if (users.some(user => normalize(user.email) === email)) {
    return setMessage("#registerMessage", "Email sudah terdaftar. Silakan login.");
  }
  try {
    const passwordHash = await hashPassword(password);
    const user = { id: `user-${Date.now()}`, name, email, passwordHash, createdAt: new Date().toISOString() };
    users.push(user);
    saveUsers(users);
    localStorage.setItem(AUTH_KEYS.session, email);
    sessionStorage.removeItem(AUTH_KEYS.session);
    currentUser = { name, email };
    showApp();
  } catch (error) {
    setMessage("#registerMessage", error.message || "Akun belum berhasil dibuat.");
  }
}

async function loginAccount(event) {
  event.preventDefault();
  const email = normalize($("#loginEmail").value);
  const password = $("#loginPassword").value;
  const user = getUsers().find(item => normalize(item.email) === email);
  if (!user) return setMessage("#loginMessage", "Email belum terdaftar. Silakan buat akun terlebih dahulu.");
  try {
    const passwordHash = await hashPassword(password);
    if (passwordHash !== user.passwordHash) return setMessage("#loginMessage", "Password tidak sesuai. Periksa kembali.");
    currentUser = { name: user.name, email: user.email };
    if ($("#rememberMe").checked) {
      localStorage.setItem(AUTH_KEYS.session, email);
      sessionStorage.removeItem(AUTH_KEYS.session);
    } else {
      localStorage.removeItem(AUTH_KEYS.session);
      sessionStorage.setItem(AUTH_KEYS.session, email);
    }
    showApp();
  } catch (error) {
    setMessage("#loginMessage", error.message || "Login belum berhasil.");
  }
}

function logout() {
  localStorage.removeItem(AUTH_KEYS.session);
  sessionStorage.removeItem(AUTH_KEYS.session);
  showLogin();
}

function startPasswordRecovery(event) {
  event.preventDefault();
  const email = normalize($("#forgotEmail").value);
  const user = getUsers().find(item => normalize(item.email) === email);
  if (!user) return setMessage("#forgotMessage", "Email tersebut belum terdaftar pada browser ini.");
  $("#resetEmail").value = email;
  $("#resetPasswordForm").hidden = false;
  setMessage("#forgotMessage", "Akun ditemukan. Buat password baru pada formulir di bawah.", true);
}

async function resetPassword(event) {
  event.preventDefault();
  const email = normalize($("#resetEmail").value);
  const password = $("#newPassword").value;
  const confirm = $("#confirmNewPassword").value;
  if (password.length < 8) return setMessage("#resetMessage", "Password minimal 8 karakter.");
  if (password !== confirm) return setMessage("#resetMessage", "Konfirmasi password belum sama.");
  try {
    const users = getUsers();
    const user = users.find(item => normalize(item.email) === email);
    if (!user) return setMessage("#resetMessage", "Akun tidak ditemukan.");
    user.passwordHash = await hashPassword(password);
    saveUsers(users);
    setMessage("#resetMessage", "Password berhasil diperbarui pada browser ini. Silakan login.", true);
    $("#resetPasswordForm").reset();
    $("#resetPasswordForm").hidden = true;
    $("#forgotEmailForm").hidden = false;
    $("#loginEmail").value = email;
    showAuthView("login");
    setMessage("#loginMessage", "Password berhasil diperbarui. Silakan masuk dengan password baru.", true);
  } catch (error) {
    setMessage("#resetMessage", error.message || "Password belum berhasil diperbarui.");
  }
}

$$("[data-auth-view]").forEach(button => button.addEventListener("click", () => showAuthView(button.dataset.authView)));
$$("[data-toggle-password]").forEach(button => button.addEventListener("click", () => {
  const input = document.getElementById(button.dataset.togglePassword);
  input.type = input.type === "password" ? "text" : "password";
}));

$("#registerForm").addEventListener("submit", registerAccount);
$("#loginForm").addEventListener("submit", loginAccount);
$("#forgotEmailForm").addEventListener("submit", startPasswordRecovery);
$("#resetPasswordForm").addEventListener("submit", resetPassword);

$$(".nav-link").forEach(button => button.addEventListener("click", () => navigateTo(button.dataset.page)));
$$("[data-go-page]").forEach(button => button.addEventListener("click", () => navigateTo(button.dataset.goPage)));
$("#logoutButton").addEventListener("click", openLogoutModal);
$("#confirmLogout").addEventListener("click", logout);
$("#cancelLogout").addEventListener("click", closeLogoutModal);
$("#logoutModal").addEventListener("click", (event) => {
  if (event.target.id === "logoutModal") closeLogoutModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLogoutModal();
});

$("#mobileMenuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#tariff").addEventListener("input", update);

$("#deviceName").addEventListener("input", handleCatalogSelection);
$("#deviceForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#deviceName").value.trim();
  const catalogItem = findCatalogDevice(name);
  const watt = Number($("#deviceWatt").value || catalogItem?.defaultWatt || 0);
  const qty = Number($("#deviceQty").value);
  const calculationMode = catalogItem?.calculationMode || "power_time";
  const dailyKwh = Number($("#deviceDailyKwh").value || catalogItem?.defaultDailyKwh || 0);
  const hours = Number($("#deviceHours").value);
  const validUsage = calculationMode === "daily_kwh"
    ? Number.isFinite(dailyKwh) && dailyKwh > 0
    : Number.isFinite(hours) && hours > 0 && hours <= 24;
  if (!name || !Number.isFinite(watt) || watt <= 0 || !Number.isFinite(qty) || qty < 1 || !validUsage) {
    alert("Periksa nama, daya, jumlah unit, dan data pemakaian perangkat.");
    return;
  }
  const entry = {
    id: editingDeviceId || createDeviceId(),
    name,
    watt,
    qty,
    hours: calculationMode === "daily_kwh" ? null : hours,
    dailyKwh: calculationMode === "daily_kwh" ? dailyKwh : null,
    calculationMode,
    category: catalogItem ? catalogItem.category : inferCategory(name),
    catalogId: catalogItem ? catalogItem.id : null,
    source: catalogItem ? catalogItem.source : "Input pengguna"
  };
  if (editingDeviceId) {
    devices = devices.map(device => device.id === editingDeviceId ? entry : device);
  } else {
    devices.push(entry);
  }
  resetDeviceForm();
  update();
});

$("#cancelEditButton").addEventListener("click", resetDeviceForm);
$("#deviceSearch").addEventListener("input", renderDevices);
$("#clearAll").addEventListener("click", () => {
  if (!devices.length) return;
  if (confirm("Hapus semua perangkat dari akun ini?")) {
    devices = [];
    resetDeviceForm();
    update();
  }
});

$("#loadExample").addEventListener("click", () => {
  const sample = [
    { catalogId: "ac-1pk", hours: 6, qty: 1 },
    { catalogId: "kulkas-1-pintu", dailyKwh: 0.75, qty: 1 },
    { catalogId: "tv-led-32-43", hours: 5, qty: 1 },
    { catalogId: "rice-cooker-masak", hours: 2, qty: 1 },
    { catalogId: "lampu-led-umum", hours: 6, qty: 5 }
  ];
  devices = sample.map((item, index) => {
    const catalogItem = DEVICE_CATALOG.find(entry => entry.id === item.catalogId);
    const calculationMode = catalogItem.calculationMode || "power_time";
    return {
      id: `sample-${index}-${Date.now()}`,
      name: catalogItem.name,
      watt: catalogItem.defaultWatt,
      qty: item.qty,
      hours: calculationMode === "daily_kwh" ? null : item.hours,
      dailyKwh: calculationMode === "daily_kwh" ? (item.dailyKwh || catalogItem.defaultDailyKwh) : null,
      calculationMode,
      category: catalogItem.category,
      catalogId: catalogItem.id,
      source: catalogItem.source
    };
  });
  resetDeviceForm();
  update();
});

$("#exportReport").addEventListener("click", () => {
  const headers = ["nama_perangkat", "kategori", "daya_nominal_watt", "jumlah_unit", "metode_perhitungan", "jam_per_hari", "energi_harian_kwh", "kwh_per_bulan", "estimasi_biaya_rp"];
  const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = devices.map(device => [
    device.name,
    CATEGORY_LABELS[device.category] || device.category,
    device.watt,
    device.qty,
    device.calculationMode || "power_time",
    device.hours,
    device.dailyKwh,
    deviceKwh(device).toFixed(2),
    Math.round(deviceKwh(device) * tariff())
  ].map(quote).join(","));
  downloadFile("laporan-konsumsi-hematin.csv", [headers.join(","), ...rows].join("\r\n"), "text/csv;charset=utf-8");
});

populateCatalog();
const activeEmail = localStorage.getItem(AUTH_KEYS.session) || sessionStorage.getItem(AUTH_KEYS.session);
if (activeEmail) {
  const user = getUsers().find(item => normalize(item.email) === normalize(activeEmail));
  if (user) {
    currentUser = { name: user.name, email: user.email };
    showApp();
  } else {
    showLogin();
  }
} else {
  showLogin();
}

// 共用選單、時間及設備資料；兩頁使用同一份模擬快照。
if (window.lucide) lucide.createIcons();
const PC_NAMES = ["node067", "yin", "yuuu", "node651", "han"];
const REFRESH_MS = 300000; // 五分鐘(毫秒)
const CACHE_KEY = "multi-pc-monitor-demo-v2";
let monitoringSnapshot = null;
function updateTime() {
  document.getElementById("datetime").textContent = new Date().toLocaleString(
    "zh-TW",
    { hour12: false },
  );
}
updateTime();
setInterval(updateTime, 1000); // 右上角時鐘，不是資料更新時間
function updateNav() {
  if (!document.getElementById("overview")) return;
  document
    .querySelectorAll(".nav-item")
    .forEach((a) =>
      a.classList.toggle("active", a.hash === (location.hash || "#overview")),
    );
}
updateNav();
window.addEventListener("hashchange", updateNav);
// 未來後端串接：以 async fetch API 取代本函式，並保留 timestamp、computers 格式。
function getMonitoringData() {
  let cached;
  try {
    cached = JSON.parse(localStorage.getItem(CACHE_KEY));
  } catch (e) {}
  if (
    cached &&
    Date.now() - cached.createdAt < REFRESH_MS &&
    validateMonitoringData(cached.data).valid
  )
    return cached.data;
  const random = () => Math.floor(Math.random() * 101);
  const data = {
    timestamp: new Date().toISOString(),
    computers: PC_NAMES.map((name, i) =>
      i === 4
        ? { name, online: false }
        : {
            name,
            online: true,
            disk: random(),
            memory: random(),
            load100: Math.floor(Math.random() * 201),
          },
    ),
  };
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ createdAt: Date.now(), data }),
    );
  } catch (e) {}
  return data;
}
function refreshMonitoring() {
  try {
    const data = getMonitoringData();
    const result = validateMonitoringData(data);
    if (!result.valid) throw new Error(result.message);
    if (monitoringSnapshot?.timestamp === data.timestamp) return;
    monitoringSnapshot = data;
    const set = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    const devices = PC_NAMES.map((name) =>
      data.computers.find((c) => c.name === name),
    );
    set("total-count", PC_NAMES.length);
    set("online-count", devices.filter((c) => c && c.online !== false).length);
    set("offline-count", devices.filter((c) => c?.online === false).length);
    document.querySelectorAll(".device-card").forEach((card) => {
      const c = data.computers.find((c) => c.name === card.dataset.pc);
      const status = !c ? "unknown" : c.online === false ? "offline" : "online";
      card.classList.remove("online", "offline", "unknown");
      card.classList.add(status);
      card.querySelector("p").textContent =
        "● " +
        { online: "Online", offline: "Offline", unknown: "等待資料" }[status];
    });
    set(
      "last-data-update",
      new Date(data.timestamp).toLocaleString("zh-TW", { hour12: false }),
    );
    document.dispatchEvent(
      new CustomEvent("monitoringUpdated", { detail: data }),
    );
  } catch (e) {
    document.getElementById("system-status").textContent = "● 資料更新失敗";
    console.error(e);
  }
}
refreshMonitoring();
setInterval(refreshMonitoring, REFRESH_MS);

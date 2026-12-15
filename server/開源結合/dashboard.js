// Chart.js 四張圖表，依照監測程式設定異常門檻。
const metrics = [
  {
    key: "disk",
    label: "磁碟使用率",
    color: "#22d3ee",
    threshold: 80,
    unit: "%",
  },
  {
    key: "memory",
    label: "記憶體使用率",
    color: "#a78bfa",
    threshold: 80,
    unit: "%",
  },
  {
    key: "load100",
    label: "CPU 系統負載 × 100",
    color: "#2ce6b0",
    threshold: 100,
    unit: "",
  },
];

let previousAbnormalItems = new Set();
const alertList = document.getElementById("alertList");
const set = (id, value) => {
  document.getElementById(id).textContent = value;
};
let charts = [];
if (typeof Chart !== "undefined") {
  Chart.defaults.color = "#b6cdd5";
  Chart.defaults.borderColor = "#234c59";
  function createChart(id, items) {
    return new Chart(document.getElementById(id), {
      type: "bar",
      data: {
        labels: PC_NAMES,
        datasets: items.map((m) => ({
          label: m.label + (m.unit ? " (%)" : ""),
          data: PC_NAMES.map(() => null),
          backgroundColor: m.color,
          borderRadius: 4,
          yAxisID: id === "compareChart" && m.key === "load100" ? "yLoad" : "y",
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          tooltip: {
            callbacks: {
              label: (c) =>
                c.dataset.label +
                "：" +
                c.parsed.y +
                items[c.datasetIndex].unit,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: id === "cpuChart" ? undefined : 100,
            ticks: {
              callback: (v) => (id === "cpuChart" ? v : v + "%"),
            },
          },
          ...(id === "compareChart"
            ? {
                yLoad: {
                  beginAtZero: true,
                  position: "right",
                  title: {
                    display: true,
                    text: "CPU 系統負載 × 100",
                  },
                  grid: {
                    drawOnChartArea: false,
                  },
                },
              }
            : {}),
        },
      },
    });
  }
  charts = [
    createChart("diskChart", [metrics[0]]),
    createChart("memoryChart", [metrics[1]]),
    createChart("cpuChart", [metrics[2]]),
    createChart("compareChart", metrics),
  ];
} else {
  document
    .querySelectorAll(".chart-content")
    .forEach((el) => (el.textContent = "圖表套件未載入，請確認網路連線"));
}
function renderDashboard(data) {
  const devices = PC_NAMES.map((name) =>
    data.computers.find((c) => c.name === name),
  );
  const values = metrics.map((m) =>
    devices.map((c) => (!c || c.online === false ? null : c[m.key])),
  );
  charts.forEach((chart, i) => {
    chart.data.datasets.forEach((ds, j) => {
      const k = i === 3 ? j : i;
      ds.data = values[k];
      ds.backgroundColor = values[k].map((v) =>
        v !== null && v > metrics[k].threshold ? "#fb7185" : metrics[k].color,
      );
    });
    chart.update();
  });
  const current = new Set();
  let max = -1,
    location = "尚無資料";
  devices.forEach((c, i) => {
    const name = PC_NAMES[i];
    if (!c || c.online === false) {
      set("alert-" + name, c ? "Offline" : "無資料");
      return;
    }
    let count = 0;
    metrics.forEach((m) => {
      const v = c[m.key];
      if (m.key !== "load100" && v > max) {
        max = v;
        location = name + "－" + m.label;
      }
      if (v > m.threshold) {
        count++;
        const key = name + "-" + m.key;
        current.add(key);
        if (!previousAbnormalItems.has(key)) {
          if (!alertList.querySelector(".alert-item"))
            alertList.replaceChildren();
          const li = document.createElement("li");
          li.className = "alert-item";
          li.textContent =
            new Date(data.timestamp).toLocaleString("zh-TW") +
            "：" +
            name +
            " 的 " +
            m.label +
            " 達 " +
            v +
            m.unit;
          alertList.prepend(li);
          while (alertList.children.length > 20)
            alertList.lastElementChild.remove();
        }
      }
    });
    set("alert-" + name, count + " 項異常");
  });
  set("maxUsage", max < 0 ? "--" : max + "%");
  set("maxLocation", location);
  document.getElementById("maxUsage").style.color =
    max > 80 ? "#fb7185" : "#2ce6b0";
  const offline = devices.some((c) => !c || c.online === false);
  const status =
    max < 0
      ? "無在線資料"
      : current.size
        ? "異常" + (offline ? "（部分設備離線）" : "")
        : offline
          ? "部分設備離線"
          : "正常";
  set("systemStatus", status);
  document.getElementById("systemStatus").style.color =
    current.size || offline ? "#fb7185" : "#2ce6b0";
  set(
    "updateTime",
    new Date(data.timestamp).toLocaleString("zh-TW", { hour12: false }),
  );
  previousAbnormalItems = current;
}
document.addEventListener("monitoringUpdated", (e) =>
  renderDashboard(e.detail),
);
if (monitoringSnapshot) renderDashboard(monitoringSnapshot);
document.getElementById("clearAlerts").addEventListener("click", () => {
  alertList.innerHTML = "<li>目前沒有異常紀錄</li>";
  previousAbnormalItems = new Set();
});

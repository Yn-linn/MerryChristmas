
from flask import Flask, jsonify
from pathlib import Path
import csv

# 1. 設定檔案位置
BASE_DIR = Path(__file__).resolve().parent

# 組長虛擬機的即時 CSV 路徑
LIVE_CSV = Path("/home/node067/monitor_project/monitor_multi.csv")

# 自動選擇即時資料或 Windows 本機測試資料
CSV_FILE = LIVE_CSV if LIVE_CSV.exists() else BASE_DIR / "monitor_multi.csv"

# 2. 設定前端網頁位置
app = Flask(
    __name__,
    static_folder=str(BASE_DIR / "frontend"),
    static_url_path=""
)

# 3. 主機名稱對應設備編號
HOST_MAP = {
    "node067": "PC01",
    "yin": "PC02",
    "yuuu": "PC03",
    "node651": "PC04",
    "han": "PC05"
}

# 4. 數值轉換，空白資料保留為 None
def to_number(value):
    try:
        return float(value)
    except (ValueError, TypeError):
        return None


# 5. 讀取並整理 CSV 資料
def read_data():
    records = []

    with open(CSV_FILE, encoding="utf-8-sig") as file:
        reader = csv.DictReader(file)

        for row in reader:
            host = row["host"].split("@")[0]

            if host not in HOST_MAP:
                continue

            records.append({
                "timestamp": row["timestamp"],
                "device": HOST_MAP[host],
                "host": host,
                "status": row["status"],
                "disk": to_number(row.get("disk")),
                "mem": to_number(row.get("mem")),
                "load100": to_number(row.get("load100"))
            })

    return records


# 6. 開啟首頁
@app.route("/")
def index():
    return app.send_static_file("index.html")


# 7. 提供最新監控資料的 API
@app.route("/api/monitor")
def monitor():
    records = read_data()

    if not records:
        return jsonify({
            "timestamp": None,
            "devices": []
        })

    batches = {}
    for row in records:
        batches.setdefault(row["timestamp"], set()).add(row["device"])

    complete = [t for t in batches if len(batches[t]) == 5]
    latest_time = max(complete) if complete else max(batches)
    latest = [
        row for row in records
        if row["timestamp"] == latest_time
    ]

    latest.sort(key=lambda row: row["device"])

    return jsonify({
        "timestamp": latest_time,
        "devices": latest
    })


# 8. 提供歷史監控資料的 API
@app.route("/api/history")
def history():
    return jsonify(read_data())


# 9. 啟動後端伺服器
if __name__ == "__main__":
    print(f"CSV data source: {CSV_FILE}")
    app.run(
        host="0.0.0.0" if LIVE_CSV.exists() else "127.0.0.1",
        port=5000
    )

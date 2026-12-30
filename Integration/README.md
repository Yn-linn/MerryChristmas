# Integration 系統整合

## 一、系統說明

整合網頁介面、視覺化儀表板及後端資料處理功能，建立完整的多機電腦監控平台。透過 Flask 建立後端 API，讀取主控端所蒐集的 CSV 監控資料，並將實際監控數據呈現於前端網頁及儀表板。

## 二、主要功能

- 呈現五台設備的最新監控狀態。
- 顯示 CPU、記憶體及磁碟使用情況。
- 提供設備離線及使用率異常警示。
- 每五分鐘自動更新監控資料。
- 統一首頁與儀表板的資料來源及更新週期。
- 顯示最後更新時間及下次更新倒數。

## 三、專案檔案結構

```
Integration/
├── README.md
│
├── web/                   # 網頁介面
│   ├── index.html         # 系統總覽與設備監控介面
│   └── script.js          # 資料讀取、狀態顯示及自動更新
│
├── dashboard/             # 視覺化儀表板
│   ├── dashboard.html     # 儀表板頁面架構
│   └── dashboard.js       # 圖表繪製、設備比較及異常統計
│
└── server/                # 後端資料整合與共用檔案
    ├── app.py             # Flask API 與 CSV 資料讀取
    ├── data_validator.js  # 監控資料驗證與檢查
    └── style.css          # 前端共用樣式與版面設計
```

## 四、資料傳輸流程

多機設備監控 → 主控端蒐集資料 → CSV 資料儲存 → Flask API → 網頁介面與視覺化儀表板

## 五、使用技術

- HTML：網頁與儀表板架構。
- CSS：介面樣式與版面設計。
- JavaScript：資料處理、動態顯示及自動更新。
- Chart.js：監控數據視覺化。
- Python Flask：後端伺服器與 API。
- CSV：監控資料儲存與交換。

## 六、系統啟動與操作說明
本資料夾依功能分類存放整合後的程式檔案，實際啟動時須依照操作說明配置檔案路徑。

### 一、啟動前準備

- 主控端開啟 Ubuntu 虛擬機。
- 確認 Tailscale 網路正常連線。
- 確認多機監控程式正常運作，並每五分鐘產生監控資料。
- 各被監控端須開啟虛擬機並保持網路連線，才能正常回傳監控資訊。
- 下載⬇️sudo apt update && sudo apt install -y python3-flask

### 二、系統檔案配置

將整合後的程式及監控資料放置於主控端的
monitor_project 資料夾中。

```
monitor_project/
├── monitor_multi.csv
├── app.py
└── frontend/
    ├── index.html
    ├── script.js
    ├── dashboard.html
    ├── dashboard.js
    ├── data_validator.js
    └── style.css
```

### 三、啟動 Flask 伺服器

1. 開啟主控端 Ubuntu 終端機。
2. 進入專案資料夾。

```bash
cd ~/monitor_project
```

3. 啟動後端伺服器。

```bash
python3 app.py
```

4. 確認 Flask 伺服器正常運作，並保持終端機開啟。

### 四、開啟監控網頁

#### 使用主控端 Ubuntu 開啟

開啟 Firefox 瀏覽器，輸入：

```
http://127.0.0.1:5000
```

#### 使用同一個 Tailscale 網路的電腦開啟

確認該電腦已連線至同一個 Tailscale 網路，
開啟瀏覽器並輸入：

```
http://100.99.80.35:5000
```

#### 使用其他電腦或公開網路開啟

透過 Tailscale Funnel 提供的公開 HTTPS 網址，即使未加入同一個 Tailscale 網路，也能使用一般瀏覽器查看監控網頁：

```
https://vm067.tail38a0b3.ts.net/
```
或是

ˋˋˋ
https://cbrrr999.github.io/monitor-demo/
ˋˋˋ

### 五、系統操作

- 於首頁查看五台設備的監控狀態。
- 點擊視覺化儀表板，查看 CPU、記憶體、
  磁碟使用率及異常統計。
- 系統每五分鐘自動更新監控資料，
  無須手動重新整理網頁。


於執行 Flask 的終端機按下 Ctrl + C，
即可停止網頁伺服器。

# MerryChristmas

五人共同開發的多機監測專題。

## 目錄結構

* `Integration/`：監測資料、儀表板、網頁的整合(整合至網頁)
* `dashboard/`：視覺化儀表板
* `data/`：CSV、Log紀錄(監測紀錄)
* `docs/`：實作過程與監測紀錄(截圖)
* `monitor/`：基礎監測、多機監控
* `test/`：網頁啟動所需資料

## 資料交換格式（CSV）

目前統一使用以下欄位（實際欄位依老師要求最終確認）：

```csv
timestamp,host,status,disk,mem,load100
```

## 協作流程

1. 開始修改前先執行重新整理更新至最新版本。
2. 盡量在自己負責的資料夾內開發，避免直接改動他人正在編輯的檔案。
3. 完成階段性修改後，使用 `add file`、`commit changes` 上傳更新。

## 操作步驟
請見 Integration 資料夾裡 README.md

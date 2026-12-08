# MerryChristmas

五人共同開發的多機監測專題。

## 目錄結構

* `monitor/`：基礎監測、多機監控
* `server/`：資料整合、後端
* `web/`：網頁介面
* `dashboard/`：視覺化儀表板
* `data/`：監測資料、CSV
* `logs/`：Log 紀錄
* `docs/`：操作說明、測試紀錄

## 資料交換格式（CSV）

目前統一使用以下欄位（實際欄位依老師要求最終確認）：

```csv
timestamp,host,status,disk,mem,load100,process
```

## 協作流程

1. 開始修改前先執行 `git pull` 更新最新版本。
2. 盡量在自己負責的資料夾內開發，避免直接改動他人正在編輯的檔案。
3. 完成階段性修改後，使用 `git add`、`git commit`、`git push` 上傳更新。


## 操作指南

1. [VirtualBox] 到 Github 的 MerryChristmas 下面的資料夾 monitor 裡面下載 `monitor.sh` , `monitor_multi.sh` , `hosts.txt`
2. 在自己的家目錄新增一個資料夾命名為 monitor_project 並將上面三個檔案放進去
3. 建立好 Tailscale 帳號後,開這個連結加入群組,等debby核准:
   
   https://login.tailscale.com/uinv/icFLKwa4TN11Vky7bQNbM11
4. 然後在 Terminal 打:
   
   `sudo tailscale login`
5. 接下來連接

   `ssh node067@100.99.80.35`
   
   (yes)
   
   `(password: ) 58271639`
   
   開啟多機監測工具:
   
   `bash monitor_project/monitor_multi.sh`

## 操作說明

1. [VirtualBox] 到 Github 的 MerryChristmas 下面的資料夾 monitor 裡面下載 `monitor.sh` , `monitor_multi.sh` , `hosts.txt`
2. 在自己的家目錄新增一個資料夾命名為 `monitor_project` 並將上面三個檔案放進去
3. 建立好 Tailscale 帳號後,開這個連結加入群組,等組長核准:
   
   https://login.tailscale.com/uinv/icFLKwa4TN11Vky7bQNbM11
4. 然後在 Terminal 打:
   
   `sudo tailscale login`
5. 接下來連接(整合的部分)

   `ssh node067@100.99.80.35`
   
   (yes)
   
   `(password: ) 問組長`
   
   開啟多機監測工具:

   `bash monitor_project/monitor_multi.sh`


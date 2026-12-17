#!/bin/bash
set -euo pipefail
# 自動取得程式所在資料夾的絕對路徑
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# 設定警告門檻
DISK_LIMIT=80
MEM_LIMIT=80
LOAD_LIMIT=100

# 取得磁碟使用率
disk=$(df / | tail -1 | awk '{print $5}' | tr -d '%')

# 取得記憶體使用率
mem=$(free | awk 'NR==2{printf "%.0f", $3*100/$2}')

# 取得系統負載，乘以100轉成整數
load100=$(awk '{printf "%.0f", $1*100}' /proc/loadavg)

# 檢查 cron 程序是否存在
if pgrep -x cron > /dev/null; then
    cron_status="RUNNING"
else
    cron_status="NOT RUNNING"
fi

# 判斷系統狀態
status="正常"

if [ "$disk" -gt "$DISK_LIMIT" ] || \
   [ "$mem" -gt "$MEM_LIMIT" ] || \
   [ "$load100" -gt "$LOAD_LIMIT" ]; then
    status="異常"
fi

# 顯示收集結果
echo "=== 系統狀態 ==="
echo "磁碟使用率：$disk%"
echo "記憶體使用率：$mem%"
echo "系統負載：$load100"
echo "cron 狀態：$cron_status"
echo "整體狀態：$status"

# 將檢查結果寫入 log
echo "$(date '+%F %T') disk=$disk% mem=$mem% load=$load100 cron=$cron_status status=$status" >> "$SCRIPT_DIR/monitor.log"

# 設定 CSV 檔案位置
CSV="$SCRIPT_DIR/monitor.csv"

# 如果 CSV 不存在，就建立標題列
[ -f "$CSV" ] || echo "timestamp,disk,mem,load100" > "$CSV"

# 將本次數據附加到 CSV
echo "$(date '+%F %T'),$disk,$mem,$load100" >> "$CSV"

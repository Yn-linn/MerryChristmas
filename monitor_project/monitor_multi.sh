#!/bin/bash

# 取得程式所在資料夾
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# 主機清單檔案
HOSTS_FILE="$SCRIPT_DIR/hosts.txt"

# 多機監控紀錄檔
LOG_FILE="$SCRIPT_DIR/monitor_multi.log"
CSV_FILE="$SCRIPT_DIR/monitor_multi.csv"

# CSV 標題列只建立一次
[ -f "$CSV_FILE" ] || echo "timestamp,host,status,disk,mem,load100" > "$CSV_FILE"

# 記錄本次監控時間
timestamp=$(date '+%F %T')

# SSH 連線設定
SSH_OPT="-n -o BatchMode=yes -o ConnectTimeout=5"

# 異常判斷門檻
DISK_LIMIT=80
MEM_LIMIT=80
LOAD_LIMIT=100

# 設定總表標題
echo
echo "============================== 多機監控總表 ============================="
echo
printf "%-27s %-15s %-10s %-10s %-10s\n" "HOST" "STATUS" "DISK" "MEM" "LOADx100"
echo "-------------------------------------------------------------------------"

# 統計各種狀態的主機數量
total=0
ok_count=0
warning_count=0
unreachable_count=0

# 逐台檢查主機
while read -r host port; do

    # 跳過空白行
    [ -z "$host" ] && continue

    # 跳過註解行
    case "$host" in \#*) continue;; esac

    # 主機數量加一
    total=$((total + 1))

    # 遠端取得磁碟使用率
    if disk=$(ssh $SSH_OPT -p "$port" "$host" "df / | tail -1 | awk '{print \$5}' | tr -d '%'" 2>/dev/null); then
        # 遠端取得記憶體使用率
        mem=$(ssh $SSH_OPT -p "$port" "$host" "free | awk 'NR==2{printf \"%.0f\", \$3*100/\$2}'" 2>/dev/null)
        # 遠端取得 CPU 系統負載
        load100=$(ssh $SSH_OPT -p "$port" "$host" "awk '{printf \"%.0f\", \$1*100}' /proc/loadavg" 2>/dev/null)
        # 判斷主機是否異常
        if [ "$disk" -gt "$DISK_LIMIT" ] || [ "$mem" -gt "$MEM_LIMIT" ] || [ "$load100" -gt "$LOAD_LIMIT" ]; then
              status="WARNING"
              warning_count=$((warning_count + 1))
        else
              status="OK"
              ok_count=$((ok_count + 1))
        fi

        # 寫入多機監控紀錄
        echo "$timestamp host=$host status=$status disk=$disk% mem=$mem% load100=$load100" >> "$LOG_FILE"
        echo "$timestamp,$host,$status,$disk,$mem,$load100" >> "$CSV_FILE"
        # 輸出主機監控結果
        printf "%-27s %-15s %-10s %-10s %-10s\n" "$host" "$status" "${disk}%" "${mem}%" "$load100"
    else

    status="UNREACHABLE"
    unreachable_count=$((unreachable_count + 1))

    # 記錄無法連線的主機
    echo "$timestamp host=$host status=$status" >> "$LOG_FILE"
    echo "$timestamp,$host,$status,," >> "$CSV_FILE"
    
    # 無法連線時，磁碟與記憶體顯示 -
    printf "%-27s %-15s %-10s %-10s %-10s\n" "$host" "$status" "-" "-" "-"

    fi

done < "$HOSTS_FILE"

echo "-------------------------------------------------------------------------"
echo "監控統計"
echo "-------------------------------------------------------------------------"
printf "總主機數： %s\n" "$total"
printf "正常：     %s\n" "$ok_count"
printf "警告：     %s\n" "$warning_count"
printf "無法連線： %s\n" "$unreachable_count"
echo "========================================================================="

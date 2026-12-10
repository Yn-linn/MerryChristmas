
// =========================
// 監控資料驗證
// =========================

function validateMonitoringData(data) {

    // 1. 檢查資料是否存在
    if (!data || typeof data !== 'object') {
        return {
            valid: false,
            message: '資料格式錯誤'
        };
    }

    // 2. 檢查必要欄位
    if (!data.timestamp || !Array.isArray(data.computers)) {
        return {
            valid: false,
            message: '缺少必要欄位'
        };
    }

    // 3. 檢查電腦資料
    if (data.computers.length === 0) {
        return {
            valid: false,
            message: '沒有電腦監控資料'
        };
    }

    // 4. 逐台檢查
    for (let computer of data.computers) {

        if (!computer.name || typeof computer.name !== 'string') {
            return {
                valid: false,
                message: '電腦名稱錯誤'
            };
        }

        let values = ['cpu', 'memory', 'disk'];

        for (let key of values) {

            let value = computer[key];

            if (
                typeof value !== 'number' ||
                !Number.isFinite(value) ||
                value < 0 ||
                value > 100
            ) {
                return {
                    valid: false,
                    message: computer.name + ' 的 ' + key + ' 數值錯誤'
                };
            }
        }
    }

    // 5. 全部通過
    return {
        valid: true,
        message: '資料驗證成功'
    };
}

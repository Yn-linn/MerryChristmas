// 記錄上一次的異常狀態
let previousAbnormalItems = [];

// =========================
// 1. 磁碟使用率
// =========================

const diskData = {
    labels: ['電腦 A', '電腦 B', '電腦 C'],
    datasets: [{
        label: '磁碟使用率 (%)',
        data: [65, 80, 45],
        backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56']
    }]
};

const diskChart = new Chart(document.getElementById('diskChart'), {
    type: 'bar',
    data: {
    labels: diskData.labels,
    datasets: [{
        ...diskData.datasets[0],
        backgroundColor: diskData.datasets[0].data.map(value =>
            value >= 80 ? '#e74c3c' : '#36A2EB'
        )
    }]
},
    options: {
        responsive: true,
        plugins: {
    tooltip: {
        callbacks: {
            label: function(context) {
                return context.dataset.label + '：' +
                    context.parsed.y + '%';
            }
        }
    }
},
        
         scales: {
    y: {
        beginAtZero: true,
        max: 100,
        ticks: {
            callback: function(value) {
                return value + '%';
            }
        },
        title: {
            display: true,
            text: '使用率 (%)'
        }
    }
}
    }
});


// =========================
// 2. 記憶體使用率
// =========================

const memoryData = {
    labels: ['電腦 A', '電腦 B', '電腦 C'],
    datasets: [{
        label: '記憶體使用率 (%)',
        data: [70, 55, 90],
        backgroundColor: ['#9966FF', '#4BC0C0', '#FF9F40']
    }]
};

const memoryChart = new Chart(document.getElementById('memoryChart'), {
    type: 'bar',
    data: memoryData,
    options: {
    responsive: true,

    plugins: {
        tooltip: {
            callbacks: {
                label: function(context) {
                    return context.dataset.label + '：' +
                        context.parsed.y + '%';
                }
            }
        }
    },

    scales: {
    y: {
        beginAtZero: true,
        max: 100,
        ticks: {
            callback: function(value) {
                return value + '%';
            }
        },
        title: {
            display: true,
            text: '使用率 (%)'
        }
    }
}
    }
});


// =========================
// 3. CPU 使用率
// =========================

const cpuData = {
    labels: ['電腦 A', '電腦 B', '電腦 C'],
    datasets: [{
        label: 'CPU 使用率 (%)',
        data: [35, 65, 50],
        backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0']
    }]
};

const cpuChart = new Chart(document.getElementById('cpuChart'), {
    type: 'bar',
    data: cpuData,
    options: {
    responsive: true,

    plugins: {
        tooltip: {
            callbacks: {
                label: function(context) {
                    return context.dataset.label + '：' +
                        context.parsed.y + '%';
                }
            }
        }
    },

    scales: {
    y: {
        beginAtZero: true,
        max: 100,
        ticks: {
            callback: function(value) {
                return value + '%';
            }
        },
        title: {
            display: true,
            text: '使用率 (%)'
        }
    }
}
    }
});


// =========================
// 4. 不同電腦數據比較
// =========================

const compareData = {
    labels: ['電腦 A', '電腦 B', '電腦 C'],
    datasets: [
        {
            label: '磁碟使用率 (%)',
            data: [65, 80, 45],
            backgroundColor: '#36A2EB'
        },
        {
            label: '記憶體使用率 (%)',
            data: [70, 55, 90],
            backgroundColor: '#9966FF'
        },
        {
            label: 'CPU 使用率 (%)',
            data: [35, 65, 50],
            backgroundColor: '#FF6384'
        }
    ]
};

const compareChart = new Chart(document.getElementById('compareChart'), {
    type: 'bar',
    data: compareData,
    options: {
    responsive: true,

    plugins: {
        tooltip: {
            callbacks: {
                label: function(context) {
                    return context.dataset.label + '：' +
                        context.parsed.y + '%';
                }
            }
        }
    },

    scales: {
    y: {
        beginAtZero: true,
        max: 100,
        ticks: {
            callback: function(value) {
                return value + '%';
            }
        },
        title: {
            display: true,
            text: '使用率 (%)'
        }
    }
}
    }
});

// =========================
// 5. 系統狀態與更新時間
// =========================

// 更新目前時間
function updateSystemTime() {

    const now = new Date();

    document.getElementById('updateTime').textContent =
        now.toLocaleString('zh-TW');

}

// 顯示系統正常

// 判斷系統狀態

function updateSystemStatus() {

    const disk = diskChart.data.datasets[0].data;
    const memory = memoryChart.data.datasets[0].data;
    const cpu = cpuChart.data.datasets[0].data;

    const allData = [...disk, ...memory, ...cpu];

    const isAbnormal = allData.some(value => value >= 80);
    // 記錄每台電腦、每種資源的異常狀態
const currentAbnormalItems = [];

const resources = [
    { name: '磁碟', data: disk },
    { name: '記憶體', data: memory },
    { name: 'CPU', data: cpu }
];
// 找出目前最高使用率
let maxUsage = -1;
let maxLocation = '';

resources.forEach(resource => {

    resource.data.forEach((value, index) => {

        if (value > maxUsage) {
            maxUsage = value;

            maxLocation =
                '電腦 ' +
                ['A', 'B', 'C'][index] +
                '－' +
                resource.name;
        }

    });

});

// 更新最高使用率總覽
const maxUsageElement = document.getElementById('maxUsage');

maxUsageElement.textContent = maxUsage;

if (maxUsage >= 80) {
    maxUsageElement.style.color = 'red';
} else {
    maxUsageElement.style.color = 'green';
}
document.getElementById('maxLocation').textContent = maxLocation;
// 計算每台電腦的異常數量
const abnormalCounts = [0, 0, 0];

resources.forEach(resource => {
    resource.data.forEach((value, index) => {
        if (value >= 80) {
            abnormalCounts[index]++;
        }
    });
});

// 更新畫面上的異常統計
document.getElementById('computerA').textContent = abnormalCounts[0];
document.getElementById('computerB').textContent = abnormalCounts[1];
document.getElementById('computerC').textContent = abnormalCounts[2];

resources.forEach(resource => {
    resource.data.forEach((value, index) => {
        if (value >= 80) {
            currentAbnormalItems.push(
                resource.name + '-' + index
            );
        }
    });
});
    const status = document.getElementById('systemStatus');
    const alertList = document.getElementById('alertList');

    if (isAbnormal) {

    status.textContent = '異常';
    status.style.color = 'red';

    resources.forEach(resource => {

        resource.data.forEach((value, index) => {

            const itemKey = resource.name + '-' + index;

            if (
                value >= 80 &&
                !previousAbnormalItems.includes(itemKey)
            ) {

                const item = document.createElement('li');
                item.classList.add('alert-item');

                item.textContent =
                    new Date().toLocaleString('zh-TW') +
                    '：電腦 ' +
                    ['A', 'B', 'C'][index] +
                    ' 的 ' +
                    resource.name +
                    '使用率達到 ' +
                    value +
                    '%';

                if (
                    alertList.children.length === 1 &&
                    alertList.textContent.includes('目前沒有異常紀錄')
                ) {
                    alertList.innerHTML = '';
                }

                alertList.prepend(item);
                // 最多保留 20 筆異常紀錄
while (alertList.children.length > 20) {
    alertList.removeChild(alertList.lastElementChild);
}
            }

        });

    });

}
    else {

        status.textContent = '正常';
        status.style.color = 'green';

    }

    previousAbnormalItems = currentAbnormalItems;
}



// 執行更新
updateSystemTime();
updateSystemStatus();

// =========================
// 6. 模擬即時更新
// =========================

// 每 3 秒更新一次圖表

setInterval(function () {

    // 產生 0 到 100 的隨機數字
    function randomValue() {
        return Math.floor(Math.random() * 101);
    }

    // 建立監控資料
    const monitoringData = {
        timestamp: new Date().toLocaleString(),

        computers: [
            {
                name: '電腦 A',
                disk: randomValue(),
                memory: randomValue(),
                cpu: randomValue()
            },
            {
                name: '電腦 B',
                disk: randomValue(),
                memory: randomValue(),
                cpu: randomValue()
            },
            {
                name: '電腦 C',
                disk: randomValue(),
                memory: randomValue(),
                cpu: randomValue()
            }
        ]
    };

    // 執行資料驗證
    const validation = validateMonitoringData(monitoringData);

    // 驗證失敗就停止更新
    if (!validation.valid) {
        console.error(validation.message);
        return;
    }

    // 驗證成功，取得各項監控數值
    const computers = monitoringData.computers;

    const diskValues = computers.map(item => item.disk);
    const memoryValues = computers.map(item => item.memory);
    const cpuValues = computers.map(item => item.cpu);

    // 更新磁碟使用率
    diskChart.data.datasets[0].data = diskValues;

    diskChart.data.datasets[0].backgroundColor =
        diskValues.map(value =>
            value >= 80 ? '#e74c3c' : '#36A2EB'
        );

    // 更新記憶體使用率
    memoryChart.data.datasets[0].data = memoryValues;

    memoryChart.data.datasets[0].backgroundColor =
        memoryValues.map(value =>
            value >= 80 ? '#e74c3c' : '#9966FF'
        );

    // 更新 CPU 使用率
    cpuChart.data.datasets[0].data = cpuValues;

    cpuChart.data.datasets[0].backgroundColor =
        cpuValues.map(value =>
            value >= 80 ? '#e74c3c' : '#36A2EB'
        );

    // 更新比較圖表
    compareChart.data.datasets[0].data = [...diskValues];
    compareChart.data.datasets[1].data = [...memoryValues];
    compareChart.data.datasets[2].data = [...cpuValues];

    // 比較圖表顏色
    compareChart.data.datasets.forEach((dataset, datasetIndex) => {

        const colors = ['#36A2EB', '#9966FF', '#FF6384'];

        dataset.backgroundColor = dataset.data.map(value => {
            return value >= 80 ? 'red' : colors[datasetIndex];
        });

    });

    // 重新繪製圖表
    diskChart.update();
    memoryChart.update();
    cpuChart.update();
    compareChart.update();

    // 更新系統狀態
    updateSystemStatus();

    // 更新時間
    updateSystemTime();

}, 3000);

// =========================
// 7. 清除異常紀錄
// =========================

document.getElementById('clearAlerts').addEventListener('click', function () {

    const alertList = document.getElementById('alertList');

    // 清空所有紀錄
    alertList.innerHTML = '<li>目前沒有異常紀錄</li>';

    // 重設異常狀態，讓目前仍異常的項目重新記錄
    previousAbnormalItems = [];

});



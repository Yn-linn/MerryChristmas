
// 載入小圖示
if (window.lucide) {
    lucide.createIcons();
}

// 即時日期與時間
function updateTime() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("datetime").textContent =
        `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

updateTime();
setInterval(updateTime, 1000);


// 左側選單切換
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
    item.addEventListener("click", () => {

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        const target = item.dataset.target;

        document.getElementById(target).scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});


// 電腦設備切換
const deviceCards = document.querySelectorAll(".device-card");

let selectedPC = "PC02";

deviceCards.forEach(card => {
    card.addEventListener("click", () => {

        deviceCards.forEach(device => {
            device.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedPC = card.dataset.pc;

        document.getElementById("device-title").textContent =
            `${selectedPC} — Device Overview`;

        // 通知未來串接的儀表板目前選取的電腦
        document.dispatchEvent(
            new CustomEvent("deviceChanged", {
                detail: { pc: selectedPC }
            })
        );
    });
});


// =====================================
// 以下預留給 A 同學串接後端監控資料
// =====================================

// 1. 更新設備在線與離線狀態
// 2. 更新設備總數
// 3. 接收 Linux 監控資料
// 4. 更新選取電腦的監控數據
// 5. 串接 C 同學的四個儀表板

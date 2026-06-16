// === 1. 即時時鐘邏輯 ===
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('live-clock').textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock(); // 讓網頁一載入就立刻顯示，不用等一秒

// === 2. 倒數計時器邏輯 ===
let countdownInterval;
const timerInput = document.getElementById('timer-input');
const startBtn = document.getElementById('start-btn');
const timerDisplay = document.getElementById('timer-display');
const timerStatus = document.getElementById('timer-status');

startBtn.addEventListener('click', () => {
    clearInterval(countdownInterval); // 清除舊的計時器
    
    let seconds = parseInt(timerInput.value);
    
    if (isNaN(seconds) || seconds <= 0) {
        alert('請輸入大於 0 的有效秒數！');
        return;
    }

    // 切換顯示狀態
    timerDisplay.classList.remove('hidden');
    timerDisplay.textContent = seconds;
    timerStatus.textContent = '計時中...';

    countdownInterval = setInterval(() => {
        seconds--;
        timerDisplay.textContent = seconds;

        if (seconds <= 0) {
            clearInterval(countdownInterval);
            timerStatus.textContent = '⏱️ 時間到！';
            timerDisplay.classList.add('hidden');
            alert('時間到囉！');
        }
    }, 1000);
});
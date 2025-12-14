const time = document.querySelector('.watch-number');
const startButton = document.querySelector('.start');
const stopButton = document.querySelector('.stop');
const resetButton = document.querySelector('.reset');

let startTime;
let elapsedTime = 0;
let timerInterval;

function displayTime () {
    const currentTime = new Date(Date.now() - startTime + elapsedTime);
    const h = String(currentTime.getHours()-9);
    const m = String(currentTime.getMinutes());
    const s = String(currentTime.getSeconds());
    const ms = String(Math.floor((currentTime.getMilliseconds()) / 100));

    time.textContent = `${h}:${m}:${s}:${ms}`;
    timerInterval = setTimeout(displayTime, 100);
}

startButton.addEventListener('click', () => {
    startButton.disabled = true;
    stopButton.disabled = false;
    resetButton.disabled = true;
    startTime = Date.now();
    displayTime();
});

stopButton.addEventListener('click', () => {
    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = false;
    clearTimeout(timerInterval);
    elapsedTime += (Date.now() - startTime);
});

resetButton.addEventListener('click', () => {
    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = true;

    time.textContent = '0:0:0:0';
    elapsedTime = 0;
})
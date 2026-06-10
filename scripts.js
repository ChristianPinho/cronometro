const timer = document.querySelector(".timer");
const startButton = document.querySelector(".start-button");
const stopButton = document.querySelector(".stop-button");
const resetButton = document.querySelector(".reset-button");

let number = 0;
let cron;
let isRunning = false;

function start() {
    if (isRunning === true) {
        return;
    }

    isRunning = true;

    cron = setInterval(() => {
        number++;
        timer.innerHTML = number;
    }, 1000);
}

function stop() {
    clearInterval(cron);
    isRunning = false;
}

function reset() {
    clearInterval(cron);
    number = 0;
    timer.innerHTML = number;
    isRunning = false;
}

startButton.addEventListener("click", start);
stopButton.addEventListener("click", stop);
resetButton.addEventListener("click", reset);

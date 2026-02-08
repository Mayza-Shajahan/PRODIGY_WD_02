let timer;
let isRunning = false;
let seconds = 0;
let minutes = 0;
let hours = 0;

function updateDisplay() {
  const display = document.getElementById("display");

  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

  display.innerText = `${h}:${m}:${s}`;
}

function startStop() {
  if (!isRunning) {
    timer = setInterval(() => {
      seconds++;

      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }

      if (minutes === 60) {
        minutes = 0;
        hours++;
      }

      updateDisplay();
    }, 1000);

    isRunning = true;
  }
}

function lap() {
  if (!isRunning) return;

  const lapTime = document.getElementById("display").innerText;
  const lapList = document.getElementById("laps");

  const li = document.createElement("li");
  li.innerText = `Lap: ${lapTime}`;
  lapList.appendChild(li);
}

function reset() {
  clearInterval(timer);
  isRunning = false;
  seconds = 0;
  minutes = 0;
  hours = 0;

  document.getElementById("laps").innerHTML = "";
  updateDisplay();
}

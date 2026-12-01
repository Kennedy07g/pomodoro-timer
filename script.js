// total = length of the current mode in seconds, left = seconds remaining
let total = 25 * 60;
let left = total;
let timer = null;

const timeEl = document.getElementById('time');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');
const modeButtons = document.querySelectorAll('.modes button');

// Turn seconds into MM:SS and show it on the page and in the tab title
function show() {
  const m = String(Math.floor(left / 60)).padStart(2, '0');
  const sec = String(left % 60).padStart(2, '0');
  const formatted = `${m}:${sec}`;
  timeEl.textContent = formatted;
  document.title = `${formatted} · Pomodoro`;
}

// Stop the ticking and reset the button label
function stop() {
  clearInterval(timer);
  timer = null;
  startBtn.textContent = 'Start';
}

// Start / Pause button
startBtn.addEventListener('click', () => {
  if (timer) {
    stop();
    return;
  }

  if (left <= 0) {
    left = total;
    show();
  }

  startBtn.textContent = 'Pause';
  timer = setInterval(() => {
    left--;
    if (left <= 0) {
      left = 0;
      show();
      stop();
      alert('Time is up!');
      return;
    }
    show();
  }, 1000);
});

// Reset button
resetBtn.addEventListener('click', () => {
  stop();
  left = total;
  show();
});

// Mode buttons (Focus / Short / Long)
modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const activeBtn = document.querySelector('.modes .active');
    if (activeBtn) {
      activeBtn.classList.remove('active');
    }
    btn.classList.add('active');
    stop();
    total = left = Number(btn.dataset.min) * 60;
    show();
  });
});

import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const input = document.querySelector('#datetime-picker');
const btnStart = document.querySelector('[data-start]');

const dayEl = document.querySelector('[data-days]');
const hoursEl = document.querySelector('[data-hours]');
const minutesEl = document.querySelector('[data-minutes]');
const secondsEl = document.querySelector('[data-seconds]');

btnStart.disabled = true;

let timerId = null;
let userSelectedDateMs = null;

const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    const picked = selectedDates?.[0];
    const now = Date.now();

    if (!picked || picked.getTime() <= now) {
      userSelectedDateMs = null;
      btnStart.disabled = true;
      iziToast.error({
        title: 'Invalid date',
        message: 'Please choose a date in the future',
        position: 'topRight',
        timeout: 2500,
      });
      return;
    }

    userSelectedDateMs = picked.getTime();
    btnStart.disabled = false;
    console.log('Обрана дата (ms):', userSelectedDateMs);
  },
};

function formatTime(value) {
  return String(value).padStart(2, '0');
}

updateTimerDisplay({ days: 0, hours: 0, minutes: 0, seconds: 0 });

btnStart.addEventListener('click', onStart);

function onStart() {
  if (!userSelectedDateMs) return;
  if (timerId) return;

  btnStart.disabled = true;
  input.disabled = true;

  tick();
  timerId = setInterval(tick, 1000);
}

function tick() {
  const now = Date.now();
  const delta = userSelectedDateMs - now;

  if (delta <= 0) {
    clearInterval(timerId);
    timerId = null;
    updateTimerDisplay({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    iziToast.success({
      title: 'Done',
      message: 'Countdown finished',
      position: 'topRight',
    });

    input.disabled = false;
    return;
  }

  const t = convertMs(delta);
  updateTimerDisplay(t);
}

function updateTimerDisplay({ days, hours, minutes, seconds }) {
  dayEl.textContent = formatTime(days);
  hoursEl.textContent = formatTime(hours);
  minutesEl.textContent = formatTime(minutes);
  secondsEl.textContent = formatTime(seconds);
}

flatpickr(input, options);

function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

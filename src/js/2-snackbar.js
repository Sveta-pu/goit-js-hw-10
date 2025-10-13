import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const formEl = document.querySelector('.form');
const submitBtn = formEl.querySelector('button[type="submit"]');

formEl.addEventListener('submit', event => {
  event.preventDefault();

  const ms = Number(formEl.delay.value);
  const state = formEl.state.value;

  if (!Number.isFinite(ms) || ms <= 0) {
    iziToast.error({
      title: 'Error',
      message: 'Please enter a positive delay in milliseconds.',
      position: 'topRight',
    });
    return;
  }

  submitBtn.disabled = true;

  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(ms);
      } else {
        reject(ms);
      }
    }, ms);
  });

  promise
    .then(d => {
      iziToast.success({
        title: 'Success',
        message: `✅Fulfilled promise in ${d}ms`,
        position: 'topRight',
      });
    })
    .catch(d => {
      iziToast.error({
        title: 'Error',
        message: `❌ Rejected promise in ${d}ms`,
        position: 'topRight',
      });
    })
    .finally(() => {
      submitBtn.disabled = false;
    });
});

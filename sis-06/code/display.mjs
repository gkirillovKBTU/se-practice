import { checkOrder } from './check-order.mjs';

const form = document.querySelector('#order');
const stock = document.querySelector('#stock');
const quantity = document.querySelector('#quantity');
const status = document.querySelector('#status');
const remaining = document.querySelector('#remaining');

function showResult() {
  const result = checkOrder(() => stock.value, () => quantity.value);
  status.textContent = result.status;
  remaining.textContent = result.remaining ?? '';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  showResult();
});

showResult();

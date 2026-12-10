'use strict';

// The example is entirely local and keeps no state after the page is closed.
document.querySelectorAll('[data-payment-demo]').forEach((demo) => {
  const button = demo.querySelector('button');
  const paid = demo.querySelector('[data-paid]');
  const remaining = demo.querySelector('[data-remaining]');
  const status = demo.querySelector('[data-status]');
  let settled = false;
  button.addEventListener('click', () => {
    settled = !settled;
    paid.textContent = settled ? demo.dataset.paidFull : demo.dataset.paidPartial;
    remaining.textContent = settled ? demo.dataset.zero : demo.dataset.balance;
    status.textContent = settled ? demo.dataset.settled : demo.dataset.partial;
    button.textContent = settled ? demo.dataset.reset : demo.dataset.complete;
    button.setAttribute('aria-pressed', String(settled));
    demo.classList.toggle('is-settled', settled);
  });
});

document.querySelectorAll('[data-current-year]').forEach((node) => {
  node.textContent = '2026';
});

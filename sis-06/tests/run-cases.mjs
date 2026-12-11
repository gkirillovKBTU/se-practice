import assert from 'node:assert/strict';

const elements = Object.fromEntries(['order', 'stock', 'quantity', 'status', 'remaining']
  .map((id) => [id, { value: '', textContent: '' }]));
let submit;
elements.order.addEventListener = (type, handler) => { submit = handler; };
globalThis.document = { querySelector: (key) => elements[key.slice(1)] };
await import('../code/display.mjs');

const cases = [
  ['T1', '12', '5', 'Order can be fulfilled', '7'],
  ['T2', '0', '1', 'Insufficient stock', ''],
  ['T3', '10000', '10000', 'Order can be fulfilled', '0'],
  ['T4', '10001', '1', 'Invalid inventory data', ''],
  ['T5', '4', '0', 'Invalid requested quantity', ''],
  ['T6', 'text', '2.5', 'Invalid inventory data', ''],
  ['T7', '8', '3', 'Order can be fulfilled', '5', 2],
  ['T8', null, '1', 'Invalid input', ''],
  ['T9', '4', '10001', 'Invalid requested quantity', ''],
  ['T10', '-1', '1', 'Invalid inventory data', ''],
  ['Precision regression', '5', '1.00000000000000000001', 'Invalid requested quantity', ''],
  ['Hostile text', '<script>alert(1)</script>', '1', 'Invalid inventory data', ''],
  ['Long input', '9'.repeat(20000), '1', 'Invalid inventory data', ''],
  ['Blank quantity', '4', ' ', 'Invalid requested quantity', ''],
];
for (const [id, stock, qty, status, remaining, repeats = 1] of cases) {
  Object.defineProperty(elements.stock, 'value', {
    configurable: true,
    get() {
      if (stock === null) throw new Error('input reader unavailable');
      return stock;
    },
  });
  elements.quantity.value = qty;
  for (let attempt = 1; attempt <= repeats; attempt++) {
    submit({ preventDefault() {} });
    const actual = [elements.status.textContent, String(elements.remaining.textContent)];
    const pass = actual[0] === status && actual[1] === remaining;
    console.log(`${id}${repeats > 1 ? ' run ' + attempt : ''}: ${pass ? 'PASS' : 'FAIL'} ${JSON.stringify(actual)}`);
    if (!pass) process.exitCode = 1;
  }
}
assert.equal(typeof submit, 'function');

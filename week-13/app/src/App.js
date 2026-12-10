import { availabilityReason, canBook, parseTime } from './booking.js';

import { explainAvailability, mockAdapter } from './explain.js';

const form = document.querySelector('form');
const startField = document.querySelector('#start');
const endField = document.querySelector('#end');
const blockedField = document.querySelector('#blocked');
const status = document.querySelector('#status');

const explainButton = document.querySelector('#explain');
const explanation = document.querySelector('#explanation');
const simulateFailure = document.querySelector('#fail');
const roomLabel = document.querySelector('#room').textContent;
let decision;
let revision = 0;

function resetExplanation() {
  revision += 1;
  explanation.textContent = '';
  explainButton.disabled = !decision;
}

form.addEventListener('input', () => {
  decision = undefined;
  status.textContent = 'Check a time to see its availability.';
  resetExplanation();
});
simulateFailure.addEventListener('change', resetExplanation);

form.addEventListener('submit', event => {
  event.preventDefault();
  const request = {
    start: parseTime(startField.value),
    end: parseTime(endField.value),
    now: 540,
    blocked: blockedField.checked,
    bookings: [{ start: 600, end: 660 }, { start: 840, end: 900 }]
  };
  decision = {
    roomLabel,
    start: startField.value,
    end: endField.value,
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request)
  };
  status.textContent = decision.isAvailable ? 'Available' : 'Unavailable';
  resetExplanation();
});

async function failingAdapter() {
  throw new Error('Simulated adapter failure');
}

explainButton.addEventListener('click', async () => {
  if (!decision) return;
  const pendingRevision = revision;
  explainButton.disabled = true;
  explanation.textContent = 'Generating explanation…';
  try {
    const adapter = simulateFailure.checked ? failingAdapter : mockAdapter;
    const result = await explainAvailability(decision, adapter);
    if (pendingRevision !== revision) return;
    explanation.textContent = result.source === 'fallback'
      ? `Fallback · ${result.explanation}`
      : result.explanation;
  } catch (error) {
    if (pendingRevision === revision) explanation.textContent = error.message;
  } finally {
    if (pendingRevision === revision) explainButton.disabled = false;
  }
});

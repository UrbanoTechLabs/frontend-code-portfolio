import { createChecklist, selectionState, toggleAll } from './lib/checklist.js';
import { validateEnquiry } from './lib/validation.js';
import { createQueue } from './lib/queue.js';

const $ = id => document.getElementById(id);
const pause = () => new Promise(resolve => setTimeout(resolve, 600));
const status = (id, message, tone = '') => {
  $(id).textContent = message;
  $(id).dataset.tone = tone;
};
let failNext = false;
let draft = [
  { id: 'setup', label: 'Check site instructions', checked: true },
  { id: 'work', label: 'Record work completed', checked: false },
  { id: 'review', label: 'Leave a handover note', checked: false }
];
const checklist = createChecklist(draft, async () => {
  await pause();
  if (failNext) { failNext = false; throw new Error('Simulated save failure.'); }
});
for (const item of draft) {
  const label = document.createElement('label');
  label.className = 'task';
  const input = document.createElement('input');
  input.type = 'checkbox'; input.dataset.id = item.id;
  input.addEventListener('change', () => {
    draft = draft.map(task => task.id === item.id ? { ...task, checked: input.checked } : task);
    status('checklist-status', 'Unsaved selection. Choose Save selection.');
    renderChecklist();
  });
  label.append(input, document.createTextNode(item.label));
  $('tasks').append(label);
}
function renderChecklist() {
  for (const input of $('tasks').querySelectorAll('input')) {
    input.checked = draft.find(item => item.id === input.dataset.id).checked;
    input.disabled = checklist.saving;
  }
  const state = selectionState(draft);
  $('check-all').textContent = state === 'all' ? 'Uncheck all' : 'Check all';
  $('selection-progress').textContent = `${draft.filter(item => item.checked).length} of ${draft.length} selected${state === 'mixed' ? ' · partial selection' : ''}`;
  for (const id of ['check-all', 'save-checklist', 'fail-save']) $(id).disabled = checklist.saving;
  $('fail-save').setAttribute('aria-pressed', String(failNext));
  $('fail-save').textContent = `Fail next save: ${failNext ? 'on' : 'off'}`;
  $('save-checklist').textContent = checklist.saving ? 'Saving…' : 'Save selection';
}
$('check-all').addEventListener('click', () => {
  draft = toggleAll(draft);
  status('checklist-status', 'Unsaved selection. Choose Save selection.');
  renderChecklist();
});
$('fail-save').addEventListener('click', () => { failNext = !failNext; renderChecklist(); });
$('save-checklist').addEventListener('click', async () => {
  if (checklist.saving) return;
  const pending = checklist.save(draft);
  renderChecklist();
  status('checklist-status', 'Saving the whole selection…');
  try {
    await pending;
    status('checklist-status', 'Selection saved in this demo. Job status is unchanged.', 'success');
  } catch {
    status('checklist-status', 'Save failed. Your selection is still here; choose Save selection to retry. Previously saved work is unchanged.', 'error');
  } finally { renderChecklist(); }
});
renderChecklist();

const form = $('enquiry');
let submitting = false;
let formVersion = 0;
function clearFormFeedback() {
  formVersion += 1;
  $('form-errors').hidden = true;
  for (const field of ['name', 'email', 'brief']) {
    $(field).removeAttribute('aria-invalid');
    $(`${field}-error`).textContent = '';
  }
  status('form-status', 'Sample enquiry changed. Check it again when ready.');
}
form.addEventListener('input', clearFormFeedback);
$('sample-details').addEventListener('click', () => {
  $('name').value = 'Alex'; $('email').value = 'alex@example.test';
  $('brief').value = 'Please fix the navigation layout on small screens.';
  clearFormFeedback();
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submitting) return;
  const result = validateEnquiry(Object.fromEntries(new FormData(form)));
  for (const field of ['name', 'email', 'brief']) {
    $(field).setAttribute('aria-invalid', String(Boolean(result.errors[field])));
    $(`${field}-error`).textContent = result.errors[field] || '';
  }
  $('form-errors').hidden = result.valid;
  if (!result.valid) {
    $('form-errors').textContent = `Check ${Object.keys(result.errors).length} highlighted fields below.`;
    status('form-status', 'Nothing was sent. Correct the highlighted fields.', 'error');
    $(Object.keys(result.errors)[0]).focus();
    return;
  }
  submitting = true;
  const version = formVersion;
  $('submit-enquiry').disabled = true;
  $('submit-enquiry').textContent = 'Checking…';
  status('form-status', 'Checking fictional details locally…');
  try {
    await pause();
    if (version === formVersion) status('form-status', `Sample checked for ${result.values.name}. No enquiry was sent or stored.`, 'success');
  } finally {
    submitting = false;
    $('submit-enquiry').disabled = false;
    $('submit-enquiry').textContent = 'Check sample enquiry';
  }
});

let failSecond = true;
const queue = createQueue([
  { id: 'one', name: 'before-sample.jpg' },
  { id: 'two', name: 'after-sample.jpg' },
  { id: 'three', name: 'notes-sample.jpg' }
], async item => {
  await pause();
  if (item.id === 'two' && failSecond) { failSecond = false; throw new Error('Simulated failure.'); }
});
function renderQueue(records = queue.snapshot()) {
  $('queue-list').replaceChildren();
  for (const item of records) {
    const row = document.createElement('li');
    const state = document.createElement('span');
    state.textContent = item.status;
    row.append(document.createTextNode(item.name), state);
    $('queue-list').append(row);
  }
}
$('run-queue').addEventListener('click', async () => {
  if (queue.running) return;
  $('run-queue').disabled = true;
  $('run-queue').textContent = 'Saving…';
  status('queue-status', 'Saving samples one at a time…');
  try {
    const result = await queue.run(renderQueue);
    const failed = result.status === 'partial';
    status('queue-status', failed ? '2 of 3 saved. Retry saves only the failed sample.' : '3 of 3 saved. Previously confirmed samples were not repeated.', failed ? 'error' : 'success');
    $('run-queue').textContent = failed ? 'Retry failed sample' : 'All samples saved';
    $('run-queue').disabled = !failed;
  } catch {
    status('queue-status', 'Queue interrupted. Retry the remaining samples.', 'error');
    $('run-queue').textContent = 'Retry remaining samples';
    $('run-queue').disabled = false;
  }
});
renderQueue();

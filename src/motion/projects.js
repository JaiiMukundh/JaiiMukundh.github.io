// Each project opens directly onto a result or a small, labelled local example.
// The chapter is pinned, so the index behaves like tabs rather than a scroll rail.
export function initProjects() {
  const links = [...document.querySelectorAll('[data-atlas-select]')];
  const cases = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  const bar = document.querySelector('.project-index');
  if (!links.length || cases.length !== links.length) return;

  let active = -1;
  const back = document.querySelector('.project-back');
  const forward = document.querySelector('.project-forward');

  function show(index, focus = false) {
    if (index < 0 || index >= cases.length) return;
    active = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    cases.forEach((card, i) => {
      card.hidden = i !== index;
      card.classList.toggle('is-active', i === index);
    });
    // The project rail is a fixed 01 → 04 sequence: never persist a project
    // hash, so reloads and chapter changes always start from 01.
    if (back) back.disabled = index === 0;
    if (forward) forward.disabled = index === cases.length - 1;
    if (focus) cases[index].focus({ preventScroll: true });
  }

  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // Mouse clicks stay on the tab; keyboard activation moves to the card.
      show(index, event.detail === 0);
    });
  });

  function move(delta) {
    const next = active + delta;
    if (next < 0 || next >= cases.length) return;
    show(next, true);
  }

  for (const [button, delta] of [[back, -1], [forward, 1]]) {
    if (!button) continue;
    button.hidden = false;
    button.addEventListener('click', () => move(delta));
  }

  if (bar) {
    bar.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
      links[active]?.focus({ preventScroll: true });
    });
  }

  const inserts = [
    `<small>Sample report · choose a phrase</small><blockquote>“<button>Heavy fog</button> <button>delayed</button> the vessel’s arrival by <span style="white-space:nowrap"><button>six hours</button>.”</span></blockquote><output></output>`,
    `<small>Azure Kubernetes · test results</small><div class="choice"><button>Delete a pod</button><button>60 requests/s</button><button>Data drift</button></div><strong></strong><output></output>`,
    `<small>Booking example · one seat</small><strong>Seat 01</strong><button class="run">Send both requests ↗</button><output>Two requests waiting.</output>`,
    `<small>Sample invoice · check the claim</small><label>Invoice amount <b>₹18,000</b></label><label>Generated amount <b>₹<input type="number" aria-label="Generated amount in rupees" min="0" value="18600"></b></label><output></output><button class="run">Use invoice amount ↗</button>`
  ];

  const panels = cases.map((el, i) => {
    const text = document.createElement('div');
    text.className = 'case-copy';
    text.append(...el.children);
    const sample = document.createElement('div');
    sample.className = 'sample';
    sample.innerHTML = inserts[i];
    sample.querySelector('output').setAttribute('aria-live', 'polite');
    el.append(text, sample);
    return sample;
  });

  function choices(i, results, start = 0) {
    const panel = panels[i];
    const buttons = panel.querySelectorAll('button');
    buttons.forEach((button, j) => {
      button.onclick = () => {
        buttons.forEach((other, k) => other.setAttribute('aria-pressed', String(k === j)));
        const [value, detail] = results[j];
        if (value) panel.querySelector('strong').textContent = value;
        panel.querySelector('output').textContent = detail;
      };
    });
    buttons[start].click();
  }

  choices(0, [['', 'Cause  /  Heavy fog'], ['', 'Event  /  Shipment delay'], ['', 'Duration  /  6 hours']], 1);
  choices(1, [['~10 s', 'Kubernetes replaced the deleted pod. No requests dropped.'], ['2 → 6', 'The service scaled from two replicas to six with no errors.'], ['0.835', 'ROC-AUC after recovery, up from 0.671 under synthetic drift.']]);

  const booking = panels[2];
  const run = booking.querySelector('button');
  let booked = false;
  run.onclick = () => {
    booked = !booked;
    booking.querySelector('strong').textContent = booked ? 'Full' : 'Seat 01';
    booking.querySelector('output').textContent = booked ? 'A booked the seat. B found no seats left.' : 'Two requests waiting.';
    run.textContent = booked ? 'Reset example ↺' : 'Send both requests ↗';
  };

  const audit = panels[3];
  const amount = audit.querySelector('input');
  function verify() {
    const delta = amount.valueAsNumber - 18000;
    audit.querySelector('output').textContent = !Number.isFinite(delta) || !amount.validity.valid
      ? 'Enter a whole number of rupees.'
      : delta
        ? 'Rejected · ₹' + Math.abs(delta).toLocaleString('en-IN') + (delta > 0 ? ' over' : ' under') + ' the invoice amount.'
        : 'Amount verified against the invoice.';
  }
  amount.oninput = verify;
  verify();
  audit.querySelector('button').onclick = () => {
    amount.value = 18000;
    verify();
  };

  // Always open on project 01, even if an old #case-0x hash is still in the
  // address bar from a previous visit.
  show(0);
}

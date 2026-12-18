import {createBook} from './book.js';
import gsap from 'gsap';

const PIPELINE_NODES = [
  {
    id: 'chunk',
    label: '01 · Chunker',
    stat: '260 words / chunk (~338 tokens)',
    detail: 'Splits raw news documents into fixed-length chunks inside DistilBERT’s 512-token context window.',
  },
  {
    id: 'triage',
    label: '02 · DistilBERT Triage',
    stat: '8.17 ms/chunk · 94.74% F1 · 100% Recall',
    detail: 'Filters out non-disruption text early, returning a NoEvent payload and cutting mixed-stream T4 runtime by 36.9% (5× workload drop at 20% event density).',
  },
  {
    id: 'lora',
    label: '03 · Qwen2.5-1.5B + LoRA',
    stat: '18.46M trained params (1.2%) · 3.40 GB VRAM',
    detail: 'Adapts the 1.54B model to supply-chain disruption schemas, then merges adapter weights back into the base model for zero runtime overhead.',
  },
  {
    id: 'fsm',
    label: '04 · Outlines FSM Decoding',
    stat: '100% Draft-07 Schema Validity',
    detail: 'Compiles the oneOf discriminator JSON Schema into a finite-state token mask, eliminating malformed JSON and invalid enum values.',
  },
  {
    id: 'ground',
    label: '05 · Grounding & Self-Correction',
    stat: '26.92% Pass-2 trigger rate (down 60%)',
    detail: 'Verifies free-text arguments against source chunk tokens, validates ISO-8601 dates, and asks the model to retry only the fields without supporting text.',
  },
];

const CHAPTER_LABELS = [
  '01 · Abstract & Intro',
  '02 · Pipeline Fig. 1',
  '03 · Layered Arch & Data',
  '04 · FSM & CPU Profiling',
  '05 · Table III Results',
  '06 · Ablations & Classes',
  '07 · Sensitivity & Refs',
];

const NODE_PAGES = { chunk: 2, triage: 2, lora: 3, fsm: 4, ground: 3 };
const TAB_PAGES = { arch: 2, table: 5, classes: 6 };
const PAGE_TABS = { 1: 'arch', 2: 'arch', 3: 'arch', 4: 'arch', 5: 'table', 6: 'classes', 7: 'classes' };

export function initResearch() {
  compareScores();
  const stage = document.getElementById('paper-stage');
  if (!stage) return;
  const image = document.getElementById('publication-page');
  const sheet = stage.querySelector('.publication-sheet');
  const prev = document.getElementById('publication-prev');
  const next = document.getElementById('publication-next');
  const count = document.getElementById('publication-count');
  const controls = stage.querySelector('.publication-controls');
  const chapters = document.getElementById('paper-chapters');
  const zoom = document.getElementById('paper-zoom-btn');
  const dialog = document.getElementById('paper-dialog');
  const dialogImg = document.getElementById('paper-dialog-img');
  const caption = document.getElementById('paper-dialog-caption');
  const close = document.getElementById('paper-dialog-close');
  if (!image || !sheet || !chapters) return;

  const publication = document.getElementById('publication');
  const inspect = document.getElementById('inspect-results');
  const back = document.getElementById('back-cover');
  const lab = document.getElementById('paper-lab');
  function setView(detailed) {
    if(book.opened) book.setOpen(false,page);
    publication.classList.toggle('show-methods', detailed);
    inspect.setAttribute('aria-expanded', String(detailed));
    lab.hidden = !detailed;
    if (!detailed) showPage(1);
    (detailed ? back : inspect).focus({preventScroll:true});
    if (!publication.closest('.chapter-deck')) {
      publication.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  lab.hidden = true;
  inspect.addEventListener('click', () => setView(true));
  back.addEventListener('click', () => setView(false));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let page = 1;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const url = (n) => 'paper-pages/page-' + n + '.webp';
  const heading = el('div', 'folio-heading');
  const headingLabel = el('span', 'folio-label', 'Research paper');
  const headingPage = el('span', 'folio-current');
  heading.append(headingLabel, headingPage);
  stage.classList.add('folio-reader');
  stage.prepend(heading);
  sheet.after(chapters);
  const deck = el('div', 'folio-deck');
  sheet.append(deck);
  deck.append(image);
  // Coordinates measured on the 612 by 792 point pages of paper.pdf.
  // Page 5 presents the pipeline before the two smaller model baselines.
  const marker=el('span','source-marker');
  marker.setAttribute('aria-hidden','true');
  deck.append(marker);
  const rowY={5:[101,113,119,147,158,136],6:[459,467,475,483,491]};
  const selection={5:5,6:0};
  function pointAtSource(){
    marker.hidden=!rowY[page];
    if(marker.hidden)return;
    const y=rowY[page][selection[page]];
    marker.style.top=((y-1)/792*100)+'%';
    marker.style.height=((page===5 && [101,119].includes(y)?12:8)/792*100)+'%';
  }
  sheet.setAttribute('role', 'button');
  sheet.setAttribute('tabindex', '0');
  sheet.setAttribute('aria-label', 'Open full-screen research paper reader');
  chapters.setAttribute('aria-label', 'Jump to research page');
  const chapterButtons = Array.from(chapters.querySelectorAll('button'));
  chapterButtons.forEach((button, i) => {
    button.title = CHAPTER_LABELS[i];
    button.setAttribute('aria-label', 'Go to ' + CHAPTER_LABELS[i]);
  });
  const dialogHead = dialog?.querySelector('.paper-dialog-head');
  const dialogTools = el('div', 'folio-dialog-tools');
  const dialogPrev = el('button', '', '←');
  const dialogNext = el('button', '', '→');
  const magnify = el('button', '', 'Magnify +');
  const dialogPdf = el('a', 'folio-dialog-pdf', 'PDF ↗');
  dialogPdf.href = 'paper.pdf';
  dialogPdf.target = '_blank';
  dialogPdf.rel = 'noopener noreferrer';
  [dialogPrev, dialogNext, magnify].forEach((button) => { button.type = 'button'; });
  dialogPrev.setAttribute('aria-label', 'Previous paper page');
  dialogNext.setAttribute('aria-label', 'Next paper page');
  magnify.setAttribute('aria-pressed', 'false');
  dialogTools.append(dialogPrev, dialogNext, magnify, dialogPdf);
  if (dialogHead && close) dialogHead.insertBefore(dialogTools, close);

  const tabs = Array.from(document.querySelectorAll('[data-paper-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-paper-panel]'));
  function selectTab(name) {
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.paperTab === name)));
    panels.forEach((panel) => { panel.hidden = panel.dataset.paperPanel !== name; });
  }

  const book=createBook({publication,stage,sheet,controls,url,select:showPage,zoom:openReader});
  function toggleBook() {
    book.setOpen(!book.opened,page);
    render();
  }
  book.toggle.addEventListener('click',toggleBook);
  function advance(direction){
    showPage(book.opened ? book.first+2*direction : page+direction);
  }
  function render() {
    book.display(page);
    image.src = url(page);
    image.alt = 'Research paper, page ' + page + ' of 7: ' + CHAPTER_LABELS[page - 1];
    headingPage.textContent = CHAPTER_LABELS[page - 1].replace(/^\d+ · /, '');
    if (count) count.textContent = 'Page ' + page + ' / 7';
    if(book.opened)headingPage.textContent=book.first===7?'Page 7':'Pages '+book.first+'–'+(book.first+1);
    if (prev) prev.disabled = book.opened ? book.first===1 : page===1;
    if (next) next.disabled = page === 7;
    if (dialogImg) {
      dialogImg.parentElement.scrollTo(0,0);
      dialogImg.src = url(page);
      dialogImg.alt = image.alt;
    }
    if (caption) caption.textContent = 'Page ' + page + ' of 7 · ' + CHAPTER_LABELS[page - 1];
    dialogPrev.disabled = page === 1;
    dialogNext.disabled = page === 7;
    chapterButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(book.opened ? [book.first,book.first+1].includes(i+1) : i+1===page)));
    sheet.setAttribute('aria-label', 'Open book at page ' + page);
    selectTab(PAGE_TABS[page]);
    pointAtSource();
  }

  function showPage(target) {
    if (target < 1 || target > 7 || target === page) return;
    page = target;
    render();
    [page - 1, page + 1].filter((n) => n >= 1 && n <= 7).forEach((n) => {
      const preload = new Image();
      preload.src = url(n);
    });
  }

  function setMagnified(enlarged) {
    magnify.setAttribute('aria-pressed', String(enlarged));
    magnify.textContent = enlarged ? 'Fit page' : 'Magnify +';
    dialog?.classList.toggle('is-magnified', enlarged);
  }

  function openReader() {
    if (!dialog?.showModal) {
      window.open(url(page), '_blank', 'noopener');
      return;
    }
    if (dialog.open) return;
    // On narrow screens fit-to-width makes the paper tiny, so open zoomed to column width.
    setMagnified(window.matchMedia('(max-width: 640px)').matches);
    dialog.showModal();
    const body = dialog.querySelector('.paper-dialog-body');
    if (body) {
      body.scrollTo(0, 0);
      // Start with the left paper column framed instead of clipping its margin.
      if (dialog.classList.contains('is-magnified')) body.scrollLeft = Math.round(body.scrollWidth * 0.065);
    }
  }

  if (controls) controls.hidden = false;
  prev?.addEventListener('click', () => advance(-1));
  next?.addEventListener('click', () => advance(1));
  chapterButtons.forEach((button, i) => button.addEventListener('click', () => showPage(i + 1)));
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  sheet.addEventListener('click', toggleBook);
  publication.addEventListener('keydown',event=>{
    if(event.key==='Escape' && book.opened && !dialog.open){
      toggleBook();
      sheet.focus({preventScroll:true});
    }
  });
  sheet.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleBook();
    }
  });

  zoom?.addEventListener('click', openReader);
  dialogPrev.addEventListener('click', () => showPage(page - 1));
  dialogNext.addEventListener('click', () => showPage(page + 1));
  magnify.addEventListener('click', () => {
    setMagnified(magnify.getAttribute('aria-pressed') !== 'true');
    const body = dialog?.querySelector('.paper-dialog-body');
    if (body) body.scrollTo(0, 0);
  });
  dialog?.addEventListener('close', () => {
    setMagnified(false);
  });
  dialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPage(page + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  close?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

  tabs.forEach((tab) => tab.addEventListener('click', () => {
    const name = tab.dataset.paperTab;
    showPage(TAB_PAGES[name]);
    selectTab(name);
  }));

  const nodes = Array.from(document.querySelectorAll('[data-pipe-node]'));
  const stat = document.getElementById('pipe-node-stat');
  const detail = document.getElementById('pipe-node-detail');
  nodes.forEach((button) => button.addEventListener('click', () => {
    const info = PIPELINE_NODES.find((node) => node.id === button.dataset.pipeNode);
    if (!info) return;
    nodes.forEach((node) => node.setAttribute('aria-pressed', String(node === button)));
    if (stat) stat.textContent = info.stat;
    if (detail) {
      detail.textContent = info.detail;
      if (!reduced.matches) gsap.fromTo(detail, { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.28 });
    }
    showPage(NODE_PAGES[info.id]);
  }));

  // Let readers inspect each benchmark row and its measured values.
  document.querySelectorAll('[data-paper-panel="table"], [data-paper-panel="classes"]').forEach((panel) => {
    const rows = Array.from(panel.querySelectorAll('tbody tr'));
    if (!rows.length) return;
    const sourcePage=TAB_PAGES[panel.dataset.paperPanel];
    const inspector = el('div', 'result-inspector');
    const resultTitle = el('strong', 'result-title');
    const metrics = el('div', 'result-metrics');
    const crop=el('div','source-crop');
    const facsimile=el('img','');
    facsimile.alt='';facsimile.loading='lazy';
    facsimile.src=url(sourcePage);
    crop.append(facsimile);
    inspector.append(resultTitle, metrics,el('p','source-caption','Original table · page '+sourcePage),crop);
    panel.append(inspector);
    const headers = Array.from(panel.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    function selectRow(index) {
      selection[sourcePage]=index;
      const y=rowY[sourcePage][index];
      facsimile.style.top=(50-(y+3)*100/48)+'%';
      pointAtSource();
      rows.forEach((row, i) => {
        row.classList.toggle('is-inspected', i === index);
        row.querySelector('button')?.setAttribute('aria-pressed', String(i === index));
      });
      const cells = Array.from(rows[index].children).map((cell) => cell.textContent.trim());
      resultTitle.textContent = cells[0];
      metrics.replaceChildren();
      cells.slice(1).forEach((value, i) => {
        const item = el('div', 'result-metric');
        const label = el('span', 'result-metric-label', headers[i + 1] + ' · ' + value);
        const track = el('span', 'result-track');
        const fill = el('span', 'result-fill');
        fill.style.width = Math.min(100, parseFloat(value) || 0) + '%';
        track.append(fill);
        item.append(label, track);
        metrics.append(item);
      });
    }
    rows.forEach((row, i) => {
      const cell = row.firstElementChild;
      const button = el('button', 'result-select', cell.textContent.trim());
      button.type = 'button';
      cell.replaceChildren(button);
      button.addEventListener('click', () => {showPage(sourcePage);selectRow(i);});
    });
    const highlight = rows.findIndex((row) => row.classList.contains('row-highlight'));
    selectRow(highlight < 0 ? 0 : highlight);
  });
  render();
}

function compareScores(){
  const heading=document.querySelector('#publication .research-facts');
  const rows=document.querySelectorAll('[data-paper-panel="table"] tbody tr');
  if(!heading||rows.length<2)return;
  const figure=document.createElement('figure');
  figure.className='f1-comparison';
  figure.innerHTML=`<svg viewBox="-120 -120 240 240" aria-hidden="true">
    <circle r="114" pathLength="100" stroke-dasharray=".18 .82" stroke-width="5"/>
    <circle r="99"/><circle r="82"/>
    <circle r="99" pathLength="100" class="score-line"/><circle r="82" pathLength="100" class="score-line base"/>
  </svg>
  <figcaption><span>Qwen2.5-1.5B</span>
    <output aria-live="polite"></output><small></small></figcaption>
  <div role="group" aria-label="Compare F1 scores">${['Overall F1','Top F1','Arg F1'].map(s=>'<button type="button">'+s+'</button>').join('')}</div>`;
  heading.append(figure);
  const buttons=figure.querySelectorAll('button');
  function set(index){
    const scores=[rows[rows.length-1],rows[0]].map(r=>r.cells[index+1].textContent);
    figure.querySelector('output').textContent=scores[0];
    figure.querySelector('small').textContent='Zero-shot '+scores[1];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    figure.querySelectorAll('.score-line').forEach((c,i)=>c.style.setProperty('--gap',100-parseFloat(scores[i])));
  }
  buttons.forEach((b,i)=>b.onclick=()=>set(i));
  set(0);
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){figure.classList.add('drawn');observer.disconnect()}
  });
  observer.observe(figure);
}

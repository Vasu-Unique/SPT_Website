// ---- Edit these to update the site ----
const WHATSAPP = '919976724269';
// name, details, price in rupees (null = ask), minimum order, unit
const PRODUCTS = {
  'Interlining and fabric': [
    ['Polyester microdot interlining', 'Polyester', 19, 1000, 'metres'],
    ['Non-woven fusible interlining', 'Various sizes', 100, 1000, 'sets'],
    ['Tricot interlining, plain', '44–45 inch width', null, null, ''],
    ['Cotton paisley print fabric', 'Cotton', 130, 1000, 'metres'],
    ['Garment surplus', 'Casual', 200, 100, 'packets']
  ],
  'T-shirts and shirts': [
    ['Customisable cotton T-shirt', 'Unisex, for promotions', 95, 100, 'pieces'],
    ['Golf T-shirt', 'All colours', 140, 100, 'pieces'],
    ['Round neck T-shirt', '', 145, 100, 'pieces'],
    ['Knit polo shirt', 'Solid colour', 150, 100, 'pieces'],
    ['V-neck T-shirt', '', 165, 100, 'pieces'],
    ['Long sleeve polo shirt', 'Plain, formal', 200, 100, 'pieces'],
    ['Cotton polo T-shirt', 'Casual and sports wear', 230, 100, 'pieces'],
    ['Multicolour pique T-shirt', '', 245, 100, 'pieces'],
    ['Striped cotton T-shirt', 'Unisex, regular fit, S–XL', 245, 100, 'pieces'],
    ['Printed cotton shirt with zip', 'Unisex', 599, 100, 'pieces']
  ],
  'Baby and kids': [
    ['Baby vest', 'Unisex, all colours', 85, 100, 'pieces'],
    ['Baby briefs', 'All colours', 90, 100, 'pieces'],
    ['Baby rompers and onesies', 'All colours', '92–135', 100, 'pieces'],
    ['Kids round neck T-shirt', 'Custom', 110, 100, 'pieces'],
    ['Girls frock', 'Custom, printed', 140, 100, 'pieces'],
    ['Infant cotton dress', 'Cotton', 150, 100, 'pieces'],
    ['Baby wear set', 'Girls and boys, all colours', 350, 100, 'pieces']
  ],
  'Women': [
    ['Graphic T-shirt', 'Casual', 190, 100, 'pieces'],
    ['Ladies inskirt', 'Solid colour, elastic', 195, 100, 'pieces'],
    ['Long wool cardigan', 'V-neck, full sleeves', 235, 100, 'pieces'],
    ['Embroidered top', 'Embroidery', 245, 100, 'pieces'],
    ['Maternity clothing', 'Stretchable', 245, 100, 'pieces'],
    ['Tie-dye dress', '', 265, 100, 'pieces'],
    ['Women’s hoodie', 'All colours', 350, 100, 'pieces']
  ],
  'Sports and lounge': [
    ['Sports jersey', 'Unisex, solid colour', 140, 100, 'pieces'],
    ['Boxer shorts', 'Cotton, XS–XL, plain or printed', 180, 100, 'pieces'],
    ['Team sports uniform', 'Moisture-wicking polyester, youth and adult', 180, 100, 'pieces'],
    ['Cotton pyjama set', 'Unisex', 380, 100, 'sets'],
    ['Jogging suit', 'All colours', 460, 100, 'pieces']
  ]
};
// ---------------------------------------

const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const num = n => n.toLocaleString('en-IN');
const cart = new Map(); // product name -> {qty, unit}
const rows = [];
let current = 'All';

// Restart a one-off CSS animation
function replay(n, c) { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); }

function filter() {
  const q = $('find').value.trim().toLowerCase();
  let shown = 0;
  for (const g of document.querySelectorAll('.group')) {
    let n = 0;
    for (const r of rows.filter(r => r.group === g)) {
      const ok = (current === 'All' || current === g.dataset.c) && r.text.includes(q);
      r.li.hidden = !ok;
      if (ok) n++;
    }
    g.hidden = !n;
    shown += n;
  }
  $('none').hidden = shown > 0;
}

function toggle(name, moq, unit) {
  if (cart.has(name)) cart.delete(name);
  else cart.set(name, { qty: moq || '', unit });
  drawCart();
}

function drawCart() {
  for (const b of document.querySelectorAll('.add')) {
    const on = cart.has(b.dataset.n);
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? 'Added' : 'Add';
  }
  $('cart').replaceChildren(...[...cart].map(([name, item]) => {
    const qty = el('input', { type: 'number', min: 1, value: item.qty, ariaLabel: 'Quantity of ' + name });
    qty.oninput = () => { item.qty = qty.value; };
    const x = el('button', { type: 'button', textContent: '×', ariaLabel: 'Remove ' + name });
    x.onclick = () => { cart.delete(name); drawCart(); };
    return el('li', {}, el('b', { textContent: name }), qty, el('span', { textContent: item.unit }), x);
  }));
  $('picked').hidden = !cart.size;
  $('bar').textContent = `Review enquiry (${cart.size})`;
  showBar();
  if (cart.size) replay($('bar'), 'pop');
}

for (const [cat, items] of Object.entries(PRODUCTS)) {
  const ul = el('ul');
  const group = el('div', { className: 'group' }, el('h3', { textContent: cat }), ul);
  group.dataset.c = cat;
  for (const [name, spec, price, moq, unit] of items) {
    const min = moq ? `Minimum ${num(moq)} ${unit}` : 'Ask for minimum order';
    const add = el('button', { type: 'button', className: 'add', textContent: 'Add', ariaLabel: `Add ${name} to enquiry` });
    add.dataset.n = name;
    add.onclick = () => toggle(name, moq, unit);
    const li = el('li', {},
      el('div', {}, el('b', { textContent: name }), el('span', { textContent: [spec, min].filter(Boolean).join('. ') })),
      el('div', { className: 'price', textContent: price ? '₹' + price : 'Ask us' }), add);
    ul.append(li);
    rows.push({ li, group, text: `${name} ${spec} ${cat}`.toLowerCase() });
  }
  $('list').append(group);
}

function setCategory(c) {
  current = c;
  for (const o of $('chips').children) o.setAttribute('aria-pressed', o.textContent === c);
  filter();
}
for (const c of ['All', ...Object.keys(PRODUCTS)]) {
  const b = el('button', { type: 'button', textContent: c });
  b.onclick = () => setCategory(c);
  $('chips').append(b);
}
setCategory('All');
$('find').oninput = filter;
// Cards higher up the page open the price list on their category
for (const a of document.querySelectorAll('[data-cat]')) {
  a.addEventListener('click', () => { $('find').value = ''; setCategory(a.dataset.cat); });
}

// Shirt diagram
const PART = {
  collar: 'Interlining keeps the points crisp and the fold sharp. This is where collar strips are used.',
  placket: 'A light interlining helps stop the button line from puckering and supports the buttonholes.',
  cuffs: 'Interlining gives the cuff body, so it stays flat and holds up at the edge that wears first.'
};
const tabs = [...document.querySelectorAll('.tabs button')];
function showPart(b) {
  for (const o of tabs) o.setAttribute('aria-pressed', o === b);
  for (const p of document.querySelectorAll('.part')) p.classList.toggle('on', p.dataset.p === b.dataset.p);
  $('partHead').textContent = b.textContent;
  $('partText').textContent = PART[b.dataset.p];
  replay($('partHead'), 'swap');
  replay($('partText'), 'swap');
}
for (const b of tabs) b.onclick = () => showPart(b);
showPart(tabs[0]);

// Phone menu
const menu = open => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
$('menu').onclick = () => menu(!$('nav').classList.contains('open'));
$('nav').onclick = e => { if (e.target.closest('a')) menu(false); };

// The floating button hides once the enquiry section is on screen
let atForm = false;
function showBar() { $('bar').hidden = atForm || !cart.size; }
const seen = new IntersectionObserver(e => { atForm = e[0].isIntersecting; showBar(); });
seen.observe($('enquiry'));

// The text sent to WhatsApp
function message() {
  const lines = [...cart].map(([n, i]) => `- ${n}${i.qty ? `: ${i.qty} ${i.unit}`.trimEnd() : ''}`);
  const v = id => $(id).value.trim();
  return ['Hello Sri Palaniammal Tex, I would like a quote.',
    lines.length && 'Products:\n' + lines.join('\n'),
    v('note') && 'What I need: ' + v('note'),
    'Name: ' + v('name')].filter(Boolean).join('\n\n');
}
$('form').onsubmit = e => {
  e.preventDefault();
  if (!cart.size && !$('note').value.trim()) {
    $('err').textContent = 'Add a product or write what you need first.';
    $('note').focus();
    return;
  }
  $('err').textContent = '';
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
};

$('yr').textContent = new Date().getFullYear();
drawCart();

// Sections rise into place the first time they are scrolled to
const reveal = new IntersectionObserver(entries => {
  for (const e of entries) {
    // also reveal anything already scrolled past, e.g. after a menu jump
    if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
    e.target.classList.add('in');
    reveal.unobserve(e.target);
  }
}, { rootMargin: '0px 0px -8% 0px' });
for (const n of document.querySelectorAll('.split, .card, .bento > *, .about > div:last-child > *, .mid, .tabs, .trio > *, .cats li, .tools, .group, .desk, footer > *')) {
  const same = [...n.parentNode.children].filter(x => x.className === n.className || n.matches('.cats li, .card, .bento > *, .trio > *'));
  n.style.setProperty('--i', n.matches('.group') ? 0 : Math.min(same.indexOf(n), 5));
  n.classList.add('rv');
  reveal.observe(n);
}

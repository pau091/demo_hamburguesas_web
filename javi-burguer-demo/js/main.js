/* =========================================================
   Javi Burguer · Demo
   ========================================================= */

/* ---------- CONFIGURACIÓN: cambia estos valores ---------- */
const CONFIG = {
  // Número de WhatsApp con indicativo, sin "+" ni espacios.
  whatsapp: '573000000000', // número inventado para la demo
  // Link de tu página de ventas (barra amarilla de arriba y pie de página).
  salesUrl: '#',
};

/* ---------- Horarios (0 = domingo) en horas decimales ---------- */
const HOURS = {
  1: [12, 22], 2: [12, 22], 3: [12, 22], 4: [12, 22],
  5: [12, 23.5], 6: [12, 23.5], 0: [12, 21],
};
const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

/* ---------- Menú (fotos en assets/img, de Unsplash) ---------- */
const MENU = [
  { id: 'clasica', cat: 'hamburguesas', name: 'La Clásica de Javi', desc: 'Carne de res de 150 g al carbón, queso, lechuga, tomate, cebolla y salsa de la casa.', price: 18900, tag: 'La favorita' },
  { id: 'doble-fuego', cat: 'hamburguesas', name: 'Doble Fuego', desc: 'Doble carne, doble cheddar fundido, tocineta crocante y salsa picante.', price: 26900, tag: 'Picante' },
  { id: 'bbq', cat: 'hamburguesas', name: 'La BBQ Ranchera', desc: 'Doble carne al carbón, tocineta ahumada, queso y salsa BBQ de la casa.', price: 24900 },
  { id: 'crispy', cat: 'hamburguesas', name: 'Pollo Crispy', desc: 'Pechuga apanada y crocante, lechuga fresca, tomate y mayonesa de ajo.', price: 21900 },
  { id: 'veggie', cat: 'hamburguesas', name: 'La Veggie', desc: 'Medallón de lentejas, queso fundido, lechuga, cebolla morada y tomate.', price: 20900, tag: 'Nueva' },
  { id: 'combo-javi', cat: 'combos', name: 'Combo Javi', desc: 'La Clásica + papas a la francesa + bebida a elección.', price: 27900, tag: 'Más pedido' },
  { id: 'combo-pareja', cat: 'combos', name: 'Combo Pareja', desc: '2 hamburguesas de la casa + papas grandes + 2 bebidas para compartir.', price: 49900, tag: 'Para 2' },
  { id: 'papas', cat: 'acompanantes', name: 'Papas a la francesa', desc: 'Doradas y crocantes, con sal de ajo y perejil.', price: 7900 },
  { id: 'papas-queso', cat: 'acompanantes', name: 'Papas con queso y tocineta', desc: 'Bañadas en queso fundido, tocineta y cebollín.', price: 12900 },
  { id: 'aros', cat: 'acompanantes', name: 'Aros de cebolla', desc: 'Apanados y crocantes, con salsa de la casa para untar.', price: 8900 },
  { id: 'malteada', cat: 'bebidas', name: 'Malteada de galleta', desc: 'Vainilla con galletas de chocolate, crema batida y más galleta encima.', price: 12900 },
  { id: 'limonada', cat: 'bebidas', name: 'Limonada natural', desc: 'Recién exprimida, con hielo y rodajas de limón.', price: 7900 },
  { id: 'limonada-hierbabuena', cat: 'bebidas', name: 'Limonada de hierbabuena', desc: 'Refrescante, con hierbabuena fresca y limón.', price: 8900 },
  { id: 'brownie', cat: 'postres', name: 'Brownie con fudge', desc: 'Brownie tibio de chocolate bañado en salsa de chocolate caliente.', price: 9900 },
];

const money = (n) => '$' + n.toLocaleString('es-CO');
const imgSrc = (id) => `assets/img/${id}.jpg`;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   Pestañas
   ========================================================= */
const panels = [...document.querySelectorAll('.panel')];
const tabLinks = [...document.querySelectorAll('[data-tab]')];
const TAB_IDS = panels.map((p) => p.id);

function showTab(id, { focus = true } = {}) {
  if (!TAB_IDS.includes(id)) id = 'inicio';

  panels.forEach((p) => p.classList.toggle('is-active', p.id === id));
  document.body.dataset.tab = id;
  tabLinks.forEach((a) => {
    if (a.dataset.tab === id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  window.scrollTo(0, 0);
  const panel = document.getElementById(id);
  playLayer(panel);
  revealPanel(panel);
  if (id === 'nosotros') runCounters(panel);
  if (focus) panel.focus({ preventScroll: true });
}

window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

/* =========================================================
   Capas de hamburguesa: pan (Inicio), carne (Menú),
   kétchup (Nosotros) y mayonesa (Ubicación)
   ========================================================= */
const SEEDS = { pan: 5, carne: 51, ketchup: 23, mayonesa: 37 };

function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function makeLayer(className, html) {
  const el = document.createElement('div');
  el.className = `layer ${className}`;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = html;
  return el;
}

// Pan de arriba con ajonjolí y pan de abajo
function buildBun(panel, rand) {
  const seeds = [];
  const n = window.innerWidth < 640 ? 14 : 34;
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.2 + rand() * 0.6) / n) * 100;
    const y = 18 + rand() * 42;
    const r = Math.round(-40 + rand() * 80);
    seeds.push(`<i class="seed" style="--x:${x.toFixed(1)};--y:${y.toFixed(1)};--r:${r}"></i>`);
  }
  panel.prepend(makeLayer('bun bun--top', seeds.join('')));
  panel.append(makeLayer('bun bun--bottom', ''));
}

// Carne: cara con marcas de parrilla, costado tostado con bordes irregulares y jugo
function buildPatty(panel, rand) {
  const lumps = [];
  const n = window.innerWidth < 640 ? 22 : 60;
  for (let i = 0; i < n; i++) {
    const x = (i / n) * 100 - 1 + rand() * 0.8;
    const s = Math.round(16 + rand() * 22);
    lumps.push(`<i class="lump" style="--x:${x.toFixed(2)};--s:${s}"></i>`);
  }
  const juice = [];
  const j = window.innerWidth < 640 ? 3 : 7;
  for (let i = 0; i < j; i++) {
    const x = ((i + 0.3 + rand() * 0.4) / j) * 100;
    const w = Math.round(8 + rand() * 6);
    const h = Math.round(14 + rand() * 26);
    juice.push(`<i class="juice" style="--x:${x.toFixed(1)};--w:${w};--h:${h};--delay:${(rand() * 0.8).toFixed(2)}s"></i>`);
  }
  panel.prepend(makeLayer('patty', `
    <div class="patty__lumps"><div class="patty__side"></div>${lumps.join('')}${juice.join('')}</div>
    <div class="patty__face"></div>`));
}

// Salsas espesas: gotas anchas y lentas
function buildSauce(panel, rand, type) {
  const count = window.innerWidth < 640 ? 7 : window.innerWidth < 1024 ? 11 : 15;
  let goo = '<div class="sauce__band"></div>';
  let shine = '<div class="sauce__band-gloss"></div>';

  for (let i = 0; i < count; i++) {
    const w = Math.round(30 + rand() * 34);
    const x = ((i + 0.1 + rand() * 0.6) / count) * 100 - 1;
    const tall = rand();
    const h = Math.round(16 + tall * tall * 62);
    const delay = (0.15 + rand() * 0.6).toFixed(2);
    const dur = (1.3 + rand() * 1).toFixed(2);
    const vars = `--x:${x.toFixed(2)};--w:${w};--h:${h};--delay:${delay}s;--dur:${dur}s`;

    goo += `<div class="sauce__drip" style="${vars}"></div>`;
    if (h > 40 && rand() > 0.45) {
      const wait = (rand() * 5).toFixed(2);
      const fall = (3.5 + rand() * 2).toFixed(2);
      goo += `<div class="sauce__drop" style="${vars};--wait:${wait}s;--fall:${fall}s"></div>`;
    }
    shine += `<div class="sauce__gloss" style="${vars}"></div>`;
  }
  panel.prepend(makeLayer(`sauce sauce--${type}`, `<div class="sauce__goo">${goo}</div><div class="sauce__shine">${shine}</div>`));
}

function buildLayer(panel) {
  const type = panel.dataset.layer;
  if (!type) return;
  const rand = seeded(SEEDS[type] || 7);
  if (type === 'pan') buildBun(panel, rand);
  else if (type === 'carne') buildPatty(panel, rand);
  else buildSauce(panel, rand, type);
}

// Reinicia la animación de la capa cada vez que se abre la pestaña
function playLayer(panel) {
  panel.classList.remove('is-in');
  void panel.offsetWidth;
  panel.classList.add('is-in');
}

panels.forEach(buildLayer);

/* =========================================================
   Aparición escalonada de cada pestaña
   ========================================================= */
function revealPanel(panel) {
  const items = [...panel.querySelectorAll('.reveal')];
  items.forEach((el) => el.classList.remove('is-visible'));
  if (reduceMotion) { items.forEach((el) => el.classList.add('is-visible')); return; }
  items.forEach((el, i) => el.style.setProperty('--d', `${Math.min(i * 70, 560) + 250}ms`));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    items.forEach((el) => el.classList.add('is-visible'));
  }));
}

/* =========================================================
   Menú
   ========================================================= */
const grid = document.getElementById('menuGrid');

function renderMenu(filter = 'todo') {
  const items = filter === 'todo' ? MENU : MENU.filter((i) => i.cat === filter);
  grid.innerHTML = items.map((item, idx) => `
      <article class="dish" style="animation-delay:${idx * 60}ms">
        <div class="dish__art">
          ${item.tag ? `<span class="dish__tag">${item.tag}</span>` : ''}
          <img src="${imgSrc(item.id)}" alt="${item.name}" width="800" height="600" loading="lazy" decoding="async">
        </div>
        <div class="dish__body">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <div class="dish__foot">
            <span class="dish__price">${money(item.price)}</span>
            <button class="dish__add" data-add="${item.id}" aria-label="Agregar ${item.name} al pedido">+ Agregar</button>
          </div>
        </div>
      </article>`).join('');
}

document.querySelectorAll('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderMenu(btn.dataset.filter);
  });
});

renderMenu();

/* =========================================================
   Carrito y pedido por WhatsApp
   ========================================================= */
const cart = new Map();
const els = {
  fab: document.getElementById('cartFab'),
  count: document.getElementById('cartCount'),
  panel: document.getElementById('cart'),
  backdrop: document.getElementById('cartBackdrop'),
  close: document.getElementById('cartClose'),
  items: document.getElementById('cartItems'),
  empty: document.getElementById('cartEmpty'),
  total: document.getElementById('cartTotal'),
  send: document.getElementById('cartSend'),
};
const findItem = (id) => MENU.find((i) => i.id === id);

function cartTotal() {
  let total = 0;
  cart.forEach((qty, id) => { total += findItem(id).price * qty; });
  return total;
}

function renderCart() {
  let count = 0;
  els.items.innerHTML = [...cart.entries()].map(([id, qty]) => {
    const item = findItem(id);
    count += qty;
    return `
      <li class="cart__item">
        <img src="${imgSrc(id)}" alt="" width="56" height="56">
        <h3>${item.name}</h3>
        <div class="qty">
          <button data-dec="${id}" aria-label="Quitar uno de ${item.name}">−</button>
          <span>${qty}</span>
          <button data-inc="${id}" aria-label="Agregar uno de ${item.name}">+</button>
        </div>
        <small>${money(item.price * qty)}</small>
      </li>`;
  }).join('');
  els.count.textContent = count;
  els.fab.classList.toggle('has-items', count > 0);
  els.total.textContent = money(cartTotal());
  els.empty.hidden = count > 0;
  els.send.disabled = count === 0;
}

function changeQty(id, delta) {
  const qty = (cart.get(id) || 0) + delta;
  if (qty <= 0) cart.delete(id); else cart.set(id, qty);
  renderCart();
}

let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  els.backdrop.hidden = false;
  requestAnimationFrame(() => els.backdrop.classList.add('is-visible'));
  els.panel.classList.add('is-open');
  els.panel.setAttribute('aria-hidden', 'false');
  els.fab.setAttribute('aria-expanded', 'true');
  els.close.focus();
}
function closeCart() {
  els.backdrop.classList.remove('is-visible');
  els.panel.classList.remove('is-open');
  els.panel.setAttribute('aria-hidden', 'true');
  els.fab.setAttribute('aria-expanded', 'false');
  setTimeout(() => { els.backdrop.hidden = true; }, 300);
  if (lastFocus) lastFocus.focus();
}

grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const item = findItem(btn.dataset.add);
  changeQty(item.id, 1);
  btn.classList.remove('is-added');
  void btn.offsetWidth;
  btn.classList.add('is-added');
  els.fab.classList.remove('is-bump');
  void els.fab.offsetWidth;
  els.fab.classList.add('is-bump');
  toast(`${item.name} agregada al pedido`);
});

els.items.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  if (inc) changeQty(inc.dataset.inc, 1);
  if (dec) changeQty(dec.dataset.dec, -1);
});

els.fab.addEventListener('click', openCart);
els.close.addEventListener('click', closeCart);
els.backdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && els.panel.classList.contains('is-open')) closeCart();
});

function waLink(text) {
  const base = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(text)}`;
}

els.send.addEventListener('click', () => {
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const lines = [...cart.entries()].map(([id, qty]) => `• ${qty} x ${findItem(id).name} (${money(findItem(id).price * qty)})`);
  const text = `¡Hola Javi Burguer! Quiero hacer este pedido:\n\n${lines.join('\n')}\n\nTotal: ${money(cartTotal())}\nTipo de pedido: ${mode}`;
  window.open(waLink(text), '_blank', 'noopener');
});

document.querySelectorAll('[data-whatsapp]').forEach((a) => {
  a.href = waLink('¡Hola Javi Burguer! Quiero hacer un pedido.');
  a.target = '_blank';
  a.rel = 'noopener';
});

document.querySelectorAll('[data-sales-link]').forEach((a) => { a.href = CONFIG.salesUrl; });

/* ---------- Toast ---------- */
const toastEl = document.getElementById('toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2000);
}

/* =========================================================
   Horarios y estado abierto/cerrado
   ========================================================= */
function fmtHour(h) {
  const hh = Math.floor(h);
  const mm = String(Math.round((h - hh) * 60)).padStart(2, '0');
  if (hh === 12) return `12:${mm} m.`;
  return hh > 12 ? `${hh - 12}:${mm} p. m.` : `${hh}:${mm} a. m.`;
}

function renderHours() {
  const now = new Date();
  const today = now.getDay();
  const nowH = now.getHours() + now.getMinutes() / 60;
  const [open, close] = HOURS[today];
  const isOpen = nowH >= open && nowH < close;

  document.getElementById('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const [o, c] = HOURS[d];
    return `<li class="${d === today ? 'is-today' : ''}"><span>${DAY_NAMES[d]}${d === today ? ' (hoy)' : ''}</span><span>${fmtHour(o)} – ${fmtHour(c)}</span></li>`;
  }).join('');

  let text;
  if (isOpen) text = `Abierto ahora · cierra a las ${fmtHour(close)}`;
  else if (nowH < open) text = `Cerrado · abrimos hoy a las ${fmtHour(open)}`;
  else text = `Cerrado · abrimos mañana a las ${fmtHour(HOURS[(today + 1) % 7][0])}`;

  const dot = document.querySelector('[data-open-dot]');
  dot.classList.toggle('is-open', isOpen);
  dot.classList.toggle('is-closed', !isOpen);
  document.querySelector('[data-open-text]').textContent = text;

  const pill = document.querySelector('[data-open-pill]');
  pill.textContent = isOpen ? 'Abierto' : 'Cerrado';
  pill.classList.toggle('is-open', isOpen);
  pill.classList.toggle('is-closed', !isOpen);
}
renderHours();
setInterval(renderHours, 60000);

/* =========================================================
   Contadores (se animan cada vez que se abre "Nosotros")
   ========================================================= */
function runCounters(panel) {
  panel.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const format = (v) => prefix + v.toLocaleString('es-CO', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    if (reduceMotion) { el.textContent = format(target); return; }

    const duration = 1600;
    const start = performance.now() + 500;
    el.textContent = format(0);
    const tick = (now) => {
      const p = Math.max(0, Math.min((now - start) / duration, 1));
      el.textContent = format(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* =========================================================
   Medidas para que cada pestaña llene la pantalla
   ========================================================= */
const root = document.documentElement;
function measure() {
  const demoBar = document.querySelector('.demo-bar');
  const header = document.getElementById('header');
  const footer = document.querySelector('.footer');
  const tabbar = document.querySelector('.tabbar');
  const tabbarH = getComputedStyle(tabbar).display === 'none' ? 0 : tabbar.offsetHeight;
  root.style.setProperty('--top', `${demoBar.offsetHeight + header.offsetHeight}px`);
  root.style.setProperty('--foot', `${footer.offsetHeight}px`);
  root.style.setProperty('--tabbar', `${tabbarH}px`);
}
measure();
window.addEventListener('resize', measure);

/* ---------- Inicio ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
showTab(location.hash.slice(1), { focus: false });
// El navegador intenta saltar al #ancla al cargar: siempre empezamos arriba
window.addEventListener('load', () => window.scrollTo(0, 0));

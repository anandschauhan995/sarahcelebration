{
const PHONE = '918149966351'; // WhatsApp number, country code first
const $ = id => document.getElementById(id);

const functions = [
  ['Wedding', 'wedding', 'Guests seated on the lawn, facing a marigold mandap', 'The mandap goes up in the middle of the lawn, with family close on both sides and an aisle wide enough for the whole baraat.', 'Plan a wedding'],
  ['Reception', 'reception', 'A couple on a flower-edged stage with dinner tables behind them', 'A stage for the couple, tables under the lights, and space for everyone who wants a photo with you.', 'Plan a reception'],
  ['Haldi', 'haldi', 'A laughing bride covered in haldi, with her family around her on the grass', 'Morning sun, marigolds and grass that forgives the mess. Pair it with the wedding that same evening.', 'Plan a haldi'],
  ['Sangeet', 'sangeet', 'Friends in bright lehengas dancing under string lights', 'Put the dance floor on the lawn, hang the lights and let both families settle who dances better.', 'Plan a sangeet'],
  ['Birthday', 'birthday', 'A family gathered around a birthday cake on the lawn', 'First birthdays, sixtieths and anniversaries, with open grass for the children and a cake table everyone can see.', 'Plan a birthday'],
  ['Corporate event', 'corporate', 'An audience applauding a speaker at an award evening', 'Award nights, dealer meets, seminars and staff dinners, in the hall or out on the lawn.', 'Plan an event']
];

// Function picker
const tabs = $('tabs');
functions.forEach((f, i) => {
  const b = document.createElement('button');
  Object.assign(b, { type: 'button', id: 't' + i, textContent: f[0] });
  b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'show');
  b.onclick = () => pick(i);
  tabs.append(b);
  $('f-fn').add(new Option(f[0]));
});
$('f-fn').add(new Option('Something else'));
function pick(i) {
  const [name, pic, alt, text, cta] = functions[i];
  [...tabs.children].forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
  $('showpic').src = `images/${pic}.webp`; $('showpic').alt = alt;
  $('showh').textContent = name; $('showp').textContent = text; $('showa').textContent = cta;
  $('show').setAttribute('aria-labelledby', 't' + i);
  $('showa').onclick = () => { $('f-fn').value = name; };
}
tabs.onkeydown = e => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  const i = ([...tabs.children].indexOf(document.activeElement) + d + functions.length) % functions.length;
  pick(i); tabs.children[i].focus();
};
pick(0);

// Guest planner
let mode = 'seated';
const cloth = ['#cf1267', '#ff9a0f', '#ffd257', '#ffffff', '#f58ab8'];
const rnd = n => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };
const lawn = `<rect width="640" height="520" fill="#4c9a4e"/>${[0,2,4,6].map(i => `<rect x="${i*80}" width="80" height="520" fill="#56a656"/>`).join('')}
  <rect x="200" y="24" width="240" height="72" rx="8" fill="#0c4a34" opacity=".35" transform="translate(6 8)"/><rect x="200" y="24" width="240" height="72" rx="8" fill="#cf1267"/><rect x="212" y="36" width="216" height="48" rx="4" fill="#e23c86"/>
  <text x="320" y="67" text-anchor="middle" font-family="Hind,sans-serif" font-weight="600" font-size="20" fill="#fff">Stage</text>
  ${Array.from({ length: 21 }, (_, i) => `<circle cx="${200 + i * 12}" cy="${96 + (i % 2) * 3}" r="7" fill="${i % 3 ? '#ff9a0f' : '#ffc82e'}"/>`).join('')}`;
function draw() {
  const n = +$('count').value, seated = mode === 'seated';
  $('num').textContent = n.toLocaleString('en-IN');
  let s = '';
  if (seated) {
    const t = Math.ceil(Math.min(n, 500) / 10), cols = 10;
    for (let i = 0; i < t; i++) {
      const row = Math.floor(i / cols), inRow = Math.min(cols, t - row * cols), c = i % cols;
      const x = 320 + (c - (inRow - 1) / 2) * 60, y = 155 + row * 76;
      s += `<circle cx="${x + 2}" cy="${y + 4}" r="15" fill="#0c4a34" opacity=".3"/>`;
      for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; s += `<circle cx="${(x + 21 * Math.cos(a)).toFixed(1)}" cy="${(y + 21 * Math.sin(a)).toFixed(1)}" r="4.6" fill="${cloth[(i + k) % 5]}"/>`; }
      s += `<circle cx="${x}" cy="${y}" r="14" fill="#fff"/><circle cx="${x}" cy="${y}" r="4.5" fill="#ff9a0f"/>`;
    }
  } else {
    const cols = 40;
    for (let i = 0; i < n; i++) { // spread people evenly over a 40 x 25 grid, in a scattered order
      const p = (i * 387) % 1000, x = 24 + (p % cols) * 15.2 + rnd(i) * 7 - 3, y = 130 + Math.floor(p / cols) * 15 + rnd(i + 5000) * 7 - 3;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="${cloth[Math.floor(rnd(i + 900) * 5)]}"/>`;
    }
  }
  $('plan').innerHTML = lawn + s;
  $('advice').textContent = seated
    ? n > 500 ? 'Above 500, a full seated dinner is too tight. Seat guests in batches of up to 500, or switch to a buffet.'
      : `${Math.ceil(n / 10)} round tables of ten. ${n <= 150 ? 'A group this size may also suit the hall.' : 'Comfortable on the lawn, facing the stage.'}`
    : n > 700 ? 'A full, lively lawn. Plan several food counters so nobody queues for long.'
      : n <= 150 ? 'An easy, relaxed evening. A group this size may also suit the hall.'
      : 'Plenty of room for the stage, food counters and a dance floor.';
}
$('count').oninput = draw;
document.querySelectorAll('.seg button').forEach(b => b.onclick = () => {
  mode = b.dataset.m;
  document.querySelectorAll('.seg button').forEach(o => o.setAttribute('aria-pressed', o === b));
  draw();
});
$('useplan').onclick = () => {
  $('f-guests').value = $('count').value;
  $('f-note').value = mode === 'seated' ? 'We would like a seated dinner.' : 'We would like a buffet.';
};
draw();

// Menu
const setMenu = open => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
$('menu').onclick = () => setMenu(!$('nav').classList.contains('open'));
$('nav').onclick = e => { if (e.target.closest('a')) setMenu(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Enquiry
const d = new Date(), pad = n => String(n).padStart(2, '0');
$('f-date').min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
$('form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target), [y, m, day] = f.get('date').split('-');
  const when = new Date(y, m - 1, day).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const need = f.getAll('need');
  const text = ['Hello Sarah Celebration, is this date free?', '', `Name: ${f.get('name')}`, `Function: ${f.get('fn')}`, `Date: ${when}`,
    f.get('guests') && `Guests: ${f.get('guests')}`, need.length && `Help with: ${need.join(', ')}`, f.get('note') && `Note: ${f.get('note')}`]
    .filter(x => x || x === '').filter((x, i) => x !== '' || i === 1).join('\n');
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  if (!window.open(url, '_blank')) location.href = url;
};
}

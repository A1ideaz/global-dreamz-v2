{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content ---------- */
const ASK = [ // [side, question, short answer, route]
  ['L', 'How would you help us achieve our dreams?', 'Holistic counselling, end-to-end support and strategy: the right program, stronger essays and résumé, interview practice, visa help and pre-departure guidance.', 'services'],
  ['L', 'How do you assure us of success in the application process?', 'Three models — top-spin, firm-base and sure-shot — balance ambitious, fit and safe universities so you never shoot in the dark.', 'models'],
  ['L', "Can we know what your students' feedback is?", 'Four admits from seven applications: read how one student went from nearly giving up to a respectable school that Fall.', 'stories'],
  ['L', 'How can we reach you?', 'Email guidance@globaldreamz.com or leave a query. We meet by phone, online chat or video call at agreed times.', 'contact'],
  ['R', 'Which country will you help us reach?', 'We weigh your career goals, budget, program and post-study plans, then shortlist countries across the Americas, Europe, Asia and Australia & NZ.', 'destinations'],
  ['R', 'What kind of universities will you help us apply to?', 'More than 70% of our students land at an ambitious or profile-match university — Ivy League, top-ranked or best-for-aid, and always accredited.', 'universities'],
  ['R', 'Would you help us with trending programs?', 'Beyond engineering and MBAs: wind energy, actuarial science, financial engineering, media arts, forensic science, kinesiology and more.', 'programs'],
  ['R', 'What kind of aid will you secure for us?', 'Tuition waivers of up to 100%, graduate, research and teaching assistantships, on-campus jobs and university-guaranteed loans.', 'funding'],
  ['R', "What's your expertise in handling our profile?", 'Competitive, regular or unique profiles — 35%, 50% and 15% of our students. Low scores, backlogs or 60+ months of experience: we have handled them all.', 'expertise'],
];
const REGIONS = [
  ['Americas', 'USA, Canada'],
  ['Europe', 'Germany, France, Italy, Spain, Sweden, Netherlands, Switzerland, UK, Ireland, Hungary, Belgium, Denmark'],
  ['Asia', 'Singapore, Hong Kong, China, India, Philippines, Malaysia'],
  ['Oceania', 'Australia, New Zealand'],
];
const COUNTRIES = [
  ['USA', "Still the world's Mecca for studies and scholarships, and it attracts the most students. Flexible choice of programs and courses, highly qualified faculty, a plethora of assistantships, myriad financial-aid schemes and the promise of good jobs for the deserving. The learning methods it pioneered keep it ahead of the curve."],
  ['Canada', "Adopts US standards in education and offers more on some fronts: one-year PG degrees, diploma and PG-diploma courses, and co-op programs. The climate, scarcer financial aid and a long visa process deter some students."],
  ['Sweden', "Suddenly high on the map for anyone serious about a Master's or PhD in science and engineering: highly qualified faculty, an emphasis on research, and a highly diverse international student body."],
  ['UK', "A long-time favourite for Master's study. Most programs take under a year, making them popular with experienced professionals, though limited job opportunities after study make it less exciting for some."],
  ['Australia', "A later entrant that won Indian students over with a visa process without interviews and less emphasis on TOEFL. Sudden visa changes and fewer opportunities for non-engineering students have made some wary."],
  ['Emerging', "Singapore, China and Hong Kong in Asia; France, Italy and Spain in Europe; and South Africa, Dubai and others are emerging destinations. For strong post-study prospects, the major destinations still serve best in the long run."],
];
const UNIS = {
  'USA & Canada': [
    ['Top tier', 'Harvard, Stanford, Northwestern, UC Berkeley, Columbia, Yale, New York University, Michigan–Ann Arbor, Cornell, UT Austin, Carnegie Mellon, Emory, UNC Chapel Hill, USC, Washington University, Indiana University, Georgetown, Georgia Tech, University of Toronto'],
    ['Highly renowned', 'UIUC, Purdue, Texas A&M, UC San Diego, Wisconsin–Madison, Maryland–College Park, UC Santa Barbara, Virginia Tech, Penn State, Johns Hopkins, Minnesota–Twin Cities, Ohio State, Florida–Gainesville, Arizona State, Boston University, UC Irvine, York University, McGill, Waterloo'],
  ],
  'Europe': [
    ['Top tier', 'HEC Paris, IESE, IE Business School, RSM Erasmus, Oxford, Cambridge, Manchester Business School, SDA Bocconi, ESMT, Mannheim, Nyenrode, TU Delft, Eindhoven University of Technology, Chalmers, KTH Royal Institute of Technology'],
    ['Highly renowned', 'Vlerick Leuven Gent, St. Gallen, University College Dublin, University of Copenhagen, emlyon, EDHEC, University of Amsterdam, Politecnico di Torino, Leeds, Bath, Durham, Lancaster, Groningen, University of Cologne'],
  ],
  'Asia': [
    ['Top tier', 'ISB, IIM Bangalore, IIM Lucknow, IIM Sikkim, SP Jain Global, National University of Singapore, Nanyang Technological University, CEIBS, CUHK, HKUST, SMU'],
    ['Highly renowned', 'Great Lakes Institute of Management, Asian Institute of Management (Manila)'],
  ],
};
const CS = ['MS Computer Science','MS Computer Engineering','MS MIS','MS IT Management','MS Artificial Intelligence','MS Robotics','MS Software Engineering','MS Human–Computer Interaction','MS System Science','MS Bioinformatics','MS Financial Engineering','MBA'];
const TRENDING = {
  'Engineering': ['Applied Systems','Engineering Technology','Car Engineering','Micro Systems Engineering','Food Processing Technology','Wind Energy','Mechatronic Systems','Telecommunication & Networking','Industrial & Operations'],
  'Business': ['Actuarial Sciences','Entrepreneurship, Business & Technology','International Business','Strategic Consulting','Real Estate','Sports Administration','Financial Engineering','Supply Chain Management','Facilities Management'],
  'Art & architecture': ['Architecture & Design','Computer Graphics','Interior Design','Media Arts'],
  'Sciences': ['Food Processing Technology','Pharmacology','Genetics','Biomedical Sciences','Offshore Engineering','Textile & Polymer','Computational Mathematics'],
  'Health': ['Forensic Sciences','Kinesiology','Speech Therapy','MPH','MBA Healthcare Administration'],
  'PhD': ['Operations','Finance','Pharmaceutical Chemistry','Biosciences','Industrial Engineering'],
};
const STEPS = ['GRE / GMAT / SAT','TOEFL / IELTS','Documentation & preparation','Dispatch applications','Receive admits','Visa process','Arrive at destination'];
const TL = { // chronological, matching STEPS
  'Aug / Sep': {
    Ideal:   ['Jan/Feb prev. yr','Jun prev. yr','Jul/Aug prev. yr','Sep/Oct prev. yr','Mar/Apr admit yr','May/Jun admit yr','Aug/Sep admit yr'],
    Regular: ['Sep/Oct prev. yr','Oct prev. yr','Nov/Dec prev. yr','Jan/Feb admit yr','Apr/May admit yr','Jun/Jul admit yr','Aug/Sep admit yr'],
    Fast:    ['Jan admit yr','Jan admit yr','Jan admit yr','Feb/Mar admit yr','May/Jun admit yr','Jul admit yr','Aug/Sep admit yr'],
  },
  'Jan / Feb': {
    Ideal:   ['Jan/Feb prev. yr','Feb/Mar prev. yr','Mar/Apr prev. yr','Apr/May prev. yr','Aug/Sep prev. yr','Sep/Oct prev. yr','Jan/Feb admit yr'],
    Regular: ['Apr/May prev. yr','May/Jun prev. yr','Apr/May prev. yr','Jun/Jul prev. yr','Oct prev. yr','Oct/Nov prev. yr','Jan/Feb admit yr'],
    Fast:    ['Jun/Jul prev. yr','Jun/Jul prev. yr','Jun/Jul prev. yr','Jul/Aug prev. yr','Dec prev. yr','Dec/Jan prev. yr','Jan/Feb admit yr'],
  },
};
const FAQ = [
  ['How do I best reach you?', '<p>Leave a message through the query / feedback form and we\'ll get back to you.</p>'],
  ['How can I use your services?', '<p>We work with students by phone, online chat or video call at agreed times — seamless service without the commute through dense traffic.</p>'],
  ['When is it ideal to enrol with you?', '<p>As early as possible. Early enrolment helps us craft your profile and present you better. Many students start 18–24 months before their intended semester; about 15% come at least 12 months ahead, and at least 55% enrol 6–12 months ahead.</p><p>Contact us even before you register for the GRE/GMAT/SAT/TOEFL: those tests let you send scores free to 4 or 5 universities, and choosing them well can save you as much as $350.</p>'],
  ['What service variants are available?', '<p>Our services cover four broad categories — Bachelor\'s, Master\'s (engineering, life sciences and more), MBA and other business programs, and PhD — with sub-variants for academic background, test scores, affordability and need for aid. Students regularly seek:</p><ul><li>India-based MBA guidance — ISB, GLIM, executive MBAs at top Indian B-schools</li><li>MBA guidance for the Americas, Europe and Asia (Singapore, Hong Kong, China, India)</li><li>MS programs in the USA and Canada, matched to profile, research interest and plans</li><li>MS programs in Europe, including tuition-free countries</li><li>MS programs in Singapore, Malaysia, Australia and New Zealand</li><li>PhD programs, mainly in the USA and Canada</li><li>Bachelor\'s programs in the USA, Canada, Europe and Singapore</li></ul>'],
  ['What are your service charges?', '<p>They vary by program and by profile. Students enrol for the comprehensive end-to-end package, or standalone services such as a single-university package or visa guidance.</p><p>Our <b>Scholarship Guarantee</b> pack is for those whose ambitions are limited by tuition and living costs. We\'ve often seen applicants with lower numbers bag bigger scholarships than stronger profiles — because of how the essays, SOP and résumé are written, how the profile is presented and how the interview goes. Refining exactly this, we\'ve helped students win up to 100% tuition waivers, and in a few cases assistantships covering living expenses.</p>'],
  ['Why do you charge your students?', '<p>Unlike consultants who earn commissions from universities — and so may place you where they\'re paid best — we work only for you. We counsel you on the right program, university, application and timing, then offer visa counselling and pre-departure orientation. Reputed universities don\'t pay commissions, and we help you reach the top rung your profile warrants.</p>'],
  ['How can I pay?', '<p>We encourage online transfer to our bank account.</p>'],
  ['Which documents should I share before our first meeting?', '<p>Scanned copies of:</p><ol><li>Passport — first and last page</li><li>Academic transcripts — 10th, 12th, semester-wise degree marks and degree certificates</li><li>Score sheets — GRE/GMAT/SAT and TOEFL/IELTS/PTE</li><li>Work experience — appointment and relieving letters</li><li>Anything else: professional qualifications, extracurricular and community-service certificates</li></ol>'],
];

/* ---------- render ---------- */
/* notebook thought clouds */
const cloudPath = seed => {
  const N = 11, cx = 150, cy = 70, rx = 128, ry = 50, pts = [];
  for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + seed, j = 1 + Math.sin(seed * 7 + i * 2.3) * .06; pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]); }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i <= N; i++) { const [x0, y0] = pts[i - 1], [x, y] = pts[i % N], r = Math.hypot(x - x0, y - y0) * (.56 + (i % 3) * .05); d += `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`; }
  return d + 'Z';
};
const OFF = { L: ['0px', '-40px', '10px', '-24px'], R: ['10px', '-30px', '24px', '-14px', '18px'] };
const cloudBtn = (item, i, k) => `<button class="cloud" type="button" data-i="${i}" aria-pressed="false" style="--o:${OFF[item[0]][k] || 0}"><svg class="cl" viewBox="0 0 300 140" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="${cloudPath(i * 1.7 + .4)}"/></svg><span>${esc(item[1])}</span><i class="pf"></i><i class="pf"></i><i class="pf"></i></button>`;
['L', 'R'].forEach(side => { let k = 0; $(side === 'L' ? '#qL' : '#qR').innerHTML = ASK.map((it, i) => it[0] === side ? cloudBtn(it, i, k++) : '').join(''); });
const note = $('#note'), clouds = $$('.cloud');
note.insertAdjacentHTML('beforeend', '<span class="bar" id="nbar"></span>');
let cur = -1, auto = true, hover = false, seen = false;
const LABEL = { services: 'How we help', models: 'Our three models', stories: 'Read the story', contact: 'Contact us', destinations: 'Destinations', universities: 'Universities', programs: 'Programs', funding: 'Funding & aid', expertise: 'Our expertise' };
function pick(i, user) {
  cur = i; const [, q, a, to] = ASK[i];
  clouds.forEach(c => c.setAttribute('aria-pressed', +c.dataset.i === i));
  $('#nq').textContent = q; $('#na').textContent = a;
  const l = $('#nl'); l.href = '#' + to; l.firstChild.textContent = (LABEL[to] || 'Read more') + ' ';
  note.classList.remove('pop'); void note.offsetWidth; note.classList.add('pop');
  const bar = $('#nbar'); bar.classList.remove('run'); void bar.offsetWidth; if (auto && !reduce) bar.classList.add('run');
  if (user) { auto = false; bar.classList.remove('run'); if (matchMedia('(max-width:860px)').matches) note.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }
}
clouds.forEach(c => c.addEventListener('click', () => pick(+c.dataset.i, true)));
const stage = $('#stage');
stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
stage.addEventListener('pointerleave', () => hover = false);
note.style.setProperty('--t', '4.2s');
setInterval(() => { if (auto && !hover && seen && !reduce && $('.view.on')?.dataset.view === 'home') pick((cur + 1) % ASK.length); }, 4200);
new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; if (seen) $$('.nb-col').forEach(c => c.classList.add('in')); }), { threshold: .2 }).observe(stage);
if (reduce) document.documentElement.classList.add('reduce');
pick(0);
const allUnis = Object.values(UNIS).flatMap(g => g.flatMap(([, l]) => l.split(', ')));
const half = Math.ceil(allUnis.length / 2);
const chipRow = arr => arr.map(u => `<span class="chip">${esc(u)}</span>`).join('');
$('#mq1').innerHTML = chipRow(allUnis.slice(0, half)).repeat(2);
$('#mq2').innerHTML = chipRow(allUnis.slice(half)).repeat(2);
$('#regions').innerHTML = REGIONS.map(([r, c]) => `<div class="card"><div class="ic"><svg><use href="#i-compass"/></svg></div><h3>${esc(r)}</h3><p class="mute">${esc(c)}</p></div>`).join('');
$('#csx').innerHTML = chipRow(CS);

function tabs(el, names, onPick, start = 0) {
  el.innerHTML = names.map((n, i) => `<button class="tab" role="tab" aria-selected="${i === start}" data-i="${i}">${esc(n)}</button>`).join('');
  el.addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('.tab', el).forEach(t => t.setAttribute('aria-selected', t === b));
    onPick(+b.dataset.i);
  });
  el.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const t = $$('.tab', el), i = t.indexOf(document.activeElement);
    const n = t[(i + (e.key === 'ArrowRight' ? 1 : -1) + t.length) % t.length]; n.focus(); n.click();
  });
  onPick(start);
}
tabs($('#ctabs'), COUNTRIES.map(c => c[0]), i => {
  const p = $('#cpanel'); p.classList.remove('panel'); void p.offsetWidth; p.classList.add('panel');
  p.innerHTML = `<h3 style="font-size:30px">${esc(COUNTRIES[i][0] === 'Emerging' ? 'Emerging destinations' : COUNTRIES[i][0])}</h3><p class="lead" style="margin:0">${esc(COUNTRIES[i][1])}</p>`;
});
const uk = Object.keys(UNIS);
tabs($('#utabs'), uk, i => {
  $('#upanel').innerHTML = UNIS[uk[i]].map(([tier, l]) => `<div class="panel" style="margin-bottom:28px"><h3>${esc(tier)}</h3><div class="chips">${chipRow(l.split(', '))}</div></div>`).join('');
});
const pk = Object.keys(TRENDING);
tabs($('#ptabs'), pk, i => {
  const p = $('#ppanel'); p.innerHTML = chipRow(TRENDING[pk[i]]); p.classList.remove('panel'); void p.offsetWidth; p.classList.add('panel');
});
let intake = 'Aug / Sep', track = 'Ideal';
function drawTL() {
  const d = TL[intake][track];
  $('#tl').innerHTML = '<span class="fill" id="tlfill"></span>' + STEPS.map((s, i) => `<li style="animation-delay:${i * 90}ms"><b>${esc(s)}</b><span>${esc(d[i])}</span></li>`).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => { const f = $('#tlfill'); if (f) f.style.height = 'calc(100% - 16px)'; }));
}
tabs($('#intake'), Object.keys(TL), i => { intake = Object.keys(TL)[i]; drawTL(); });
tabs($('#track'), ['Ideal', 'Regular', 'Fast'], i => { track = ['Ideal', 'Regular', 'Fast'][i]; drawTL(); });
$('#faqs').innerHTML = FAQ.map(([q, a], i) => `<details class="rv"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="ans">${a}</div></details>`).join('');

/* ---------- hero title words ---------- */
const h = $('#heroTitle');
h.innerHTML = h.innerHTML.split(/(<em>.*?<\/em>|\s+)/).filter(Boolean).map(t => /^\s+$/.test(t) ? ' ' : `<span class="w">${t}</span>`).join('');
$$('.w', h).forEach((w, i) => w.style.animationDelay = (0.15 + i * 0.09) + 's');

/* ---------- reveal / counters / meters ---------- */
const countUp = el => {
  const to = +el.dataset.count, suf = el.dataset.suf || '';
  if (reduce) { el.textContent = to + suf; return; }
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 1600), e = 1 - (1 - k) ** 3; el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add('in'); io.unobserve(el);
  $$('[data-count]', el).forEach(countUp);
  $$('.bar i', el).forEach(b => b.style.width = b.dataset.w + '%');
}), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
const armReveals = root => {
  $$('.rv', root).forEach((el, i) => { el.classList.remove('in'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  $$('.stat [data-count]', root).forEach(b => { if (!b.closest('.rv')) countUp(b); });
};

/* ---------- router ---------- */
const views = $$('.view');
const names = views.map(v => v.dataset.view);
function route() {
  const hash = location.hash.slice(1);
  const anchor = !names.includes(hash) && hash ? document.getElementById(hash) : null;
  const name = anchor?.closest('.view')?.dataset.view || (names.includes(hash) ? hash : 'home');
  views.forEach(v => v.classList.toggle('on', v.dataset.view === name));
  const v = views[names.indexOf(name)];
  if (anchor && anchor.closest('.view')) { armReveals(v); closeDrawer(); requestAnimationFrame(() => anchor.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })); document.title = v.dataset.title; return; }
  document.title = v.dataset.title;
  $$('.nav a, .drawer a').forEach(a => a.getAttribute('href') === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  window.scrollTo({ top: 0, behavior: 'instant' });
  closeDrawer();
  armReveals(v);
  onScroll();
}
addEventListener('hashchange', route);

/* ---------- header, drawer ---------- */
const hdr = $('#hdr'), drawer = $('#drawer'), burger = $('#burger');
function onScroll() {
  hdr.classList.toggle('solid', scrollY > 40);
}
addEventListener('scroll', onScroll, { passive: true });
function closeDrawer() { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
burger.addEventListener('click', () => { drawer.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; $('#closeDrawer').focus(); });
$('#closeDrawer').addEventListener('click', closeDrawer);
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

/* ---------- hero parallax ---------- */
const scene = $('#scene'), hero = $('#hero'), layers = $$('.par', scene);
const mq = matchMedia('(max-width:600px)');
const fit = () => scene.setAttribute('preserveAspectRatio', mq.matches ? 'xMaxYMid slice' : 'xMidYMid slice');
fit(); mq.addEventListener('change', fit);
if (reduce) scene.pauseAnimations();
/* hero extras: sparkles, cursor glow, rotating destination */
const sparks = $('#sparks');
if (sparks && !reduce) sparks.innerHTML = Array.from({ length: 26 }, () => {
  const x = 380 + Math.random() * 1000, y = 700 + Math.random() * 140, r = (1 + Math.random() * 2.4).toFixed(1);
  return `<circle class="spark" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" style="animation-duration:${(6 + Math.random() * 8).toFixed(1)}s;animation-delay:-${(Math.random() * 12).toFixed(1)}s"/>`;
}).join('');
const DEST = ['USA', 'Canada', 'Germany', 'Sweden', 'the UK', 'Singapore', 'the Netherlands', 'Australia', 'Hong Kong', 'France'];
const rot = $('#rot');
if (rot && !reduce) { let di = 0; setInterval(() => { di = (di + 1) % DEST.length; rot.textContent = DEST[di]; rot.classList.remove('flip'); void rot.offsetWidth; rot.classList.add('flip'); }, 2200); }
if (!reduce) {
  let mx = 0, my = 0, raf = 0;
  const apply = () => { raf = 0; const sy = Math.min(scrollY, 900) / 900; layers.forEach(l => { const d = +l.dataset.d; l.style.transform = `translate(${mx * d}px, ${my * d - sy * d * 4}px)`; }); };
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; hero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--my', (e.clientY - r.top) + 'px'); if (!raf) raf = requestAnimationFrame(apply); });
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
}

/* ---------- form ---------- */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, bad = $$('input,textarea', f).find(i => !i.checkValidity());
  if (bad) { bad.focus(); bad.reportValidity(); return; }
  $('#sent').classList.add('on'); f.reset();
});

/* ---------- hero: CAREER climber (procedural, every frame: walks up the letters like stairs, IK legs, spring briefcase) ---------- */
(() => {
  const C = document.getElementById('climber'); if (!C) return;
  const E = {};
  ['thB', 'shB', 'ftB', 'thF', 'shF', 'ftF', 'torso', 'torsoB', 'torsoF', 'armB', 'faB', 'bag', 'armF', 'faF', 'head', 'shadow'].forEach(k => E[k] = document.getElementById('cl-' + k));
  const trophy = document.querySelector('#scene .trophy'), bursts = [...document.querySelectorAll('#scene .burst')];
  const S = JSON.parse(C.dataset.stops), N = S.length - 1;
  const K = 1.6, L1 = 24, L2 = 22, ANK = 3.5, HH = 75, DEG = 180 / Math.PI;               // K = figure scale (matches markup), HH = hip height standing
  const IN = .8, STEP = 1.5, CEL = 2.9, OUT = .6, T_CEL = IN + N * STEP, LOOP = T_CEL + CEL + OUT, TAU = Math.PI * 2;
  const clamp = x => Math.min(1, Math.max(0, x)), ss = x => (x = clamp(x), x * x * (3 - 2 * x)), lerp = (a, b, t) => a + (b - a) * t;
  const ph = (p, a, b) => ss((p - a) / (b - a)), bump = (p, a, b) => Math.sin(Math.PI * clamp((p - a) / (b - a)));
  const qb = (a, c, b, t) => [0, 1].map(i => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * c[i] + t * t * b[i]);
  // each letter is a tread with both feet on it; the legs take turns leading: on even letters the near leg (F) is ahead
  const ahead = k => (k % 2 ? 'B' : 'F');
  const stance = k => { const x = S[k][0], y = S[k][1], o = {}; o[ahead(k)] = [x + 5, y]; o[ahead(k) === 'F' ? 'B' : 'F'] = [x - 5, y]; return o; };
  const stand = k => [S[k][0] + 2, S[k][1] - HH];
  const IDLE = { lean: 3, aF: 4, fF: -14, aB: 4, fB: -6, head: -6 };
  const set = (el, v) => el.setAttribute('transform', v), f2 = n => n.toFixed(2);

  // one foot's move from a to b during [p0,p1]: heel peels up first, arcs over the edge, toes lift, lands flat
  function swing(p, a, b, p0, p1) {
    const pre = ph(p, p0 - .14, p0), u = ss((p - p0) / (p1 - p0));
    if (p <= p0) return { pos: [a[0], a[1] - 3 * pre], toe: 18 * pre };
    if (p >= p1) return { pos: b, toe: 0 };
    const c = [(a[0] + b[0]) / 2 - 4, Math.min(a[1], b[1]) - 34];
    return { pos: qb([a[0], a[1] - 3], c, b, u), toe: u < .55 ? lerp(18, -12, ss(u / .55)) : lerp(-12, 0, ss((u - .55) / .45)) };
  }

  function state(t) {
    let F = stance(N).F, B = stance(N).B, hip = stand(N), P = { ...IDLE }, op = 1, cel = -1, toeF = 0, toeB = 0;
    if (t < IN) { F = stance(0).F; B = stance(0).B; hip = stand(0); op = ss(t / .5); }
    else if (t < T_CEL) {
      const k = Math.floor((t - IN) / STEP), p = (t - IN - k * STEP) / STEP, a = stance(k), b = stance(k + 1);
      // body flows forward without stopping: hangs back while the lead foot reaches up, surges as it rises over it
      const sx = p - .18 * Math.sin(Math.PI * p) ** 2, sxe = k === 0 ? lerp(ss(p), sx, p) : k === N - 1 ? lerp(sx, ss(p), p) : sx;
      const h0 = stand(k), h1 = stand(k + 1);
      hip = [lerp(h0[0], h1[0], sxe), lerp(h0[1], h1[1], ph(p, .46, .95)) + 6 * bump(p, .2, .72)];      // knees bend as weight transfers up
      const lead = ahead(k), sL = swing(p, a[lead], b[lead], .06, .45), sT = swing(p, a[lead === 'F' ? 'B' : 'F'], b[lead === 'F' ? 'B' : 'F'], .5, .94);
      const sF = lead === 'F' ? sL : sT, sB = lead === 'F' ? sT : sL;
      F = sF.pos; B = sB.pos; toeF = sF.toe; toeB = sB.toe;
      const w = (k === 0 ? ss(p / .35) : 1) * (k === N - 1 ? 1 - ss((p - .7) / .3) : 1), c = Math.cos(Math.PI * ((t - IN) / STEP - .25)); // arms swing opposite the legs over a two-step cycle
      const CL = { lean: 10 + 3 * Math.sin(TAU * (p - .2)), aF: 2 + 20 * c, fF: -16 - 12 * Math.max(0, -c), aB: 4 - 12 * c, fB: -8, head: -9 - 3 * Math.sin(TAU * p) };
      for (const n in P) P[n] = lerp(IDLE[n], CL[n], w);
    } else if (t < T_CEL + CEL) {
      cel = t - T_CEL;
      const w = ss(cel / .35) * (1 - ss((cel - CEL + .5) / .5)), pump = Math.sin(cel * 8.5);
      hip = [hip[0], hip[1] + (2.5 + 3 * (1 + pump) / 2) * w];
      const CP = { lean: -4, aF: -170 + 16 * pump, fF: -10 - 14 * pump, aB: 6, fB: -4, head: -16 };
      for (const n in P) P[n] = lerp(IDLE[n], CP[n], w);
    } else op = 1 - ss((t - T_CEL - CEL) / OUT);
    hip = [hip[0], hip[1] + .7 * Math.sin(t * 3.2)];                                         // breathing
    return { hip, F, B, P, op, cel, toeF, toeB };
  }

  function leg(th, sh, ft, hx, foot, hip, toe) {
    let dx = (foot[0] - hip[0]) / K - hx, dy = (foot[1] - hip[1]) / K - ANK, d = Math.hypot(dx, dy); const m = L1 + L2 - .01;
    if (d > m) { dx *= m / d; dy *= m / d; d = m; }
    const a1 = Math.atan2(-dx, dy) - Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));   // knee bends forward
    const a2 = Math.PI - Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2))));
    set(th, `translate(${hx} 0) rotate(${f2(a1 * DEG)})`);
    set(sh, `translate(0 ${L1}) rotate(${f2(a2 * DEG)})`);
    set(ft, `translate(0 ${L2}) rotate(${f2(-(a1 + a2) * DEG + toe)})`);                   // sole stays level unless toe set
  }

  let bag = 0, bagV = 0, px = null;
  function render(t, dt) {
    const { hip, F, B, P, op, cel, toeF, toeB } = state(t);
    if (dt > 0) {                                                                            // briefcase: damped spring on hip speed
      const vx = px === null ? 0 : (hip[0] - px) / dt; px = hip[0];
      const target = Math.max(-40, Math.min(40, -vx * .3)) - P.lean * .4;
      for (let h = dt; h > 0; h -= .02) { const s = Math.min(.02, h); bagV += (-(bag - target) * 70 - bagV * 7) * s; bag += bagV * s; }
    }
    set(C, `translate(${f2(hip[0])} ${f2(hip[1])})`); C.setAttribute('opacity', f2(op));
    const g0 = F[1] >= B[1] ? F : B;
    set(E.shadow, `translate(${f2((F[0] + B[0]) / 2 + 4 - hip[0])} ${f2(g0[1] - hip[1])})`); E.shadow.setAttribute('opacity', f2(.3 * op));
    const tor = `translate(0 0) rotate(${f2(P.lean)})`;
    set(E.torso, tor); set(E.torsoB, tor); set(E.torsoF, tor);
    leg(E.thB, E.shB, E.ftB, -1.5, B, hip, toeB);
    leg(E.thF, E.shF, E.ftF, 1.5, F, hip, toeF);
    set(E.armB, `translate(-1 -29) rotate(${f2(P.aB)})`); set(E.faB, `translate(0 14) rotate(${f2(P.fB)})`);
    set(E.bag, `translate(0 15) rotate(${f2(bag - P.lean - P.aB - P.fB)})`);
    set(E.armF, `translate(2 -29) rotate(${f2(P.aF)})`); set(E.faF, `translate(0 14) rotate(${f2(P.fF)})`);
    set(E.head, `translate(1.5 -33) rotate(${f2(P.head - P.lean * .5)})`);
    const g = cel < 0 ? 0 : ss(cel / .3) * (1 - ss((cel - CEL + .6) / .6));
    if (trophy) trophy.style.filter = g > .01 ? `drop-shadow(0 0 ${f2(10 * g)}px #fdc62b) drop-shadow(0 0 ${f2(22 * g)}px #fdc62bb3)` : 'none';
    const b = cel < 0 ? 1 : clamp((cel - .1) / 1), e = 1 - (1 - b) ** 3;
    bursts.forEach(c => { c.setAttribute('transform', `translate(${f2(c.dataset.dx * e)} ${f2(c.dataset.dy * e)})`); c.setAttribute('opacity', f2(b < 1 ? 1 - b : 0)); });
  }

  if (reduce) { render(T_CEL + 1.2, 0); return; }                                          // still: arm raised beside the trophy
  let t = 0, last = 0, raf = 0;
  const frame = now => { raf = requestAnimationFrame(frame); const dt = Math.min(.25, last ? (now - last) / 1000 : 0); last = now; t = (t + dt) % LOOP; render(t, dt); };
  render(0, 0);
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
    else { cancelAnimationFrame(raf); raf = 0; }
  }).observe(document.getElementById('hero'));
})();

$('#yr').textContent = new Date().getFullYear();
route();
}

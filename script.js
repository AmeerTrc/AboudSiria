const PHONE = '5511958421962';

const AR = {
  navMenu:'المنيو', navBuild:'الطلب', navVisit:'العنوان',
  h1:'شاورما على النار',
  lead:'شاورما سورية: دجاج أو لحم أو مشكل، تُقطّع أمامك في ساحة Paissandú.',
  ctaOrder:'اطلب الآن',
  menuTitle:'من مطبخنا', menuSub:'للأسعار والمتوفر: اسأل عند الكاونتر.',
  chicken:'شاورما دجاج', chickenD:'دجاج متبّل على السيخ، ملفوف بالخبز العربي.',
  beef:'شاورما لحم', beefD:'شرائح لحم بأطراف محمّصة ومقرمشة.',
  mixed:'شاورما مشكّل', mixedD:'دجاج ولحم سوا، للي ما يريد يختار.',
  falafel:'فلافل', falafelD:'مقرمشة من برّه وخضراء من جوّه.',
  kibbeh:'كبّة', kibbehD:'الأكلة العربية الأصيلة، مقرمشة.',
  esfiha:'صفيحة', esfihaD:'عجينة طرية وحشوة متبّلة.',
  sweets:'حلويات عربية', sweetsD:'عسل وجوز وفستق لختام الوجبة.',
  buildTitle:'ركّب طلبك', buildSub:'اختَر، راجِع، وأرسل عبر واتساب.',
  protein:'الحشوة', pChicken:'دجاج', pBeef:'لحم', pMixed:'مشكّل',
  extras:'الإضافات', garlic:'ثومية', tahini:'طحينة', fries:'بطاطا مقلية', pepper:'صلصة حارة',
  qty:'العدد', send:'أرسل عبر واتساب',
  visitTitle:'وين مكاننا', weekdays:'الإثنين إلى السبت', sunday:'الأحد', closed:'مغلق',
  copy:'انسخ العنوان', openMaps:'افتح في خرائط Google',
  navHome:'الرئيسية', navStory:'حكايتنا', since:'منذ 2017',
  storyTitle:'من سوريا إلى Paissandú',
  story:'في 2017 أشعل عبّود ناره في ركن صغير بساحة Paissandú، حاملاً من سوريا وصفةً وإصراراً على بداية جديدة.',
  story2:'عبرت الرائحة الساحة، وكبر الطابور، وصار الركن الصغير ملتقى في قلب ساو باولو. ومن يومها نقدّم كل شاورما كما نستقبل صديقاً في بيتنا: ساخنة وسخية ومحضّرة أمامك.'
};

const EN = {
  navMenu:'Menu', navBuild:'Order', navVisit:'Find us',
  h1:'Shawarma on fire',
  lead:'Syrian shawarma: chicken, beef or mixed, carved fresh at Largo do Paissandú.',
  ctaOrder:'Order now',
  menuTitle:'From our kitchen', menuSub:'Prices and availability: ask at the counter.',
  chicken:'Chicken shawarma', chickenD:'Spiced chicken off the spit, rolled in Arabic bread.',
  beef:'Beef shawarma', beefD:'Sliced beef with crisp, toasted edges.',
  mixed:'Mixed shawarma', mixedD:'Chicken and beef together, no need to choose.',
  falafel:'Falafel', falafelD:'Crunchy outside, green inside.',
  kibbeh:'Kibbeh', kibbehD:'The Arabic classic, crisp and dry.',
  esfiha:'Sfiha', esfihaD:'Soft dough with a well-seasoned filling.',
  sweets:'Arabic sweets', sweetsD:'Honey, nuts and pistachio to finish.',
  buildTitle:'Build yours', buildSub:'Choose, check and send on WhatsApp.',
  protein:'Filling', pChicken:'Chicken', pBeef:'Beef', pMixed:'Mixed',
  extras:'Extras', garlic:'Garlic sauce', tahini:'Tahini', fries:'French fries', pepper:'Hot sauce',
  qty:'Quantity', send:'Send on WhatsApp',
  visitTitle:'Find us', weekdays:'Monday to Saturday', sunday:'Sunday', closed:'Closed',
  copy:'Copy address', openMaps:'Open in Google Maps',
  navHome:'Home', navStory:'Our story', since:'Since 2017',
  storyTitle:'From Syria to Paissandú',
  story:'In 2017 Aboud lit his fire in a tiny corner of Largo do Paissandú, bringing from Syria a recipe and the will to start again.',
  story2:'The aroma crossed the square, the line grew, and the little corner became a meeting point in the heart of São Paulo. Ever since, each shawarma is served the way you welcome a friend home: hot, generous and made in front of you.'
};

const $ = s => document.querySelector(s);
const nodes = [...document.querySelectorAll('[data-i18n]')];
const PT = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.textContent]));
const DICT = { pt: PT, ar: AR, en: EN };
const UI = {
  pt:{ open:'Aberto agora · até 20h', shut:'Fechado agora', order:'Olá! Quero pedir', with:'Com', none:'Sem acompanhamentos', copied:'Copiado ✓', failed:'Não foi possível copiar' },
  ar:{ open:'مفتوح الآن · لحد 8 مساءً', shut:'مغلق الآن', order:'مرحباً! أريد أطلب', with:'مع', none:'بدون إضافات', copied:'تم النسخ ✓', failed:'تعذّر النسخ' },
  en:{ open:'Open now · until 8 pm', shut:'Closed now', order:'Hi! I would like to order', with:'With', none:'No extras', copied:'Copied ✓', failed:'Could not copy' }
};
let lang = 'pt';
let qty = 1;

function status() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone:'America/Sao_Paulo', weekday:'short', hour:'numeric', hourCycle:'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  const open = p.weekday !== 'Sun' && +p.hour >= 9 && +p.hour < 20;
  const el = $('#status');
  el.hidden = false;
  el.classList.toggle('open', open);
  el.textContent = UI[lang][open ? 'open' : 'shut'];
}

function ticket() {
  const d = DICT[lang], u = UI[lang];
  const p = $('input[name=p]:checked').value;
  const name = d[{ chicken:'chicken', beef:'beef', mixed:'mixed', falafel:'falafel' }[p]];
  const extras = [...document.querySelectorAll('input[name=x]:checked')].map(i => d[i.value]);
  const text = `${qty} × ${name}\n${extras.length ? u.with + ': ' + extras.join(lang === 'ar' ? '، ' : ', ') : u.none}`;
  $('#summary').textContent = text;
  $('#send').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(u.order + ':\n' + text)}`;
  $('#q').textContent = qty;
}

function setLang(l) {
  if (!DICT[l]) return;
  lang = l;
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  nodes.forEach(n => n.textContent = DICT[l][n.dataset.i18n]);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  status();
  ticket();
  try { localStorage.setItem('lang', l); } catch {}
}

document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('#order').addEventListener('change', ticket);
$('#order').addEventListener('submit', e => e.preventDefault());
$('#plus').addEventListener('click', () => { qty = Math.min(20, qty + 1); ticket(); });
$('#minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); ticket(); });
$('#copy').addEventListener('click', async e => {
  const btn = e.currentTarget;
  let msg = 'copied';
  try { await navigator.clipboard.writeText('Largo do Paissandú, 55 - Centro, São Paulo - SP, 01034-010'); }
  catch { msg = 'failed'; }
  btn.textContent = UI[lang][msg];
  setTimeout(() => btn.textContent = DICT[lang].copy, 1800);
});

let saved;
try { saved = localStorage.getItem('lang'); } catch {}
setLang(saved || 'pt');
setInterval(status, 60000);

// highlight the section being read
const links = [...document.querySelectorAll('nav a')];
const spy = () => {
  let id = 'inicio';
  for (const l of links.slice(1)) {
    const sec = document.querySelector(l.hash);
    if (sec.getBoundingClientRect().top < innerHeight * .4) id = sec.id;
  }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = 'local';
  for (const l of links) {
    const on = l.hash === '#' + id;
    if (on && !l.hasAttribute('aria-current')) {
      const nav = l.parentElement, a = l.getBoundingClientRect(), n = nav.getBoundingClientRect();
      nav.scrollBy({ left: a.left + a.width / 2 - n.left - n.width / 2 });
    }
    on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
  }
};
addEventListener('scroll', spy, { passive: true });

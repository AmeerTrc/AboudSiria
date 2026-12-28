const PHONE = '5511958421962';

const AR = {
  navMenu:'المنيو', navBuild:'ركّب طلبك', navVisit:'العنوان',
  h1a:'من دمشق', h1b:'إلى قلب', h1c:'ساو باولو',
  lead:'شاورما سورية: دجاج أو لحم أو مشكل، تُقطّع أمامك في ساحة Paissandú.',
  ctaOrder:'ركّب طلبك', ctaRoute:'الاتجاهات',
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
  storyTitle:'من سوريا إلى Paissandú',
  story:'جاء عبّود من سوريا ومعه طريقة الشاورما الأصيلة، وفي 2017 فتح محلاً صغيراً في ساحة Paissandú. كبر الطابور وكبر المحل، وانضمت للمنيو الكبة والصفيحة والحلويات العربية.',
  visitTitle:'وين مكاننا', weekdays:'الإثنين إلى السبت', sunday:'الأحد', closed:'مغلق',
  copy:'انسخ العنوان', openMaps:'افتح في خرائط Google'
};

const EN = {
  navMenu:'Menu', navBuild:'Build yours', navVisit:'Find us',
  h1a:'Damascus', h1b:'in the heart', h1c:'of São Paulo',
  lead:'Syrian shawarma: chicken, beef or mixed, carved fresh at Largo do Paissandú.',
  ctaOrder:'Build your order', ctaRoute:'Get directions',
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
  storyTitle:'From Syria to Paissandú',
  story:'Aboud brought his way of making shawarma from Syria and in 2017 opened a tiny spot at Largo do Paissandú. The line grew, so did the room, and the menu gained kibbeh, sfiha and Arabic sweets.',
  visitTitle:'Find us', weekdays:'Monday to Saturday', sunday:'Sunday', closed:'Closed',
  copy:'Copy address', openMaps:'Open in Google Maps'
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
  $('#preview').src = `assets/${p}.svg`;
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

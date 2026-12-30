/* ============================================================
   Awqaf Market — interactive prototype
   Standalone product · Arabic-first RTL · PWA
   ============================================================ */
'use strict';

/* ---------------- icons ---------------- */
const P = {
  store:'M4 10.5 5.6 4.6A1.5 1.5 0 0 1 7 3.5h10a1.5 1.5 0 0 1 1.4 1.1L20 10.5M4 10.5v8a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5v-8M4 10.5h16M9.5 20v-5h5v5',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.6-3.6',
  receipt:'M6 3.5h12v17l-3-2-3 2-3-2-3 2v-17ZM9 8h6M9 12h6',
  wallet:'M4 8.5A2.5 2.5 0 0 1 6.5 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5v-8ZM4 9h13.5M16.5 13.5h.01',
  shield:'M12 3.5 5 6.2v5.1c0 4.3 2.9 7.4 7 9.2 4.1-1.8 7-4.9 7-9.2V6.2L12 3.5Z',
  plus:'M12 5v14M5 12h14',
  minus:'M5 12h14',
  back:'M9.5 5.5 16 12l-6.5 6.5',
  next:'M14.5 5.5 8 12l6.5 6.5',
  star:'M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9L12 3.6Z',
  camera:'M4 8.5h2.6L8 6h8l1.4 2.5H20v11H4v-11ZM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z',
  filter:'M4 6h16M7 12h10M10 18h4',
  lock:'M6.5 10.5h11v9h-11v-9ZM9 10.5V8a3 3 0 0 1 6 0v2.5',
  check:'M5 12.5 10 17.5 19 7',
  x:'M6 6l12 12M18 6 6 18',
  phone:'M7 3.5h10v17H7v-17ZM10.5 17.5h3',
  pin:'M12 21s6.5-6.2 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 14.8 12 21 12 21Z M12 13.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z',
  user:'M12 12.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5',
  bell:'M6.5 17V11a5.5 5.5 0 0 1 11 0v6M4.5 17h15M10 20h4',
  dots:'M6 12h.01M12 12h.01M18 12h.01',
  box:'M4 8.5 12 4.5l8 4v7l-8 4-8-4v-7ZM4 8.5l8 4 8-4M12 12.5v8',
  tag:'M4 11V4.5h6.5L20 14l-6 6L4 11ZM8 8h.01',
  spark:'M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 20.5l-1.8-7.9L4.5 10.8 10.2 9 12 3.5Z',
  edit:'M5 19h3.5L19 8.5 15.5 5 5 15.5V19ZM14 6.5 17.5 10',
  sliders:'M5 8h9M17 8h2M5 16h3M11 16h8M14 5v6M8 13v6',
  arrow:'M19 12H5M11 6l-6 6 6 6',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3.2 2',
  users:'M9 12a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8ZM2.8 20c.9-3 3.3-4.6 6.2-4.6s5.3 1.6 6.2 4.6M16 5.6a3.2 3.2 0 0 1 0 6.3M17.5 15.6c2 .5 3.4 2 3.9 4.4',
  download:'M12 4v10M8 10.5l4 4 4-4M5 19.5h14'
};
function ic(n,s=20,w=1.7){
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${(P[n]||'').split(' M').map((d,i)=>`<path d="${i? 'M'+d : d}"/>`).join('')}</svg>`;
}
function stars(r,s=12){
  let out='';
  for(let i=0;i<5;i++) out+=`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${i<Math.round(r)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.4">${'<path d="'+P.star.replace(/^M/,'M')+'"/>'}</svg>`;
  return `<span class="stars">${out}</span>`;
}

/* ---------------- data ---------------- */
const PARTS = [
  {k:'screen',n:'شاشة',i:'phone'},
  {k:'battery',n:'بطارية',i:'box'},
  {k:'socket',n:'سوكت شحن',i:'tag'},
  {k:'camera',n:'كاميرا',i:'camera'},
  {k:'board',n:'بوردة',i:'sliders'},
  {k:'back',n:'غطاء خلفي',i:'box'},
  {k:'flex',n:'فليكس',i:'tag'},
  {k:'speaker',n:'سبيكر / مايك',i:'bell'},
  {k:'touch',n:'تاتش',i:'phone'}
];
const partName = k => (PARTS.find(p=>p.k===k)||{n:'قطعة'}).n;

const SHOPS = [
  {id:'awqaf', name:'موبايلات الأوقاف',  floor:'الدور الأول',  unit:'محل 27', rating:4.6, reviews:48, dist:70,  tags:['جملة','قطع غيار'], initial:'أ'},
  {id:'gold',  name:'المركز الذهبي',     floor:'الدور الأرضي', unit:'محل 8',  rating:4.9, reviews:61, dist:55,  tags:['قطع غيار','تجزئة'], initial:'ذ'},
  {id:'hoda',  name:'الهدى موبايل',      floor:'الدور الثاني', unit:'محل 41', rating:4.4, reviews:19, dist:120, tags:['قطع غيار'], initial:'ه'},
  {id:'smart', name:'سمارت لاين',        floor:'الدور الأول',  unit:'محل 19', rating:4.7, reviews:27, dist:90,  tags:['جملة'], initial:'س'},
  {id:'masry', name:'تليفونات المصري',   floor:'الدور الثاني', unit:'محل 33', rating:4.2, reviews:11, dist:150, tags:['صيانة','تجزئة'], initial:'م'}
];
const ME = {id:'nour', name:'محل النور للموبايل', floor:'الدور الأرضي', unit:'محل 12', rating:4.8, reviews:32, dist:0, tags:['قطع غيار','صيانة'], initial:'ن'};

const PRODUCTS = [
  /* my shop */
  {id:'p1', shop:'nour', part:'screen',  model:'iPhone 11', price:2850, qty:3,  cond:'original'},
  {id:'p2', shop:'nour', part:'battery', model:'iPhone 12', price:950,  qty:7,  cond:'original'},
  {id:'p3', shop:'nour', part:'socket',  model:'Type-C',    price:120,  qty:24, cond:'copy'},
  {id:'p4', shop:'nour', part:'camera',  model:'Samsung A24', price:480, qty:2, cond:'original'},
  {id:'p5', shop:'nour', part:'back',    model:'iPhone 13', price:180,  qty:12, cond:'copy'},
  /* others */
  {id:'p10', shop:'awqaf', part:'screen',  model:'iPhone 12', price:2650, qty:2, cond:'original'},
  {id:'p11', shop:'awqaf', part:'battery', model:'iPhone 12', price:820,  qty:5, cond:'original'},
  {id:'p12', shop:'awqaf', part:'socket',  model:'iPhone 11', price:180,  qty:10, cond:'copy'},
  {id:'p20', shop:'gold',  part:'screen',  model:'iPhone 12', price:1150, qty:6, cond:'copy'},
  {id:'p21', shop:'gold',  part:'battery', model:'iPhone 11', price:600,  qty:9, cond:'original'},
  {id:'p22', shop:'gold',  part:'screen',  model:'iPhone 11', price:2700, qty:3, cond:'original'},
  {id:'p30', shop:'hoda',  part:'screen',  model:'iPhone 12', price:1050, qty:4, cond:'copy'},
  {id:'p31', shop:'hoda',  part:'flex',    model:'Type-C',    price:90,   qty:20, cond:'copy'},
  {id:'p40', shop:'smart', part:'screen',  model:'iPhone 12', price:2900, qty:0, cond:'original'},
  {id:'p41', shop:'smart', part:'board',   model:'iPhone 12', price:4200, qty:1, cond:'original'}
];

const SEED_ORDERS = [
  {id:'A-1039', shop:'gold',  part:'battery', model:'iPhone 11', qty:2, total:1200, pay:'partial', paid:700, status:'ready',   ts:'النهاردة 1:40 م'},
  {id:'A-1036', shop:'awqaf', part:'socket',  model:'iPhone 11', qty:5, total:900,  pay:'account', paid:0,   status:'pending', ts:'النهاردة 11:05 ص'},
  {id:'A-1028', shop:'hoda',  part:'flex',    model:'Type-C',    qty:10,total:900,  pay:'cash',    paid:900, status:'picked',  ts:'امبارح 5:20 م'},
  {id:'A-1015', shop:'smart', part:'board',   model:'iPhone 12', qty:1, total:4200, pay:'account', paid:0,   status:'picked',  ts:'28 ديسمبر'}
];

/* sales on account that other shops owe me */
const RECEIVABLES = [
  {shop:'awqaf', total:2400, paid:0},
  {shop:'gold',  total:1900, paid:700},
  {shop:'smart', total:900,  paid:900},
  {shop:'hoda',  total:600,  paid:200}
];

const REVIEWS = [
  {who:'محل الفتح موبايل', r:5, txt:'القطعة أصلية زي ما مكتوب، والاستلام كان في دقيقتين.', when:'قبل 3 أيام'},
  {who:'سمارت لاين', r:4, txt:'الأسعار كويسة والتعامل محترم. محتاجين يزودوا موديلات تانية.', when:'قبل أسبوع'},
  {who:'موبايلات الأوقاف', r:5, txt:'أول مرة ألاقي سوكت شحن عند حد جوه المجمع. وفرت عليا يوم.', when:'قبل أسبوعين'}
];

const ADMIN_SHOPS = [
  {id:'nour',  name:'محل النور للموبايل', unit:'الأرضي · 12', orders:18, sub:'paid'},
  {id:'awqaf', name:'موبايلات الأوقاف',  unit:'الأول · 27',  orders:24, sub:'paid'},
  {id:'gold',  name:'المركز الذهبي',     unit:'الأرضي · 8',  orders:31, sub:'paid'},
  {id:'hoda',  name:'الهدى موبايل',      unit:'الثاني · 41', orders:6,  sub:'trial', days:5},
  {id:'smart', name:'سمارت لاين',        unit:'الأول · 19',  orders:12, sub:'trial', days:2},
  {id:'masry', name:'تليفونات المصري',   unit:'الثاني · 33', orders:0,  sub:'expired'}
];

const STATUS = {
  pending:{n:'قيد الانتظار',   c:'badge-warn'},
  ready:  {n:'جاهز للاستلام',  c:'badge-turq'},
  picked: {n:'تم الاستلام',    c:'badge-mint'},
  cancelled:{n:'ملغي',         c:'badge-danger'}
};
const PAY = {cash:'كاش دلوقتي', account:'على الحساب', partial:'دفع جزء'};

/* ---------------- state ---------------- */
const LS='awqaf.v1';
let S = load();
function load(){
  try{ const raw=localStorage.getItem(LS); if(raw) return JSON.parse(raw); }catch(e){}
  return {
    logged:false,
    myShop:'nour',
    products: PRODUCTS.filter(p=>p.shop==='nour').map(p=>({...p})),
    orders: SEED_ORDERS.map(o=>({...o})),
    query:'شاشة iPhone 12', part:'all', cond:'all', sort:'near',
    khaznaFilter:'all',
    ordersFilter:'all',
    adminTab:'shops',
    draft:{part:'screen', model:'', price:'', qty:1, cond:'original', photo:false},
    order:{qty:1, pay:'cash', paid:''}
  };
}
function save(){ try{ localStorage.setItem(LS, JSON.stringify(S)); }catch(e){} }

/* ---------------- helpers ---------------- */
const money = n => Number(n).toLocaleString('en-US') + ' ج.م';
const shopById = id => [ME,...SHOPS].find(s=>s.id===id) || ME;
const allProducts = () => [...S.products, ...PRODUCTS.filter(p=>p.shop!=='nour')];
const prodById = id => allProducts().find(p=>p.id===id);
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function toast(msg){
  const t=document.getElementById('toast');
  t.innerHTML = ic('check',16) + `<span>${esc(msg)}</span>`;
  t.classList.add('on');
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>t.classList.remove('on'),2200);
}

/* ---------------- shell ---------------- */
const TABS=[
  {r:'#/shop',   n:'محلي',    i:'store'},
  {r:'#/search', n:'دور',     i:'search'},
  {r:'#/orders', n:'أوردراتي',i:'receipt'},
  {r:'#/khazna', n:'خزنتي',   i:'wallet'}
];
function tabbar(active){
  return `<nav class="tabbar">${TABS.map(t=>`
    <button class="tab ${active===t.r?'on':''}" data-a="go" data-to="${t.r}">
      ${ic(t.i,22)}<span>${t.n}</span><span class="tabdot"></span>
    </button>`).join('')}</nav>`;
}
function appbar({title,sub,back,action,backTo='#/shop'}){
  return `<header class="appbar">
    ${back?`<button class="iconbtn plain" data-a="go" data-to="${backTo}">${ic('back',22)}</button>`:''}
    <div class="grow">
      <h1 style="font-size:${back?19:22}px">${title}</h1>
      ${sub?`<span class="sub">${sub}</span>`:''}
    </div>
    ${action||''}
  </header>`;
}
function view(inner,{active=null}={}){
  return `<div class="view">${inner}${active?tabbar(active):''}</div>`;
}

/* ---------------- router ---------------- */
let authMode='new';
let focusProduct=null;

function render(){
  const raw = location.hash.replace(/^#/,'') || '/login';
  const [path,qs] = raw.split('?');
  const q = new URLSearchParams(qs||'');
  if(q.get('demo')==='1') S.logged=true;
  const seg = path.split('/').filter(Boolean);
  const app = document.getElementById('app');
  let html='';

  if(!S.logged && !['login','screens','admin'].includes(seg[0])) { location.hash='#/login'; return; }

  switch(seg[0]){
    case undefined:
    case 'login':  html = vLogin(); break;
    case 'screens':html = vScreens(); break;
    case 'shop':   html = vShop(); break;
    case 'search': html = vSearch(); break;
    case 'store':  focusProduct = q.get('p'); html = vStore(seg[1]); break;
    case 'order':  html = vOrder(seg[1]); break;
    case 'khazna': html = vKhazna(); break;
    case 'orders': html = vOrders(); break;
    case 'admin':  html = vAdmin(); break;
    default: html = vLogin();
  }
  app.innerHTML = html;
  app.querySelectorAll('.scroll').forEach(el=>{ el.scrollTop = el.dataset.top||0; });
  closeSheet();
  if(q.get('sheet')==='add') addProductSheet();
}
window.addEventListener('hashchange', render);

/* ---------------- login ---------------- */
function vLogin(){
  const isNew = authMode==='new';
  return view(`
  <div class="scroll safe-top" style="padding-top:22px">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px">
      <div style="width:58px;height:58px;border-radius:18px;background:var(--grad);display:grid;place-items:center;color:var(--ongrad);box-shadow:0 12px 30px rgba(46,217,195,.28)">
        ${ic('store',30,2)}
      </div>
      <div>
        <div class="h-lg">سوق الأوقاف</div>
        <div class="t-xs" style="margin-top:2px">مجمع الأوقاف · كفر الشيخ</div>
      </div>
    </div>

    <h2 class="h-xl" style="margin-bottom:6px;font-size:26px">${isNew?'افتح محلك في السوق':'ادخل على محلك'}</h2>
    <p class="t-sm" style="margin:0 0 16px">قطع غيار الموبايل بين محلات المجمع. تسأل، تلاقي، تستلم من المحل.</p>

    <div class="seg grad" style="margin-bottom:14px">
      <button class="${isNew?'on':''}" data-a="auth-mode" data-v="new">حساب جديد</button>
      <button class="${isNew?'':'on'}" data-a="auth-mode" data-v="login">دخول</button>
    </div>

    ${isNew?`
      <label class="field"><span class="lbl">اسم المحل</span>
        <input class="input" id="f-shop" placeholder="مثال: محل النور للموبايل" value=""></label>

      <label class="field"><span class="lbl">رقم الموبايل</span>
        <input class="input num" id="f-phone" inputmode="tel" placeholder="01xxxxxxxxx" value=""></label>

      <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 7px 2px">مكان المحل في الأوقاف</span>
      <div class="row-2" style="margin-bottom:14px">
        <select class="input" id="f-floor">
          <option>الدور الأرضي</option><option>الدور الأول</option><option>الدور الثاني</option>
        </select>
        <input class="input num" id="f-unit" placeholder="رقم المحل" inputmode="numeric">
      </div>

      <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 8px 2px">نوع الشغل</span>
      <div class="chips" style="margin-bottom:16px">
        ${['جملة','قطع غيار','تجزئة','صيانة','الكل'].map((t,i)=>`<button class="chip ${i===1?'active':''}" data-a="type-pick">${t}</button>`).join('')}
      </div>

      <label class="field"><span class="lbl">كلمة السر</span>
        <input class="input" type="password" placeholder="8 حروف على الأقل" value=""></label>

      <button class="btn btn-primary" style="margin-top:6px" data-a="signup">اعمل حساب مجاني</button>
      <p class="t-xs" style="text-align:center;margin:12px 0 0;line-height:1.7">مجاني دلوقتي · الاشتراك بيبدأ بعد التجربة المجانية</p>
    `:`
      <label class="field"><span class="lbl">رقم الموبايل</span>
        <input class="input num" inputmode="tel" placeholder="01xxxxxxxxx" value="01005425188"></label>
      <label class="field"><span class="lbl">كلمة السر</span>
        <input class="input" type="password" placeholder="••••••••" value=""></label>
      <button class="btn btn-primary" style="margin-top:6px" data-a="login">دخول</button>
      <button class="btn btn-quiet" data-a="forgot">نسيت كلمة السر؟</button>
    `}

    <div class="pill-note" style="margin-top:18px">
      ${ic('lock',16)}
      <span>محلك بياناته لوحدك. مفيش محل تاني يشوف خزنتك ولا أوردراتك.</span>
    </div>

    <div class="fade-line"></div>
    <div class="stack" style="gap:8px">
      <button class="btn btn-ghost" style="min-height:48px;font-size:14px" data-a="install">${ic('download',18)} ثبّت التطبيق على شاشتك</button>
      <button class="btn btn-quiet" data-a="go" data-to="#/screens">معاينة كل الشاشات</button>
    </div>
  </div>`);
}

/* ---------------- screens index ---------------- */
function vScreens(){
  const items=[
    ['#/login','تسجيل / حساب جديد','اسم المحل، المكان، النوع، الموبايل'],
    ['#/shop','صفحة محلي','منتجاتي + إضافة قطعة'],
    ['#/search','البحث','موديل أو قطعة + فلتر أصلي/كوبي'],
    ['#/store/awqaf?p=p10','صفحة المحل والقطعة','تفاصيل + كل قطع المحل + تقييمات'],
    ['#/order/p10','الأوردر','كاش / على الحساب / دفع جزء'],
    ['#/khazna','خزنتي','فلوسك عند المحلات — خاصة بيك'],
    ['#/orders','أوردراتي','كل أوردراتك وحالتها'],
    ['#/admin','لوحة الأدمن','المحلات والاشتراكات']
  ];
  return view(`
  ${appbar({title:'الشاشات',sub:'8 شاشات + الحالات',back:true,backTo:'#/login'})}
  <div class="scroll">
    <div class="stack">
      ${items.map(([to,t,d],i)=>`
        <button class="card" style="text-align:right;display:flex;gap:12px;align-items:center" data-a="go" data-to="${to}">
          <div style="width:34px;height:34px;border-radius:11px;background:var(--grad-soft);border:1px solid rgba(46,217,195,.2);display:grid;place-items:center;font-size:13px;font-weight:700;color:var(--turq)">${i+1}</div>
          <div class="grow">
            <div class="h-md" style="font-size:15px">${t}</div>
            <div class="t-xs" style="margin-top:3px;font-weight:500">${d}</div>
          </div>
          <span style="color:var(--t3)">${ic('next',18)}</span>
        </button>`).join('')}
    </div>
    <p class="t-xs" style="text-align:center;margin:18px 0 0;line-height:1.8">بروتوتايب تفاعلي · كل البيانات تجريبية</p>
  </div>`);
}

/* ---------------- my shop ---------------- */
function vShop(){
  const s = ME;
  const prods = S.products;
  return view(`
  ${appbar({title:'محلي',sub:s.name,action:`<button class="iconbtn" data-a="soon">${ic('bell',20)}</button>`})}
  <div class="scroll with-tab">

    <div class="card glow" style="padding:16px">
      <div class="hstack" style="gap:12px">
        <div style="width:52px;height:52px;border-radius:16px;background:var(--grad);display:grid;place-items:center;color:var(--ongrad);font-size:20px;font-weight:700">${s.initial}</div>
        <div class="grow">
          <div style="font-size:17px;font-weight:700;letter-spacing:-.2px">${s.name}</div>
          <div class="t-xs" style="margin-top:3px;font-weight:500">${s.floor} · ${s.unit}</div>
        </div>
        <span class="badge badge-mint"><span class="dot"></span>مفتوح</span>
      </div>
      <div class="hstack" style="margin-top:14px;gap:8px;flex-wrap:wrap">
        <span class="badge badge-grey">${ic('star',12)} ${s.rating} · ${s.reviews} تقييم</span>
        ${s.tags.map(t=>`<span class="badge badge-grey">${t}</span>`).join('')}
      </div>
    </div>

    <div class="card" style="margin-top:12px;display:flex;padding:14px 8px">
      ${[['24','قطعة في المحل'],['18','أوردر الشهر'],['4.8','التقييم']].map(([v,l],i)=>`
        <div style="flex:1;text-align:center;${i?'border-right:1px solid var(--line)':''}">
          <div class="num" style="font-size:19px;font-weight:700">${v}</div>
          <div class="t-xs" style="margin-top:2px;font-weight:500">${l}</div>
        </div>`).join('')}
    </div>

    <div class="shead">
      <h2>منتجاتي</h2>
      <span class="count">${prods.length} قطعة</span>
    </div>

    <button class="btn btn-primary" style="min-height:52px;font-size:15px;margin-bottom:12px" data-a="addprod">
      ${ic('plus',20,2)} ضيف قطعة جديدة
    </button>

    <div class="card" style="padding:4px 16px">
      ${prods.map(p=>`
        <div class="prow">
          <div class="thumb ${p.cond==='copy'?'v2':''}">${ic((PARTS.find(x=>x.k===p.part)||{}).i||'box',24)}</div>
          <div class="grow">
            <div class="name">${partName(p.part)} ${p.model}</div>
            <div class="hstack" style="gap:6px;margin-top:2px">
              <span class="badge ${p.cond==='original'?'badge-mint':'badge-grey'}">${p.cond==='original'?'أصلي':'كوبي'}</span>
              <span class="meta t-xs" style="font-weight:500">${p.qty>2?'متوفر '+p.qty:'آخر '+p.qty}</span>
            </div>
          </div>
          <div style="text-align:left">
            <div class="price num">${money(p.price)}</div>
          </div>
        </div>`).join('')}
    </div>

    <button class="btn btn-ghost" style="margin-top:12px" data-a="go" data-to="#/admin">${ic('shield',18)} لوحة الإدارة</button>
  </div>`,{active:'#/shop'});
}

/* ---------------- search ---------------- */
function offers(){
  const q = S.query.trim();
  return allProducts()
    .filter(p=>p.shop!=='nour')
    .filter(p=>S.part==='all'||p.part===S.part)
    .filter(p=>S.cond==='all'||p.cond===S.cond)
    .filter(p=>!q || (partName(p.part)+' '+p.model).toLowerCase().includes(q.toLowerCase()) || p.model.toLowerCase().includes(q.toLowerCase()))
    .map(p=>({p, s:shopById(p.shop)}))
    .sort((a,b)=>{
      if(S.sort==='cheap') return a.p.price-b.p.price;
      if(S.sort==='rate') return b.s.rating-a.s.rating;
      return a.s.dist-b.s.dist;
    });
}
function avail(qty){
  if(qty<=0) return `<span class="badge badge-danger">خلص</span>`;
  if(qty<=2) return `<span class="badge badge-warn">آخر ${qty===1?'قطعة':'قطعتين'}</span>`;
  return `<span class="badge badge-mint">متوفر ${qty}</span>`;
}
function vSearch(){
  const list = offers();
  return view(`
  ${appbar({title:'دور على قطعة',sub:'في كل محلات المجمع'})}
  <div class="scroll with-tab">
    <div style="position:relative;margin-bottom:12px">
      <div style="position:absolute;inset-inline-start:14px;top:15px;color:var(--t3)">${ic('search',20)}</div>
      <input class="input" id="q" placeholder="موديل الموبايل أو اسم القطعة" value="${esc(S.query)}"
        style="padding-inline-start:44px;padding-inline-end:44px;min-height:54px"
        oninput="S.query=this.value;renderKeepFocus()">
      ${S.query?`<button data-a="clear-q" style="position:absolute;inset-inline-end:12px;top:13px;color:var(--t3);width:28px;height:28px;display:grid;place-items:center">${ic('x',16)}</button>`:''}
    </div>

    <div class="chips" style="margin-bottom:10px">
      <button class="chip ${S.part==='all'?'active':''}" data-a="part" data-v="all">الكل</button>
      ${PARTS.slice(0,6).map(p=>`<button class="chip ${S.part===p.k?'active':''}" data-a="part" data-v="${p.k}">${p.n}</button>`).join('')}
    </div>

    <div class="hstack" style="gap:8px;margin-bottom:14px">
      <div class="seg" style="flex:1">
        <button class="${S.cond==='all'?'on':''}" data-a="cond" data-v="all">الكل</button>
        <button class="${S.cond==='original'?'on':''}" data-a="cond" data-v="original">أصلي</button>
        <button class="${S.cond==='copy'?'on':''}" data-a="cond" data-v="copy">كوبي</button>
      </div>
      <button class="iconbtn" data-a="filters" style="width:48px;height:48px">${ic('filter',20)}</button>
    </div>

    <div class="hstack" style="justify-content:space-between;margin-bottom:10px">
      <span class="t-sm" style="font-weight:600">${list.length} عرض من ${new Set(list.map(o=>o.s.id)).size} محلات</span>
      <span class="t-xs" style="font-weight:500">${S.sort==='cheap'?'الأرخص الأول':S.sort==='rate'?'الأعلى تقييم':'الأقرب ليك'}</span>
    </div>

    ${list.length? `<div class="stack">${list.map(o=>offerCard(o)).join('')}</div>` : `
      <div class="card" style="text-align:center;padding:34px 20px">
        <div style="color:var(--t3);margin-bottom:10px">${ic('search',30)}</div>
        <div class="h-md">مفيش حد عندة القطعة دي</div>
        <p class="t-sm" style="margin:6px 0 0">جرّب اسم تاني أو شيل الفلاتر.</p>
        <button class="btn btn-ghost btn-sm" style="margin:16px auto 0" data-a="reset-filters">شيل الفلاتر</button>
      </div>`}
  </div>`,{active:'#/search'});
}
function offerCard({p,s}){
  return `<div class="card" style="padding:14px">
    <div class="hstack" style="gap:10px;margin-bottom:12px">
      <div class="thumb" style="width:42px;height:42px;border-radius:13px">${ic((PARTS.find(x=>x.k===p.part)||{}).i||'box',20)}</div>
      <div class="grow">
        <div style="font-size:14.5px;font-weight:600">${s.name}</div>
        <div class="t-xs" style="margin-top:2px;font-weight:500">${s.floor} · ${s.unit} · ${s.dist} متر</div>
      </div>
      <span class="badge badge-grey">${ic('star',11)} ${s.rating}</span>
    </div>
    <div style="font-size:15px;font-weight:600;margin-bottom:8px">${partName(p.part)} ${p.model}</div>
    <div class="hstack" style="justify-content:space-between">
      <div class="num" style="font-size:23px;font-weight:700;letter-spacing:-.5px">${money(p.price)}</div>
      <div class="hstack" style="gap:6px">
        ${avail(p.qty)}
        <span class="badge ${p.cond==='original'?'badge-mint':'badge-grey'}">${p.cond==='original'?'أصلي':'كوبي'}</span>
      </div>
    </div>
    <div class="hstack" style="gap:8px;margin-top:12px">
      <button class="btn btn-ghost btn-sm grow" data-a="go" data-to="#/store/${s.id}?p=${p.id}">تفاصيل المحل</button>
      <button class="btn btn-primary btn-sm grow" data-a="go" data-to="#/order/${p.id}" ${p.qty<=0?'disabled':''}>أوردر</button>
    </div>
  </div>`;
}

/* ---------------- store / product ---------------- */
function vStore(id){
  const s = shopById(id);
  const prods = allProducts().filter(p=>p.shop===s.id);
  const focus = focusProduct ? prodById(focusProduct) : prods[0];
  return view(`
  ${appbar({title:s.name,sub:`${s.floor} · ${s.unit}`,back:true,backTo:'#/search',
    action:`<span class="badge badge-grey">${ic('star',11)} ${s.rating}</span>`})}
  <div class="scroll">
    <div class="card glow">
      <div class="hstack" style="gap:12px">
        <div style="width:48px;height:48px;border-radius:15px;background:var(--grad-soft);border:1px solid rgba(46,217,195,.3);display:grid;place-items:center;color:var(--turq);font-size:18px;font-weight:700">${s.initial}</div>
        <div class="grow">
          <div style="font-size:16px;font-weight:700">${s.name}</div>
          <div class="t-xs" style="margin-top:3px;font-weight:500">${s.floor} · ${s.unit} · ${s.dist} متر منك</div>
        </div>
      </div>
      <div class="hstack" style="margin-top:12px;gap:6px;flex-wrap:wrap">
        <span class="badge badge-mint">${ic('star',11)} ${s.rating} · ${s.reviews} تقييم</span>
        ${s.tags.map(t=>`<span class="badge badge-grey">${t}</span>`).join('')}
      </div>
    </div>

    ${focus?`
    <div class="shead"><h2>القطعة اللي بتدور عليها</h2></div>
    <div class="card">
      <div class="thumb xl" style="height:104px;margin-bottom:14px;flex-direction:column;gap:6px">
        ${ic((PARTS.find(x=>x.k===focus.part)||{}).i||'box',34,1.4)}
        <span class="t-xs" style="color:var(--t3);font-weight:500">صورة القطعة</span>
      </div>
      <div class="hstack" style="justify-content:space-between;align-items:flex-start">
        <div>
          <div style="font-size:18px;font-weight:700;letter-spacing:-.2px">${partName(focus.part)} ${focus.model}</div>
          <div class="hstack" style="gap:6px;margin-top:8px">
            ${avail(focus.qty)}
            <span class="badge ${focus.cond==='original'?'badge-mint':'badge-grey'}">${focus.cond==='original'?'أصلي':'كوبي'}</span>
          </div>
        </div>
        <div class="num" style="font-size:26px;font-weight:700;letter-spacing:-.8px">${money(focus.price)}</div>
      </div>
      <button class="btn btn-primary" style="margin-top:16px" data-a="go" data-to="#/order/${focus.id}" ${focus.qty<=0?'disabled':''}>
        ${ic('receipt',18)} أوردر واستلام من المحل
      </button>
      <p class="t-xs" style="text-align:center;margin:10px 0 0;font-weight:500">بتعاين القطعة قبل ما تاخدها</p>
    </div>`:''}

    <div class="shead"><h2>كل قطع المحل</h2><span class="count">${prods.length} قطعة</span></div>
    <div class="card" style="padding:4px 16px">
      ${prods.map(p=>`
        <div class="prow" data-a="go" data-to="#/store/${s.id}?p=${p.id}">
          <div class="thumb ${p.cond==='copy'?'v2':''}" style="width:46px;height:46px;border-radius:12px">${ic((PARTS.find(x=>x.k===p.part)||{}).i||'box',20)}</div>
          <div class="grow">
            <div class="name" style="font-size:14px">${partName(p.part)} ${p.model}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${p.cond==='original'?'أصلي':'كوبي'} · ${p.qty>0?'متوفر':'خلص'}</div>
          </div>
          <div class="num" style="font-size:15px;font-weight:700">${money(p.price)}</div>
        </div>`).join('')}
    </div>

    <div class="shead"><h2>تقييمات المحلات</h2><span class="count">${s.reviews}</span></div>
    <div class="stack">
      ${REVIEWS.map(r=>`
        <div class="card" style="padding:14px">
          <div class="hstack" style="justify-content:space-between">
            <div style="font-size:14px;font-weight:600">${r.who}</div>
            <span class="t-xs" style="font-weight:500">${r.when}</span>
          </div>
          <div style="margin:6px 0 6px">${stars(r.r,12)}</div>
          <p class="t-sm" style="margin:0;color:#C9D1D4">${r.txt}</p>
        </div>`).join('')}
    </div>
    <div style="height:14px"></div>
  </div>`);
}

/* ---------------- order ---------------- */
function vOrder(pid){
  const p = prodById(pid) || prodById('p10');
  const s = shopById(p.shop);
  const qty = S.order.qty;
  const total = p.price*qty;
  const paid = Math.min(Number(S.order.paid||0), total);
  const rest = total-paid;
  return view(`
  ${appbar({title:'أوردر',sub:'استلام من المحل',back:true,backTo:`#/store/${s.id}?p=${p.id}`})}
  <div class="scroll">
    <div class="card">
      <div class="hstack" style="gap:12px">
        <div class="thumb lg">${ic((PARTS.find(x=>x.k===p.part)||{}).i||'box',26)}</div>
        <div class="grow">
          <div style="font-size:15.5px;font-weight:600">${partName(p.part)} ${p.model}</div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${s.name} · ${s.unit}</div>
          <div class="hstack" style="gap:6px;margin-top:6px">
            <span class="badge ${p.cond==='original'?'badge-mint':'badge-grey'}">${p.cond==='original'?'أصلي':'كوبي'}</span>
            ${avail(p.qty)}
          </div>
        </div>
      </div>
    </div>

    <div class="shead"><h2>الكمية</h2><span class="count">المتاح ${p.qty}</span></div>
    <div class="stepper">
      <button data-a="qty" data-v="+" ${qty>=p.qty?'disabled':''}>+</button>
      <span class="val num">${qty}</span>
      <button data-a="qty" data-v="-" ${qty<=1?'disabled':''}>−</button>
    </div>

    <div class="shead"><h2>طريقة الدفع</h2></div>
    <div class="stack">
      ${[
        ['cash','كاش دلوقتي','تدفع المبلغ كامل وقت الاستلام','wallet'],
        ['account','على الحساب','يتسجل عليك في خزنة المحل','receipt'],
        ['partial','دفع جزء','تدفع جزء دلوقتي والباقي بعدين','sliders']
      ].map(([k,t,d,i])=>`
        <button class="card" style="text-align:right;display:flex;gap:12px;align-items:center;${S.order.pay===k?'border-color:rgba(46,217,195,.55);background:linear-gradient(180deg,rgba(46,217,195,.08),rgba(11,13,15,1))':''}" data-a="pay" data-v="${k}">
          <div style="width:24px;height:24px;border-radius:50%;border:1.6px solid ${S.order.pay===k?'var(--turq)':'rgba(255,255,255,.2)'};display:grid;place-items:center;color:var(--ongrad);background:${S.order.pay===k?'var(--grad)':'transparent'}">
            ${S.order.pay===k?ic('check',14,3):''}
          </div>
          <div class="grow">
            <div style="font-size:14.5px;font-weight:600">${t}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${d}</div>
          </div>
          <div style="width:36px;height:36px;border-radius:11px;background:${S.order.pay===k?'var(--grad)':'var(--ink-2)'};display:grid;place-items:center;color:${S.order.pay===k?'var(--ongrad)':'var(--t2)'}">${ic(i,18)}</div>
        </button>`).join('')}
    </div>

    ${S.order.pay==='partial'?`
      <div class="card" style="margin-top:12px">
        <label class="field" style="margin:0">
          <span class="lbl">المدفوع دلوقتي</span>
          <input class="input num" id="paid" inputmode="numeric" placeholder="0" value="${S.order.paid}"
            oninput="S.order.paid=this.value.replace(/[^0-9]/g,'');renderKeepFocus()">
        </label>
        <div class="hstack" style="justify-content:space-between;margin-top:12px">
          <span class="t-sm">الباقي عليك</span>
          <span class="num" style="font-size:18px;font-weight:700;color:${rest>0?'var(--warn)':'var(--mint)'}">${money(rest>0?rest:0)}</span>
        </div>
      </div>`:''}

    <div class="shead"><h2>الاستلام</h2></div>
    <div class="card">
      <div class="hstack" style="gap:10px">
        <div style="width:38px;height:38px;border-radius:12px;background:var(--ink-2);display:grid;place-items:center;color:var(--turq)">${ic('pin',18)}</div>
        <div class="grow">
          <div style="font-size:14px;font-weight:600">${s.name}</div>
          <div class="t-xs" style="margin-top:2px;font-weight:500">${s.floor} · ${s.unit} · مجمع الأوقاف</div>
        </div>
      </div>
      <div class="divider"></div>
      <p class="t-sm" style="margin:0;line-height:1.7">مفيش توصيل في النسخة دي. بتروح المحل، بتعاين القطعة، وبعدين تاخدها.</p>
    </div>

    <div class="buybar">
      <div class="tot"><span class="lbl">الإجمالي</span><span class="val num">${money(total)}</span></div>
      <button class="btn btn-primary" data-a="place-order" data-p="${p.id}">أكد الأوردر</button>
    </div>
  </div>`);
}

/* ---------------- khazna ---------------- */
function recStatus(r){
  if(r.paid>=r.total) return {k:'settled', n:'قفل حسابه', c:'badge-mint'};
  if(r.paid>0) return {k:'partial', n:'دفع جزء', c:'badge-warn'};
  return {k:'open', n:'عليه فلوس', c:'badge-danger'};
}
function vKhazna(){
  const list = RECEIVABLES.filter(r=>S.khaznaFilter==='all'||recStatus(r).k===S.khaznaFilter);
  const totalOwed = RECEIVABLES.reduce((a,r)=>a+(r.total-r.paid),0);
  const owedByMe = S.orders.filter(o=>o.pay!=='cash'&&o.status!=='cancelled')
    .reduce((a,o)=>a+(o.total-(o.paid||0)),0);
  return view(`
  ${appbar({title:'خزنتي',sub:'فلوسك عند المحلات',
    action:`<span class="badge badge-turq">${ic('lock',12)} خاصة بيك</span>`})}
  <div class="scroll with-tab">
    <div class="pill-note" style="margin-bottom:14px">
      ${ic('lock',16)}
      <span>خزنتك انت بس اللي بتشوفها. مفيش محل تاني بيشوف أرقامك ولا اللي عليه.</span>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[
        ['التحصيل المتوقع النهاردة','4,000','var(--mint)'],
        ['محصل نقدًا','1,850','var(--t1)'],
        ['على الحساب','2,400','var(--warn)'],
        ['دفع جزء · اتحصل','700','var(--turq)']
      ].map(([l,v,c])=>`
        <div class="card" style="padding:14px">
          <div class="num" style="font-size:21px;font-weight:700;letter-spacing:-.6px;color:${c}">${v} <span style="font-size:12px;font-weight:600;opacity:.7">ج.م</span></div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${l}</div>
        </div>`).join('')}
    </div>

    <div class="card" style="margin-top:12px">
      <div class="hstack" style="justify-content:space-between;margin-bottom:10px">
        <span class="t-sm" style="font-weight:600">تحصيل الشهر</span>
        <span class="t-xs" style="font-weight:600;color:var(--mint)">62%</span>
      </div>
      <div style="height:8px;border-radius:99px;background:var(--ink-3);overflow:hidden">
        <div style="width:62%;height:100%;background:var(--grad);border-radius:99px"></div>
      </div>
      <div class="hstack" style="justify-content:space-between;margin-top:10px">
        <span class="t-xs" style="font-weight:500">محصل 12,400</span>
        <span class="t-xs" style="font-weight:500">المتوقع 20,000</span>
      </div>
    </div>

    <div class="shead"><h2>الحسابات</h2><span class="count">${RECEIVABLES.length} محلات</span></div>
    <div class="chips" style="margin-bottom:12px">
      ${[['all','الكل'],['open','عليه فلوس'],['partial','دفع جزء'],['settled','قفل حسابه']].map(([k,n])=>
        `<button class="chip ${S.khaznaFilter===k?'active':''}" data-a="kh-filter" data-v="${k}">${n}</button>`).join('')}
    </div>

    <div class="stack">
      ${list.map(r=>{const s=shopById(r.shop), st=recStatus(r); const rest=r.total-r.paid; return `
        <div class="card" style="padding:14px">
          <div class="hstack" style="gap:10px">
            <div style="width:40px;height:40px;border-radius:13px;background:var(--ink-2);display:grid;place-items:center;font-size:15px;font-weight:700;color:var(--t2)">${s.initial}</div>
            <div class="grow">
              <div style="font-size:14.5px;font-weight:600">${s.name}</div>
              <div class="t-xs" style="margin-top:2px;font-weight:500">${s.floor} · ${s.unit}</div>
            </div>
            <span class="badge ${st.c}">${st.n}</span>
          </div>
          <div class="divider" style="margin:12px 0"></div>
          <div class="hstack" style="justify-content:space-between">
            <div>
              <div class="t-xs" style="font-weight:500">الإجمالي</div>
              <div class="num" style="font-size:15px;font-weight:600">${money(r.total)}</div>
            </div>
            <div>
              <div class="t-xs" style="font-weight:500">دفع</div>
              <div class="num" style="font-size:15px;font-weight:600;color:var(--mint)">${money(r.paid)}</div>
            </div>
            <div style="text-align:left">
              <div class="t-xs" style="font-weight:500">الباقي</div>
              <div class="num" style="font-size:17px;font-weight:700;color:${rest?'var(--warn)':'var(--t2)'}">${money(rest)}</div>
            </div>
          </div>
        </div>`}).join('')}
    </div>

    <div class="card glow" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center">
      <span class="t-sm" style="font-weight:600">ليك عند المحلات</span>
      <span class="num" style="font-size:24px;font-weight:700;letter-spacing:-.6px;color:var(--mint)">${money(totalOwed)}</span>
    </div>

    <div class="card" style="margin-top:10px;display:flex;justify-content:space-between;align-items:center">
      <div>
        <span class="t-sm" style="font-weight:600">عليك للمحلات</span>
        <div class="t-xs" style="margin-top:3px;font-weight:500">من أوردراتك اللي على الحساب</div>
      </div>
      <span class="num" style="font-size:19px;font-weight:700;color:var(--t2)">${money(owedByMe)}</span>
    </div>
    <div style="height:14px"></div>
  </div>`,{active:'#/khazna'});
}

/* ---------------- my orders ---------------- */
const OFILTERS=[['all','الكل'],['pending','قيد الانتظار'],['ready','جاهز للاستلام'],['picked','تم الاستلام'],['account','على الحساب'],['cancelled','ملغي']];
function vOrders(){
  const list = S.orders.filter(o=>{
    if(S.ordersFilter==='all') return true;
    if(S.ordersFilter==='account') return o.pay!=='cash';
    return o.status===S.ordersFilter;
  });
  return view(`
  ${appbar({title:'أوردراتي',sub:`${S.orders.length} أوردر`,action:`<button class="iconbtn" data-a="go" data-to="#/search">${ic('plus',20)}</button>`})}
  <div class="scroll with-tab">
    <div class="chips" style="margin-bottom:14px">
      ${OFILTERS.map(([k,n])=>`<button class="chip ${S.ordersFilter===k?'active':''}" data-a="ord-filter" data-v="${k}">${n}</button>`).join('')}
    </div>

    ${list.length? `<div class="stack">${list.map(o=>{
      const s=shopById(o.shop), st=STATUS[o.status];
      const rest=o.total-(o.paid||0);
      return `<div class="card" style="padding:14px">
        <div class="hstack" style="justify-content:space-between;margin-bottom:10px">
          <span class="t-xs" style="font-weight:600"><span dir="ltr">#${o.id}</span> · ${o.ts}</span>
          <span class="badge ${st.c}">${st.n}</span>
        </div>
        <div class="hstack" style="gap:10px">
          <div class="thumb" style="width:46px;height:46px;border-radius:12px">${ic((PARTS.find(x=>x.k===o.part)||{}).i||'box',20)}</div>
          <div class="grow">
            <div style="font-size:14.5px;font-weight:600">${partName(o.part)} ${o.model} × ${o.qty}</div>
            <div class="t-xs" style="margin-top:3px;font-weight:500">${s.name} · ${s.unit}</div>
          </div>
          <div class="num" style="font-size:17px;font-weight:700">${money(o.total)}</div>
        </div>
        <div class="divider" style="margin:12px 0"></div>
        <div class="hstack" style="justify-content:space-between">
          <span class="badge ${o.pay==='cash'?'badge-grey':o.pay==='account'?'badge-warn':'badge-violet'}">${PAY[o.pay]}${o.pay!=='cash'&&rest?` · باقي ${money(rest)}`:''}</span>
          ${o.status==='ready'?`<button class="btn btn-primary btn-sm" data-a="pickup" data-id="${o.id}">أكد الاستلام</button>`
            :o.status==='pending'?`<button class="btn btn-ghost btn-sm" data-a="cancel-order" data-id="${o.id}">إلغاء</button>`
            :`<button class="btn btn-quiet btn-sm" data-a="order-info" data-id="${o.id}">التفاصيل</button>`}
        </div>
      </div>`}).join('')}</div>`: `
      <div class="card" style="text-align:center;padding:36px 20px">
        <div style="color:var(--t3);margin-bottom:10px">${ic('receipt',30)}</div>
        <div class="h-md">مفيش أوردرات هنا</div>
        <p class="t-sm" style="margin:6px 0 16px">دور على قطعة ناقصة واطلبها من محلات المجمع.</p>
        <button class="btn btn-primary btn-sm" style="margin:0 auto" data-a="go" data-to="#/search">دور على قطعة</button>
      </div>`}
  </div>`,{active:'#/orders'});
}

/* ---------------- admin ---------------- */
function vAdmin(){
  const paid = ADMIN_SHOPS.filter(s=>s.sub==='paid').length;
  const trial = ADMIN_SHOPS.filter(s=>s.sub==='trial').length;
  return view(`
  ${appbar({title:'لوحة الإدارة',sub:'كل المحلات والأوردرات',back:true,backTo:'#/shop',
    action:`<span class="badge badge-violet">${ic('shield',12)} أدمن</span>`})}
  <div class="scroll">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[['38','محل في السوق'],['126','أوردر النهاردة'],[String(paid),'اشتراك مدفوع'],[String(trial),'في التجربة']].map(([v,l])=>`
        <div class="card" style="padding:14px">
          <div class="num" style="font-size:22px;font-weight:700;letter-spacing:-.6px">${v}</div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${l}</div>
        </div>`).join('')}
    </div>

    <div class="seg" style="margin:16px 0 14px">
      ${[['shops','المحلات'],['orders','الأوردرات'],['subs','الاشتراكات']].map(([k,n])=>
        `<button class="${S.adminTab===k?'on':''}" data-a="admin-tab" data-v="${k}">${n}</button>`).join('')}
    </div>

    ${S.adminTab==='shops'?`
      <div class="stack">
        ${ADMIN_SHOPS.map(s=>`
          <div class="card" style="padding:14px">
            <div class="hstack" style="gap:10px">
              <div style="width:38px;height:38px;border-radius:12px;background:var(--ink-2);display:grid;place-items:center;font-size:14px;font-weight:700;color:var(--t2)">${shopById(s.id).initial}</div>
              <div class="grow">
                <div style="font-size:14px;font-weight:600">${s.name}</div>
                <div class="t-xs" style="margin-top:2px;font-weight:500">${s.unit} · ${s.orders} أوردر</div>
              </div>
              <span class="badge ${s.sub==='paid'?'badge-mint':s.sub==='trial'?'badge-warn':'badge-danger'}">${s.sub==='paid'?'مدفوع':s.sub==='trial'?`تجربة · ${s.days} يوم`:'متوقف'}</span>
            </div>
          </div>`).join('')}
      </div>`:''}

    ${S.adminTab==='orders'?`
      <div class="stack">
        ${[['#A-1042','محل النور للموبايل','شاشة iPhone 12',2650,'pending'],
           ['#A-1041','المركز الذهبي','بطارية iPhone 11',1200,'ready'],
           ['#A-1040','سمارت لاين','سوكت شحن Type-C',360,'picked'],
           ['#A-1039','موبايلات الأوقاف','بوردة iPhone 12',4200,'pending']].map(([id,sh,item,total,st])=>`
          <div class="card" style="padding:14px">
            <div class="hstack" style="justify-content:space-between;margin-bottom:8px">
              <span class="t-xs" style="font-weight:600"><span dir="ltr">${id}</span></span>
              <span class="badge ${STATUS[st].c}">${STATUS[st].n}</span>
            </div>
            <div class="hstack" style="justify-content:space-between">
              <div>
                <div style="font-size:14px;font-weight:600">${item}</div>
                <div class="t-xs" style="margin-top:2px;font-weight:500">${sh}</div>
              </div>
              <div class="num" style="font-size:16px;font-weight:700">${money(total)}</div>
            </div>
          </div>`).join('')}
      </div>`:''}

    ${S.adminTab==='subs'?`
      <div class="stack">
        ${ADMIN_SHOPS.map(s=>`
          <div class="card" style="padding:14px">
            <div class="hstack" style="gap:10px">
              <div class="grow">
                <div style="font-size:14px;font-weight:600">${s.name}</div>
                <div class="t-xs" style="margin-top:2px;font-weight:500">${s.sub==='paid'?'مدفوع لحد 30 يناير':s.sub==='trial'?`تجربة مجانية · باقي ${s.days} يوم`:'التجربة خلصت'}</div>
              </div>
              ${s.sub==='expired'
                ? `<button class="btn btn-primary btn-sm" data-a="renew" data-id="${s.id}">فعّل</button>`
                : `<button class="btn btn-ghost btn-sm" data-a="renew" data-id="${s.id}">تمديد</button>`}
            </div>
          </div>`).join('')}
      </div>`:''}
    <div style="height:14px"></div>
  </div>`);
}

/* ---------------- sheets ---------------- */
function openSheet(html){
  const host=document.getElementById('sheetHost');
  host.innerHTML=`<div class="sheet-backdrop" data-a="close-sheet"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  host.classList.add('open');
}
function closeSheet(){
  const host=document.getElementById('sheetHost');
  host.classList.remove('open'); host.innerHTML='';
}
function addProductSheet(){
  const d=S.draft;
  openSheet(`
    <h3>ضيف قطعة</h3>
    <p class="lead">القطعة تظهر لكل محلات المجمع في البحث.</p>

    <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 8px 2px">نوع القطعة</span>
    <div class="chips" style="margin-bottom:14px">
      ${PARTS.map(p=>`<button class="chip ${d.part===p.k?'active':''}" data-a="draft-part" data-v="${p.k}">${p.n}</button>`).join('')}
    </div>

    <label class="field"><span class="lbl">موديل الموبايل</span>
      <input class="input" id="d-model" placeholder="مثال: iPhone 12" value="${esc(d.model)}"
        oninput="S.draft.model=this.value"></label>

    <div class="row-2">
      <label class="field"><span class="lbl">السعر (ج.م)</span>
        <input class="input num" id="d-price" inputmode="numeric" placeholder="0" value="${esc(d.price)}"
          oninput="S.draft.price=this.value.replace(/[^0-9]/g,'')"></label>
      <div class="field"><span class="lbl">الكمية</span>
        <div class="stepper" style="min-height:52px">
          <button data-a="draft-qty" data-v="+">+</button>
          <span class="val num">${d.qty}</span>
          <button data-a="draft-qty" data-v="-">−</button>
        </div>
      </div>
    </div>

    <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:4px 0 8px 2px">أصلي ولا كوبي</span>
    <div class="seg" style="margin-bottom:16px">
      <button class="${d.cond==='original'?'on':''}" data-a="draft-cond" data-v="original">أصلي</button>
      <button class="${d.cond==='copy'?'on':''}" data-a="draft-cond" data-v="copy">كوبي</button>
    </div>

    <button class="card" style="width:100%;border-style:dashed;border-color:rgba(255,255,255,.18);display:flex;gap:12px;align-items:center;margin-bottom:16px" data-a="draft-photo">
      <div class="thumb" style="width:52px;height:52px">${ic(d.photo?'check':'camera',22)}</div>
      <div style="text-align:right" class="grow">
        <div style="font-size:14px;font-weight:600">${d.photo?'الصورة اتضافت':'صوّر القطعة'}</div>
        <div class="t-xs" style="margin-top:2px;font-weight:500">${d.photo?'اضغط تغيّرها':'صورة واحدة تكفي'}</div>
      </div>
    </button>

    <button class="btn btn-primary" data-a="save-product">أضف القطعة للمحل</button>
  `);
}
function filtersSheet(){
  openSheet(`
    <h3>فلتر النتايج</h3>
    <p class="lead">ظبط البحث على مزاجك.</p>
    <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 8px 2px">الترتيب</span>
    <div class="stack" style="margin-bottom:16px">
      ${[['near','الأقرب ليك','pin'],['cheap','الأرخص الأول','tag'],['rate','الأعلى تقييم','star']].map(([k,n,i])=>`
        <button class="card" style="text-align:right;display:flex;gap:10px;align-items:center;${S.sort===k?'border-color:rgba(46,217,195,.5)':''}" data-a="sort" data-v="${k}">
          <div style="width:34px;height:34px;border-radius:11px;background:${S.sort===k?'var(--grad)':'var(--ink-2)'};display:grid;place-items:center;color:${S.sort===k?'var(--ongrad)':'var(--t2)'}">${ic(i,17)}</div>
          <span class="grow" style="font-size:14px;font-weight:600">${n}</span>
          ${S.sort===k?`<span style="color:var(--turq)">${ic('check',18,2.4)}</span>`:''}
        </button>`).join('')}
    </div>
    <button class="btn btn-primary" data-a="close-sheet">تمام</button>
  `);
}
function successSheet(order){
  openSheet(`
    <div style="text-align:center;padding:8px 0 4px">
      <div style="width:64px;height:64px;border-radius:22px;background:var(--grad);display:grid;place-items:center;color:var(--ongrad);margin:0 auto 14px;box-shadow:0 14px 34px rgba(46,217,195,.3)">${ic('check',32,2.6)}</div>
      <h3 style="margin-bottom:6px">الأوردر اتبعت</h3>
      <p class="lead" style="margin-bottom:4px">رقم الأوردر <span class="num" dir="ltr" style="color:var(--t1);font-weight:700">#${order.id}</span></p>
      <p class="t-sm" style="margin:0 0 18px">المحل هيجهز القطعة، وهتلاقيها في أوردراتك.</p>
    </div>
    <div class="card" style="margin-bottom:14px">
      <div class="hstack" style="justify-content:space-between;margin-bottom:6px">
        <span class="t-sm">${partName(order.part)} ${order.model} × ${order.qty}</span>
        <span class="num" style="font-weight:700">${money(order.total)}</span>
      </div>
      <div class="hstack" style="justify-content:space-between">
        <span class="t-xs" style="font-weight:500">${shopById(order.shop).name} · ${shopById(order.shop).unit}</span>
        <span class="badge ${order.pay==='cash'?'badge-grey':'badge-warn'}">${PAY[order.pay]}</span>
      </div>
    </div>
    <button class="btn btn-primary" data-a="after-order">شوف أوردراتي</button>
    <button class="btn btn-quiet" data-a="close-sheet">تمام</button>
  `);
}

/* ---------------- interactions ---------------- */
function renderKeepFocus(){
  const el=document.activeElement;
  const id=el&&el.id, pos=el&&el.selectionStart;
  const sc=document.querySelector('.scroll');
  const top=sc?sc.scrollTop:0;
  render();
  const sc2=document.querySelector('.scroll');
  if(sc2) sc2.scrollTop=top;
  if(id){
    const n=document.getElementById(id);
    if(n){ n.focus(); try{ n.setSelectionRange(pos,pos); }catch(e){} }
  }
}

let installEvent=null;
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); installEvent=e; });

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');
  if(!el) return;
  const a=el.dataset.a, v=el.dataset.v, id=el.dataset.id, to=el.dataset.to;

  switch(a){
    case 'go':
      if(location.hash===to){ render(); } else { location.hash=to; }
      break;
    case 'close-sheet': closeSheet(); break;
    case 'auth-mode': authMode=v; render(); break;
    case 'type-pick':
      el.classList.toggle('active'); break;
    case 'signup':
    case 'login':
      S.logged=true; save(); closeSheet();
      location.hash='#/shop'; toast('أهلاً بيك في السوق'); break;
    case 'forgot': toast('هيوصلك كود على رقمك'); break;
    case 'install':
      if(installEvent){ installEvent.prompt(); installEvent=null; }
      else toast('من قائمة المتصفح: إضافة إلى الشاشة الرئيسية');
      break;
    case 'soon': toast('هيوصلك تنبيه أول ما يتوفر'); break;
    case 'clear-q': S.query=''; save(); render(); break;
    case 'part': S.part=v; save(); render(); break;
    case 'cond': S.cond=v; save(); render(); break;
    case 'filters': filtersSheet(); break;
    case 'sort': S.sort=v; save(); closeSheet(); render(); break;
    case 'reset-filters': S.part='all'; S.cond='all'; S.query=''; save(); render(); break;

    case 'addprod': addProductSheet(); break;
    case 'draft-part': S.draft.part=v; addProductSheet(); break;
    case 'draft-cond': S.draft.cond=v; addProductSheet(); break;
    case 'draft-qty':
      S.draft.qty=Math.max(1,Math.min(99,S.draft.qty+(v==='+'?1:-1)));
      addProductSheet(); break;
    case 'draft-photo': S.draft.photo=!S.draft.photo; addProductSheet(); break;
    case 'save-product': {
      const d=S.draft;
      if(!d.model.trim()){ toast('اكتب موديل الموبايل'); return; }
      if(!Number(d.price)){ toast('اكتب السعر'); return; }
      const np={id:'n'+Date.now(), shop:'nour', part:d.part, model:d.model.trim(),
                price:Number(d.price), qty:d.qty, cond:d.cond};
      S.products.unshift(np); save(); closeSheet(); render();
      toast('القطعة اتضافت لمحلك');
      break;
    }

    case 'qty':
      S.order.qty=Math.max(1,Math.min(99,S.order.qty+(v==='+'?1:-1))); save(); render(); break;
    case 'pay': S.order.pay=v; save(); render(); break;
    case 'place-order': {
      const p=prodById(el.dataset.p);
      const total=p.price*S.order.qty;
      const paid=S.order.pay==='cash'?total:S.order.pay==='account'?0:Math.min(Number(S.order.paid||0),total);
      const o={id:'A-'+Math.floor(1040+Math.random()*400), shop:p.shop, part:p.part, model:p.model,
               qty:S.order.qty, total, pay:S.order.pay, paid, status:'pending', ts:'النهاردة · دلوقتي'};
      S.orders.unshift(o); save();
      successSheet(o);
      break;
    }
    case 'after-order': closeSheet(); location.hash='#/orders'; break;

    case 'kh-filter': S.khaznaFilter=v; save(); render(); break;
    case 'ord-filter': S.ordersFilter=v; save(); render(); break;
    case 'pickup': {
      const o=S.orders.find(x=>x.id===id);
      if(o){ o.status='picked'; if(o.pay==='cash') o.paid=o.total; save(); render(); toast('تم الاستلام · الأوردر اتقفل'); }
      break;
    }
    case 'cancel-order': {
      const o=S.orders.find(x=>x.id===id);
      if(o){ o.status='cancelled'; save(); render(); toast('الأوردر اتلغى'); }
      break;
    }
    case 'order-info': toast('تفاصيل الأوردر هتظهر هنا'); break;

    case 'admin-tab': S.adminTab=v; save(); render(); break;
    case 'renew': {
      const s=ADMIN_SHOPS.find(x=>x.id===id);
      if(s){ s.sub='paid'; render(); toast('اتمدد 30 يوم'); }
      break;
    }
  }
});

/* ---------------- boot ---------------- */
if(!location.hash) location.hash='#/login';
render();

if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

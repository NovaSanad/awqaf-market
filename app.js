/* ============================================================
   Awqaf Market — app shell, router and shared pieces
   ============================================================ */

import {
  auth, db, nowISO, daysLeft, normPhone,
  watchAuth, signUpShop, signInShop, signOutUser,
  watchShop, watchAllShops, updateShop, syncTrialState,
  watchMyProducts, watchAllProducts, addProduct, deleteProduct,
  watchMyCategories, watchAllCategories, addCategory, renameCategory, deleteCategory,
  createOrder, watchOutgoingOrders, watchIncomingOrders, watchAllOrders, updateOrder,
  watchTheme, saveTheme, DEFAULT_THEME,
  adminDocExists, adminSignIn, createAdmin, isCurrentUserAdmin
} from "./data.js";

/* ---------------- icons ---------------- */
const P = {
  store:'M4 10.5 5.6 4.6A1.5 1.5 0 0 1 7 3.5h10a1.5 1.5 0 0 1 1.4 1.1L20 10.5M4 10.5v8a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5v-8M4 10.5h16M9.5 20v-5h5v5',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.6-3.6',
  receipt:'M6 3.5h12v17l-3-2-3 2-3-2-3 2v-17ZM9 8h6M9 12h6',
  wallet:'M4 8.5A2.5 2.5 0 0 1 6.5 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5v-8ZM4 9h13.5M16.5 13.5h.01',
  shield:'M12 3.5 5 6.2v5.1c0 4.3 2.9 7.4 7 9.2 4.1-1.8 7-4.9 7-9.2V6.2L12 3.5Z',
  plus:'M12 5v14M5 12h14', minus:'M5 12h14',
  back:'M9.5 5.5 16 12l-6.5 6.5', next:'M14.5 5.5 8 12l6.5 6.5',
  star:'M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9L12 3.6Z',
  camera:'M4 8.5h2.6L8 6h8l1.4 2.5H20v11H4v-11ZM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z',
  filter:'M4 6h16M7 12h10M10 18h4',
  lock:'M6.5 10.5h11v9h-11v-9ZM9 10.5V8a3 3 0 0 1 6 0v2.5',
  check:'M5 12.5 10 17.5 19 7', x:'M6 6l12 12M18 6 6 18',
  phone:'M7 3.5h10v17H7v-17ZM10.5 17.5h3',
  pin:'M12 21s6.5-6.2 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 14.8 12 21 12 21Z M12 13.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z',
  bell:'M6.5 17V11a5.5 5.5 0 0 1 11 0v6M4.5 17h15M10 20h4',
  box:'M4 8.5 12 4.5l8 4v7l-8 4-8-4v-7ZM4 8.5l8 4 8-4M12 12.5v8',
  tag:'M4 11V4.5h6.5L20 14l-6 6L4 11ZM8 8h.01',
  sliders:'M5 8h9M17 8h2M5 16h3M11 16h8M14 5v6M8 13v6',
  clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3.2 2',
  users:'M9 12a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8ZM2.8 20c.9-3 3.3-4.6 6.2-4.6s5.3 1.6 6.2 4.6M16 5.6a3.2 3.2 0 0 1 0 6.3M17.5 15.6c2 .5 3.4 2 3.9 4.4',
  download:'M12 4v10M8 10.5l4 4 4-4M5 19.5h14',
  trash:'M5 7h14M9.5 7V5h5v2M7 7l1 13h8l1-13M10.5 11v5M13.5 11v5',
  logout:'M15 5.5H19v13h-4M11 8l-4 4 4 4M7 12h9',
  paint:'M5 7.5A2.5 2.5 0 0 1 7.5 5H17a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7.5A2.5 2.5 0 0 1 5 15.5v-8ZM9 21h6'
};
function ic(n, s = 20, w = 1.7) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${(P[n] || '').split(' M').map((d, i) => `<path d="${i ? 'M' + d : d}"/>`).join('')}</svg>`;
}

/* ---------------- domain constants ---------------- */
export const PARTS = [
  { k: 'screen', n: 'شاشة', i: 'phone' },
  { k: 'battery', n: 'بطارية', i: 'box' },
  { k: 'socket', n: 'سوكت شحن', i: 'tag' },
  { k: 'camera', n: 'كاميرا', i: 'camera' },
  { k: 'board', n: 'بوردة', i: 'sliders' },
  { k: 'back', n: 'غطاء خلفي', i: 'box' },
  { k: 'flex', n: 'فليكس', i: 'tag' },
  { k: 'speaker', n: 'سبيكر / مايك', i: 'bell' },
  { k: 'touch', n: 'تاتش', i: 'phone' }
];
const partName = (k) => (PARTS.find((p) => p.k === k) || { n: 'قطعة' }).n;
const partIcon = (k) => (PARTS.find((p) => p.k === k) || { i: 'box' }).i;
const SHOP_TYPES = ['جملة', 'قطع غيار', 'تجزئة', 'صيانة', 'الكل'];
const STATUS = {
  pending:   { n: 'قيد الانتظار',  c: 'badge-warn' },
  ready:     { n: 'جاهز للاستلام', c: 'badge-turq' },
  picked:    { n: 'تم الاستلام',   c: 'badge-mint' },
  cancelled: { n: 'ملغي',          c: 'badge-danger' }
};
const PAY = { cash: 'كاش دلوقتي', account: 'على الحساب', partial: 'دفع جزء' };
const SUB = {
  trial:   { n: 'تجربة',  c: 'badge-warn' },
  active:  { n: 'مشترك',  c: 'badge-mint' },
  expired: { n: 'منتهي',  c: 'badge-danger' }
};

/* ---------------- state ---------------- */
const S = {
  user: null,
  shop: null,
  myProducts: [],
  allProducts: [],
  myCategories: [],
  allCategories: [],
  allShops: [],
  outOrders: [],
  inOrders: [],
  allOrders: [],
  theme: { ...DEFAULT_THEME },
  admin: { isAdmin: false, exists: null, checked: false, error: '' },
  ready: false,
  ui: { authMode: 'new', busy: false, error: '' },
  search: { q: '', cat: 'all', cond: 'all', sort: 'name' },
  order: { qty: 1, pay: 'cash', paid: '' },
  draft: { categoryId: '', name: '', model: '', price: '', qty: 1, cond: 'original', image: '' },
  catDraft: { mode: 'add', id: '', name: '' },
  adminTab: 'shops',
  ordersTab: 'out',
  khaznaTab: 'all',
  toast: ''
};
window.__awqaf = S; // handy in the console while testing

/* ---------------- helpers ---------------- */
const money = (n) => Number(n || 0).toLocaleString('en-US') + ' ج.م';
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shopById = (id) => S.allShops.find((s) => s.id === id) || (S.shop && S.shop.id === id ? S.shop : null);
const fmtDay = (iso) => { try { return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(new Date(iso)); } catch (e) { return ''; } };
const timeAgo = (iso) => {
  if (!iso) return '';
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (d < 1) return 'دلوقتي';
  if (d < 60) return `قبل ${d} دقيقة`;
  const h = Math.floor(d / 60);
  if (h < 24) return `قبل ${h} ساعة`;
  const days = Math.floor(h / 24);
  return days === 1 ? 'امبارح' : `قبل ${days} يوم`;
};
function toast(msg) {
  S.toast = msg;
  const el = document.getElementById('toast');
  if (el) {
    el.innerHTML = ic('check', 16) + `<span>${esc(msg)}</span>`;
    el.classList.add('on');
  }
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { S.toast = ''; el && el.classList.remove('on'); }, 2400);
}
function errMsg(e) {
  const c = (e && e.code) || '';
  if (c.includes('email-already-in-use')) return 'الرقم ده متسجل قبل كده — جرّب تدخل';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'الرقم أو كلمة السر غلط';
  if (c.includes('weak-password')) return 'كلمة السر 6 حروف أو أرقام على الأقل';
  if (c.includes('invalid-email') || c.includes('missing-phone')) return 'اكتب رقم موبايل صح';
  if (c.includes('too-many-requests')) return 'محاولات كتير — استنى شوية وجرّب تاني';
  if (c.includes('network')) return 'النت واقف — جرّب تاني';
  if (c.includes('permission-denied')) return 'مش مسموح بالعملية دي';
  return (e && e.message) ? e.message : 'حصلت مشكلة — جرّب تاني';
}

/* ---------------- theme ---------------- */
function applyTheme(t) {
  const theme = { ...DEFAULT_THEME, ...(t || {}) };
  S.theme = theme;
  const html = document.documentElement;
  html.dataset.mode = theme.mode || 'black';
  html.dataset.bg = theme.background || 'black';
  html.dataset.primary = theme.primary || 'turquoise';
  if ((theme.background || 'black') === 'gradient') {
    html.style.setProperty('--ink-0', theme.mode === 'light' ? '#EAF6F3' : '#07090A');
    document.body.style.backgroundImage = `radial-gradient(1200px 700px at 20% -10%, color-mix(in srgb, var(--p1) 30%, transparent), transparent 60%), radial-gradient(900px 600px at 90% 110%, color-mix(in srgb, var(--p2) 22%, transparent), transparent 65%)`;
  } else {
    html.style.removeProperty('--ink-0');
    document.body.style.backgroundImage = '';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(html).getPropertyValue('--ink-0').trim() || '#060708');
}

/* ---------------- shell ---------------- */
const TABS = [
  { r: '#/shop',   n: 'محلي',    i: 'store' },
  { r: '#/search', n: 'دور',     i: 'search' },
  { r: '#/orders', n: 'أوردراتي', i: 'receipt' },
  { r: '#/khazna', n: 'خزنتي',   i: 'wallet' }
];
function tabbar(active) {
  return `<nav class="tabbar">${TABS.map((t) => `
    <button class="tab ${active === t.r ? 'on' : ''}" data-a="go" data-to="${t.r}">
      ${ic(t.i, 22)}<span>${t.n}</span><span class="tabdot"></span>
    </button>`).join('')}</nav>`;
}
function appbar({ title, sub, back, action, backTo = '#/shop' }) {
  return `<header class="appbar">
    ${back ? `<button class="iconbtn plain" data-a="go" data-to="${backTo}">${ic('back', 22)}</button>` : ''}
    <div class="grow">
      <h1 style="font-size:${back ? 19 : 22}px">${title}</h1>
      ${sub ? `<span class="sub">${sub}</span>` : ''}
    </div>
    ${action || ''}
  </header>`;
}
const view = (inner, { active = null } = {}) =>
  `<div class="view">${inner}${active ? tabbar(active) : ''}</div>`;

function emptyState({ icon = 'box', title, text, action = '' }) {
  return `<div class="card" style="text-align:center;padding:34px 20px">
    <div style="color:var(--t3);margin-bottom:10px">${ic(icon, 30)}</div>
    <div class="h-md">${title}</div>
    ${text ? `<p class="t-sm" style="margin:6px 0 0">${text}</p>` : ''}
    ${action}
  </div>`;
}

/* ---------------- router ---------------- */
let unsubs = [];
function clearSubs() { unsubs.forEach((u) => { try { u && u(); } catch (e) {} }); unsubs = []; }

function render() {
  const raw = location.hash.replace(/^#/, '') || '/shop';
  const [path] = raw.split('?');
  const seg = path.split('/').filter(Boolean);
  const app = document.getElementById('app');
  if (!app) return;

  const keep = {};
  app.querySelectorAll('input[id],select[id],textarea[id]').forEach((el) => { keep[el.id] = el.value; });
  const scrollEl = app.querySelector('.scroll');
  const scrollTop = scrollEl ? scrollEl.scrollTop : 0;

  let html = '';
  const route = seg[0] || 'shop';

  if (!S.user && route !== 'login' && route !== 'screens') { location.hash = '#/login'; return; }
  if (S.user && S.admin.isAdmin && !['admin', 'screens', 'login'].includes(route)) { location.hash = '#/admin'; return; }

  switch (route) {
    case 'login':   html = vLogin(); break;
    case 'screens': html = vScreens(); break;
    case 'shop':    html = vShop(); break;
    case 'search':  html = vSearch(); break;
    case 'store':   html = vStore(seg[1]); break;
    case 'order':   html = vOrder(seg[1]); break;
    case 'orders':  html = vOrders(); break;
    case 'khazna':  html = vKhazna(); break;
    case 'admin':   html = vAdmin(); break;
    default:        html = S.user ? vShop() : vLogin();
  }
  app.innerHTML = html;
  const sc = app.querySelector('.scroll');
  if (sc) sc.scrollTop = scrollTop;
  Object.entries(keep).forEach(([id, v]) => { const el = document.getElementById(id); if (el && !el.value && v) el.value = v; });
  closeSheet();
}
window.addEventListener('hashchange', render);

/* ---------------- login ---------------- */
function vLogin() {
  const isNew = S.ui.authMode === 'new';
  return view(`
  <div class="scroll safe-top" style="padding-top:22px">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px">
      <div style="width:58px;height:58px;border-radius:18px;background:var(--grad);display:grid;place-items:center;color:var(--ongrad);box-shadow:0 12px 30px color-mix(in srgb,var(--p1) 30%,transparent)">
        ${ic('store', 30, 2)}
      </div>
      <div>
        <div class="h-lg">سوق الأوقاف</div>
        <div class="t-xs" style="margin-top:2px">مجمع الأوقاف · كفر الشيخ</div>
      </div>
    </div>

    <h2 class="h-xl" style="margin-bottom:6px;font-size:26px">${isNew ? 'افتح محلك في السوق' : 'ادخل على محلك'}</h2>
    <p class="t-sm" style="margin:0 0 16px">قطع غيار الموبايل بين محلات المجمع. تسأل، تلاقي، تستلم من المحل.</p>

    <div class="seg grad" style="margin-bottom:14px">
      <button class="${isNew ? 'on' : ''}" data-a="auth-mode" data-v="new">حساب جديد</button>
      <button class="${isNew ? '' : 'on'}" data-a="auth-mode" data-v="login">دخول</button>
    </div>

    ${S.ui.error ? `<div class="card" style="border-color:color-mix(in srgb,var(--danger) 45%,transparent);background:color-mix(in srgb,var(--danger) 8%,transparent);padding:12px 14px;margin-bottom:12px;font-size:13px;color:var(--danger)">${esc(S.ui.error)}</div>` : ''}

    ${isNew ? `
      <label class="field"><span class="lbl">اسم المحل</span>
        <input class="input" id="f-shop" placeholder="مثال: محل النور للموبايل"></label>
      <label class="field"><span class="lbl">رقم الموبايل</span>
        <input class="input num" id="f-phone" inputmode="tel" placeholder="01xxxxxxxxx"></label>

      <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 7px 2px">مكان المحل في الأوقاف</span>
      <div class="row-2" style="margin-bottom:12px">
        <select class="input" id="f-floor">
          <option>الدور الأرضي</option><option>الدور الأول</option><option>الدور الثاني</option>
        </select>
        <input class="input num" id="f-unit" placeholder="رقم المحل" inputmode="numeric">
      </div>

      <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 8px 2px">نوع الشغل</span>
      <div class="chips" id="f-type" style="margin-bottom:14px">
        ${SHOP_TYPES.map((t, i) => `<button class="chip ${i === 1 ? 'active' : ''}" data-a="type-pick">${t}</button>`).join('')}
      </div>

      <label class="field"><span class="lbl">كلمة السر</span>
        <input class="input" id="f-pass" type="password" placeholder="6 حروف على الأقل"></label>

      <button class="btn btn-primary" style="margin-top:4px" data-a="signup" ${S.ui.busy ? 'disabled' : ''}>
        ${S.ui.busy ? 'لحظة…' : 'اعمل حساب مجاني'}
      </button>
      <p class="t-xs" style="text-align:center;margin:12px 0 0;line-height:1.7">أول 30 يوم مجاني · بعدها الاشتراك كاش للأدمن</p>
    ` : `
      <label class="field"><span class="lbl">رقم الموبايل</span>
        <input class="input num" id="f-phone" inputmode="tel" placeholder="01xxxxxxxxx"></label>
      <label class="field"><span class="lbl">كلمة السر</span>
        <input class="input" id="f-pass" type="password" placeholder="••••••••"></label>
      <button class="btn btn-primary" style="margin-top:4px" data-a="login" ${S.ui.busy ? 'disabled' : ''}>
        ${S.ui.busy ? 'لحظة…' : 'دخول'}
      </button>
    `}

    <div class="pill-note" style="margin-top:18px">
      ${ic('lock', 16)}
      <span>محلك بياناته لوحدك. مفيش محل تاني يشوف خزنتك ولا أوردراتك.</span>
    </div>

    <div class="fade-line"></div>
    <div class="stack" style="gap:8px">
      <button class="btn btn-ghost" style="min-height:48px;font-size:14px" data-a="install">${ic('download', 18)} ثبّت التطبيق على شاشتك</button>
      <button class="btn btn-quiet" data-a="go" data-to="#/admin">${ic('shield', 16)} دخول الأدمن</button>
    </div>
  </div>`);
}

/* ---------------- screens index ---------------- */
function vScreens() {
  const items = [
    ['#/login', 'تسجيل / حساب جديد', 'اسم المحل، المكان، النوع، الموبايل'],
    ['#/shop', 'صفحة محلي', 'منتجاتي + إضافة قطعة'],
    ['#/search', 'البحث', 'موديل أو قطعة + فلتر أصلي/كوبي'],
    ['#/orders', 'أوردراتي', 'اللي طلبته واللي اتطلب مني'],
    ['#/khazna', 'خزنتي', 'فلوسك عند المحلات — خاصة بيك'],
    ['#/admin', 'لوحة الأدمن', 'المحلات، الاشتراكات، الأوردرات، الثيم']
  ];
  return view(`
  ${appbar({ title: 'الشاشات', sub: 'كل شاشة ببياناتها الحقيقية', back: true, backTo: S.user ? '#/shop' : '#/login' })}
  <div class="scroll">
    <div class="stack">
      ${items.map(([to, t, d], i) => `
        <button class="card" style="text-align:right;display:flex;gap:12px;align-items:center" data-a="go" data-to="${to}">
          <div style="width:34px;height:34px;border-radius:11px;background:var(--grad-soft);border:1px solid color-mix(in srgb,var(--p1) 25%,transparent);display:grid;place-items:center;font-size:13px;font-weight:700;color:var(--p1)">${i + 1}</div>
          <div class="grow">
            <div class="h-md" style="font-size:15px">${t}</div>
            <div class="t-xs" style="margin-top:3px;font-weight:500">${d}</div>
          </div>
          <span style="color:var(--t3)">${ic('next', 18)}</span>
        </button>`).join('')}
    </div>
    <button class="btn btn-ghost" style="margin-top:12px;font-size:14px" data-a="sys">نظام الألوان والخط</button>
    <p class="t-xs" style="text-align:center;margin:14px 0 0;line-height:1.8">بيانات حقيقية على Firebase · مفيش بيانات تجريبية</p>
  </div>`);
}

/* ---------------- my shop ---------------- */
function shopStatusBadge(shop) {
  if (!shop) return '';
  if (shop.status === 'blocked') return `<span class="badge badge-danger"><span class="dot"></span>موقوف</span>`;
  if (shop.status === 'pending') return `<span class="badge badge-warn"><span class="dot"></span>قيد المراجعة</span>`;
  return `<span class="badge badge-mint"><span class="dot"></span>مفعّل</span>`;
}
function subBadge(shop) {
  const st = SUB[shop.subscriptionStatus] || SUB.trial;
  const left = daysLeft(shop.trialEndDate);
  const extra = shop.subscriptionStatus === 'trial' ? ` · باقي ${left > 0 ? left : 0} يوم`
              : shop.subscriptionStatus === 'active' ? ` · لحد ${fmtDay(shop.trialEndDate)}` : '';
  return `<span class="badge ${st.c}">${st.n}${extra}</span>`;
}
function itemThumb(p, size = 58) {
  if (p.image) {
    return `<div class="thumb" style="width:${size}px;height:${size}px;padding:0;overflow:hidden;border-radius:14px"><img src="${p.image}" alt="" style="width:100%;height:100%;object-fit:cover"></div>`;
  }
  return `<div class="thumb ${p.cond === 'copy' ? 'v2' : ''}" style="width:${size}px;height:${size}px">${ic('box', size > 50 ? 24 : 20)}</div>`;
}

function vShop() {
  if (!S.shop) {
    return view(`
    ${appbar({ title: 'محلي', action: `<button class="iconbtn" data-a="logout">${ic('logout', 20)}</button>` })}
    <div class="scroll with-tab">
      ${emptyState({ icon: 'store', title: 'بنحمّل بيانات محلك…', text: 'لو فضلت كده، جرّب تحدّث الصفحة.' })}
    </div>`, { active: '#/shop' });
  }
  const s = S.shop;
  const cats = S.myCategories.slice().sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
  const expired = s.subscriptionStatus === 'expired';
  const blocked = s.status === 'blocked';
  const itemsIn = (catId) => S.myProducts.filter((p) => p.categoryId === catId);
  return view(`
  ${appbar({ title: 'محلي', sub: s.name, action: `<button class="iconbtn" data-a="logout" title="خروج">${ic('logout', 20)}</button>` })}
  <div class="scroll with-tab">

    <div class="card glow">
      <div class="hstack" style="gap:12px">
        <div style="width:52px;height:52px;border-radius:16px;background:var(--grad);display:grid;place-items:center;color:var(--ongrad);font-size:20px;font-weight:700">${esc((s.name || '؟').trim().charAt(0))}</div>
        <div class="grow">
          <div style="font-size:17px;font-weight:700;letter-spacing:-.2px">${esc(s.name)}</div>
          <div class="t-xs" style="margin-top:3px;font-weight:500">${esc(s.location || '')}</div>
        </div>
        ${shopStatusBadge(s)}
      </div>
      <div class="hstack" style="margin-top:14px;gap:8px;flex-wrap:wrap">
        ${subBadge(s)}
        ${s.type ? `<span class="badge badge-grey">${esc(s.type)}</span>` : ''}
        <span class="badge badge-grey" dir="ltr">${esc(s.phone || '')}</span>
      </div>
    </div>

    ${blocked ? `<div class="card" style="margin-top:12px;border-color:color-mix(in srgb,var(--danger) 45%,transparent)">
      <div class="h-md" style="color:var(--danger)">محلك موقوف</div>
      <p class="t-sm" style="margin:6px 0 0">كلم أدمن السوق عشان يفعّله تاني. بياناتك كلها محفوظة.</p></div>` : ''}

    ${expired && !blocked ? `<div class="card" style="margin-top:12px;border-color:color-mix(in srgb,var(--warn) 45%,transparent)">
      <div class="h-md" style="color:var(--warn)">التجربة خلصت</div>
      <p class="t-sm" style="margin:6px 0 0">الاشتراك 30 يوم كاش للأدمن. لحد ما تجدده، قطعك مش بتظهر في البحث — وكل بياناتك محفوظة.</p></div>` : ''}

    ${s.status === 'pending' ? `<div class="pill-note" style="margin-top:12px">
      ${ic('clock', 16)}<span>محلك مستني موافقة الأدمن. تقدر تضيف أقسامك وقطعك من دلوقتي، وأول ما يفعّله تظهر لكل المحلات.</span></div>` : ''}

    <div class="shead">
      <h2>أقسامي</h2>
      <span class="count">${cats.length} قسم · ${S.myProducts.length} قطعة</span>
    </div>

    <button class="btn btn-primary" style="min-height:52px;font-size:15px;margin-bottom:12px" data-a="add-cat">
      ${ic('plus', 20, 2)} ضيف قسم جديد
    </button>

    ${cats.length ? cats.map((c) => {
      const items = itemsIn(c.id);
      return `<div class="card" style="padding:14px;margin-bottom:12px">
        <div class="hstack" style="gap:10px">
          <div style="width:38px;height:38px;border-radius:12px;background:var(--grad-soft);border:1px solid color-mix(in srgb,var(--p1) 25%,transparent);display:grid;place-items:center;color:var(--p1)">${ic('tag', 18)}</div>
          <div class="grow">
            <div style="font-size:15px;font-weight:600">${esc(c.name)}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${items.length} قطعة</div>
          </div>
          <button class="iconbtn plain" style="width:36px;height:36px" data-a="edit-cat" data-id="${c.id}">${ic('sliders', 17)}</button>
          <button class="iconbtn plain" style="width:36px;height:36px;color:var(--danger)" data-a="del-cat" data-id="${c.id}">${ic('trash', 17)}</button>
        </div>

        ${items.length ? `<div class="divider" style="margin:12px 0"></div>
          ${items.map((p) => `
            <div class="prow">
              ${itemThumb(p, 48)}
              <div class="grow">
                <div class="name" style="font-size:14px">${esc(p.name)}</div>
                <div class="t-xs" style="margin-top:2px;font-weight:500">${esc(p.model || '')} · ${p.cond === 'original' ? 'أصلي' : 'كوبي'} · ${p.qty > 0 ? 'متوفر ' + p.qty : 'خلص'}</div>
              </div>
              <div style="text-align:left">
                <div class="num" style="font-size:15px;font-weight:700">${money(p.price)}</div>
                <button class="t-xs" style="color:var(--t3);margin-top:4px" data-a="del-product" data-id="${p.id}">${ic('trash', 14)}</button>
              </div>
            </div>`).join('')}
          <button class="btn btn-ghost btn-sm" style="margin-top:10px;width:100%" data-a="add-item" data-id="${c.id}">${ic('plus', 16)} ضيف قطعة في ${esc(c.name)}</button>`
        : `<div style="margin-top:12px">
            <p class="t-xs" style="margin:0 0 10px;font-weight:500">مفيش قطع في القسم ده لسه.</p>
            <button class="btn btn-ghost btn-sm" style="width:100%" data-a="add-item" data-id="${c.id}">${ic('plus', 16)} ضيف أول قطعة</button>
          </div>`}
      </div>`;
    }).join('') : emptyState({
      icon: 'tag', title: 'مفيش أقسام لسه، ضيف قسمك الأول',
      text: 'انت اللي بتسمّي أقسامك: شاشات، بطاريات، بوردات… أي اسم تحبه.',
      action: `<button class="btn btn-primary btn-sm" style="margin:14px auto 0" data-a="add-cat">ضيف قسم</button>`
    })}

    <button class="btn btn-ghost" style="margin-top:12px" data-a="go" data-to="#/admin">${ic('shield', 18)} لوحة الإدارة</button>
  </div>`, { active: '#/shop' });
}

/* ---------------- category sheet ---------------- */
function categorySheet() {
  const d = S.catDraft;
  const editing = d.mode === 'edit';
  openSheet(`
    <h3>${editing ? 'عدّل اسم القسم' : 'قسم جديد'}</h3>
    <p class="lead">القسم بيبقى بتاع محلك انت، وأي اسم تكتبه هو اللي هيظهر.</p>
    <label class="field"><span class="lbl">اسم القسم</span>
      <input class="input" id="c-name" placeholder="مثال: شاشات" value="${esc(d.name)}"></label>
    <button class="btn btn-primary" data-a="save-cat" ${S.ui.busy ? 'disabled' : ''}>${editing ? 'احفظ الاسم' : 'أضف القسم'}</button>
    ${editing ? `<button class="btn btn-quiet" style="color:var(--danger)" data-a="del-cat" data-id="${d.id}">امسح القسم</button>` : ''}
  `);
}

/* ---------------- item sheet ---------------- */
function itemSheet() {
  const d = S.draft;
  const cat = S.myCategories.find((c) => c.id === d.categoryId);
  openSheet(`
    <h3>قطعة جديدة في ${cat ? esc(cat.name) : 'القسم'}</h3>
    <p class="lead">الصورة اختيارية — تقدر تحفظ القطعة من غيرها.</p>

    <label class="field"><span class="lbl">اسم القطعة</span>
      <input class="input" id="i-name" placeholder="مثال: شاشة iPhone 11" value="${esc(d.name)}"></label>

    <label class="field"><span class="lbl">موديل الموبايل</span>
      <input class="input" id="i-model" placeholder="مثال: iPhone 11" value="${esc(d.model)}"></label>

    <div class="row-2">
      <label class="field"><span class="lbl">السعر (ج.م)</span>
        <input class="input num" id="i-price" inputmode="numeric" placeholder="0" value="${esc(d.price)}"></label>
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
      <button class="${d.cond === 'original' ? 'on' : ''}" data-a="draft-cond" data-v="original">أصلي</button>
      <button class="${d.cond === 'copy' ? 'on' : ''}" data-a="draft-cond" data-v="copy">كوبي</button>
    </div>

    <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 8px 2px">الصورة (اختياري)</span>
    ${d.image ? `<div style="position:relative;margin-bottom:10px">
        <img src="${d.image}" alt="" style="width:100%;height:150px;object-fit:cover;border-radius:16px;border:1px solid var(--line)">
        <button class="iconbtn" style="position:absolute;top:8px;inset-inline-end:8px;width:34px;height:34px;background:rgba(0,0,0,.55);color:#fff" data-a="img-clear">${ic('x', 16)}</button>
      </div>` : ''}
    <div class="row-2" style="margin-bottom:8px">
      <button class="btn btn-ghost btn-sm" style="min-height:48px" data-a="img-camera">${ic('camera', 18)} صوّر</button>
      <button class="btn btn-ghost btn-sm" style="min-height:48px" data-a="img-file">${ic('download', 18)} من الملفات</button>
    </div>
    <button class="btn btn-quiet" style="min-height:40px" data-a="img-skip">${d.image ? 'شيل الصورة' : 'من غير صورة — كمّل'}</button>

    <input type="file" id="img-cam" accept="image/*" capture="environment" hidden>
    <input type="file" id="img-file" accept="image/*" hidden>

    <button class="btn btn-primary" style="margin-top:12px" data-a="save-item" ${S.ui.busy ? 'disabled' : ''}>${S.ui.busy ? 'بيتحفظ…' : 'أضف القطعة'}</button>
  `);
}

/* ---------------- image handling ---------------- */
function compressImage(file, cb) {
  try {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 700;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      cb(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => cb('');
    img.src = url;
  } catch (e) { cb(''); }
}

/* ---------------- search ---------------- */
function visibleShops() {
  return S.allShops.filter((s) => s.status !== 'blocked' && s.subscriptionStatus !== 'expired');
}
function offers() {
  const ok = new Set(visibleShops().map((s) => s.id));
  const q = S.search.q.trim().toLowerCase();
  return S.allProducts
    .filter((p) => p.shopId !== S.user.uid && ok.has(p.shopId))
    .filter((p) => S.search.cat === 'all' || p.categoryName === S.search.cat)
    .filter((p) => S.search.cond === 'all' || p.cond === S.search.cond)
    .filter((p) => !q || `${p.name} ${p.categoryName || ''} ${p.model || ''}`.toLowerCase().includes(q))
    .map((p) => ({ p, s: shopById(p.shopId) }))
    .filter((o) => o.s)
    .sort((a, b) => S.search.sort === 'cheap' ? a.p.price - b.p.price : (a.s.name || '').localeCompare(b.s.name || ''));
}
function availBadge(qty) {
  if (!qty) return `<span class="badge badge-danger">خلص</span>`;
  if (qty <= 2) return `<span class="badge badge-warn">آخر ${qty === 1 ? 'قطعة' : 'قطعتين'}</span>`;
  return `<span class="badge badge-mint">متوفر ${qty}</span>`;
}
function marketCategories() {
  const ok = new Set(visibleShops().map((s) => s.id));
  const names = S.allProducts.filter((p) => p.shopId !== S.user.uid && ok.has(p.shopId)).map((p) => p.categoryName).filter(Boolean);
  return [...new Set(names)].slice(0, 8);
}
function vSearch() {
  const list = offers();
  const cats = marketCategories();
  const marketEmpty = S.allProducts.filter((p) => p.shopId !== S.user.uid).length === 0;
  return view(`
  ${appbar({ title: 'دور على قطعة', sub: 'في كل محلات المجمع' })}
  <div class="scroll with-tab">
    <div style="position:relative;margin-bottom:12px">
      <div style="position:absolute;inset-inline-start:14px;top:15px;color:var(--t3)">${ic('search', 20)}</div>
      <input class="input" id="q" placeholder="اسم القطعة أو موديل الموبايل" value="${esc(S.search.q)}"
        style="padding-inline-start:44px;padding-inline-end:44px;min-height:54px">
      ${S.search.q ? `<button data-a="clear-q" style="position:absolute;inset-inline-end:12px;top:13px;color:var(--t3);width:28px;height:28px;display:grid;place-items:center">${ic('x', 16)}</button>` : ''}
    </div>

    ${cats.length ? `<div class="chips" style="margin-bottom:10px">
      <button class="chip ${S.search.cat === 'all' ? 'active' : ''}" data-a="cat" data-v="all">الكل</button>
      ${cats.map((c) => `<button class="chip ${S.search.cat === c ? 'active' : ''}" data-a="cat" data-v="${esc(c)}">${esc(c)}</button>`).join('')}
    </div>` : ''}

    <div class="hstack" style="gap:8px;margin-bottom:14px">
      <div class="seg" style="flex:1">
        <button class="${S.search.cond === 'all' ? 'on' : ''}" data-a="cond" data-v="all">الكل</button>
        <button class="${S.search.cond === 'original' ? 'on' : ''}" data-a="cond" data-v="original">أصلي</button>
        <button class="${S.search.cond === 'copy' ? 'on' : ''}" data-a="cond" data-v="copy">كوبي</button>
      </div>
      <button class="iconbtn" data-a="filters" style="width:48px;height:48px">${ic('filter', 20)}</button>
    </div>

    ${marketEmpty ? emptyState({ icon: 'search', title: 'السوق فاضي لسه', text: 'أول ما المحلات تضيف قطعها، هتلاقيها هنا.' })
    : list.length ? `
      <div class="hstack" style="justify-content:space-between;margin-bottom:10px">
        <span class="t-sm" style="font-weight:600">${list.length} عرض من ${new Set(list.map((o) => o.s.id)).size} محلات</span>
        <span class="t-xs" style="font-weight:500">${S.search.sort === 'cheap' ? 'الأرخص الأول' : 'بالاسم'}</span>
      </div>
      <div class="stack">${list.map(offerCard).join('')}</div>`
    : emptyState({ icon: 'search', title: 'مفيش نتايج', text: 'جرّب اسم تاني أو شيل الفلاتر.',
        action: `<button class="btn btn-ghost btn-sm" style="margin:14px auto 0" data-a="reset-filters">شيل الفلاتر</button>` })}
  </div>`, { active: '#/search' });
}
function offerCard({ p, s }) {
  return `<div class="card" style="padding:14px">
    <div class="hstack" style="gap:10px;margin-bottom:12px">
      ${itemThumb(p, 42)}
      <div class="grow">
        <div style="font-size:14.5px;font-weight:600">${esc(s.name)}</div>
        <div class="t-xs" style="margin-top:2px;font-weight:500">${esc(s.location || '')}</div>
      </div>
      <span class="badge badge-grey">${esc(s.type || 'محل')}</span>
    </div>
    <div style="font-size:15px;font-weight:600;margin-bottom:4px">${esc(p.name)}</div>
    <div class="t-xs" style="margin-bottom:8px;font-weight:500">${esc(p.categoryName || '')}${p.model ? ' · ' + esc(p.model) : ''}</div>
    <div class="hstack" style="justify-content:space-between">
      <div class="num" style="font-size:23px;font-weight:700;letter-spacing:-.5px">${money(p.price)}</div>
      <div class="hstack" style="gap:6px">
        ${availBadge(p.qty)}
        <span class="badge ${p.cond === 'original' ? 'badge-mint' : 'badge-grey'}">${p.cond === 'original' ? 'أصلي' : 'كوبي'}</span>
      </div>
    </div>
    <div class="hstack" style="gap:8px;margin-top:12px">
      <button class="btn btn-ghost btn-sm grow" data-a="go" data-to="#/store/${s.id}">تفاصيل المحل</button>
      <button class="btn btn-primary btn-sm grow" data-a="go" data-to="#/order/${p.id}" ${p.qty <= 0 ? 'disabled' : ''}>أوردر</button>
    </div>
  </div>`;
}

/* ---------------- store ---------------- */
function vStore(id) {
  const s = shopById(id);
  if (!s) return view(`${appbar({ title: 'المحل', back: true, backTo: '#/search' })}
    <div class="scroll">${emptyState({ icon: 'store', title: 'المحل مش موجود' })}</div>`);
  const prods = S.allProducts.filter((p) => p.shopId === s.id);
  return view(`
  ${appbar({ title: esc(s.name), sub: esc(s.location || ''), back: true, backTo: '#/search',
    action: s.phone ? `<a class="iconbtn" href="tel:${esc(s.phone)}" style="color:var(--p1)">${ic('phone', 20)}</a>` : '' })}
  <div class="scroll">
    <div class="card glow">
      <div class="hstack" style="gap:12px">
        <div style="width:48px;height:48px;border-radius:15px;background:var(--grad-soft);border:1px solid color-mix(in srgb,var(--p1) 30%,transparent);display:grid;place-items:center;color:var(--p1);font-size:18px;font-weight:700">${esc((s.name || '؟').trim().charAt(0))}</div>
        <div class="grow">
          <div style="font-size:16px;font-weight:700">${esc(s.name)}</div>
          <div class="t-xs" style="margin-top:3px;font-weight:500">${esc(s.location || '')}${s.phone ? ' · ' + esc(s.phone) : ''}</div>
        </div>
      </div>
      <div class="hstack" style="margin-top:12px;gap:6px;flex-wrap:wrap">
        ${s.type ? `<span class="badge badge-grey">${esc(s.type)}</span>` : ''}
        ${subBadge(s)}
        ${shopStatusBadge(s)}
      </div>
    </div>

    <div class="shead"><h2>قطع المحل</h2><span class="count">${prods.length} قطعة</span></div>
    ${prods.length ? `<div class="card" style="padding:4px 16px">
      ${prods.map((p) => `
        <div class="prow">
          ${itemThumb(p, 46)}
          <div class="grow">
            <div class="name" style="font-size:14px">${esc(p.name)}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${esc(p.categoryName || '')} · ${p.cond === 'original' ? 'أصلي' : 'كوبي'} · ${p.qty > 0 ? 'متوفر ' + p.qty : 'خلص'}</div>
          </div>
          <div style="text-align:left">
            <div class="num" style="font-size:15px;font-weight:700">${money(p.price)}</div>
            <button class="btn btn-primary btn-sm" style="margin-top:6px;min-height:34px;padding:0 12px;font-size:12.5px" data-a="go" data-to="#/order/${p.id}" ${p.qty <= 0 ? 'disabled' : ''}>أوردر</button>
          </div>
        </div>`).join('')}
    </div>` : emptyState({ icon: 'box', title: 'المحل لسه مضافش قطع' })}
    <div style="height:14px"></div>
  </div>`);
}

/* ---------------- order ---------------- */
function vOrder(pid) {
  const p = S.allProducts.find((x) => x.id === pid);
  if (!p) return view(`${appbar({ title: 'أوردر', back: true, backTo: '#/search' })}
    <div class="scroll">${emptyState({ icon: 'box', title: 'القطعة مش موجودة', text: 'يمكن المحل شالها.' })}</div>`);
  const s = shopById(p.shopId);
  const qty = Math.min(S.order.qty, Math.max(1, p.qty));
  const total = Number(p.price) * qty;
  const paid = Math.min(Number(S.order.paid || 0), total);
  const rest = total - paid;
  return view(`
  ${appbar({ title: 'أوردر', sub: 'استلام من المحل', back: true, backTo: `#/store/${s ? s.id : ''}` })}
  <div class="scroll">
    <div class="card">
      <div class="hstack" style="gap:12px">
        <div class="thumb lg">${ic(partIcon(p.part), 26)}</div>
        <div class="grow">
          <div style="font-size:15.5px;font-weight:600">${esc(p.name)}</div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${s ? esc(s.name) + ' · ' + esc(s.location || '') : ''}</div>
          <div class="hstack" style="gap:6px;margin-top:6px">
            <span class="badge ${p.cond === 'original' ? 'badge-mint' : 'badge-grey'}">${p.cond === 'original' ? 'أصلي' : 'كوبي'}</span>
            ${availBadge(p.qty)}
          </div>
        </div>
      </div>
    </div>

    <div class="shead"><h2>الكمية</h2><span class="count">المتاح ${p.qty}</span></div>
    <div class="stepper">
      <button data-a="qty" data-v="+" ${qty >= p.qty ? 'disabled' : ''}>+</button>
      <span class="val num">${qty}</span>
      <button data-a="qty" data-v="-" ${qty <= 1 ? 'disabled' : ''}>−</button>
    </div>

    <div class="shead"><h2>طريقة الدفع</h2></div>
    <div class="stack">
      ${[
        ['cash', 'كاش دلوقتي', 'تدفع المبلغ كامل وقت الاستلام', 'wallet'],
        ['account', 'على الحساب', 'يتسجل عليك في خزنة المحل', 'receipt'],
        ['partial', 'دفع جزء', 'تدفع جزء دلوقتي والباقي بعدين', 'sliders']
      ].map(([k, t, d, i]) => `
        <button class="card" style="text-align:right;display:flex;gap:12px;align-items:center;${S.order.pay === k ? 'border-color:var(--p1)' : ''}" data-a="pay" data-v="${k}">
          <div style="width:24px;height:24px;border-radius:50%;border:1.6px solid ${S.order.pay === k ? 'var(--p1)' : 'var(--line-2)'};display:grid;place-items:center;color:var(--ongrad);background:${S.order.pay === k ? 'var(--grad)' : 'transparent'}">
            ${S.order.pay === k ? ic('check', 14, 3) : ''}
          </div>
          <div class="grow">
            <div style="font-size:14.5px;font-weight:600">${t}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${d}</div>
          </div>
          <div style="width:36px;height:36px;border-radius:11px;background:${S.order.pay === k ? 'var(--grad)' : 'var(--ink-2)'};display:grid;place-items:center;color:${S.order.pay === k ? 'var(--ongrad)' : 'var(--t2)'}">${ic(i, 18)}</div>
        </button>`).join('')}
    </div>

    ${S.order.pay === 'partial' ? `
      <div class="card" style="margin-top:12px">
        <label class="field" style="margin:0"><span class="lbl">المدفوع دلوقتي</span>
          <input class="input num" id="paid" inputmode="numeric" placeholder="0" value="${esc(S.order.paid)}"></label>
        <div class="hstack" style="justify-content:space-between;margin-top:12px">
          <span class="t-sm">الباقي عليك</span>
          <span class="num" style="font-size:18px;font-weight:700;color:${rest > 0 ? 'var(--warn)' : 'var(--mint)'}">${money(Math.max(0, rest))}</span>
        </div>
      </div>` : ''}

    <div class="shead"><h2>الاستلام</h2></div>
    <div class="card">
      <div class="hstack" style="gap:10px">
        <div style="width:38px;height:38px;border-radius:12px;background:var(--ink-2);display:grid;place-items:center;color:var(--p1)">${ic('pin', 18)}</div>
        <div class="grow">
          <div style="font-size:14px;font-weight:600">${s ? esc(s.name) : ''}</div>
          <div class="t-xs" style="margin-top:2px;font-weight:500">${s ? esc(s.location || '') + ' · مجمع الأوقاف' : ''}</div>
        </div>
      </div>
      <div class="divider"></div>
      <p class="t-sm" style="margin:0;line-height:1.7">مفيش توصيل في النسخة دي. بتروح المحل، بتعاين القطعة، وبعدين تاخدها.</p>
    </div>

    <div class="buybar">
      <div class="tot"><span class="lbl">الإجمالي</span><span class="val num">${money(total)}</span></div>
      <button class="btn btn-primary" data-a="place-order" data-p="${p.id}" ${S.ui.busy ? 'disabled' : ''}>${S.ui.busy ? 'بيتبعت…' : 'أكد الأوردر'}</button>
    </div>
  </div>`);
}

/* ---------------- orders ---------------- */
const OTAB = [['out', 'أنا طالب'], ['in', 'على محلي']];
function vOrders() {
  const out = S.ordersTab === 'out';
  const list = (out ? S.outOrders : S.inOrders)
    .slice().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return view(`
  ${appbar({ title: 'أوردراتي', sub: out ? `${S.outOrders.length} أوردر طالبها` : `${S.inOrders.length} أوردر عليك` })}
  <div class="scroll with-tab">
    <div class="seg grad" style="margin-bottom:14px">
      ${OTAB.map(([k, n]) => `<button class="${S.ordersTab === k ? 'on' : ''}" data-a="orders-tab" data-v="${k}">${n}</button>`).join('')}
    </div>

    ${list.length ? `<div class="stack">${list.map((o) => orderCard(o, out)).join('')}</div>`
      : emptyState({
          icon: 'receipt',
          title: out ? 'لسه مكتبتش أوردر' : 'لسه مفيش أوردر عليك',
          text: out ? 'دور على قطعة ناقصة واطلبها من محلات المجمع.' : 'أول ما محل يطلب منك، الأوردر يظهر هنا.',
          action: out ? `<button class="btn btn-primary btn-sm" style="margin:14px auto 0" data-a="go" data-to="#/search">دور على قطعة</button>` : ''
        })}
  </div>`, { active: '#/orders' });
}
function orderCard(o, outgoing) {
  const st = STATUS[o.status] || STATUS.pending;
  const other = shopById(outgoing ? o.toShopId : o.fromShopId);
  const rest = Number(o.total) - Number(o.paidAmount || 0);
  return `<div class="card" style="padding:14px">
    <div class="hstack" style="justify-content:space-between;margin-bottom:10px">
      <span class="t-xs" style="font-weight:600">${timeAgo(o.createdAt)}</span>
      <span class="badge ${st.c}">${st.n}</span>
    </div>
    <div class="hstack" style="gap:10px">
      <div class="thumb" style="width:46px;height:46px;border-radius:12px">${ic(partIcon(o.part), 20)}</div>
      <div class="grow">
        <div style="font-size:14.5px;font-weight:600">${esc(o.name || o.partName || 'قطعة')} × ${o.qty}</div>
        <div class="t-xs" style="margin-top:3px;font-weight:500">${other ? esc(other.name) + ' · ' + esc(other.location || '') : ''}</div>
      </div>
      <div class="num" style="font-size:17px;font-weight:700">${money(o.total)}</div>
    </div>
    <div class="divider" style="margin:12px 0"></div>
    <div class="hstack" style="justify-content:space-between">
      <span class="badge ${o.paymentType === 'cash' ? 'badge-grey' : o.paymentType === 'account' ? 'badge-warn' : 'badge-violet'}">${PAY[o.paymentType]}${o.paymentType !== 'cash' && rest > 0 ? ` · باقي ${money(rest)}` : ''}</span>
      <div class="hstack" style="gap:6px">
        ${!outgoing && o.status === 'pending' ? `<button class="btn btn-primary btn-sm" data-a="set-status" data-id="${o.id}" data-v="ready">جاهز للاستلام</button>` : ''}
        ${!outgoing && o.status === 'ready' ? `<button class="btn btn-ghost btn-sm" data-a="set-status" data-id="${o.id}" data-v="picked">تم التسليم</button>` : ''}
        ${outgoing && o.status === 'ready' ? `<button class="btn btn-primary btn-sm" data-a="set-status" data-id="${o.id}" data-v="picked">أكد الاستلام</button>` : ''}
        ${outgoing && o.status === 'pending' ? `<button class="btn btn-ghost btn-sm" data-a="set-status" data-id="${o.id}" data-v="cancelled">إلغاء</button>` : ''}
        ${o.status === 'picked' || o.status === 'cancelled' ? `<span class="t-xs" style="font-weight:500">${timeAgo(o.updatedAt)}</span>` : ''}
      </div>
    </div>
  </div>`;
}

/* ---------------- khazna ---------------- */
function vKhazna() {
  const live = (o) => o.status !== 'cancelled';
  const incoming = S.inOrders.filter(live);
  const outgoing = S.outOrders.filter(live);
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);

  const cashThisMonth = incoming
    .filter((o) => o.paymentType === 'cash' && o.status === 'picked' && new Date(o.createdAt) >= monthStart)
    .reduce((a, o) => a + Number(o.total || 0), 0);
  const onAccount = incoming.filter((o) => o.paymentType === 'account').reduce((a, o) => a + Number(o.remainingAmount || 0), 0);
  const partialPaid = incoming.filter((o) => o.paymentType === 'partial').reduce((a, o) => a + Number(o.paidAmount || 0), 0);
  const expected = incoming.reduce((a, o) => a + Number(o.remainingAmount || 0), 0);
  const owedByMe = outgoing.reduce((a, o) => a + Number(o.remainingAmount || 0), 0);

  // per-shop ledgers (only shops that owe me something or paid part)
  const byShop = {};
  incoming.forEach((o) => {
    const k = o.fromShopId;
    byShop[k] = byShop[k] || { shopId: k, total: 0, paid: 0 };
    byShop[k].total += Number(o.total || 0);
    byShop[k].paid += Number(o.paidAmount || 0);
  });
  const ledgers = Object.values(byShop).map((r) => ({
    ...r, rest: r.total - r.paid,
    state: r.total - r.paid <= 0 ? 'settled' : r.paid > 0 ? 'partial' : 'open'
  })).sort((a, b) => b.rest - a.rest);
  const shown = ledgers.filter((l) => S.khaznaTab === 'all' || l.state === S.khaznaTab);

  return view(`
  ${appbar({ title: 'خزنتي', sub: 'فلوسك عند المحلات',
    action: `<span class="badge badge-turq">${ic('lock', 12)} خاصة بيك</span>` })}
  <div class="scroll with-tab">
    <div class="pill-note" style="margin-bottom:14px">
      ${ic('lock', 16)}
      <span>خزنتك انت بس اللي بتشوفها. الأرقام دي محسوبة من الأوردرات اللي عليك انت بس.</span>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[
        ['التحصيل المتوقع', expected, 'var(--p1)'],
        ['محصل نقدًا (الشهر)', cashThisMonth, 'var(--t1)'],
        ['على الحساب', onAccount, 'var(--warn)'],
        ['دفع جزء · اتحصل', partialPaid, 'var(--mint)']
      ].map(([l, v, c]) => `
        <div class="card" style="padding:14px">
          <div class="num" style="font-size:21px;font-weight:700;letter-spacing:-.6px;color:${c}">${Number(v).toLocaleString('en-US')} <span style="font-size:12px;font-weight:600;opacity:.7">ج.م</span></div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${l}</div>
        </div>`).join('')}
    </div>

    <div class="shead"><h2>الحسابات</h2><span class="count">${ledgers.length} محلات</span></div>
    <div class="chips" style="margin-bottom:12px">
      ${[['all', 'الكل'], ['open', 'عليه فلوس'], ['partial', 'دفع جزء'], ['settled', 'قفل حسابه']].map(([k, n]) =>
        `<button class="chip ${S.khaznaTab === k ? 'active' : ''}" data-a="kh-filter" data-v="${k}">${n}</button>`).join('')}
    </div>

    ${shown.length ? `<div class="stack">${shown.map((r) => {
      const s = shopById(r.shopId);
      const st = r.state === 'settled' ? { n: 'قفل حسابه', c: 'badge-mint' } : r.state === 'partial' ? { n: 'دفع جزء', c: 'badge-warn' } : { n: 'عليه فلوس', c: 'badge-danger' };
      return `<div class="card" style="padding:14px">
        <div class="hstack" style="gap:10px">
          <div style="width:40px;height:40px;border-radius:13px;background:var(--ink-2);display:grid;place-items:center;font-size:15px;font-weight:700;color:var(--t2)">${esc((s ? s.name : '؟').charAt(0))}</div>
          <div class="grow">
            <div style="font-size:14.5px;font-weight:600">${s ? esc(s.name) : 'محل'}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${s ? esc(s.location || '') : ''}</div>
          </div>
          <span class="badge ${st.c}">${st.n}</span>
        </div>
        <div class="divider" style="margin:12px 0"></div>
        <div class="hstack" style="justify-content:space-between">
          <div><div class="t-xs" style="font-weight:500">الإجمالي</div><div class="num" style="font-size:15px;font-weight:600">${money(r.total)}</div></div>
          <div><div class="t-xs" style="font-weight:500">دفع</div><div class="num" style="font-size:15px;font-weight:600;color:var(--mint)">${money(r.paid)}</div></div>
          <div style="text-align:left"><div class="t-xs" style="font-weight:500">الباقي</div><div class="num" style="font-size:17px;font-weight:700;color:${r.rest ? 'var(--warn)' : 'var(--t2)'}">${money(r.rest)}</div></div>
        </div>
      </div>`;
    }).join('')}</div>` : emptyState({ icon: 'wallet', title: 'مفيش حسابات لسه', text: 'أول ما حد يطلب منك على الحساب، حسابه يظهر هنا.' })}

    <div class="card glow" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center">
      <span class="t-sm" style="font-weight:600">ليك عند المحلات</span>
      <span class="num" style="font-size:24px;font-weight:700;letter-spacing:-.6px;color:var(--p1)">${money(expected)}</span>
    </div>
    <div class="card" style="margin-top:10px;display:flex;justify-content:space-between;align-items:center">
      <div><span class="t-sm" style="font-weight:600">عليك للمحلات</span>
        <div class="t-xs" style="margin-top:3px;font-weight:500">من أوردراتك اللي على الحساب</div></div>
      <span class="num" style="font-size:19px;font-weight:700;color:var(--t2)">${money(owedByMe)}</span>
    </div>
    <div style="height:14px"></div>
  </div>`, { active: '#/khazna' });
}

/* ---------------- admin ---------------- */
function vAdmin() {
  if (!S.user) return vAdminGate();
  if (!S.admin.isAdmin) return vAdminGate();
  return vAdminDash();
}
function vAdminGate() {
  const exists = S.admin.exists;
  const setup = exists === false;
  return view(`
  ${appbar({ title: 'لوحة الإدارة', sub: 'أدمن السوق بس', back: true, backTo: S.user ? '#/shop' : '#/login',
    action: `<span class="badge badge-violet">${ic('shield', 12)} أدمن</span>` })}
  <div class="scroll">
    ${exists === null ? emptyState({ icon: 'shield', title: 'بنتأكد من إعدادات الأدمن…' }) : `
    <div class="card glow">
      <div class="hstack" style="gap:12px;margin-bottom:14px">
        <div style="width:46px;height:46px;border-radius:15px;background:var(--grad-soft);border:1px solid color-mix(in srgb,var(--p1) 30%,transparent);display:grid;place-items:center;color:var(--p1)">${ic('lock', 22)}</div>
        <div class="grow">
          <div class="h-md">${setup ? 'أول مرة: اعمل باسورد الأدمن' : 'ادخل باسورد الأدمن'}</div>
          <div class="t-xs" style="margin-top:3px;font-weight:500">${setup ? 'الباسورد ده ليك انت، ومش بيتحفظ في الكود' : 'مش بنبعته ولا بنكتبه في الكود'}</div>
        </div>
      </div>

      ${S.admin.error ? `<div class="card" style="border-color:color-mix(in srgb,var(--danger) 45%,transparent);background:color-mix(in srgb,var(--danger) 8%,transparent);padding:12px 14px;margin-bottom:12px;font-size:13px;color:var(--danger)">${esc(S.admin.error)}</div>` : ''}

      <label class="field"><span class="lbl">باسورد الأدمن</span>
        <input class="input" id="a-pass" type="password" placeholder="••••••••"></label>
      ${setup ? `<label class="field"><span class="lbl">تأكيد الباسورد</span>
        <input class="input" id="a-pass2" type="password" placeholder="••••••••"></label>` : ''}

      <button class="btn btn-primary" data-a="${setup ? 'admin-setup' : 'admin-login'}" ${S.ui.busy ? 'disabled' : ''}>
        ${S.ui.busy ? 'لحظة…' : setup ? 'احفظ الباسورد وادخل' : 'دخول'}
      </button>

      <p class="t-xs" style="margin:14px 0 0;line-height:1.8">الباسورد بيتحفظ مشفّر في Firebase Auth، والأدمن هو الحساب الوحيد اللي يقدر يشوف كل المحلات. لو نسيته، الحل الوحيد إننا نمسح حساب الأدمن ونعمله من جديد.</p>
    </div>`}

    ${!S.user ? `<button class="btn btn-quiet" style="margin-top:10px" data-a="go" data-to="#/login">رجوع لتسجيل المحلات</button>` : ''}
  </div>`);
}

function adminStats() {
  const shops = S.allShops;
  const orders = S.allOrders;
  const paid = shops.filter((s) => s.subscriptionStatus === 'active').length;
  const trial = shops.filter((s) => s.subscriptionStatus === 'trial').length;
  const expired = shops.filter((s) => s.subscriptionStatus === 'expired').length;
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const cash = orders.filter((o) => o.paymentType === 'cash' && o.status === 'picked' && new Date(o.createdAt) >= monthStart)
                     .reduce((a, o) => a + Number(o.total || 0), 0);
  const onAccount = orders.filter((o) => o.paymentType === 'account' && o.status !== 'cancelled')
                          .reduce((a, o) => a + Number(o.remainingAmount || 0), 0);
  const partial = orders.filter((o) => o.paymentType === 'partial' && o.status !== 'cancelled')
                        .reduce((a, o) => a + Number(o.paidAmount || 0), 0);
  return { shops, orders, paid, trial, expired, cash, onAccount, partial };
}

function vAdminDash() {
  const st = adminStats();
  const tab = S.adminTab;
  return view(`
  ${appbar({ title: 'لوحة الإدارة', sub: 'كل المحلات والأوردرات',
    action: `<button class="iconbtn" data-a="admin-logout" title="خروج">${ic('logout', 20)}</button>` })}
  <div class="scroll">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[
        [st.shops.length, 'محل في السوق'],
        [st.orders.length, 'أوردر'],
        [st.paid, 'اشتراك مدفوع'],
        [st.trial, 'في التجربة']
      ].map(([v, l]) => `
        <div class="card" style="padding:14px">
          <div class="num" style="font-size:22px;font-weight:700;letter-spacing:-.6px">${v}</div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${l}</div>
        </div>`).join('')}
    </div>

    <div class="chips" style="margin:14px 0">
      ${[['shops', 'المحلات'], ['subs', 'الاشتراكات'], ['orders', 'الأوردرات'], ['money', 'الفلوس'], ['theme', 'الثيم']].map(([k, n]) =>
        `<button class="chip ${tab === k ? 'active' : ''}" data-a="admin-tab" data-v="${k}">${n}</button>`).join('')}
    </div>

    ${tab === 'shops' ? adminShops(st) : ''}
    ${tab === 'subs' ? adminSubs(st) : ''}
    ${tab === 'orders' ? adminOrders(st) : ''}
    ${tab === 'money' ? adminMoney(st) : ''}
    ${tab === 'theme' ? adminTheme() : ''}
    <div style="height:16px"></div>
  </div>`);
}

function adminShops(st) {
  if (!st.shops.length) return emptyState({ icon: 'store', title: 'مفيش محلات مسجلة لسه', text: 'أول محل يعمل حساب، يظهر هنا للموافقة.' });
  return `<div class="stack">${st.shops
    .slice().sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''))
    .map((s) => `
    <div class="card" style="padding:14px">
      <div class="hstack" style="gap:10px">
        <div style="width:38px;height:38px;border-radius:12px;background:var(--ink-2);display:grid;place-items:center;font-size:14px;font-weight:700;color:var(--t2)">${esc((s.name || '؟').charAt(0))}</div>
        <div class="grow">
          <div style="font-size:14px;font-weight:600">${esc(s.name)}</div>
          <div class="t-xs" style="margin-top:2px;font-weight:500">${esc(s.location || '')} · <span dir="ltr">${esc(s.phone || '')}</span> · ${esc(s.type || '')}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-end">
          ${shopStatusBadge(s)}${subBadge(s)}
        </div>
      </div>
      <div class="hstack" style="gap:6px;margin-top:12px;flex-wrap:wrap">
        ${s.status === 'pending' ? `<button class="btn btn-primary btn-sm" data-a="shop-action" data-id="${s.id}" data-v="approve">وافق وفعّل</button>` : ''}
        ${s.status !== 'blocked' ? `<button class="btn btn-ghost btn-sm" data-a="shop-action" data-id="${s.id}" data-v="block">إيقاف</button>`
                                 : `<button class="btn btn-ghost btn-sm" data-a="shop-action" data-id="${s.id}" data-v="unblock">تشغيل</button>`}
        <button class="btn btn-ghost btn-sm" data-a="shop-action" data-id="${s.id}" data-v="renew">جدد 30 يوم</button>
        <button class="btn btn-quiet btn-sm" data-a="shop-action" data-id="${s.id}" data-v="paid">مدفوع</button>
        <button class="btn btn-quiet btn-sm" data-a="shop-action" data-id="${s.id}" data-v="unpaid">مش مدفوع</button>
      </div>
    </div>`).join('')}</div>`;
}

function adminSubs(st) {
  if (!st.shops.length) return emptyState({ icon: 'wallet', title: 'مفيش اشتراكات لسه' });
  return `<div class="stack">${st.shops.map((s) => {
    const left = daysLeft(s.trialEndDate);
    return `<div class="card" style="padding:14px">
      <div class="hstack" style="gap:10px">
        <div class="grow">
          <div style="font-size:14px;font-weight:600">${esc(s.name)}</div>
          <div class="t-xs" style="margin-top:3px;font-weight:500">
            ${s.subscriptionStatus === 'active' ? `مدفوع · لحد ${fmtDay(s.trialEndDate)}`
              : s.subscriptionStatus === 'trial' ? `تجربة · باقي ${left > 0 ? left : 0} يوم · تنتهي ${fmtDay(s.trialEndDate)}`
              : `منتهي من ${fmtDay(s.trialEndDate)}`}
          </div>
          <div class="t-xs" style="margin-top:2px;font-weight:500">آخر دفعة: ${s.lastPaymentDate ? fmtDay(s.lastPaymentDate) : 'مفيش'}</div>
        </div>
        ${subBadge(s)}
      </div>
      <div class="hstack" style="gap:6px;margin-top:10px">
        <button class="btn btn-primary btn-sm" data-a="shop-action" data-id="${s.id}" data-v="renew">جدد 30 يوم كاش</button>
        <button class="btn btn-ghost btn-sm" data-a="shop-action" data-id="${s.id}" data-v="${s.subscriptionStatus === 'active' ? 'unpaid' : 'paid'}">${s.subscriptionStatus === 'active' ? 'مش مدفوع' : 'مدفوع'}</button>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function adminOrders(st) {
  if (!st.orders.length) return emptyState({ icon: 'receipt', title: 'مفيش أوردرات لسه' });
  return `<div class="stack">${st.orders
    .slice().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 60)
    .map((o) => {
      const stt = STATUS[o.status] || STATUS.pending;
      return `<div class="card" style="padding:14px">
        <div class="hstack" style="justify-content:space-between;margin-bottom:8px">
          <span class="t-xs" style="font-weight:600">${timeAgo(o.createdAt)}</span>
          <span class="badge ${stt.c}">${stt.n}</span>
        </div>
        <div class="hstack" style="justify-content:space-between">
          <div>
            <div style="font-size:14px;font-weight:600">${esc(o.name || o.partName || 'قطعة')} × ${o.qty}</div>
            <div class="t-xs" style="margin-top:2px;font-weight:500">${esc(o.fromShopName || '')} ← ${esc(o.toShopName || '')}</div>
          </div>
          <div class="num" style="font-size:16px;font-weight:700">${money(o.total)}</div>
        </div>
      </div>`;
    }).join('')}</div>`;
}

function adminMoney(st) {
  const live = st.orders.filter((o) => o.status !== 'cancelled');
  const ledgers = {};
  live.forEach((o) => {
    const k = o.fromShopId;
    ledgers[k] = ledgers[k] || { shopId: k, name: o.fromShopName, total: 0, paid: 0 };
    ledgers[k].total += Number(o.total || 0);
    ledgers[k].paid += Number(o.paidAmount || 0);
  });
  const rows = Object.values(ledgers).map((r) => ({ ...r, rest: r.total - r.paid }))
    .sort((a, b) => b.rest - a.rest);
  const owing = rows.filter((r) => r.rest > 0 && r.paid === 0);
  const partial = rows.filter((r) => r.paid > 0 && r.rest > 0);
  const closed = rows.filter((r) => r.rest <= 0);
  const block = (title, list, cls) => `
    <div class="card" style="margin-top:10px">
      <div class="hstack" style="justify-content:space-between"><span class="h-md" style="font-size:14px">${title}</span><span class="badge ${cls}">${list.length}</span></div>
      ${list.length ? `<div class="divider" style="margin:10px 0"></div>${list.slice(0, 12).map((r) => `
        <div class="hstack" style="justify-content:space-between;padding:5px 0">
          <span class="t-sm">${esc(r.name || 'محل')}</span>
          <span class="num" style="font-size:13.5px;font-weight:600">${money(r.rest)}</span>
        </div>`).join('')}` : `<p class="t-xs" style="margin:8px 0 0">مفيش</p>`}
    </div>`;
  return `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[
        ['كاش الشهر', st.cash, 'var(--p1)'],
        ['على الحساب', st.onAccount, 'var(--warn)'],
        ['دفع جزء · اتحصل', st.partial, 'var(--mint)'],
        ['عدد الأوردرات', st.orders.length, 'var(--t1)']
      ].map(([l, v, c]) => `
        <div class="card" style="padding:14px">
          <div class="num" style="font-size:20px;font-weight:700;letter-spacing:-.6px;color:${c}">${typeof v === 'number' ? v.toLocaleString('en-US') : v}${l.includes('أوردر') ? '' : ' <span style="font-size:11px;opacity:.7">ج.م</span>'}</div>
          <div class="t-xs" style="margin-top:4px;font-weight:500">${l}</div>
        </div>`).join('')}
    </div>
    ${block('عليهم فلوس (مفيش دفع)', owing, 'badge-danger')}
    ${block('دفعوا جزء', partial, 'badge-warn')}
    ${block('قفلوا حساباتهم', closed, 'badge-mint')}`;
}

function adminTheme() {
  const t = S.theme;
  const opt = (group, val, label, active) => `
    <button class="chip ${active ? 'active' : ''}" data-a="theme-pick" data-g="${group}" data-v="${val}">${label}</button>`;
  return `
  <div class="card">
    <div class="h-md" style="margin-bottom:10px">المظهر</div>
    <div class="chips" style="margin-bottom:16px">
      ${opt('mode', 'black', 'أسود بريميوم', t.mode === 'black')}
      ${opt('mode', 'dark', 'غامق', t.mode === 'dark')}
      ${opt('mode', 'light', 'فاتح', t.mode === 'light')}
    </div>
    <div class="t-xs" style="margin-bottom:8px;font-weight:600">الخلفية</div>
    <div class="chips" style="margin-bottom:16px">
      ${opt('background', 'black', 'أسود', t.background === 'black')}
      ${opt('background', 'gray', 'رمادي', t.background === 'gray')}
      ${opt('background', 'white', 'أبيض', t.background === 'white')}
      ${opt('background', 'gradient', 'تدرج', t.background === 'gradient')}
    </div>
    <div class="t-xs" style="margin-bottom:8px;font-weight:600">اللون الأساسي</div>
    <div class="chips" style="margin-bottom:16px">
      ${opt('primary', 'turquoise', 'تركواز', t.primary === 'turquoise')}
      ${opt('primary', 'green', 'أخضر', t.primary === 'green')}
      ${opt('primary', 'blue', 'أزرق', t.primary === 'blue')}
      ${opt('primary', 'orange', 'برتقالي', t.primary === 'orange')}
    </div>

    <div class="card flat" style="padding:14px">
      <div class="t-xs" style="margin-bottom:10px;font-weight:600">معاينة</div>
      <div class="hstack" style="gap:8px;flex-wrap:wrap">
        <span class="badge badge-mint">متوفر</span>
        <span class="badge badge-warn">آخر قطعتين</span>
        <button class="btn btn-primary btn-sm">زر أساسي</button>
      </div>
    </div>

    <button class="btn btn-primary" style="margin-top:14px" data-a="theme-save" ${S.ui.busy ? 'disabled' : ''}>${S.ui.busy ? 'بيتحفظ…' : 'احفظ المظهر لكل المحلات'}</button>
    <p class="t-xs" style="margin:10px 0 0;line-height:1.8">التغيير بيتحفظ في Firebase وبيظهر لكل المحلات فورًا.</p>
  </div>`;
}

/* ---------------- sheets ---------------- */
function openSheet(html) {
  const host = document.getElementById('sheetHost');
  host.innerHTML = `<div class="sheet-backdrop" data-a="close-sheet"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  host.classList.add('open');
}
function closeSheet() {
  const host = document.getElementById('sheetHost');
  host.classList.remove('open');
  host.innerHTML = '';
}
function filtersSheet() {
  openSheet(`
    <h3>فلتر النتايج</h3>
    <p class="lead">ظبط البحث على مزاجك.</p>
    <span class="lbl" style="display:block;font-size:12.5px;font-weight:600;color:var(--t2);margin:0 0 8px 2px">الترتيب</span>
    <div class="stack" style="margin-bottom:16px">
      ${[['name', 'بالاسم', 'store'], ['cheap', 'الأرخص الأول', 'tag']].map(([k, n, i]) => `
        <button class="card" style="text-align:right;display:flex;gap:10px;align-items:center;${S.search.sort === k ? 'border-color:var(--p1)' : ''}" data-a="sort" data-v="${k}">
          <div style="width:34px;height:34px;border-radius:11px;background:${S.search.sort === k ? 'var(--grad)' : 'var(--ink-2)'};display:grid;place-items:center;color:${S.search.sort === k ? 'var(--ongrad)' : 'var(--t2)'}">${ic(i, 17)}</div>
          <span class="grow" style="font-size:14px;font-weight:600">${n}</span>
          ${S.search.sort === k ? `<span style="color:var(--p1)">${ic('check', 18, 2.4)}</span>` : ''}
        </button>`).join('')}
    </div>
    <button class="btn btn-primary" data-a="close-sheet">تمام</button>
  `);
}
function successSheet(order) {
  openSheet(`
    <div style="text-align:center;padding:8px 0 4px">
      <div style="width:64px;height:64px;border-radius:22px;background:var(--grad);display:grid;place-items:center;color:var(--ongrad);margin:0 auto 14px">${ic('check', 32, 2.6)}</div>
      <h3 style="margin-bottom:6px">الأوردر اتبعت</h3>
      <p class="t-sm" style="margin:0 0 18px">المحل هيجهز القطعة، وهتلاقيها في أوردراتك.</p>
    </div>
    <div class="card" style="margin-bottom:14px">
      <div class="hstack" style="justify-content:space-between;margin-bottom:6px">
        <span class="t-sm">${esc(order.name || 'القطعة')} × ${order.qty}</span>
        <span class="num" style="font-weight:700">${money(order.total)}</span>
      </div>
      <div class="hstack" style="justify-content:space-between">
        <span class="t-xs" style="font-weight:500">${esc(order.toShopName || '')}</span>
        <span class="badge ${order.paymentType === 'cash' ? 'badge-grey' : 'badge-warn'}">${PAY[order.paymentType]}</span>
      </div>
    </div>
    <button class="btn btn-primary" data-a="after-order">شوف أوردراتي</button>
    <button class="btn btn-quiet" data-a="close-sheet">تمام</button>
  `);
}

/* ---------------- interactions ---------------- */
function rerenderKeepFocus(id) {
  const el0 = document.getElementById(id);
  const pos = el0 && el0.selectionStart;
  render();
  const el = document.getElementById(id);
  if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
}
function val(id) { const el = document.getElementById(id); return el ? el.value.trim() : ''; }

let installEvent = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; });

document.addEventListener('input', (e) => {
  const el = e.target;
  if (!el || !el.id) return;
  if (el.id === 'q') { S.search.q = el.value; rerenderKeepFocus('q'); }
  else if (el.id === 'paid') { S.order.paid = el.value.replace(/[^0-9]/g, ''); rerenderKeepFocus('paid'); }
  else if (el.id === 'i-name') { S.draft.name = el.value; }
  else if (el.id === 'i-model') { S.draft.model = el.value; }
  else if (el.id === 'i-price') { S.draft.price = el.value.replace(/[^0-9]/g, ''); }
  else if (el.id === 'c-name') { S.catDraft.name = el.value; }
});

document.addEventListener('change', (e) => {
  const el = e.target;
  if (el && (el.id === 'img-cam' || el.id === 'img-file') && el.files && el.files[0]) {
    compressImage(el.files[0], (data) => { S.draft.image = data; itemSheet(); });
  }
});

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-a]');
  if (!el) return;
  const a = el.dataset.a, v = el.dataset.v, id = el.dataset.id, to = el.dataset.to, g = el.dataset.g;

  try {
    switch (a) {
      case 'go':
        if (location.hash === to) render(); else location.hash = to;
        break;
      case 'close-sheet': closeSheet(); break;
      case 'sys': location.href = 'system.html'; break;
      case 'install':
        if (installEvent) { installEvent.prompt(); installEvent = null; }
        else toast('من قائمة المتصفح: إضافة إلى الشاشة الرئيسية');
        break;

      /* ---- auth ---- */
      case 'auth-mode':
        S.ui.authMode = v; S.ui.error = ''; render(); break;
      case 'type-pick': {
        el.parentElement.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        el.classList.add('active');
        break;
      }
      case 'signup': {
        const name = val('f-shop'), phone = normPhone(val('f-phone')), unit = val('f-unit'), pass = val('f-pass');
        const type = (document.querySelector('#f-type .chip.active') || {}).textContent || 'قطع غيار';
        if (name.length < 3) { S.ui.error = 'اكتب اسم المحل'; render(); return; }
        if (phone.length < 10) { S.ui.error = 'اكتب رقم موبايل صح (11 رقم)'; render(); return; }
        if (pass.length < 6) { S.ui.error = 'كلمة السر 6 حروف على الأقل'; render(); return; }
        S.ui.busy = true; S.ui.error = ''; render();
        try {
          await signUpShop({ name, phone, floor: val('f-floor') || 'الدور الأرضي', unit: unit || '—', type, password: pass });
          S.ui.busy = false;
          location.hash = '#/shop';
          toast('أهلاً بيك في السوق');
        } catch (err) {
          S.ui.busy = false; S.ui.error = errMsg(err); render();
        }
        break;
      }
      case 'login': {
        const phone = normPhone(val('f-phone')), pass = val('f-pass');
        if (!phone || !pass) { S.ui.error = 'اكتب الرقم وكلمة السر'; render(); return; }
        S.ui.busy = true; S.ui.error = ''; render();
        try {
          await signInShop(phone, pass);
          S.ui.busy = false; location.hash = '#/shop';
        } catch (err) {
          S.ui.busy = false; S.ui.error = errMsg(err); render();
        }
        break;
      }
      case 'logout':
      case 'admin-logout':
        await signOutUser();
        location.hash = '#/login';
        toast('خرجت من الحساب');
        break;

      /* ---- categories ---- */
      case 'add-cat':
        S.catDraft = { mode: 'add', id: '', name: '' };
        categorySheet();
        break;
      case 'edit-cat': {
        const c = S.myCategories.find((x) => x.id === id);
        if (!c) return;
        S.catDraft = { mode: 'edit', id: c.id, name: c.name };
        categorySheet();
        break;
      }
      case 'save-cat': {
        const name = val('c-name') || S.catDraft.name;
        if (!name) { toast('اكتب اسم القسم'); return; }
        S.ui.busy = true;
        try {
          if (S.catDraft.mode === 'edit') await renameCategory(S.catDraft.id, name);
          else await addCategory(S.user.uid, name);
          S.ui.busy = false; closeSheet(); render(); toast('القسم اتحفظ');
        } catch (err) { S.ui.busy = false; toast(errMsg(err)); }
        break;
      }
      case 'del-cat': {
        const catId = id || S.catDraft.id;
        const items = S.myProducts.filter((p) => p.categoryId === catId);
        for (const p of items) { try { await deleteProduct(p.id); } catch (e) {} }
        await deleteCategory(catId);
        closeSheet(); render(); toast('القسم وقطعه اتشالوا');
        break;
      }

      /* ---- items ---- */
      case 'add-item':
        S.draft = { categoryId: id, name: '', model: '', price: '', qty: 1, cond: 'original', image: '' };
        itemSheet();
        break;
      case 'draft-cond': S.draft.cond = v; itemSheet(); break;
      case 'draft-qty': S.draft.qty = Math.max(1, Math.min(99, S.draft.qty + (v === '+' ? 1 : -1))); itemSheet(); break;
      case 'img-camera': { const el = document.getElementById('img-cam'); el && el.click(); break; }
      case 'img-file': { const el = document.getElementById('img-file'); el && el.click(); break; }
      case 'img-skip':
      case 'img-clear':
        S.draft.image = ''; itemSheet(); break;
      case 'save-item': {
        const d = S.draft;
        const cat = S.myCategories.find((c) => c.id === d.categoryId);
        const name = val('i-name') || d.name;
        const model = val('i-model') || d.model;
        const price = Number(val('i-price') || d.price);
        if (!name) { toast('اكتب اسم القطعة'); return; }
        if (!price) { toast('اكتب السعر'); return; }
        S.ui.busy = true;
        try {
          await addProduct(S.user.uid, {
            categoryId: d.categoryId, categoryName: cat ? cat.name : '',
            name, model, price, qty: d.qty, cond: d.cond, image: d.image
          });
          S.ui.busy = false;
          S.draft = { categoryId: '', name: '', model: '', price: '', qty: 1, cond: 'original', image: '' };
          closeSheet(); render(); toast('القطعة اتضافت');
        } catch (err) { S.ui.busy = false; toast(errMsg(err)); }
        break;
      }
      case 'del-product':
        await deleteProduct(id);
        render(); toast('القطعة اتشالت');
        break;

      /* ---- search ---- */
      case 'clear-q': S.search.q = ''; render(); break;
      case 'cat': S.search.cat = v; render(); break;
      case 'cond': S.search.cond = v; render(); break;
      case 'filters': filtersSheet(); break;
      case 'sort': S.search.sort = v; closeSheet(); render(); break;
      case 'reset-filters': S.search = { q: '', cat: 'all', cond: 'all', sort: 'name' }; render(); break;

      /* ---- order ---- */
      case 'qty': S.order.qty = Math.max(1, Math.min(99, S.order.qty + (v === '+' ? 1 : -1))); render(); break;
      case 'pay': S.order.pay = v; render(); break;
      case 'place-order': {
        const p = S.allProducts.find((x) => x.id === el.dataset.p);
        const toShop = p && shopById(p.shopId);
        if (!p || !toShop) { toast('القطعة مش موجودة'); return; }
        S.ui.busy = true;
        try {
          const orderId = await createOrder({
            fromShop: { id: S.shop.id, name: S.shop.name },
            toShop: { id: toShop.id, name: toShop.name },
            product: p, qty: Math.min(S.order.qty, p.qty),
            paymentType: S.order.pay, paidAmount: S.order.paid
          });
          S.ui.busy = false;
          const snap = { name: p.name, qty: Math.min(S.order.qty, p.qty), total: Number(p.price) * Math.min(S.order.qty, p.qty), paymentType: S.order.pay, toShopName: toShop.name, id: orderId };
          S.order = { qty: 1, pay: 'cash', paid: '' };
          successSheet(snap);
        } catch (err) {
          S.ui.busy = false; toast(errMsg(err));
        }
        break;
      }
      case 'after-order': closeSheet(); location.hash = '#/orders'; break;
      case 'orders-tab': S.ordersTab = v; render(); break;
      case 'set-status': {
        await updateOrder(id, { status: v });
        render();
        toast(v === 'ready' ? 'الأوردر جاهز للاستلام' : v === 'picked' ? 'تم التسليم' : 'الأوردر اتلغى');
        break;
      }
      case 'kh-filter': S.khaznaTab = v; render(); break;

      /* ---- admin ---- */
      case 'admin-tab': S.adminTab = v; render(); break;
      case 'admin-setup': {
        const p1 = val('a-pass'), p2 = val('a-pass2');
        if (p1.length < 6) { S.admin.error = 'الباسورد 6 حروف على الأقل'; render(); return; }
        if (p1 !== p2) { S.admin.error = 'الباسوردين مش زي بعض'; render(); return; }
        S.ui.busy = true; S.admin.error = ''; render();
        try {
          await createAdmin(p1);
          S.ui.busy = false; S.admin.exists = true;
          toast('باسورد الأدمن اتحفظ');
        } catch (err) {
          S.ui.busy = false; S.admin.error = errMsg(err); render();
        }
        break;
      }
      case 'admin-login': {
        const p = val('a-pass');
        if (!p) { S.admin.error = 'اكتب الباسورد'; render(); return; }
        S.ui.busy = true; S.admin.error = ''; render();
        try {
          await adminSignIn(p);
          S.ui.busy = false;
        } catch (err) {
          S.ui.busy = false;
          S.admin.error = 'الباسورد غلط';
          render();
        }
        break;
      }
      case 'shop-action': {
        const shopId = id;
        const patch =
          v === 'approve' ? { status: 'active' } :
          v === 'block' ? { status: 'blocked' } :
          v === 'unblock' ? { status: 'active' } :
          v === 'renew' ? { subscriptionStatus: 'active', trialEndDate: (() => { const d = new Date(); d.setDate(d.getDate() + 30); return d.toISOString(); })(), lastPaymentDate: nowISO() } :
          v === 'paid' ? { subscriptionStatus: 'active', lastPaymentDate: nowISO() } :
          v === 'unpaid' ? { subscriptionStatus: daysLeft(shopById(shopId)?.trialEndDate) > 0 ? 'trial' : 'expired' } : null;
        if (patch) { await updateShop(shopId, patch); render(); toast('اتحدث'); }
        break;
      }
      case 'theme-pick': {
        const next = { ...S.theme, [g]: v };
        applyTheme(next);
        render();
        break;
      }
      case 'theme-save': {
        S.ui.busy = true;
        try { await saveTheme(S.theme); S.ui.busy = false; render(); toast('المظهر اتحفظ لكل المحلات'); }
        catch (err) { S.ui.busy = false; toast(errMsg(err)); }
        break;
      }
    }
  } catch (err) {
    S.ui.busy = false;
    console.error(err);
    toast(errMsg(err));
    render();
  }
});

/* ---------------- boot ---------------- */
watchTheme((t) => { applyTheme(t); if (S.ready) render(); });

watchAuth(async (user) => {
  S.user = user;
  clearSubs();
  try {
    if (!user) {
      S.shop = null; S.myProducts = []; S.outOrders = []; S.inOrders = [];
      S.admin = { isAdmin: false, exists: await adminDocExists().catch(() => null), checked: true, error: '' };
      S.ready = true; render();
      return;
    }
    const admin = await isCurrentUserAdmin(user.uid).catch(() => false);
    S.admin.isAdmin = admin;
    S.admin.exists = await adminDocExists().catch(() => null);

    if (admin) {
      unsubs.push(watchAllShops((list) => { S.allShops = list; render(); }));
      unsubs.push(watchAllOrders((list) => { S.allOrders = list; render(); }));
      unsubs.push(watchAllProducts((list) => { S.allProducts = list; render(); }));
      unsubs.push(watchAllCategories((list) => { S.allCategories = list; render(); }));
      if (location.hash !== '#/admin') location.hash = '#/admin';
    } else {
      unsubs.push(watchShop(user.uid, async (shop) => {
        if (!shop) { S.shop = null; render(); return; }
        S.shop = shop;
        render();
        try {
          const synced = await syncTrialState(shop);
          if (synced !== shop) { S.shop = synced; render(); }
        } catch (e) {}
      }));
      unsubs.push(watchMyProducts(user.uid, (list) => { S.myProducts = list; render(); }));
      unsubs.push(watchMyCategories(user.uid, (list) => { S.myCategories = list; render(); }));
      unsubs.push(watchAllCategories((list) => { S.allCategories = list; render(); }));
      unsubs.push(watchOutgoingOrders(user.uid, (list) => { S.outOrders = list; render(); }));
      unsubs.push(watchIncomingOrders(user.uid, (list) => { S.inOrders = list; render(); }));
      unsubs.push(watchAllShops((list) => { S.allShops = list; render(); }));
      unsubs.push(watchAllProducts((list) => { S.allProducts = list; render(); }));
    }
    S.ready = true;
    if (!location.hash) location.hash = admin ? '#/admin' : '#/shop';
    render();
  } catch (err) {
    console.error(err);
    S.ready = true;
    render();
  }
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

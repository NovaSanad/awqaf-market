/* ============================================================
   Awqaf Market — data layer
   Everything that talks to Firebase lives here, so the screens never
   touch Firestore directly.
   ============================================================ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc,
  collection, query, where, onSnapshot, getDocs
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig, ADMIN_EMAIL, PHONE_EMAIL_DOMAIN } from "./firebase-config.js";

const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);

/* Offline-first: Firestore keeps a local copy, so a shop with a weak
   signal in the complex still sees its own data, and changes sync when
   the connection returns. */
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
});

/* ---------------- small helpers ---------------- */
export const nowISO = () => new Date().toISOString();
export const daysFrom = (iso, n) => {
  const d = new Date(iso); d.setDate(d.getDate() + n); return d.toISOString();
};
export const daysLeft = (iso) => {
  if (!iso) return 0;
  const ms = new Date(iso).getTime() - Date.now();
  return Math.ceil(ms / 86400000);
};
export const normPhone = (raw) => {
  let d = String(raw || "").replace(/[^\d]/g, "");
  if (d.startsWith("0020")) d = d.slice(4);
  else if (d.startsWith("20") && d.length > 11) d = d.slice(2);
  if (d.length === 10 && d.startsWith("1")) d = "0" + d;
  return d;
};
export const phoneEmail = (phone) => `${normPhone(phone)}@${PHONE_EMAIL_DOMAIN}`;

/* ---------------- auth ---------------- */
export function watchAuth(cb) {
  return onAuthStateChanged(auth, (user) => cb(user));
}

export async function signUpShop({ name, phone, floor, unit, type, password }) {
  const email = phoneEmail(phone);
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });
  const start = nowISO();
  await setDoc(doc(db, "shops", cred.user.uid), {
    uid: cred.user.uid,
    name, phone: normPhone(phone),
    floor, unit,
    location: `${floor} · ${unit}`,
    type,
    status: "pending",              // pending → admin approves → active
    subscriptionStatus: "trial",    // trial → active → expired
    trialStartDate: start,
    trialEndDate: daysFrom(start, 30),
    lastPaymentDate: null,
    paidAmount: 0,
    createdAt: start
  });
  return cred.user;
}

export async function signInShop(phone, password) {
  return signInWithEmailAndPassword(auth, phoneEmail(phone), password);
}

export function signOutUser() { return signOut(auth); }

/* ---------------- shops ---------------- */
export function watchShop(uid, cb) {
  return onSnapshot(doc(db, "shops", uid), (snap) => cb(snap.exists() ? { id: snap.id, ...snap.data() } : null));
}
export function watchAllShops(cb) {
  return onSnapshot(collection(db, "shops"), (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}
export async function updateShop(shopId, patch) {
  return updateDoc(doc(db, "shops", shopId), patch);
}

/* Trial → expired happens on the owner's side (the only side allowed to
   write the shop document). Products of an expired shop are hidden from
   search, but nothing is ever deleted. */
export async function syncTrialState(shop) {
  if (!shop) return shop;
  if (shop.subscriptionStatus === "trial" && daysLeft(shop.trialEndDate) <= 0) {
    await updateShop(shop.id, { subscriptionStatus: "expired" });
    return { ...shop, subscriptionStatus: "expired" };
  }
  return shop;
}

/* ---------------- products ---------------- */
export function watchMyProducts(uid, cb) {
  const q = query(collection(db, "products"), where("shopId", "==", uid));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}
export function watchAllProducts(cb) {
  return onSnapshot(collection(db, "products"), (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}
/* ---------- categories ----------
   Each shop writes its own category list, stored on its own shop document
   (shops/{uid}.categories). That keeps them private to the shop, needs no
   extra collection, and is already covered by the deployed security rules. */
export async function addCategory(shop, name) {
  const cats = Array.isArray(shop.categories) ? shop.categories : [];
  const next = [...cats, { id: 'c' + Date.now().toString(36), name, createdAt: nowISO() }];
  return updateDoc(doc(db, "shops", shop.id), { categories: next });
}
export async function renameCategory(shop, categoryId, name) {
  const cats = Array.isArray(shop.categories) ? shop.categories : [];
  const next = cats.map((c) => (c.id === categoryId ? { ...c, name } : c));
  return updateDoc(doc(db, "shops", shop.id), { categories: next });
}
export async function deleteCategory(shop, categoryId) {
  const cats = Array.isArray(shop.categories) ? shop.categories : [];
  const next = cats.filter((c) => c.id !== categoryId);
  return updateDoc(doc(db, "shops", shop.id), { categories: next });
}

/* The image is optional. When the shop adds one, the browser shrinks it and
   stores it inside the product document as a small data URL — that keeps the
   app on the free Firebase plan with no Storage bucket to pay for. */
export async function addProduct(uid, p) {
  return addDoc(collection(db, "products"), {
    shopId: uid,
    categoryId: p.categoryId,
    categoryName: p.categoryName,
    name: p.name,
    model: p.model,
    price: Number(p.price),
    qty: Number(p.qty),
    cond: p.cond,
    image: p.image || "",
    createdAt: nowISO()
  });
}
export async function updateProduct(id, patch) {
  return updateDoc(doc(db, "products", id), patch);
}
export async function deleteProduct(id) {
  return deleteDoc(doc(db, "products", id));
}

/* ---------------- orders ---------------- */
export async function createOrder({ fromShop, toShop, product, qty, paymentType, paidAmount }) {
  const total = Number(product.price) * Number(qty);
  const paid = paymentType === "cash" ? total
             : paymentType === "account" ? 0
             : Math.max(0, Math.min(Number(paidAmount || 0), total));
  const ref = await addDoc(collection(db, "orders"), {
    fromShopId: fromShop.id,
    fromShopName: fromShop.name,
    toShopId: toShop.id,
    toShopName: toShop.name,
    productId: product.id,
    name: product.name,
    categoryName: product.categoryName || "",
    model: product.model || "",
    price: Number(product.price),
    qty: Number(qty),
    total,
    paymentType,                       // cash | account | partial
    paidAmount: paid,
    remainingAmount: total - paid,
    status: "pending",                 // pending | ready | picked | cancelled
    createdAt: nowISO(),
    updatedAt: nowISO()
  });
  return ref.id;
}

/* Orders I placed (outgoing) and orders placed on me (incoming).
   Two separate queries: Firestore rules can prove each one is mine. */
export function watchOutgoingOrders(uid, cb) {
  const q = query(collection(db, "orders"), where("fromShopId", "==", uid));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}
export function watchIncomingOrders(uid, cb) {
  const q = query(collection(db, "orders"), where("toShopId", "==", uid));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}
export function watchAllOrders(cb) {
  return onSnapshot(collection(db, "orders"), (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}
export async function updateOrder(id, patch) {
  return updateDoc(doc(db, "orders", id), { ...patch, updatedAt: nowISO() });
}

/* ---------------- theme (admin-controlled, applies to everyone) ---------------- */
export const DEFAULT_THEME = { mode: "black", background: "black", primary: "turquoise" };
export function watchTheme(cb) {
  return onSnapshot(doc(db, "config", "theme"),
    (snap) => cb(snap.exists() ? { ...DEFAULT_THEME, ...snap.data() } : { ...DEFAULT_THEME }),
    () => cb({ ...DEFAULT_THEME }));
}
export async function saveTheme(theme) {
  return setDoc(doc(db, "config", "theme"), { ...theme, updatedAt: nowISO() });
}

/* ---------------- admin ---------------- */
export async function adminDocExists() {
  const snap = await getDoc(doc(db, "config", "admin"));
  return snap.exists();
}
export async function adminSignIn(password) {
  return signInWithEmailAndPassword(auth, ADMIN_EMAIL, password);
}
/* First run: the owner sets the admin password himself. Firebase Auth
   stores only the hash; the config document stores only the account id. */
export async function createAdmin(password) {
  const cred = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, password);
  await setDoc(doc(db, "config", "admin"), {
    uid: cred.user.uid,
    email: ADMIN_EMAIL,
    createdAt: nowISO()
  });
  return cred.user;
}
export async function isCurrentUserAdmin(uid) {
  const snap = await getDoc(doc(db, "config", "admin"));
  return snap.exists() && snap.data().uid === uid;
}

/* Admin-side helpers that read across shops (rules allow this only for
   the admin account). */
export async function getAllProductsOnce() {
  const snap = await getDocs(collection(db, "products"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

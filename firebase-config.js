/* ============================================================
   Awqaf Market — Firebase configuration
   ============================================================

   DOMAIN AND SERVER — nothing to buy for this to work:
   The app runs on GitHub Pages (free, static) and Firebase (free tier).
   There is no paid server and no hosting bill. When a domain is bought
   later, the only step is pointing that domain at this same GitHub Pages
   site (Settings → Pages → Custom domain) and adding it to Firebase
   Authentication → Settings → Authorized domains. The database, the
   accounts and every document stay exactly where they are — nothing is
   migrated and nothing is lost.

   The apiKey below is NOT a secret. It only names the project to Google's
   servers; it cannot read or write data. What protects the data is
   firestore.rules (deployed in the Firebase console), which decides who
   may read what for every single request.
   ============================================================ */

export const firebaseConfig = {
  apiKey: "AIzaSyDXSo7ft-L7yNhHpkHjPLEw7EobtBzKr9w",
  authDomain: "awqaf-market.firebaseapp.com",
  projectId: "awqaf-market",
  storageBucket: "awqaf-market.firebasestorage.app",
  messagingSenderId: "87771313828",
  appId: "1:87771313828:web:537192b69a40d815935831"
};

/* The admin signs in with this fixed internal address. Firebase Auth
   enforces that only one account can exist with it, and firestore.rules
   only lets that account claim config/admin — so the password can be set
   once, by the owner, and never lives in this code. */
export const ADMIN_EMAIL = "admin@awqaf.local";

/* Shops sign in with their phone number; we turn it into an internal
   sign-in address so a shop owner never needs an email address. */
export const PHONE_EMAIL_DOMAIN = "awqaf.local";

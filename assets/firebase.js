// Loads Firebase once per page and hands the same instance to every script that asks,
// so the nav sign-in button and the page's own code share one app and one signed-in user.
// Sign-in is remembered by the browser, so signing in on one page signs you in on all of them.
import { firebaseConfig, FIREBASE_SDK } from "./firebase-config.js";

let loading = null;

export function getFirebase() {
  if (!loading) {
    loading = (async () => {
      const [appMod, dbMod, authMod] = await Promise.all([
        import(FIREBASE_SDK + "/firebase-app.js"),
        import(FIREBASE_SDK + "/firebase-database.js"),
        import(FIREBASE_SDK + "/firebase-auth.js"),
      ]);
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(firebaseConfig);
      return { ...dbMod, ...authMod, db: dbMod.getDatabase(app), auth: authMod.getAuth(app) };
    })();
  }
  return loading;
}

const REASONS = {
  "auth/operation-not-allowed": "Google sign-in isn't turned on in the Firebase console (Authentication → Sign-in method).",
  "auth/unauthorized-domain": "This site's address isn't in Firebase's authorized domains (Authentication → Settings).",
  "auth/popup-blocked": "The browser blocked the sign-in window. Allow pop-ups for this site and try again.",
};

export async function signIn() {
  const fb = await getFirebase();
  try {
    await fb.signInWithPopup(fb.auth, new fb.GoogleAuthProvider());
  } catch (e) {
    if (e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request") return;
    alert("Sign-in failed. " + (REASONS[e.code] || e.code || e.message));
  }
}

export async function signOut() {
  const fb = await getFirebase();
  await fb.signOut(fb.auth);
}

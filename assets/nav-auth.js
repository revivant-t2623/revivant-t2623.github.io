// Adds a small "sign in" / "sign out" link to the end of the site nav.
// Signing in lets editors change content on pages that support it (meetings);
// the database rules decide who is actually allowed to save.
import { getFirebase, signIn, signOut } from "./firebase.js";

const wrap = document.querySelector("nav.top .wrap");
if (wrap) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "link auth";
  btn.textContent = "sign in";
  wrap.append(btn);

  let user = null;
  btn.addEventListener("click", () => (user ? signOut() : signIn()));

  getFirebase().then(fb => {
    fb.onAuthStateChanged(fb.auth, u => {
      user = u;
      btn.textContent = u ? "sign out" : "sign in";
      btn.title = u ? "Signed in as " + (u.displayName || u.email || "editor") : "Editor sign-in";
    });
  }).catch(() => { btn.hidden = true; });
}

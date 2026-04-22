/**
 * zeroski-studio — local web playground for Zero.
 *
 * This is a v0.0.1 placeholder. The studio is a local-only web app
 * that holds your apikey in browser storage and speaks HTTP to the
 * Zero Worker. It is not bundled with the Zero kernel.
 */
const root = document.getElementById("app");
if (root) {
  root.textContent = "zeroski-studio v0.0.1 — see zeroski-rfcs for protocol";
}

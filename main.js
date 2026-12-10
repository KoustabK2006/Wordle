/* Game state, DOM updates, and event handling */

/* Auto-bloom animation for the Lotus logo */
const logo = document.querySelector(".logo");
const BLOOM_MS = 10000;
const UNBLOOM_MS = 4000;

function cycleBloom(shouldBloom) {
  if (!logo) return;
  logo.classList.toggle("bloomed", shouldBloom);
  setTimeout(
    () => cycleBloom(!shouldBloom),
    shouldBloom ? BLOOM_MS : UNBLOOM_MS
  );
}

setTimeout(() => cycleBloom(true), UNBLOOM_MS);

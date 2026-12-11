/* Pure game logic functions (no DOM access) */

/**
 * Filters a word array to uppercase A-Z words of the given length.
 * Invalid entries (wrong length, spaces, hyphens, numbers) are skipped.
 */
function cleanWordList(list, length) {
  if (!Array.isArray(list)) return [];

  const valid = [];
  const onlyLetters = /^[A-Z]+$/;

  for (let i = 0; i < list.length; i++) {
    const entry = list[i];
    if (typeof entry !== "string") continue;

    const word = entry.toUpperCase();
    if (word.length === length && onlyLetters.test(word)) {
      valid.push(word);
    }
  }

  return valid;
}

/**
 * Returns a random valid word of the requested length from list,
 * or null if no valid words exist.
 */
function pickWord(list, length) {
  const validWords = cleanWordList(list, length);
  if (validWords.length === 0) return null;

  const index = Math.floor(Math.random() * validWords.length);
  return validWords[index];
}

/**
 * Checks whether a guess exists in the cleaned word database for the given length.
 */
function isValidWord(guess, list, length) {
  if (typeof guess !== "string") return false;
  const validWords = cleanWordList(list, length);
  return validWords.includes(guess.toUpperCase());
}

/**
 * Scores a guess against a secret word using two-pass duplicate handling.
 * Returns an array of "correct", "present", or "absent" for each position.
 */
function scoreGuess(guess, secret) {
  const length = secret.length;
  const result = new Array(length).fill("absent");
  const remaining = {};

  // Pass 1: mark exact matches and count unmatched letters in secret
  for (let i = 0; i < length; i++) {
    if (guess[i] === secret[i]) {
      result[i] = "correct";
    } else {
      const ch = secret[i];
      remaining[ch] = (remaining[ch] || 0) + 1;
    }
  }

  // Pass 2: left to right, mark present if unmatched copies remain
  for (let i = 0; i < length; i++) {
    if (result[i] === "correct") continue;

    const ch = guess[i];
    if (remaining[ch] > 0) {
      result[i] = "present";
      remaining[ch] -= 1;
    }
  }

  return result;
}

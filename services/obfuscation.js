/**
 * Obfuscation layer - lightweight reversible transformation.
 * Applied ON TOP of encryption for an additional layer.
 *
 * Pipeline: plaintext → encrypt → obfuscate → transmit
 * Reverse:  received → deobfuscate → decrypt → plaintext
 *
 * Method: Base64 encode, then byte-shift each character by a rotating offset.
 */

const SHIFT_KEY = [3, 7, 1, 5, 9, 2, 8, 4, 6, 0]; // Rotating shift pattern

/**
 * Obfuscate a string (typically already-encrypted ciphertext).
 */
export function obfuscate(input) {
  // Step 1: Base64 encode
  const base64 = Buffer.from(input, "utf8").toString("base64");

  // Step 2: Character shift with rotating key
  let shifted = "";
  for (let i = 0; i < base64.length; i++) {
    const charCode = base64.charCodeAt(i);
    const shift = SHIFT_KEY[i % SHIFT_KEY.length];
    shifted += String.fromCharCode(charCode + shift);
  }

  // Step 3: Reverse the string for additional scramble
  const reversed = shifted.split("").reverse().join("");

  return Buffer.from(reversed, "utf8").toString("base64");
}

/**
 * Deobfuscate a string back to its original form.
 */
export function deobfuscate(input) {
  // Step 1: Base64 decode
  const reversed = Buffer.from(input, "base64").toString("utf8");

  // Step 2: Reverse the string back
  const shifted = reversed.split("").reverse().join("");

  // Step 3: Reverse character shift
  let base64 = "";
  for (let i = 0; i < shifted.length; i++) {
    const charCode = shifted.charCodeAt(i);
    const shift = SHIFT_KEY[i % SHIFT_KEY.length];
    base64 += String.fromCharCode(charCode - shift);
  }

  // Step 4: Base64 decode to get original
  return Buffer.from(base64, "base64").toString("utf8");
}

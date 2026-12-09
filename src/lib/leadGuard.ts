// Bot checks shared by the website forms (in the browser) and the /api/lead route (on the server).
// Same rules as fielmente.com (fielmente-july src/lib/leadGuard.ts).

/** Hidden field that people never see or fill in. Bots that fill every input fill this one too. */
export const HONEYPOT_FIELD = "company_website";
/** Hidden field holding the time the form appeared (ms since epoch), set by <FormShield />. */
export const STARTED_FIELD = "form_started_at";

/** Nobody types a name, phone number and email in under this time; form-filling bots do. */
export const MIN_FILL_MS = 3000;

const digitsOnly = (s: string) => s.replace(/\D/g, "");

/**
 * India: exactly 10 digits starting with 6-9 (every Indian mobile). Spam leads use numbers like
 * +91 30xxxxxxxx that cannot exist. Other countries vary: 7-15 digits.
 */
export function phoneError(countryCode: string, phone: string): string | null {
  const digits = digitsOnly(phone);
  if (countryCode.trim() === "+91") {
    if (digits.length !== 10) return "Please enter a 10-digit mobile number";
    if (!/^[6-9]/.test(digits)) return "Please enter a valid Indian mobile number";
    if (/^(\d)\1{9}$/.test(digits)) return "Please enter a valid mobile number";
    return null;
  }
  if (digits.length < 7 || digits.length > 15) return "Please enter a valid phone number";
  return null;
}

/**
 * True for names made of random letters, like "Yvvwcg Nhjix" or "Kqpsjq".
 * Deliberately narrow so real names are never caught: a word of 5+ letters with no vowel,
 * or 6 or more consonants in a row.
 */
export function looksRandom(name: string): boolean {
  const words = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").match(/[a-z]+/g) || [];
  return words.some((w) => (w.length >= 5 && !/[aeiouy]/.test(w)) || /[^aeiouy]{6,}/.test(w));
}

/** True for a message that is one run of random letters, like "zsxAZQrRKUpyxGVYJD". */
export function looksRandomMessage(message: string): boolean {
  const text = message.replace(/^\s*message\s*:\s*/i, "").trim();
  if (!/^[A-Za-z]{10,}$/.test(text)) return false;
  let switches = 0;
  for (let i = 1; i < text.length; i++) {
    if ((text[i] === text[i].toLowerCase()) !== (text[i - 1] === text[i - 1].toLowerCase())) switches++;
  }
  return switches >= 3;
}

export function nameError(name: string): string | null {
  const n = name.trim();
  if (n.length < 2) return "Please enter your name";
  if (n.length > 80) return "Please enter a shorter name";
  if (/https?:|www\.|<|>/i.test(n)) return "Please enter your name only";
  // At least one letter in any common script (no /u flag: these sites compile to ES5).
  if (!/[A-Za-z\u00C0-\u024F\u0370-\u1FFF\u2C00-\uD7FF]/.test(n)) return "Please enter your name";
  if (looksRandom(n)) return "Please enter your real name";
  return null;
}

export const emailError = (email: string): string | null =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? null : "Please enter a valid email address";

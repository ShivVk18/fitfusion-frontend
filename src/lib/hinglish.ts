/** Romanised Hindi words that are rarely English words. */
const WORDS = new Set(
  `aaj aur abhi accha achha agar aap bhai bhaiya bata batao bana banao chahiye din dard
  gaya gayi hai hain hoga hota hu hun hoon hua kab kaise kaisa kam karna karu karun karo kar
  kaun khana khaya khau khaun khao kitna kitne kitni ko ka ki ke koi kuch kya kyu kyun kyon
  lena mai main mein mera mere meri mujhe nahi nahin nai paisa paise pe raha rahi sabse sahi
  subah shaam thoda tum yaar ye yeh zyada jyada bhi sirf wala wali`.split(/\s+/)
);

/** True for Hindi script, or when at least two words (or a third of a short line) are Hindi. */
export function isHinglish(text: string) {
  if (/[ऀ-ॿ]/.test(text)) return true;
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  // "main", "ki" and friends alone are weak signals, hence the threshold.
  const hits = words.filter((w) => WORDS.has(w)).length;
  return hits >= 2 || (words.length <= 3 && hits >= 1);
}

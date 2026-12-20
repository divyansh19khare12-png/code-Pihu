// Multilingual "I love you PIHU" phrases for the portrait.
// Edit, add, or reorder entries freely.
//
// Fields:
//   lang   - Language name shown in small text under the main line
//   text   - Full phrase (keep "PIHU" uppercase in Latin letters)
//   rtl    - true for right-to-left scripts (Arabic, Urdu, etc.)
//   decode - true for Latin/Greek/Cyrillic (per-letter scramble decode);
//            false for Indic/Arabic/CJK/Hangul (smooth fade/blur cross-dissolve)
window.LOVE_PHRASES = [
  { lang: "English",    text: "I love you PIHU",                 rtl: false, decode: true },
  { lang: "Hindi",      text: "मैं तुमसे प्यार करता हूँ PIHU",    rtl: false, decode: false },
  { lang: "Spanish",    text: "Te quiero, PIHU",                 rtl: false, decode: true },
  { lang: "French",     text: "Je t'aime PIHU",                  rtl: false, decode: true },
  { lang: "Italian",    text: "Ti amo PIHU",                     rtl: false, decode: true },
  { lang: "German",     text: "Ich liebe dich PIHU",             rtl: false, decode: true },
  { lang: "Portuguese", text: "Eu te amo PIHU",                  rtl: false, decode: true },
  { lang: "Japanese",   text: "愛してる PIHU",                    rtl: false, decode: false },
  { lang: "Korean",     text: "사랑해 PIHU",                      rtl: false, decode: false },
  { lang: "Chinese",    text: "我爱你 PIHU",                      rtl: false, decode: false },
  { lang: "Arabic",     text: "أحبك PIHU",                        rtl: true,  decode: false },
  { lang: "Russian",    text: "Я тебя люблю PIHU",               rtl: false, decode: true },
  { lang: "Turkish",    text: "Seni seviyorum PIHU",             rtl: false, decode: true },
  { lang: "Urdu",       text: "مجھے تم سے محبت ہے PIHU",          rtl: true,  decode: false },
  { lang: "Bengali",    text: "আমি তোমাকে ভালোবাসি PIHU",        rtl: false, decode: false },
  { lang: "Tamil",      text: "நான் உன்னை காதலிக்கிறேன் PIHU",   rtl: false, decode: false },
  { lang: "Punjabi",    text: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ PIHU",     rtl: false, decode: false },
  { lang: "Greek",      text: "Σ'αγαπώ PIHU",                    rtl: false, decode: true },
  { lang: "Swahili",    text: "Nakupenda PIHU",                  rtl: false, decode: true },
  { lang: "Hawaiian",   text: "Aloha au iā 'oe PIHU",            rtl: false, decode: true }
];

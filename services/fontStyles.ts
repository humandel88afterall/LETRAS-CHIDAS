import type { FontStyle } from '../types';

const createMapper = (map: Record<string, string>) => (text: string) =>
  text.split('').map(char => {
    const lowerChar = char.toLowerCase();
    const mapped = map[lowerChar];
    if (mapped) {
      // Preserve case if possible
      return (char === lowerChar) ? mapped : map[char.toUpperCase()] || mapped;
    }
    return char;
  }).join('');

const transformZalgo = (text: string): string => {
  const zalgoUp = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343', '\u0344', '\u034a', '\u034b', '\u034c', '\u0303', '\u0302', '\u030c', '\u0350', '\u0300', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313', '\u0314', '\u033d', '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369', '\u036a', '\u036b', '\u036c', '\u036d', '\u036e', '\u036f', '\u033e', '\u035b', '\u0346', '\u031a'];
  const zalgoMid = ['\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327', '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e', '\u035f', '\u0360', '\u0361', '\u0362', '\u0338', '\u0337', '\u0362', '\u0489'];
  const zalgoDown = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c', '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339', '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323'];

  return text.split('').map(char => {
    if (/\s/.test(char)) return char;
    let result = char;
    const addMarks = (marks: string[]) => {
      const count = Math.floor(Math.random() * 2) + 1;
      for (let i = 0; i < count; i++) {
        result += marks[Math.floor(Math.random() * marks.length)];
      }
    };
    addMarks(zalgoUp);
    addMarks(zalgoMid);
    addMarks(zalgoDown);
    return result;
  }).join('');
};

const charMaps = {
  boldSans: { a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶', j: '𝗷', k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿', s: '𝘀', t: '𝘁', u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇', A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜', J: '𝗝', K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥', S: '𝗦', T: '𝗧', U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭', '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵' },
  italicSans: { a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪', j: '𝘫', k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳', s: '𝘴', t: '𝘵', u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻', A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐', J: '𝘑', K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙', S: '𝘚', T: '𝘛', U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡' },
  cursive: { a: '𝒶', b: '𝒷', c: '𝒸', d: '𝒹', e: '𝑒', f: '𝒻', g: '𝑔', h: '𝒽', i: '𝒾', j: '𝒿', k: '𝓀', l: '𝓁', m: '𝓂', n: '𝓃', o: '𝑜', p: '𝓅', q: '𝓆', r: '𝓇', s: '𝓈', t: '𝓉', u: '𝓊', v: '𝓋', w: '𝓌', x: '𝓍', y: '𝓎', z: '𝓏', A: '𝒜', B: '𝐵', C: '𝒞', D: '𝒟', E: '𝐸', F: '𝐹', G: '𝒢', H: '𝐻', I: '𝐼', J: '𝒥', K: '𝒦', L: '𝐿', M: '𝑀', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: '𝑅', S: '𝒮', T: '𝒯', U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵' },
  gothic: { a: '𝔞', b: '𝔟', c: '𝔠', d: '𝔡', e: '𝔢', f: '𝔣', g: '𝔤', h: '𝔥', i: '𝔦', j: '𝔧', k: '𝔨', l: '𝔩', m: '𝔪', n: '𝔫', o: '𝔬', p: '𝔭', q: '𝔮', r: '𝔯', s: '𝔰', t: '𝔱', u: '𝔲', v: '𝔳', w: '𝔴', x: '𝔵', y: '𝔶', z: '𝔷', A: '𝔄', B: '𝔅', C: 'ℭ', D: '𝔇', E: '𝔈', F: '𝔉', G: '𝔊', H: 'ℌ', I: 'ℑ', J: '𝔍', K: '𝔎', L: '𝔏', M: '𝔐', N: '𝔑', O: '𝔒', P: '𝔓', Q: '𝔔', R: 'ℜ', S: '𝔖', T: '𝔗', U: '𝔘', V: '𝔙', W: '𝔚', X: '𝔛', Y: '𝔜', Z: 'ℨ' },
  doubleStruck: { a: '𝕒', b: '𝕓', c: '𝕔', d: '𝕕', e: '𝕖', f: '𝕗', g: '𝕘', h: '𝕙', i: '𝕚', j: '𝕛', k: '𝕜', l: '𝕝', m: '𝕞', n: '𝕟', o: '𝕠', p: '𝕡', q: '𝕢', r: '𝕣', s: '𝕤', t: '𝕥', u: '𝕦', v: '𝕧', w: '𝕨', x: '𝕩', y: '𝕪', z: '𝕫', A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀', J: '𝕁', K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ', S: '𝕊', T: '𝕋', U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ' },
  monospace: { a: '𝚊', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒', j: '𝚓', k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛', s: '𝚜', t: '𝚝', u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣', A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹', K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃', U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉' },
  circled: { a: 'ⓐ', b: 'ⓑ', c: 'ⓒ', d: 'ⓓ', e: 'ⓔ', f: 'ⓕ', g: 'ⓖ', h: 'ⓗ', i: 'ⓘ', j: 'ⓙ', k: 'ⓚ', l: 'ⓛ', m: 'ⓜ', n: 'ⓝ', o: 'ⓞ', p: 'ⓟ', q: 'ⓠ', r: 'ⓡ', s: 'ⓢ', t: 'ⓣ', u: 'ⓤ', v: 'ⓥ', w: 'ⓦ', x: 'ⓧ', y: 'ⓨ', z: 'ⓩ', A: 'Ⓐ', B: 'Ⓑ', C: 'Ⓒ', D: 'Ⓓ', E: 'Ⓔ', F: 'Ⓕ', G: 'Ⓖ', H: 'Ⓗ', I: 'Ⓘ', J: 'Ⓙ', K: 'Ⓚ', L: 'Ⓛ', M: 'Ⓜ', N: 'Ⓝ', O: 'Ⓞ', P: 'Ⓟ', Q: 'Ⓠ', R: 'Ⓡ', S: 'Ⓢ', T: 'Ⓣ', U: 'Ⓤ', V: 'Ⓥ', W: 'Ⓦ', X: 'Ⓧ', Y: 'Ⓨ', Z: 'Ⓩ' },
  negativeCircled: { a: '🅐', b: '🅑', c: '🅒', d: '🅓', e: '🅔', f: '🅕', g: '🅖', h: '🅗', i: '🅘', j: '🅙', k: '🅚', l: '🅛', m: '🅜', n: '🅝', o: '🅞', p: '🅟', q: '🅠', r: '🅡', s: '🅢', t: '🅣', u: '🅤', v: '🅥', w: '🅦', x: '🅧', y: '🅨', z: '🅩' },
  squared: { a: '🄰', b: '🄱', c: '🄲', d: '🄳', e: '🄴', f: '🄵', g: '🄶', h: '🄷', i: '🄸', j: '🄹', k: '🄺', l: '🄻', m: '🄼', n: '🄽', o: '🄾', p: '🄿', q: '🅀', r: '🅁', s: '🅂', t: '🅃', u: '🅄', v: '🅅', w: '🅆', x: '🅇', y: '🅈', z: '🅉', A: '🄰', B: '🄱', C: '🄲', D: '🄳', E: '🄴', F: '🄵', G: '🄶', H: '🄷', I: '🄸', J: '🄹', K: '🄺', L: '🄻', M: '🄼', N: '🄽', O: '🄾', P: '🄿', Q: '🅀', R: '🅁', S: '🅂', T: '🅃', U: '🅄', V: '🅅', W: '🅆', X: '🅇', Y: '🅈', Z: '🅉' },
  upsideDown: { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ı', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', '.': '˙', ',': "'", '?': '¿', '!': '¡', '_': '‾' },
};

export const fontStyles: FontStyle[] = [
  { name: { en: 'Bold Sans', es: 'Negrita Sans' }, category: { en: 'Gaming', es: 'Gaming' }, transform: createMapper(charMaps.boldSans) },
  { name: { en: 'Italic Sans', es: 'Cursiva Sans' }, category: { en: 'Cursive', es: 'Cursiva' }, transform: createMapper(charMaps.italicSans) },
  { name: { en: 'Cursive Script', es: 'Script Cursiva' }, category: { en: 'Cursive', es: 'Cursiva' }, transform: createMapper(charMaps.cursive) },
  { name: { en: 'Gothic', es: 'Gótica' }, category: { en: 'Gothic', es: 'Gótica' }, transform: createMapper(charMaps.gothic) },
  { name: { en: 'Double Struck', es: 'Doble Línea' }, category: { en: 'Special', es: 'Especial' }, transform: createMapper(charMaps.doubleStruck) },
  { name: { en: 'Monospace', es: 'Monoespaciado' }, category: { en: 'Gaming', es: 'Gaming' }, transform: createMapper(charMaps.monospace) },
  { name: { en: 'Bubbles', es: 'Burbujas' }, category: { en: 'Box', es: 'Cajas' }, transform: createMapper(charMaps.circled) },
  { name: { en: 'Black Bubbles', es: 'Burbujas Negras' }, category: { en: 'Box', es: 'Cajas' }, transform: createMapper(charMaps.negativeCircled) },
  { name: { en: 'Squared', es: 'Cuadrado' }, category: { en: 'Box', es: 'Cajas' }, transform: createMapper(charMaps.squared) },
  { name: { en: 'Upside Down', es: 'Al Revés' }, category: { en: 'Inverted', es: 'Invertido' }, transform: (text: string) => text.split('').reverse().map(char => charMaps.upsideDown[char.toLowerCase()] || char).join('') },
  { name: { en: 'Reversed', es: 'Inverso' }, category: { en: 'Inverted', es: 'Invertido' }, transform: (text: string) => text.split('').reverse().join('') },
  { name: { en: 'Glitch (Zalgo)', es: 'Glitch (Zalgo)' }, category: { en: 'Gaming', es: 'Gaming' }, transform: transformZalgo },
  { name: { en: 'Strikethrough', es: 'Tachado' }, category: { en: 'Special', es: 'Especial' }, transform: (text: string) => text.split('').join('\u0336') },
  { name: { en: 'Underline', es: 'Subrayado' }, category: { en: 'Special', es: 'Especial' }, transform: (text: string) => text.split('').join('\u0332') },
  { name: { en: 'Wavy Joiner', es: 'Ondulado' }, category: { en: 'Symbols', es: 'Símbolos' }, transform: (text: string) => '≋' + text.split('').join('≋') + '≋' },
  { name: { en: 'Hearts', es: 'Corazones' }, category: { en: 'Hearts', es: 'Corazones' }, transform: (text: string) => '♥' + text.split('').join('♥') + '♥' },
  { name: { en: 'Sparkles', es: 'Destellos' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => '✨' + text.split('').join('✨') + '✨' },
  { name: { en: 'Clap Back', es: 'Aplausos' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => text.split(' ').join(' 👏 ') },
  { name: { en: 'Fire', es: 'Fuego' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => '🔥' + text.split('').join('🔥') + '🔥' },
  { name: { en: 'Underworld', es: 'Inframundo' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => '😈' + text.split('').join('😈') + '😈' },
  { name: { en: 'Angelic', es: 'Angelical' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => '😇' + text.split('').join('😇') + '😇' },
  { name: { en: 'Alien', es: 'Alienígena' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => '👽' + text.split('').join('👽') + '👽' },
  { name: { en: 'Wide Text', es: 'Texto Ancho' }, category: { en: 'Special', es: 'Especial' }, transform: (text: string) => text.split('').map(c => c.toUpperCase()).join(' ') },
  { name: { en: 'Square Brackets', es: 'Corchetes' }, category: { en: 'Box', es: 'Cajas' }, transform: (text: string) => `[${text}]` },
  { name: { en: 'Parentheses', es: 'Paréntesis' }, category: { en: 'Box', es: 'Cajas' }, transform: (text: string) => `(${text})` },
  { name: { en: 'Curly Braces', es: 'Llaves' }, category: { en: 'Box', es: 'Cajas' }, transform: (text: string) => `{${text}}` },
  { name: { en: 'Slashed', es: 'Tachado Diagonal' }, category: { en: 'Special', es: 'Especial' }, transform: (text: string) => text.split('').join('\u0338') },
  { name: { en: 'Double Underline', es: 'Doble Subrayado' }, category: { en: 'Special', es: 'Especial' }, transform: (text: string) => text.split('').join('\u0333') },
  { name: { en: 'Kawaii', es: 'Kawaii' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => `(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧ ${text} ✧ﾟ･: *ヽ(◕ヮ◕ヽ)` },
  { name: { en: 'Crowned Words', es: 'Palabras Coronadas' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => text.split(' ').map(word => `👑${word}`).join(' ') },
  { name: { en: 'Fairy Dust', es: 'Polvo de Hadas' }, category: { en: 'Emoji Decorated', es: 'Decorado Emoji' }, transform: (text: string) => '🧚' + text.split('').join('✨') + '🧚' },
];
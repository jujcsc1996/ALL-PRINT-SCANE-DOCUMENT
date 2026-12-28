const WORD_DICTIONARY: Record<string, string> = {
  singh: 'ਸਿੰਘ',
  kaur: 'ਕੌਰ',
  kumar: 'ਕੁਮਾਰ',
  kumari: 'ਕੁਮਾਰੀ',
  sharma: 'ਸ਼ਰਮਾ',
  verma: 'ਵਰਮਾ',
  gill: 'ਗਿੱਲ',
  sandhu: 'ਸੰਧੂ',
  sidhu: 'ਸਿੱਧੂ',
  dhillon: 'ਢਿੱਲੋਂ',
  grewal: 'ਗਰੇਵਾਲ',
  brars: 'ਬਰਾੜ',
  brar: 'ਬਰਾੜ',
  mann: 'ਮਾਨ',
  virk: 'ਵਿਰਕ',
  randhawa: 'ਰੰਧਾਵਾ',
  cheema: 'ਚੀਮਾ',
  bains: 'ਬੈਂਸ',
  aulakh: 'ਔਲਖ',
  sekho: 'ਸੇਖੋਂ',
  sekhon: 'ਸੇਖੋਂ',
  bhullar: 'ਭੁੱਲਰ',
  mahinder: 'ਮਹਿੰਦਰ',
  mohinder: 'ਮਹਿੰਦਰ',
  harinder: 'ਹਰਿੰਦਰ',
  surinder: 'ਸੁਰਿੰਦਰ',
  gurpreet: 'ਗੁਰਪ੍ਰੀਤ',
  harpreet: 'ਹਰਪ੍ਰੀਤ',
  manpreet: 'ਮਨਪ੍ਰੀਤ',
  jaspreet: 'ਜਸਪ੍ਰੀਤ',
  sukhwinder: 'ਸੁਖਵਿੰਦਰ',
  balwinder: 'ਬਲਵਿੰਦਰ',
  jaswinder: 'ਜਸਵਿੰਦਰ',
  kulwinder: 'ਕੁਲਵਿੰਦਰ',
  rajinder: 'ਰਾਜਿੰਦਰ',
  parminder: 'ਪਰਮਿੰਦਰ',
  teja: 'ਤੇਜਾ',
  amarjit: 'ਅਮਰਜੀਤ',
  daljit: 'ਦਲਜੀਤ',
  harjit: 'ਹਰਜੀਤ',
  paramjit: 'ਪਰਮਜੀਤ',
  sarabjit: 'ਸਰਬਜੀਤ',
  sukhwant: 'ਸੁਖਵੰਤ',
  baljinder: 'ਬਲਜਿੰਦਰ',
  kuldeep: 'ਕੁਲਦੀਪ',
  sandeep: 'ਸੰਦੀਪ',
  mandeep: 'ਮਨਦੀਪ',
  navdeep: 'ਨਵਦੀਪ',
  gurdial: 'ਗੁਰਦਿਆਲ',
  jarnail: 'ਜਰਨੈਲ',
  karnail: 'ਕਰਨੈਲ',
  baldev: 'ਬਲਦੇਵ',
  harbans: 'ਹਰਬੰਸ',
  darshan: 'ਦਰਸ਼ਨ',
  gian: 'ਗਿਆਨ',
  gurcharan: 'ਗੁਰਚਰਨ',
  harcharan: 'ਹਰਚਰਨ',
  piara: 'ਪਿਆਰਾ',
  bodal: 'ਬੋਦਲ',
  ferozepur: 'ਫਿਰੋਜ਼ਪੁਰ',
  firozpur: 'ਫਿਰੋਜ਼ਪੁਰ',
  amritsar: 'ਅੰਮ੍ਰਿਤਸਰ',
  ludhiana: 'ਲੁਧਿਆਣਾ',
  jalandhar: 'ਜਲੰਧਰ',
  patiala: 'ਪਟਿਆਲਾ',
  bathinda: 'ਬਠਿੰਡਾ',
  mohali: 'ਮੋਹਾਲੀ',
  moga: 'ਮੋਗਾ',
  sangrur: 'ਸੰਗਰੂਰ',
  hoshiarpur: 'ਹੁਸ਼ਿਆਰਪੁਰ',
  gurdaspur: 'ਗੁਰਦਾਸਪੁਰ',
  pathankot: 'ਪਠਾਨਕੋਟ',
  kapurthala: 'ਕਪੂਰਥਲਾ',
  muktsar: 'ਮੁਕਤਸਰ',
  faridkot: 'ਫਰੀਦਕੋਟ',
  fazilka: 'ਫਾਜ਼ਿਲਕਾ',
  mansa: 'ਮਾਨਸਾ',
  barnala: 'ਬਰਨਾਲਾ',
  tarn: 'ਤਰਨ',
  taran: 'ਤਾਰਨ',
  ropar: 'ਰੋਪੜ',
  rupnagar: 'ਰੂਪਨਗਰ',
  nawanshahr: 'ਨਵਾਂਸ਼ਹਿਰ',
  malerkotla: 'ਮਾਲੇਰਕੋਟਲਾ',
  punjab: 'ਪੰਜਾਬ',
  rural: 'ਦਿਹਾਤੀ',
  urban: 'ਸ਼ਹਿਰੀ',
  city: 'ਸ਼ਹਿਰ',
  west: 'ਪੱਛਮੀ',
  east: 'ਪੂਰਬੀ',
  north: 'ਉੱਤਰੀ',
  south: 'ਦੱਖਣੀ',
  central: 'ਕੇਂਦਰੀ',
  cantt: 'ਛਾਉਣੀ',
  sc: '(ਅ.ਜ.)',
  govt: 'ਸਰਕਾਰੀ',
  government: 'ਸਰਕਾਰੀ',
  ele: 'ਐਲੀ',
  elementary: 'ਐਲੀਮੈਂਟਰੀ',
  primary: 'ਪ੍ਰਾਇਮਰੀ',
  middle: 'ਮਿਡਲ',
  high: 'ਹਾਈ',
  senior: 'ਸੀਨੀਅਰ',
  secondary: 'ਸੈਕੰਡਰੀ',
  school: 'ਸਕੂਲ',
  college: 'ਕਾਲਜ',
  dharamshala: 'ਧਰਮਸ਼ਾਲਾ',
  panchayat: 'ਪੰਚਾਇਤ',
  ghar: 'ਘਰ',
  bhawan: 'ਭਵਨ',
  vill: 'ਪਿੰਡ',
  village: 'ਪਿੰਡ',
  teh: 'ਤਹਿ',
  tehsil: 'ਤਹਿਸੀਲ',
  distt: 'ਜਿਲ੍ਹਾ',
  district: 'ਜਿਲ੍ਹਾ',
  ward: 'ਵਾਰਡ',
  street: 'ਗਲੀ',
  gali: 'ਗਲੀ',
  mohalla: 'ਮੁਹੱਲਾ',
  colony: 'ਕਲੋਨੀ',
  nagar: 'ਨਗਰ',
  vihar: 'ਵਿਹਾਰ',
  road: 'ਰੋਡ',
  sector: 'ਸੈਕਟਰ',
  khundarh: 'ਖੁੰਦਰ',
  utarh: 'ਉਤਾੜ',
  'h.no': 'ਮ.ਨੰ.',
  'h.no.': 'ਮ.ਨੰ.',
  hno: 'ਮ.ਨੰ.',
  'p.o': 'ਡਾਕ.',
  'p.o.': 'ਡਾਕ.',
  po: 'ਡਾਕ.',
  'v.p.o': 'ਪਿੰਡ ਤੇ ਡਾਕ.',
  'v.p.o.': 'ਪਿੰਡ ਤੇ ਡਾਕ.',
  vpo: 'ਪਿੰਡ ਤੇ ਡਾਕ.',
  's/o': 'ਪੁੱਤਰ',
  'w/o': 'ਪਤਨੀ',
  'd/o': 'ਪੁੱਤਰੀ',
  room: 'ਕਮਰਾ',
  no: 'ਨੰ.',
  left: 'ਖੱਬਾ',
  right: 'ਸੱਜਾ',
  side: 'ਪਾਸਾ',
  wing: 'ਵਿੰਗ',
};

const CONSONANTS: Array<[string, string]> = [
  ['kh', 'ਖ'],
  ['gh', 'ਘ'],
  ['chh', 'ਛ'],
  ['ch', 'ਚ'],
  ['jh', 'ਝ'],
  ['th', 'ਥ'],
  ['dh', 'ਧ'],
  ['ph', 'ਫ'],
  ['bh', 'ਭ'],
  ['sh', 'ਸ਼'],
  ['ng', 'ੰਗ'],
  ['k', 'ਕ'],
  ['g', 'ਗ'],
  ['c', 'ਕ'],
  ['j', 'ਜ'],
  ['t', 'ਤ'],
  ['d', 'ਦ'],
  ['n', 'ਨ'],
  ['p', 'ਪ'],
  ['f', 'ਫ'],
  ['b', 'ਬ'],
  ['m', 'ਮ'],
  ['y', 'ਯ'],
  ['r', 'ਰ'],
  ['l', 'ਲ'],
  ['v', 'ਵ'],
  ['w', 'ਵ'],
  ['s', 'ਸ'],
  ['h', 'ਹ'],
  ['z', 'ਜ਼'],
  ['q', 'ਕ'],
  ['x', 'ਕਸ'],
];

const VOWELS_INITIAL: Array<[string, string]> = [
  ['aa', 'ਆ'],
  ['ai', 'ਐ'],
  ['au', 'ਔ'],
  ['ee', 'ਈ'],
  ['oo', 'ਊ'],
  ['ou', 'ਔ'],
  ['a', 'ਅ'],
  ['e', 'ਏ'],
  ['i', 'ਇ'],
  ['o', 'ਓ'],
  ['u', 'ਉ'],
];

const VOWELS_MATRA: Array<[string, string]> = [
  ['aa', 'ਾ'],
  ['ai', 'ੈ'],
  ['au', 'ੌ'],
  ['ee', 'ੀ'],
  ['oo', 'ੂ'],
  ['ou', 'ੌ'],
  ['a', 'ਾ'],
  ['e', 'ੇ'],
  ['i', 'ਿ'],
  ['o', 'ੋ'],
  ['u', 'ੁ'],
];

function transliterateWordPhonetic(word: string): string {
  const lower = word.toLowerCase();
  if (WORD_DICTIONARY[lower]) {
    return WORD_DICTIONARY[lower];
  }

  // Handle pure digits or punctuation
  if (/^[0-9\-\/.,():]+$/.test(word)) {
    return word;
  }

  let result = '';
  let i = 0;
  let lastWasConsonant = false;

  while (i < lower.length) {
    const slice = lower.slice(i);

    if (/[0-9\-\/.,():]/.test(slice[0])) {
      result += slice[0];
      i += 1;
      lastWasConsonant = false;
      continue;
    }

    // Check nasalization 'n' or 'm' before consonant
    if (lastWasConsonant && (slice.startsWith('n') || slice.startsWith('m'))) {
      const nextChar = slice[1] || '';
      const isNextVowel = ['a', 'e', 'i', 'o', 'u'].includes(nextChar);
      if (!isNextVowel && nextChar !== '' && !slice.startsWith('ng')) {
        result += 'ੰ';
        i += 1;
        lastWasConsonant = false;
        continue;
      }
    }

    if (lastWasConsonant) {
      let matchedVowel = false;
      for (const [lat, matra] of VOWELS_MATRA) {
        if (slice.startsWith(lat)) {
          // Short 'a' in the middle is inherent unless 'aa' or at end
          if (lat === 'a') {
            if (i + 1 === lower.length) {
              result += 'ਾ';
            }
          } else {
            result += matra;
          }
          i += lat.length;
          lastWasConsonant = false;
          matchedVowel = true;
          break;
        }
      }
      if (matchedVowel) continue;
    } else {
      let matchedInitialVowel = false;
      for (const [lat, gurmukhi] of VOWELS_INITIAL) {
        if (slice.startsWith(lat)) {
          result += gurmukhi;
          i += lat.length;
          lastWasConsonant = false;
          matchedInitialVowel = true;
          break;
        }
      }
      if (matchedInitialVowel) continue;
    }

    let matchedConsonant = false;
    for (const [lat, gurmukhi] of CONSONANTS) {
      if (slice.startsWith(lat)) {
        result += gurmukhi;
        i += lat.length;
        lastWasConsonant = true;
        matchedConsonant = true;
        break;
      }
    }
    if (matchedConsonant) continue;

    result += slice[0];
    i += 1;
    lastWasConsonant = false;
  }

  return result;
}

export function transliterateEnglishToPunjabi(input: string): string {
  if (!input.trim()) return '';

  // Tokenize preserving separators like spaces, commas, hyphens, slashes
  const tokens = input.split(/(\s+|,|-|\/)/);
  return tokens
    .map((token) => {
      if (!token || /^(\s+|,|-|\/)$/.test(token)) {
        return token;
      }
      // Strip trailing punctuation to check dictionary cleanly
      const match = token.match(/^([A-Za-z0-9.']+)(.*)$/);
      if (!match) return token;
      const [, core, trailing] = match;
      const lowerCore = core.toLowerCase();
      if (WORD_DICTIONARY[lowerCore]) {
        return WORD_DICTIONARY[lowerCore] + trailing;
      }
      // Also check without trailing dot
      const noDot = lowerCore.replace(/\.$/, '');
      if (WORD_DICTIONARY[noDot]) {
        return WORD_DICTIONARY[noDot] + trailing;
      }
      return transliterateWordPhonetic(core) + trailing;
    })
    .join('');
}

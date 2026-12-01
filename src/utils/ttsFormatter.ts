/**
 * Converts mixed Indonesian prose and LaTeX math notation into natural,
 * spoken Indonesian phrases suitable for the MR JO TTS narrator.
 */

function readSimpleExpr(raw: string): string {
  let s = raw.trim();

  // Remove outer delimiters if present
  s = s.replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '');

  // Text macros inside math
  s = s.replace(/\\text\{([^}]*)\}/g, ' $1 ');
  s = s.replace(/\\mathrm\{([^}]*)\}/g, ' $1 ');

  // Limit expressions: \lim_{x \to a}
  s = s.replace(/\\lim_\{([^}]*?)\\to\s*([^}]*?)\}/g, (_, v, target) => {
    return `limit ${readSimpleExpr(v)} mendekati ${readSimpleExpr(target)} dari `;
  });
  s = s.replace(/\\xrightarrow\{([^}]*)\}/g, (_, cond) => `saat ${readSimpleExpr(cond)}, menuju `);

  // Fractions: iteratively resolve innermost \frac{a}{b}
  for (let i = 0; i < 6; i++) {
    const next = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, num, den) => {
      return ` (${readSimpleExpr(num)}) dibagi (${readSimpleExpr(den)}) `;
    });
    if (next === s) break;
    s = next;
  }

  // Square roots: \sqrt{a}
  for (let i = 0; i < 4; i++) {
    const next = s.replace(/\\sqrt\{([^{}]*)\}/g, (_, inner) => {
      return ` akar kuadrat dari (${readSimpleExpr(inner)}) `;
    });
    if (next === s) break;
    s = next;
  }

  // Trigonometric powers like \sin^2 x, \cos^2 x
  s = s.replace(/\\sin\^2\s*/g, ' sinus kuadrat ');
  s = s.replace(/\\cos\^2\s*/g, ' cosinus kuadrat ');
  s = s.replace(/\\tan\^2\s*/g, ' tangen kuadrat ');

  // Trig functions
  s = s.replace(/\\sin/g, ' sinus ');
  s = s.replace(/\\cos/g, ' cosinus ');
  s = s.replace(/\\tan/g, ' tangen ');

  // Symbols & operators
  s = s.replace(/\\infty/g, ' tak hingga ');
  s = s.replace(/\\pi/g, ' pi ');
  s = s.replace(/\\cdot/g, ' dikali ');
  s = s.replace(/\\times/g, ' kali ');
  s = s.replace(/\\neq/g, ' tidak sama dengan ');
  s = s.replace(/\\le/g, ' kurang dari atau sama dengan ');
  s = s.replace(/\\ge/g, ' lebih dari atau sama dengan ');
  s = s.replace(/\\approx/g, ' kira-kira sama dengan ');
  s = s.replace(/\\equiv/g, ' ekuivalen ');
  s = s.replace(/\\iff/g, ' jika dan hanya jika ');
  s = s.replace(/\\implies/g, ' maka ');
  s = s.replace(/\\to/g, ' mendekati ');
  s = s.replace(/\\left\|([^|]*?)\\right\|/g, ' nilai mutlak $1 ');
  s = s.replace(/\|([^|]+)\|/g, ' nilai mutlak $1 ');
  s = s.replace(/\\left\(/g, ' (');
  s = s.replace(/\\right\)/g, ') ');
  s = s.replace(/\\,/g, ' ');
  s = s.replace(/\\;/g, ' ');

  // Exponents like x^2, x^3, (x-2)^2, ^{n}
  s = s.replace(/\^2\b/g, ' kuadrat ');
  s = s.replace(/\^3\b/g, ' pangkat tiga ');
  s = s.replace(/\^4\b/g, ' pangkat empat ');
  s = s.replace(/\^\{([^}]*)\}/g, (_, exp) => ` pangkat ${readSimpleExpr(exp)} `);
  s = s.replace(/\^([0-9a-zA-Z]+)/g, ' pangkat $1 ');

  // Subscripts like L_1, x_0
  s = s.replace(/_\{([^}]*)\}/g, ' $1 ');
  s = s.replace(/_([0-9a-zA-Z]+)/g, ' $1 ');

  // Basic arithmetic symbols in math mode
  s = s.replace(/<=/g, ' kurang dari atau sama dengan ');
  s = s.replace(/>=/g, ' lebih dari atau sama dengan ');
  s = s.replace(/</g, ' kurang dari ');
  s = s.replace(/>/g, ' lebih dari ');
  s = s.replace(/=/g, ' sama dengan ');
  s = s.replace(/\+/g, ' tambah ');
  s = s.replace(/(^|[\s(])-(\d|[a-zA-Z])/g, '$1 negatif $2');
  s = s.replace(/\s-\s/g, ' dikurangi ');
  s = s.replace(/-/g, ' dikurangi ');

  // Clean braces and stray backslashes
  s = s.replace(/[{}]/g, ' ');
  s = s.replace(/\\/g, ' ');

  // Spoken numbers & cleanliness
  s = s.replace(/\b0\b/g, 'nol');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

export function mathToIndonesianSpeech(input: string): string {
  if (!input) return '';

  // Replace display math $$...$$ first, then inline $...$
  let out = input.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) => {
    return `, ${readSimpleExpr(expr)}, `;
  });

  out = out.replace(/\$([^$]*?)\$/g, (_, expr) => {
    return ` ${readSimpleExpr(expr)} `;
  });

  // Also normalize Unicode math symbols outside $...$
  out = out
    .replace(/√/g, ' akar kuadrat dari ')
    .replace(/π/g, ' pi ')
    .replace(/∞/g, ' tak hingga ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/²/g, ' kuadrat ')
    .replace(/³/g, ' pangkat tiga ')
    .replace(/→/g, ' mendekati ')
    .replace(/×/g, ' kali ')
    .replace(/°C/g, ' derajat Celsius ')
    .replace(/g\/L/g, ' gram per liter ');

  // Clean excessive spaces & punctuation
  out = out
    .replace(/\s+([,.;:?!])/g, '$1')
    .replace(/,\s*,+/g, ',')
    .replace(/\s+/g, ' ')
    .trim();

  return out;
}

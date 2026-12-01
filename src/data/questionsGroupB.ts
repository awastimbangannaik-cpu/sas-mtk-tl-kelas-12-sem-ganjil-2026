import type { PGQuestion } from '../types/assessment';

export const QUESTIONS_GROUP_B: PGQuestion[] = [
  {
    id: 9,
    type: 'pg',
    topicCode: 'B',
    topicName: 'Limit Fungsi Trigonometri',
    indicator:
      'Menentukan limit fungsi trigonometri saat variabel mendekati nol menggunakan rumus limit trigonometri dasar.',
    stimulusText:
      'Dalam pemodelan osilasi sudut kecil pada suspensi kendaraan, rasio redaman sesaat terhadap sudut deviasi $x$ (dalam radian) dinyatakan oleh fungsi $h(x) = \\frac{\\sin 6x \\cdot \\tan 2x}{3x^2 + 2x \\sin 3x}$.',
    prompt:
      'Nilai pendekatan rasio redaman tersebut saat $x \\to 0$, yaitu $\\lim_{x \\to 0} \\frac{\\sin 6x \\cdot \\tan 2x}{3x^2 + 2x \\sin 3x}$, adalah $\\dots$',
    options: [
      { letter: 'A', text: '$\\frac{2}{3}$' },
      { letter: 'B', text: '$1$' },
      { letter: 'C', text: '$\\frac{4}{3}$' },
      { letter: 'D', text: '$2$' },
      { letter: 'E', text: '$4$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $\\frac{4}{3}$',
      teoriSingkat:
        'Rumus dasar limit trigonometri saat $x \\to 0$ menyatakan bahwa $\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}$ dan $\\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}$. Jika bentuk memuat penjumlahan suku berderajat dua seperti $x^2$ dan $x\\sin kx$ pada penyebut, bagi pembilang dan penyebut dengan $x^2$ secara adil.',
      highlightsRumus: [
        '$\\lim_{x \\to 0} \\frac{\\sin ax}{x} = a$',
        '$\\lim_{x \\to 0} \\frac{\\tan bx}{x} = b$',
      ],
      analisisSoal:
        'Substitusi $x = 0$ menghasilkan $\\frac{0}{0}$. Pembilang terdiri dari hasil kali dua fungsi trigonometri orde satu ($\\sin 6x \\cdot \\tan 2x$), sedangkan penyebut merupakan jumlah suku berorde dua ($3x^2$ dan $2x \\sin 3x$). Pembagian pembilang dan penyebut dengan $x^2$ langsung menampakkan bentuk limit dasar.',
      penyelesaianSistematis: [
        '1. Uji substitusi $x = 0$: $\\frac{\\sin 0 \\cdot \\tan 0}{0 + 0} = \\frac{0}{0}$.',
        '2. Bagi pembilang dan penyebut dengan $x^2$ (untuk $x \\neq 0$):',
        '$$\\lim_{x \\to 0} \\frac{\\frac{\\sin 6x}{x} \\cdot \\frac{\\tan 2x}{x}}{\\frac{3x^2}{x^2} + 2 \\cdot \\frac{x \\sin 3x}{x^2}} = \\lim_{x \\to 0} \\frac{\\left(\\frac{\\sin 6x}{x}\\right)\\left(\\frac{\\tan 2x}{x}\\right)}{3 + 2\\left(\\frac{\\sin 3x}{x}\\right)}$$',
        '3. Terapkan sifat limit dasar pada masing-masing komponen saat $x \\to 0$: $\\frac{\\sin 6x}{x} \\to 6$, $\\frac{\\tan 2x}{x} \\to 2$, dan $\\frac{\\sin 3x}{x} \\to 3$.',
        '4. Hitung hasil akhir: $\\frac{6 \\cdot 2}{3 + 2(3)} = \\frac{12}{3 + 6} = \\frac{12}{9} = \\frac{4}{3}$.',
      ],
      kesimpulan:
        'Nilai limit rasio redaman saat sudut mendekati nol adalah $\\frac{4}{3}$ (opsi C).',
    },
  },
  {
    id: 10,
    type: 'pg',
    topicCode: 'B',
    topicName: 'Limit Fungsi Trigonometri',
    indicator: 'Menentukan limit fungsi trigonometri menggunakan rumus selisih sinus.',
    prompt:
      'Tentukan nilai dari $\\lim_{x \\to 0} \\frac{\\sin 8x - \\sin 2x}{\\tan 3x \\cdot \\cos 5x}$.',
    options: [
      { letter: 'A', text: '$1$' },
      { letter: 'B', text: '$\\frac{3}{2}$' },
      { letter: 'C', text: '$2$' },
      { letter: 'D', text: '$3$' },
      { letter: 'E', text: '$6$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $2$',
      teoriSingkat:
        'Selisih dua fungsi sinus dapat diubah menjadi bentuk perkalian menggunakan identitas $\\sin A - \\sin B = 2\\cos\\left(\\frac{A + B}{2}\\right)\\sin\\left(\\frac{A - B}{2}\\right)$. Bentuk perkalian memudahkan pengelompokan dengan $\\tan$ atau $x$ pada penyebut.',
      highlightsRumus: [
        '$\\sin A - \\sin B = 2\\cos\\left(\\frac{A + B}{2}\\right)\\sin\\left(\\frac{A - B}{2}\\right)$',
        '$\\lim_{x \\to 0} \\frac{\\sin ax}{\\tan bx} = \\frac{a}{b}$',
      ],
      analisisSoal:
        'Substitusi $x = 0$ memberi $\\frac{0 - 0}{0 \\cdot 1} = \\frac{0}{0}$. Dengan mengubah $\\sin 8x - \\sin 2x$, muncul faktor $\\cos 5x$ yang saling meniadakan dengan penyebut.',
      penyelesaianSistematis: [
        '1. Uji $x = 0$: $\\frac{\\sin 0 - \\sin 0}{\\tan 0 \\cdot \\cos 0} = \\frac{0}{0}$.',
        '2. Terapkan rumus selisih sinus pada pembilang dengan $A = 8x$ dan $B = 2x$:',
        '$$\\sin 8x - \\sin 2x = 2\\cos\\left(\\frac{8x + 2x}{2}\\right)\\sin\\left(\\frac{8x - 2x}{2}\\right) = 2\\cos 5x \\sin 3x$$',
        '3. Substitusikan ke limit semula dan sederhanakan $\\cos 5x$ (karena $\\cos 0 = 1 \\neq 0$):',
        '$$\\lim_{x \\to 0} \\frac{2\\cos 5x \\sin 3x}{\\tan 3x \\cdot \\cos 5x} = 2 \\lim_{x \\to 0} \\frac{\\sin 3x}{\\tan 3x}$$',
        '4. Gunakan $\\lim_{x \\to 0} \\frac{\\sin 3x}{\\tan 3x} = \\frac{3}{3} = 1$, sehingga diperoleh $2 \\cdot 1 = 2$.',
      ],
      kesimpulan:
        'Nilai limit fungsi trigonometri menggunakan rumus selisih sinus tersebut adalah $2$ (opsi C).',
    },
  },
  {
    id: 11,
    type: 'pg',
    topicCode: 'B',
    topicName: 'Limit Fungsi Trigonometri',
    indicator:
      'Menentukan limit fungsi trigonometri saat mendekati nol menggunakan konsep atau rumus trigonometri dengan bentuk pengurangan.',
    prompt:
      'Nilai dari $\\lim_{x \\to 0} \\frac{\\tan 4x - \\sin 4x}{x^3}$ adalah $\\dots$',
    options: [
      { letter: 'A', text: '$8$' },
      { letter: 'B', text: '$16$' },
      { letter: 'C', text: '$24$' },
      { letter: 'D', text: '$32$' },
      { letter: 'E', text: '$64$' },
    ],
    correctOption: 'D',
    discussion: {
      kunciJawaban: 'D. $32$',
      teoriSingkat:
        'Pengurangan $\\tan u - \\sin u$ saat $u \\to 0$ memiliki orde ke-3 terhadap $u$ karena suku orde pertamanya saling meniadakan ($u - u = 0$). Dengan mengubah $\\tan u = \\frac{\\sin u}{\\cos u}$ dan mengeluarkan faktor $\\sin u$, muncul bentuk $(1 - \\cos u)$ yang diubah memakai identitas sudut rangkap $1 - \\cos u = 2\\sin^2\\left(\\frac{u}{2}\\right)$.',
      highlightsRumus: [
        '$\\tan \\theta - \\sin \\theta = \\frac{\\sin \\theta (1 - \\cos \\theta)}{\\cos \\theta}$',
        '$1 - \\cos 2\\alpha = 2\\sin^2 \\alpha \\implies 1 - \\cos 4x = 2\\sin^2 2x$',
      ],
      analisisSoal:
        'Penyebut berderajat $x^3$, sehingga kita harus memfaktorkan pembilang agar menghasilkan tiga faktor sinus/tangen yang masing-masing dapat dipasangkan dengan satu faktor $x$.',
      penyelesaianSistematis: [
        '1. Uji $x = 0$: $\\frac{\\tan 0 - \\sin 0}{0^3} = \\frac{0}{0}$.',
        '2. Ubah $\\tan 4x = \\frac{\\sin 4x}{\\cos 4x}$ dan samakan penyebutnya:',
        '$$\\tan 4x - \\sin 4x = \\frac{\\sin 4x - \\sin 4x \\cos 4x}{\\cos 4x} = \\frac{\\sin 4x(1 - \\cos 4x)}{\\cos 4x}$$',
        '3. Gunakan $1 - \\cos 4x = 2\\sin^2 2x$:',
        '$$\\lim_{x \\to 0} \\frac{\\sin 4x \\cdot 2\\sin^2 2x}{x^3 \\cos 4x} = 2 \\lim_{x \\to 0} \\left(\\frac{\\sin 4x}{x}\\right) \\cdot \\left(\\frac{\\sin 2x}{x}\\right)^2 \\cdot \\frac{1}{\\cos 4x}$$',
        '4. Evaluasi masing-masing limit: $2 \\cdot 4 \\cdot (2)^2 \\cdot \\frac{1}{\\cos 0} = 2 \\cdot 4 \\cdot 4 \\cdot 1 = 32$.',
      ],
      kesimpulan:
        'Nilai limit bentuk pengurangan $\\lim_{x \\to 0} \\frac{\\tan 4x - \\sin 4x}{x^3}$ adalah $32$ (opsi D).',
    },
  },
  {
    id: 12,
    type: 'pg',
    topicCode: 'B',
    topicName: 'Limit Fungsi Trigonometri',
    indicator: 'Menentukan limit fungsi trigonometri menggunakan rumus selisih cosinus.',
    prompt:
      'Hitunglah nilai dari $\\lim_{x \\to 0} \\frac{\\cos 5x - \\cos x}{x \\tan 2x}$.',
    options: [
      { letter: 'A', text: '$-6$' },
      { letter: 'B', text: '$-3$' },
      { letter: 'C', text: '$-2$' },
      { letter: 'D', text: '$3$' },
      { letter: 'E', text: '$6$' },
    ],
    correctOption: 'A',
    discussion: {
      kunciJawaban: 'A. $-6$',
      teoriSingkat:
        'Bentuk selisih dua cosinus $\\cos A - \\cos B$ tidak dapat langsung dibagi oleh $x$ tanpa mengubahnya ke bentuk perkalian menggunakan identitas $\\cos A - \\cos B = -2\\sin\\left(\\frac{A + B}{2}\\right)\\sin\\left(\\frac{A - B}{2}\\right)$. Perhatikan tanda negatif di depan angka $2$.',
      highlightsRumus: [
        '$\\cos A - \\cos B = -2\\sin\\left(\\frac{A + B}{2}\\right)\\sin\\left(\\frac{A - B}{2}\\right)$',
        '$\\lim_{x \\to 0} \\frac{\\sin ax}{x} = a$ dan $\\lim_{x \\to 0} \\frac{\\sin bx}{\\tan bx} = 1$',
      ],
      analisisSoal:
        'Pada $x = 0$, pembilang $\\cos 0 - \\cos 0 = 1 - 1 = 0$ dan penyebut $0 \\cdot 0 = 0$. Identitas selisih cosinus menghasilkan perkalian dua fungsi sinus, tepat berpasangan dengan penyebut $x \\tan 2x$.',
      penyelesaianSistematis: [
        '1. Uji $x = 0$: $\\frac{1 - 1}{0} = \\frac{0}{0}$.',
        '2. Ubah pembilang dengan $A = 5x$ dan $B = x$:',
        '$$\\cos 5x - \\cos x = -2\\sin\\left(\\frac{5x + x}{2}\\right)\\sin\\left(\\frac{5x - x}{2}\\right) = -2\\sin 3x \\sin 2x$$',
        '3. Substitusikan ke bentuk limit dan kelompokkan:',
        '$$\\lim_{x \\to 0} \\frac{-2\\sin 3x \\sin 2x}{x \\tan 2x} = -2 \\lim_{x \\to 0} \\left(\\frac{\\sin 3x}{x}\\right) \\cdot \\lim_{x \\to 0} \\left(\\frac{\\sin 2x}{\\tan 2x}\\right)$$',
        '4. Hitung nilainya: $-2 \\cdot 3 \\cdot \\frac{2}{2} = -6$.',
      ],
      kesimpulan:
        'Nilai limit tersebut adalah $-6$ (opsi A).',
    },
  },
  {
    id: 13,
    type: 'pg',
    topicCode: 'B',
    topicName: 'Limit Fungsi Trigonometri',
    indicator:
      'Menentukan pernyataan yang benar mengenai limit trigonometri saat variabel mendekati nol.',
    stimulusText:
      'Grafik berikut memperlihatkan kurva $f(x) = \\frac{1 - \\cos 2x}{x \\sin x}$ pada interval $-\\frac{\\pi}{2} \\le x \\le \\frac{\\pi}{2}$ yang tidak terdefinisi di $x = 0$ (ditandai lubang pada titik $(0, 2)$).',
    visualKind: 'q13_trig_hole_zero',
    visualCaption: 'Ilustrasi perilaku $f(x) = \\frac{1 - \\cos 2x}{x \\sin x}$ di sekitar $x = 0$.',
    prompt:
      'Berdasarkan konsep limit fungsi trigonometri saat variabel mendekati nol, manakah pernyataan berikut yang BENAR secara matematis?',
    options: [
      {
        letter: 'A',
        text: 'Nilai $\\lim_{x \\to 0} \\frac{\\cos x}{x} = 1$ karena koefisien $x$ pada pembilang dan penyebut sama dengan $1$.',
      },
      {
        letter: 'B',
        text: 'Untuk setiap konstanta real $a \\neq 0$, berlaku $\\lim_{x \\to 0} \\frac{1 - \\cos ax}{x^2} = a^2$.',
      },
      {
        letter: 'C',
        text: 'Untuk setiap konstanta real $p \\neq 0$ dan $q \\neq 0$, berlaku $\\lim_{x \\to 0} \\frac{\\sin px}{\\tan qx} = \\frac{p}{q}$ karena $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ dan $\\lim_{v \\to 0} \\frac{v}{\\tan v} = 1$.',
      },
      {
        letter: 'D',
        text: 'Nilai $\\lim_{x \\to 0} \\frac{\\sin^2 3x}{x} = 3$ karena bentuk tersebut memuat perbandingan $\\frac{\\sin 3x}{x}$.',
      },
      {
        letter: 'E',
        text: 'Sebuah fungsi trigonometri hanya memiliki limit di $x = 0$ apabila fungsi tersebut terdefinisi tepat pada $x = 0$.',
      },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C',
      teoriSingkat:
        'Limit fungsi trigonometri dasar hanya berlaku untuk bentuk tak tentu $\\frac{0}{0}$ yang melibatkan $\\sin$ atau $\\tan$ dengan derajat penyebut seimbang. Bentuk $\\frac{\\cos x}{x}$ saat $x \\to 0$ menuju $\\frac{1}{0}$ sehingga limitnya tidak ada, dan $\\lim_{x \\to 0} \\frac{1 - \\cos ax}{x^2} = \\frac{1}{2}a^2$.',
      highlightsRumus: [
        '$\\lim_{x \\to 0} \\frac{\\sin px}{\\tan qx} = \\frac{p}{q}$ ($p, q \\neq 0$)',
        '$\\lim_{x \\to 0} \\frac{1 - \\cos ax}{x^2} = \\frac{1}{2}a^2$',
      ],
      analisisSoal:
        'Evaluasi setiap pernyataan satu per satu untuk memisahkan konsep yang benar dari miskonsepsi yang sering terjadi.',
      penyelesaianSistematis: [
        '1. Uji opsi A: Saat $x \\to 0$, $\\cos x \\to 1$ sedangkan penyebut $x \\to 0$. Karena $\\frac{1}{0}$ bukan $\\frac{0}{0}$, limit kiri ($-\\infty$) dan kanan ($+\\infty$) tidak sama sehingga limit tidak ada. (Salah)',
        '2. Uji opsi B: $\\frac{1 - \\cos ax}{x^2} = \\frac{2\\sin^2(ax/2)}{x^2} \\to 2\\left(\\frac{a}{2}\\right)^2 = \\frac{1}{2}a^2 \\neq a^2$. (Salah)',
        '3. Uji opsi C: $\\frac{\\sin px}{\\tan qx} = \\frac{p}{q} \\cdot \\frac{\\sin(px)}{px} \\cdot \\frac{qx}{\\tan(qx)} \\to \\frac{p}{q} \\cdot 1 \\cdot 1 = \\frac{p}{q}$. (Benar)',
        '4. Uji opsi D: $\\frac{\\sin^2 3x}{x} = \\sin 3x \\cdot \\frac{\\sin 3x}{x} \\to 0 \\cdot 3 = 0 \\neq 3$. (Salah)',
        '5. Uji opsi E: Terlihat pada grafik stimulus bahwa $f(0)$ tidak terdefinisi, namun $\\lim_{x \\to 0} f(x) = 2$ tetap ada. (Salah)',
      ],
      kesimpulan:
        'Satu-satunya pernyataan yang benar secara matematis adalah opsi C.',
    },
  },
  {
    id: 14,
    type: 'pg',
    topicCode: 'B',
    topicName: 'Limit Fungsi Trigonometri',
    indicator:
      'Menentukan limit fungsi gabungan antara fungsi trigonometri dan fungsi aljabar.',
    prompt:
      'Nilai dari $\\lim_{x \\to 0} \\frac{x^2 + 2x \\sin 3x}{(1 - \\cos 4x) - 3x \\tan x}$ adalah $\\dots$',
    options: [
      { letter: 'A', text: '$\\frac{3}{5}$' },
      { letter: 'B', text: '$\\frac{7}{8}$' },
      { letter: 'C', text: '$\\frac{7}{5}$' },
      { letter: 'D', text: '$\\frac{7}{3}$' },
      { letter: 'E', text: '$7$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $\\frac{7}{5}$',
      teoriSingkat:
        'Ketika fungsi aljabar (seperti $x^2$) bergabung dalam penjumlahan/pengurangan bersama fungsi trigonometri (seperti $x\\sin 3x$ dan $1 - \\cos 4x$), terlebih dahulu ubah $1 - \\cos 4x$ menjadi $2\\sin^2 2x$, lalu bagi seluruh suku pembilang dan penyebut dengan pangkat $x$ yang menyamakan orde (di sini $x^2$).',
      highlightsRumus: [
        '$1 - \\cos 4x = 2\\sin^2 2x$',
        '$\\lim_{x \\to 0} \\frac{\\sin^2 kx}{x^2} = k^2$',
      ],
      analisisSoal:
        'Substitusi $x = 0$ memberi $\\frac{0 + 0}{(1 - 1) - 0} = \\frac{0}{0}$. Setiap suku di pembilang maupun penyebut memiliki orde $x^2$ saat $x \\to 0$.',
      penyelesaianSistematis: [
        '1. Uji $x = 0$: menghasilkan bentuk tak tentu $\\frac{0}{0}$.',
        '2. Ubah $1 - \\cos 4x = 2\\sin^2 2x$ pada penyebut:',
        '$$\\lim_{x \\to 0} \\frac{x^2 + 2x \\sin 3x}{2\\sin^2 2x - 3x \\tan x}$$',
        '3. Bagi pembilang dan penyebut dengan $x^2$ ($x \\neq 0$):',
        '$$\\lim_{x \\to 0} \\frac{1 + 2\\left(\\frac{\\sin 3x}{x}\\right)}{2\\left(\\frac{\\sin 2x}{x}\\right)^2 - 3\\left(\\frac{\\tan x}{x}\\right)}$$',
        '4. Substitusikan nilai limit dasar: $\\frac{1 + 2(3)}{2(2)^2 - 3(1)} = \\frac{1 + 6}{8 - 3} = \\frac{7}{5}$.',
      ],
      kesimpulan:
        'Nilai limit fungsi gabungan aljabar dan trigonometri tersebut adalah $\\frac{7}{5}$ (opsi C).',
    },
  },
];

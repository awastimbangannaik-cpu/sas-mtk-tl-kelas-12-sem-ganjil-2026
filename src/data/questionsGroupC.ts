import type { PGQuestion } from '../types/assessment';

export const QUESTIONS_GROUP_C: PGQuestion[] = [
  {
    id: 15,
    type: 'pg',
    topicCode: 'C',
    topicName: 'Limit Fungsi Aljabar Menuju Tak Hingga',
    indicator:
      'Menentukan limit fungsi aljabar menuju tak hingga menggunakan pembagian dengan pangkat tertinggi (derajat sama, lebih besar, dan lebih kecil).',
    stimulusText:
      'Diberikan tiga fungsi rasional berikut:\n$$f(x) = \\frac{6x^3 - 2x + 5}{2x^3 + 4x^2 - 1}, \\quad g(x) = \\frac{5x^2 + 7x}{x^3 - 4x + 2}, \\quad h(x) = \\frac{3x - x^4}{2x^2 + 5}$$\nMisalkan $L_1 = \\lim_{x \\to \\infty} f(x)$, $L_2 = \\lim_{x \\to \\infty} g(x)$, dan $L_3 = \\lim_{x \\to \\infty} h(x)$.',
    prompt:
      'Dengan membagi pembilang dan penyebut menggunakan pangkat tertinggi variabel penyebut (atau menganalisis derajat tertinggi masing-masing), manakah pernyataan yang benar mengenai nilai $L_1$, $L_2$, dan $L_3$?',
    options: [
      { letter: 'A', text: '$L_1 = 3$, $L_2 = 0$, dan $L_3 = -\\infty$' },
      { letter: 'B', text: '$L_1 = 3$, $L_2 = 5$, dan $L_3 = +\\infty$' },
      { letter: 'C', text: '$L_1 = 0$, $L_2 = 0$, dan $L_3 = -\\infty$' },
      { letter: 'D', text: '$L_1 = 3$, $L_2 = 0$, dan $L_3 = +\\infty$' },
      { letter: 'E', text: '$L_1 = -5$, $L_2 = \\infty$, dan $L_3 = -\\frac{1}{2}$' },
    ],
    correctOption: 'A',
    discussion: {
      kunciJawaban: 'A. $L_1 = 3$, $L_2 = 0$, dan $L_3 = -\\infty$',
      teoriSingkat:
        'Untuk $\\lim_{x \\to \\infty} \\frac{P(x)}{Q(x)}$, membagi pembilang dan penyebut dengan pangkat tertinggi menghasilkan tiga kemungkinan: (1) jika derajat $P = Q$, limit berupa perbandingan koefisien pangkat tertinggi; (2) jika derajat $P < Q$, limit bernilai $0$; (3) jika derajat $P > Q$, limit menuju $+\\infty$ atau $-\\infty$ bergantung tanda perbandingan suku dominan dan arah $x$.',
      highlightsRumus: [
        '$\\lim_{x \\to \\infty} \\frac{k}{x^n} = 0$ untuk $n > 0$',
        'Periksa tanda koefisien suku pangkat tertinggi saat $\\deg(P) > \\deg(Q)$',
      ],
      analisisSoal:
        'Ketiga fungsi mewakili seluruh tiga kasus perbandingan derajat pembilang dan penyebut pada limit menuju tak hingga.',
      penyelesaianSistematis: [
        '1. Untuk $L_1$ ($\\deg P = \\deg Q = 3$): Bagi dengan $x^3$ sehingga $L_1 = \\lim_{x \\to \\infty} \\frac{6 - \\frac{2}{x^2} + \\frac{5}{x^3}}{2 + \\frac{4}{x} - \\frac{1}{x^3}} = \\frac{6}{2} = 3$.',
        '2. Untuk $L_2$ ($\\deg P = 2 < \\deg Q = 3$): Bagi dengan $x^3$ sehingga $L_2 = \\lim_{x \\to \\infty} \\frac{\\frac{5}{x} + \\frac{7}{x^2}}{1 - \\frac{4}{x^2} + \\frac{2}{x^3}} = \\frac{0}{1} = 0$.',
        '3. Untuk $L_3$ ($\\deg P = 4 > \\deg Q = 2$): Bagi dengan $x^2$ sehingga $L_3 = \\lim_{x \\to \\infty} \\frac{\\frac{3}{x} - x^2}{2 + \\frac{5}{x^2}}$. Karena penyebut menuju $2$ (positif) dan pembilang menuju $-x^2 \\to -\\infty$ saat $x \\to \\infty$, maka $L_3 = -\\infty$.',
      ],
      kesimpulan:
        'Nilai ketiga limit berturut-turut adalah $L_1 = 3$, $L_2 = 0$, dan $L_3 = -\\infty$ (opsi A).',
    },
  },
  {
    id: 16,
    type: 'pg',
    topicCode: 'C',
    topicName: 'Limit Fungsi Aljabar Menuju Tak Hingga',
    indicator:
      'Menentukan limit fungsi aljabar berbentuk akar menuju tak hingga menggunakan metode atau rumus yang tepat.',
    prompt:
      'Nilai dari $\\lim_{x \\to \\infty} \\left(\\sqrt{9x^2 + 12x - 2} - \\sqrt{9x^2 - 6x + 5}\\right)$ adalah $\\dots$',
    options: [
      { letter: 'A', text: '$1$' },
      { letter: 'B', text: '$2$' },
      { letter: 'C', text: '$3$' },
      { letter: 'D', text: '$6$' },
      { letter: 'E', text: '$9$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $3$',
      teoriSingkat:
        'Bentuk tak tentu $\\infty - \\infty$ pada selisih dua akar kuadrat $\\sqrt{ax^2 + bx + c} - \\sqrt{px^2 + qx + r}$ dengan $a = p > 0$ diselesaikan dengan mengalikan bentuk sekawan lalu membagi pembilang dan penyebut dengan $x$ ($= \\sqrt{x^2}$ untuk $x > 0$), yang menghasilkan rumus cepat $\\frac{b - q}{2\\sqrt{a}}$.',
      highlightsRumus: [
        'Untuk $a = p > 0$: $\\lim_{x \\to \\infty} \\left(\\sqrt{ax^2 + bx + c} - \\sqrt{ax^2 + qx + r}\\right) = \\frac{b - q}{2\\sqrt{a}}$',
      ],
      analisisSoal:
        'Pada soal ini $a = p = 9 > 0$, sehingga kedua suku dominan bernilai $3x$ yang saling meniadakan ($\\infty - \\infty$). Koefisien $x$ pada akar pertama adalah $b = 12$ dan pada akar kedua adalah $q = -6$ (perhatikan tanda negatif!).',
      penyelesaianSistematis: [
        '1. Kalikan dengan bentuk sekawan $\\frac{\\sqrt{9x^2 + 12x - 2} + \\sqrt{9x^2 - 6x + 5}}{\\sqrt{9x^2 + 12x - 2} + \\sqrt{9x^2 - 6x + 5}}$:',
        '$$\\lim_{x \\to \\infty} \\frac{(9x^2 + 12x - 2) - (9x^2 - 6x + 5)}{\\sqrt{9x^2 + 12x - 2} + \\sqrt{9x^2 - 6x + 5}} = \\lim_{x \\to \\infty} \\frac{18x - 7}{\\sqrt{9x^2 + 12x - 2} + \\sqrt{9x^2 - 6x + 5}}$$',
        '2. Untuk $x > 0$, bagi pembilang dan penyebut dengan $x$ (di dalam akar menjadi dibagi $x^2$):',
        '$$\\lim_{x \\to \\infty} \\frac{18 - \\frac{7}{x}}{\\sqrt{9 + \\frac{12}{x} - \\frac{2}{x^2}} + \\sqrt{9 - \\frac{6}{x} + \\frac{5}{x^2}}}$$',
        '3. Saat $x \\to \\infty$, suku $\\frac{k}{x}$ dan $\\frac{k}{x^2}$ menuju $0$, sehingga diperoleh $\\frac{18}{\\sqrt{9} + \\sqrt{9}} = \\frac{18}{3 + 3} = \\frac{18}{6} = 3$.',
        '4. Verifikasi dengan rumus $\\frac{b - q}{2\\sqrt{a}} = \\frac{12 - (-6)}{2\\sqrt{9}} = \\frac{18}{6} = 3$.',
      ],
      kesimpulan:
        'Nilai limit bentuk akar menuju tak hingga tersebut adalah $3$ (opsi C).',
    },
  },
  {
    id: 17,
    type: 'pg',
    topicCode: 'C',
    topicName: 'Limit Fungsi Aljabar Menuju Tak Hingga',
    indicator:
      'Menentukan limit fungsi aljabar menuju tak hingga dalam konteks soal cerita dengan membagi menggunakan pangkat tertinggi.',
    stimulusText:
      'Dalam sebuah tangki pengolahan air industri, larutan garam dengan debit tetap dialirkan terus-menerus. Konsentrasi garam $C(t)$ (dalam gram/liter) pada menit ke-$t$ ($t \\ge 0$) dimodelkan oleh fungsi rasional:\n$$C(t) = \\frac{24t^2 + 15t + 80}{3t^2 + 10t + 20}$$\nGrafik berikut menunjukkan perubahan konsentrasi larutan pada $30$ menit pertama.',
    visualKind: 'q17_tank_asymptote',
    visualCaption: 'Kurva konsentrasi garam $C(t)$ (gram/liter) terhadap waktu $t$ (menit).',
    prompt:
      'Dengan membagi pembilang dan penyebut menggunakan pangkat tertinggi $t$, berapakah konsentrasi kesetimbangan jangka panjang larutan garam saat $t \\to \\infty$?',
    options: [
      { letter: 'A', text: '$4\\text{ g/L}$' },
      { letter: 'B', text: '$6\\text{ g/L}$' },
      { letter: 'C', text: '$8\\text{ g/L}$' },
      { letter: 'D', text: '$12\\text{ g/L}$' },
      { letter: 'E', text: '$24\\text{ g/L}$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $8\\text{ g/L}$',
      teoriSingkat:
        'Nilai kesetimbangan jangka panjang suatu model rasional terhadap waktu $t$ dinyatakan oleh asimtot horizontalnya, yaitu $\\lim_{t \\to \\infty} C(t)$, yang ditentukan dengan membagi pembilang dan penyebut oleh pangkat tertinggi variabel $t$.',
      highlightsRumus: [
        'Asimtot horizontal: $y = \\lim_{t \\to \\infty} C(t)$',
        'Untuk $n > 0$: $\\lim_{t \\to \\infty} \\frac{k}{t^n} = 0$',
      ],
      analisisSoal:
        'Pada $t = 0$, konsentrasi awal tangki adalah $C(0) = \\frac{80}{20} = 4\\text{ g/L}$ (terlihat pada grafik). Untuk waktu yang sangat lama ($t \\to \\infty$), pangkat tertinggi pembilang dan penyebut sama-sama $t^2$.',
      penyelesaianSistematis: [
        '1. Diketahui: $C(t) = \\frac{24t^2 + 15t + 80}{3t^2 + 10t + 20}$ untuk $t \\to \\infty$.',
        '2. Bagi pembilang dan penyebut dengan pangkat tertinggi $t^2$:',
        '$$\\lim_{t \\to \\infty} C(t) = \\lim_{t \\to \\infty} \\frac{24 + \\frac{15}{t} + \\frac{80}{t^2}}{3 + \\frac{10}{t} + \\frac{20}{t^2}}$$',
        '3. Karena $\\lim_{t \\to \\infty} \\frac{1}{t} = 0$ dan $\\lim_{t \\to \\infty} \\frac{1}{t^2} = 0$, maka diperoleh $\\frac{24 + 0 + 0}{3 + 0 + 0} = \\frac{24}{3} = 8$.',
      ],
      kesimpulan:
        'Konsentrasi kesetimbangan jangka panjang larutan garam dalam tangki tersebut mendekati $8\\text{ g/L}$ (opsi C).',
    },
  },
  {
    id: 18,
    type: 'pg',
    topicCode: 'C',
    topicName: 'Limit Fungsi Aljabar Menuju Tak Hingga',
    indicator:
      'Menentukan limit fungsi aljabar bentuk akar menuju tak hingga, khususnya bentuk akar yang hanya terdapat pada salah satu bagian, dengan memperhatikan tanda negatif dan sifat nilai mutlak.',
    prompt:
      'Tentukan nilai dari $\\lim_{x \\to -\\infty} \\left(\\sqrt{4x^2 - 8x + 7} + 2x - 3\\right)$.',
    options: [
      { letter: 'A', text: '$-5$' },
      { letter: 'B', text: '$-3$' },
      { letter: 'C', text: '$-1$' },
      { letter: 'D', text: '$1$' },
      { letter: 'E', text: '$5$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $-1$',
      teoriSingkat:
        'Pada limit menuju negatif tak hingga ($x \\to -\\infty$), variabel $x$ bernilai negatif sehingga sifat nilai mutlak berlaku: $\\sqrt{x^2} = |x| = -x$. Mengabaikan tanda negatif ini akan membalik tanda hasil limit. Selain itu, kita dapat melakukan substitusi $x = -u$ dengan $u \\to +\\infty$ untuk menghindari kesalahan tanda.',
      highlightsRumus: [
        '$\\sqrt{x^2} = |x| = -x$ untuk $x < 0$',
        'Substitusi aman untuk $x \\to -\\infty$: misalkan $x = -u$ dengan $u \\to +\\infty$',
      ],
      analisisSoal:
        'Saat $x \\to -\\infty$, nilai $\\sqrt{4x^2 - 8x + 7}$ positif besar ($\\approx -2x$), sementara $(2x - 3)$ negatif besar ($\\approx 2x$), sehingga penjumlahannya membentuk $\\infty - \\infty$. Karena bentuk akar hanya ada pada satu bagian, kita rasionalkan dengan sekawan atau substitusikan $x = -u$.',
      penyelesaianSistematis: [
        '1. Kelompokkan menjadi $\\lim_{x \\to -\\infty} \\left[\\sqrt{4x^2 - 8x + 7} + (2x - 3)\\right]$ dan kalikan dengan sekawannya $\\frac{\\sqrt{4x^2 - 8x + 7} - (2x - 3)}{\\sqrt{4x^2 - 8x + 7} - (2x - 3)}$:',
        '$$\\lim_{x \\to -\\infty} \\frac{(4x^2 - 8x + 7) - (2x - 3)^2}{\\sqrt{4x^2 - 8x + 7} - 2x + 3} = \\lim_{x \\to -\\infty} \\frac{(4x^2 - 8x + 7) - (4x^2 - 12x + 9)}{\\sqrt{4x^2 - 8x + 7} - 2x + 3}$$',
        '2. Sederhanakan pembilang menjadi $4x - 2$. Pada penyebut, faktorkan $x^2$ dari dalam akar dengan mengingat $\\sqrt{x^2} = |x| = -x$ karena $x < 0$:',
        '$$\\lim_{x \\to -\\infty} \\frac{4x - 2}{-x\\sqrt{4 - \\frac{8}{x} + \\frac{7}{x^2}} - 2x + 3}$$',
        '3. Bagi pembilang dan penyebut dengan $x$ ($x < 0$):',
        '$$\\lim_{x \\to -\\infty} \\frac{4 - \\frac{2}{x}}{-\\sqrt{4 - \\frac{8}{x} + \\frac{7}{x^2}} - 2 + \\frac{3}{x}} = \\frac{4}{-\\sqrt{4} - 2} = \\frac{4}{-2 - 2} = \\frac{4}{-4} = -1$$',
        '4. Cek silang dengan $x = -u$ ($u \\to +\\infty$): $\\lim_{u \\to \\infty} (\\sqrt{4u^2 + 8u + 7} - 2u - 3) = \\frac{8 - 0}{2\\sqrt{4}} - 3 = 2 - 3 = -1$.',
      ],
      kesimpulan:
        'Dengan memperhatikan sifat $\\sqrt{x^2} = -x$ untuk $x < 0$, nilai limit tersebut adalah $-1$ (opsi C).',
    },
  },
];

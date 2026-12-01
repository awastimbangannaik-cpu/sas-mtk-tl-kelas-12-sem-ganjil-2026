import type { PGQuestion } from '../types/assessment';

export const QUESTIONS_GROUP_A: PGQuestion[] = [
  {
    id: 1,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator:
      'Menentukan limit fungsi aljabar dengan bentuk sederhana menggunakan substitusi langsung.',
    stimulusText:
      'Pada pengujian termal sebuah modul mikroprosesor, indeks kestabilan suhu terhadap beban kerja $x$ (dalam GHz) untuk $x$ di sekitar $4\\text{ GHz}$ dimodelkan oleh kurva fungsi rasional-akar $f(x) = \\frac{\\sqrt{x^2 + 9} + 2x - 1}{x^2 - x + 2}$, sebagaimana diilustrasikan pada grafik berikut.',
    visualKind: 'q1_processor_limit',
    visualCaption: 'Grafik fungsi $y = f(x)$ pada domain $0 \\le x \\le 6$ dengan garis acuan $x = 4$.',
    prompt:
      'Berdasarkan model tersebut, berapakah nilai dari $\\lim_{x \\to 4} \\frac{\\sqrt{x^2 + 9} + 2x - 1}{x^2 - x + 2}$?',
    options: [
      { letter: 'A', text: '$\\frac{4}{7}$' },
      { letter: 'B', text: '$\\frac{6}{7}$' },
      { letter: 'C', text: '$\\frac{8}{7}$' },
      { letter: 'D', text: '$\\frac{12}{11}$' },
      { letter: 'E', text: '$2$' },
    ],
    correctOption: 'B',
    discussion: {
      kunciJawaban: 'B. $\\frac{6}{7}$',
      teoriSingkat:
        'Jika sebuah fungsi $f(x) = \\frac{p(x)}{q(x)}$ terdefinisi di $x = c$ (artinya $q(c) \\neq 0$ dan ekspresi di dalam tanda akar bernilai non-negatif untuk akar berindeks genap), maka $f$ kontinu di $x = c$ sehingga nilai $\\lim_{x \\to c} f(x)$ sama persis dengan nilai fungsi $f(c)$ yang diperoleh melalui substitusi langsung.',
      highlightsRumus: [
        '$\\lim_{x \\to c} \\frac{p(x)}{q(x)} = \\frac{p(c)}{q(c)}$ dengan syarat $q(c) \\neq 0$',
        '$\\lim_{x \\to c} \\sqrt{g(x)} = \\sqrt{\\lim_{x \\to c} g(x)} = \\sqrt{g(c)}$ untuk $g(c) \\ge 0$',
      ],
      analisisSoal:
        'Diketahui $f(x) = \\frac{\\sqrt{x^2 + 9} + 2x - 1}{x^2 - x + 2}$ dengan $x \\to 4$. Sebelum memilih metode lanjutan seperti pemfaktoran atau akar sekawan, kita wajib menguji substitusi $x = 4$ ke penyebut $q(x) = x^2 - x + 2$ dan bentuk dalam akar $x^2 + 9$.',
      penyelesaianSistematis: [
        '1. Diketahui: $f(x) = \\frac{\\sqrt{x^2 + 9} + 2x - 1}{x^2 - x + 2}$ dan pendekatan $x \\to 4$.',
        '2. Uji penyebut pada $x = 4$: $q(4) = 4^2 - 4 + 2 = 16 - 4 + 2 = 14 \\neq 0$. Karena penyebut tidak nol dan $4^2 + 9 = 25 \\ge 0$, bentuk limit tidak menghasilkan bentuk tak tentu $\\frac{0}{0}$.',
        '3. Strategi penyelesaian: Gunakan substitusi langsung.',
        '4. Hitung pembilang pada $x = 4$: $p(4) = \\sqrt{4^2 + 9} + 2(4) - 1 = \\sqrt{25} + 8 - 1 = 5 + 7 = 12$.',
        '5. Hitung nilai limit: $\\lim_{x \\to 4} f(x) = \\frac{12}{14} = \\frac{6}{7}$.',
      ],
      kesimpulan:
        'Nilai limit fungsi tersebut adalah $\\frac{6}{7}$ (opsi B), yang menunjukkan indeks kestabilan suhu mendekati $\\frac{6}{7}$ saat beban kerja mendekati $4\\text{ GHz}$.',
    },
  },
  {
    id: 2,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator: 'Menyelesaikan operasi hitung limit fungsi aljabar.',
    stimulusText:
      'Perhatikan grafik dua fungsi $y = f(x)$ dan $y = g(x)$ di sekitar $x = 3$ pada diagram Kartesius berikut. Titik berlubang menandakan nilai yang tidak dilewati kurva, sedangkan titik penuh menyatakan nilai fungsi tepat di titik tersebut.',
    visualKind: 'q2_two_curves_hole',
    visualCaption:
      'Grafik $y = f(x)$ (kurva tosca dengan lubang di $(3, 4)$ dan titik penuh di $(3, 1)$) serta $y = g(x)$ (garis biru melewati $(3, -2)$).',
    prompt:
      'Berdasarkan grafik di atas, berapakah nilai dari $\\lim_{x \\to 3} \\frac{[f(x)]^2 - 3\\,f(x)\\,g(x)}{3\\,f(x) + 2\\,g(x)}$?',
    options: [
      { letter: 'A', text: '$-7$' },
      { letter: 'B', text: '$2$' },
      { letter: 'C', text: '$3$' },
      { letter: 'D', text: '$5$' },
      { letter: 'E', text: '$8$' },
    ],
    correctOption: 'D',
    discussion: {
      kunciJawaban: 'D. $5$',
      teoriSingkat:
        'Konsep utama limit $\\lim_{x \\to c} f(x)$ mengamati perilaku nilai $f(x)$ ketika $x$ mendekati $c$ dari kiri dan kanan ($x \\neq c$), bukan nilai tepat di $f(c)$. Selain itu, sifat aljabar limit menjamin bahwa jika $\\lim_{x \\to c} f(x) = L$ dan $\\lim_{x \\to c} g(x) = M$ ada serta penyebut tak nol, maka operasi jumlah, selisih, kali, pangkat, dan bagi dapat langsung diterapkan pada nilai limitnya.',
      highlightsRumus: [
        '$\\lim_{x \\to c} [f(x)]^n = \\left(\\lim_{x \\to c} f(x)\\right)^n$',
        '$\\lim_{x \\to c} \\frac{a\\,f(x) + b\\,g(x)}{p\\,f(x) + q\\,g(x)} = \\frac{aL + bM}{pL + qM}$ asalkan $pL + qM \\neq 0$',
      ],
      analisisSoal:
        'Dari grafik terlihat bahwa saat $x$ mendekati $3$ dari kiri maupun kanan, kurva $f(x)$ menuju ketinggian $4$ meskipun $f(3) = 1$. Jadi $\\lim_{x \\to 3} f(x) = 4$ (bukan $1$!). Sementara itu, kurva $g(x)$ kontinu menuju $(3, -2)$ sehingga $\\lim_{x \\to 3} g(x) = -2$.',
      penyelesaianSistematis: [
        '1. Diketahui dari grafik: $\\lim_{x \\to 3} f(x) = 4$ dan $\\lim_{x \\to 3} g(x) = -2$.',
        '2. Ditanyakan: $L = \\lim_{x \\to 3} \\frac{[f(x)]^2 - 3\\,f(x)\\,g(x)}{3\\,f(x) + 2\\,g(x)}$.',
        '3. Uji nilai limit penyebut: $3\\lim_{x \\to 3} f(x) + 2\\lim_{x \\to 3} g(x) = 3(4) + 2(-2) = 12 - 4 = 8 \\neq 0$.',
        '4. Hitung nilai limit pembilang menggunakan teorema operasi limit: $(4)^2 - 3(4)(-2) = 16 + 24 = 40$.',
        '5. Bagikan pembilang dan penyebut: $L = \\frac{40}{8} = 5$.',
      ],
      kesimpulan:
        'Nilai limit gabungan tersebut adalah $5$ (opsi D). Kesalahan umum terjadi jika siswa keliru memakai nilai titik terpisah $f(3) = 1$ yang akan menghasilkan $-7$.',
    },
  },
  {
    id: 3,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator:
      'Menentukan nilai limit fungsi aljabar berbentuk akar dengan menggunakan perkalian akar sekawan.',
    prompt:
      'Nilai dari $\\lim_{x \\to 2} \\frac{\\sqrt{3x + 3} - \\sqrt{x + 7}}{x^2 - 4}$ adalah $\\dots$',
    options: [
      { letter: 'A', text: '$\\frac{1}{24}$' },
      { letter: 'B', text: '$\\frac{1}{12}$' },
      { letter: 'C', text: '$\\frac{1}{6}$' },
      { letter: 'D', text: '$\\frac{1}{4}$' },
      { letter: 'E', text: '$\\frac{1}{3}$' },
    ],
    correctOption: 'B',
    discussion: {
      kunciJawaban: 'B. $\\frac{1}{12}$',
      teoriSingkat:
        'Ketika substitusi langsung pada selisih dua bentuk akar menghasilkan bentuk tak tentu $\\frac{0}{0}$, rasionalisasi dilakukan dengan mengalikan pembilang dan penyebut oleh bentuk sekawannya menggunakan identitas selisih dua kuadrat $(a - b)(a + b) = a^2 - b^2$ untuk memunculkan faktor pembuat nol $(x - c)$.',
      highlightsRumus: [
        '$(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B$',
        '$x^2 - a^2 = (x - a)(x + a)$',
      ],
      analisisSoal:
        'Substitusi $x = 2$ memberikan pembilang $\\sqrt{9} - \\sqrt{9} = 0$ dan penyebut $2^2 - 4 = 0$. Karena merupakan bentuk tak tentu $\\frac{0}{0}$ dengan selisih dua akar di pembilang, strategi terbaik adalah mengalikan dengan sekawan pembilang $(\\sqrt{3x + 3} + \\sqrt{x + 7})$ sekaligus memfaktorkan penyebut $x^2 - 4$.',
      penyelesaianSistematis: [
        '1. Bentuk awal setelah substitusi $x = 2$: $\\frac{\\sqrt{3(2)+3} - \\sqrt{2+7}}{2^2 - 4} = \\frac{3 - 3}{0} = \\frac{0}{0}$ (tak tentu).',
        '2. Kalikan dengan akar sekawan pembilang dan faktorkan penyebut:',
        '$$\\lim_{x \\to 2} \\frac{\\sqrt{3x + 3} - \\sqrt{x + 7}}{x^2 - 4} \\cdot \\frac{\\sqrt{3x + 3} + \\sqrt{x + 7}}{\\sqrt{3x + 3} + \\sqrt{x + 7}}$$',
        '3. Sederhanakan pembilang menggunakan $(a-b)(a+b) = a^2 - b^2$: $(3x + 3) - (x + 7) = 2x - 4 = 2(x - 2)$.',
        '4. Faktorkan penyebut $x^2 - 4 = (x - 2)(x + 2)$, lalu bagi pembilang dan penyebut dengan $(x - 2)$ (karena $x \\neq 2$ saat $x \\to 2$):',
        '$$\\lim_{x \\to 2} \\frac{2(x - 2)}{(x - 2)(x + 2)(\\sqrt{3x + 3} + \\sqrt{x + 7})} = \\lim_{x \\to 2} \\frac{2}{(x + 2)(\\sqrt{3x + 3} + \\sqrt{x + 7})}$$',
        '5. Substitusi $x = 2$: $\\frac{2}{(2 + 2)(\\sqrt{9} + \\sqrt{9})} = \\frac{2}{4 \\cdot (3 + 3)} = \\frac{2}{24} = \\frac{1}{12}$.',
      ],
      kesimpulan:
        'Nilai limit fungsi bentuk akar tersebut adalah $\\frac{1}{12}$ (opsi B).',
    },
  },
  {
    id: 4,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator:
      'Mengidentifikasi langkah yang tepat untuk menentukan nilai limit fungsi aljabar menggunakan substitusi atau metode lainnya.',
    stimulusText:
      'Seorang guru meminta siswa mengevaluasi $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$ secara sah dan runtut.',
    prompt:
      'Manakah rangkaian langkah yang paling tepat secara konsep matematika dan menghasilkan nilai limit yang benar?',
    options: [
      {
        letter: 'A',
        text: 'Mencoret $x^3$ dan $x^2$ menjadi $\\lim_{x \\to 2} \\frac{x - 8}{-4}$ lalu mensubstitusikan $x = 2$ sehingga hasilnya $\\frac{3}{2}$.',
      },
      {
        letter: 'B',
        text: 'Langsung mensubstitusikan $x = 2$ untuk memperoleh $\\frac{0}{0}$ dan menyimpulkan nilainya $0$ karena pembilangnya nol.',
      },
      {
        letter: 'C',
        text: 'Menguji substitusi $x = 2$ hingga mendapati bentuk tak tentu $\\frac{0}{0}$, memfaktorkan pembilang menjadi $(x-2)(x^2+2x+4)$ dan penyebut menjadi $(x-2)(x+2)$, menyederhanakan $(x-2)$ untuk $x \\neq 2$, lalu mensubstitusikan $x = 2$ sehingga diperoleh $3$.',
      },
      {
        letter: 'D',
        text: 'Memfaktorkan pembilang menjadi $(x-2)(x^2-2x+4)$ dan penyebut menjadi $(x-2)(x+2)$, menyederhanakan $(x-2)$, lalu mensubstitusikan $x = 2$ sehingga diperoleh $1$.',
      },
      {
        letter: 'E',
        text: 'Mengalikan pembilang dan penyebut dengan $(x^2 + 4)$ sebagai sekawan penyebut agar bentuk tak tentu hilang, lalu mensubstitusikan $x = 2$ sehingga diperoleh $2$.',
      },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C',
      teoriSingkat:
        'Bentuk $\\frac{0}{0}$ adalah bentuk tak tentu, artinya nilai limit tidak dapat langsung disimpulkan tanpa mengeliminasi faktor pembuat nol $(x - c)$. Dalam proses limit $x \\to c$, variabel $x$ mendekati $c$ tetapi $x \\neq c$, sehingga pencoretan faktor $(x - c)$ sah secara aljabar.',
      highlightsRumus: [
        '$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$',
        '$a^2 - b^2 = (a - b)(a + b)$',
      ],
      analisisSoal:
        'Setiap opsi diuji berdasarkan kesahihan aljabar dan konsep limit: mencoret suku dalam penjumlahan tidak sah (A); $\\frac{0}{0}$ bukan $0$ (B); pemfaktoran selisih kubus harus bertanda $+2x$, bukan $-2x$ (D); mengalikan dengan $x^2+4$ tidak menghapus faktor $(x-2)$ (E).',
      penyelesaianSistematis: [
        '1. Uji substitusi $x = 2$: $\\frac{2^3 - 8}{2^2 - 4} = \\frac{0}{0}$ (bentuk tak tentu).',
        '2. Faktorkan pembilang dengan identitas selisih dua kubus: $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$.',
        '3. Faktorkan penyebut dengan identitas selisih dua kuadrat: $x^2 - 2^2 = (x - 2)(x + 2)$.',
        '4. Karena $x \\to 2$ berarti $x \\neq 2$, maka $x - 2 \\neq 0$ sehingga faktor $(x - 2)$ dapat disederhanakan.',
        '5. Hitung limit fungsi ekivalen: $\\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x + 2} = \\frac{2^2 + 2(2) + 4}{2 + 2} = \\frac{12}{4} = 3$.',
      ],
      kesimpulan:
        'Pernyataan pada opsi C memaparkan prosedur matematis yang paling sah dan menghasilkan nilai limit yang tepat, yaitu $3$.',
    },
  },
  {
    id: 5,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator:
      'Menentukan nilai limit fungsi aljabar berbentuk akar pada penyebut dengan menggunakan metode akar sekawan.',
    prompt:
      'Tentukan nilai dari $\\lim_{x \\to 4} \\frac{x^2 - 2x - 8}{\\sqrt{2x + 1} - 3}$.',
    options: [
      { letter: 'A', text: '$6$' },
      { letter: 'B', text: '$9$' },
      { letter: 'C', text: '$12$' },
      { letter: 'D', text: '$18$' },
      { letter: 'E', text: '$36$' },
    ],
    correctOption: 'D',
    discussion: {
      kunciJawaban: 'D. $18$',
      teoriSingkat:
        'Apabila bentuk akar terdapat pada penyebut dan substitusi awal menghasilkan $\\frac{0}{0}$, kalikan pembilang dan penyebut dengan akar sekawan penyebut serta faktorkan pembilangnya untuk memunculkan faktor $(x - c)$ di pembilang maupun penyebut.',
      highlightsRumus: [
        '$(\\sqrt{g(x)} - k)(\\sqrt{g(x)} + k) = g(x) - k^2$',
        '$x^2 - 2x - 8 = (x - 4)(x + 2)$',
      ],
      analisisSoal:
        'Substitusi $x = 4$ ke pembilang memberi $16 - 8 - 8 = 0$, dan ke penyebut memberi $\\sqrt{9} - 3 = 0$. Faktor pembuat nol $(x - 4)$ tersembunyi di pembilang kuadrat dan di penyebut bentuk akar.',
      penyelesaianSistematis: [
        '1. Identifikasi bentuk tak tentu pada $x = 4$: $\\frac{4^2 - 2(4) - 8}{\\sqrt{2(4)+1} - 3} = \\frac{0}{0}$.',
        '2. Faktorkan pembilang dan kalikan sekawan penyebut $(\\sqrt{2x + 1} + 3)$:',
        '$$\\lim_{x \\to 4} \\frac{(x - 4)(x + 2)}{\\sqrt{2x + 1} - 3} \\cdot \\frac{\\sqrt{2x + 1} + 3}{\\sqrt{2x + 1} + 3}$$',
        '3. Penyebut menjadi $(2x + 1) - 9 = 2x - 8 = 2(x - 4)$.',
        '4. Sederhanakan faktor $(x - 4)$ untuk $x \\neq 4$:',
        '$$\\lim_{x \\to 4} \\frac{(x + 2)(\\sqrt{2x + 1} + 3)}{2}$$',
        '5. Substitusi $x = 4$: $\\frac{(4 + 2)(\\sqrt{9} + 3)}{2} = \\frac{6 \\cdot 6}{2} = \\frac{36}{2} = 18$.',
      ],
      kesimpulan:
        'Nilai limit fungsi dengan bentuk akar pada penyebut tersebut adalah $18$ (opsi D).',
    },
  },
  {
    id: 6,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator: 'Menentukan nilai limit fungsi aljabar menggunakan pemfaktoran.',
    prompt:
      'Nilai dari $\\lim_{x \\to 2} \\frac{3x^2 - 5x - 2}{x^3 - 2x^2 - x + 2}$ adalah $\\dots$',
    options: [
      { letter: 'A', text: '$\\frac{5}{3}$' },
      { letter: 'B', text: '$2$' },
      { letter: 'C', text: '$\\frac{7}{3}$' },
      { letter: 'D', text: '$\\frac{8}{3}$' },
      { letter: 'E', text: '$3$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $\\frac{7}{3}$',
      teoriSingkat:
        'Pada limit fungsi rasional berbentuk pecahan suku banyak (polinomial) yang menghasilkan $\\frac{0}{0}$, teorema faktor menjamin bahwa $(x - c)$ merupakan faktor pembilang dan penyebut. Pengelompokan suku (grouping) atau pembagian Horner sangat efektif untuk memfaktorkan polinomial berderajat tiga.',
      highlightsRumus: [
        'Jika $P(c) = 0$, maka $(x - c)$ adalah faktor dari $P(x)$',
        '$x^3 - 2x^2 - x + 2 = x^2(x - 2) - 1(x - 2) = (x - 2)(x^2 - 1)$',
      ],
      analisisSoal:
        'Uji $x = 2$: pembilang $3(4) - 5(2) - 2 = 0$, penyebut $8 - 8 - 2 + 2 = 0$. Keduanya habis dibagi $(x - 2)$.',
      penyelesaianSistematis: [
        '1. Uji substitusi $x = 2$ menghasilkan $\\frac{0}{0}$ (bentuk tak tentu).',
        '2. Faktorkan pembilang kuadrat: $3x^2 - 5x - 2 = (3x + 1)(x - 2)$.',
        '3. Faktorkan penyebut kubik dengan pengelompokan: $x^3 - 2x^2 - x + 2 = x^2(x - 2) - (x - 2) = (x - 2)(x^2 - 1) = (x - 2)(x - 1)(x + 1)$.',
        '4. Coret faktor $(x - 2)$ karena $x \\neq 2$:',
        '$$\\lim_{x \\to 2} \\frac{(3x + 1)(x - 2)}{(x - 2)(x - 1)(x + 1)} = \\lim_{x \\to 2} \\frac{3x + 1}{(x - 1)(x + 1)}$$',
        '5. Substitusi $x = 2$: $\\frac{3(2) + 1}{(2 - 1)(2 + 1)} = \\frac{7}{1 \\cdot 3} = \\frac{7}{3}$.',
      ],
      kesimpulan:
        'Melalui pemfaktoran polinomial berderajat dua dan tiga, nilai limit tersebut adalah $\\frac{7}{3}$ (opsi C).',
    },
  },
  {
    id: 7,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator:
      'Menentukan metode penyelesaian limit fungsi aljabar yang tepat berdasarkan karakteristik bentuk soal.',
    stimulusText:
      'Diberikan tiga ekspresi limit fungsi aljabar berikut:\n(I) $\\lim_{x \\to 1} \\frac{x^3 - 1}{x^2 + x - 2}$\n(II) $\\lim_{x \\to 3} \\frac{\\sqrt{x + 1} - 2}{x^2 - 9}$\n(III) $\\lim_{x \\to 2} \\frac{x^2 + 3x - 1}{x + 4}$',
    prompt:
      'Berdasarkan karakteristik masing-masing bentuk limit setelah pengujian substitusi awal, pasangan metode paling efisien dan hasil akhirnya yang tepat adalah $\\dots$',
    options: [
      {
        letter: 'A',
        text: '(I) Pemfaktoran $= 1$; (II) Akar sekawan $= \\frac{1}{24}$; (III) Substitusi langsung $= \\frac{3}{2}$',
      },
      {
        letter: 'B',
        text: '(I) Substitusi langsung $= 0$; (II) Akar sekawan $= \\frac{1}{12}$; (III) Pemfaktoran $= \\frac{3}{2}$',
      },
      {
        letter: 'C',
        text: '(I) Pemfaktoran $= \\frac{3}{2}$; (II) Akar sekawan $= \\frac{1}{24}$; (III) Substitusi langsung $= 1$',
      },
      {
        letter: 'D',
        text: '(I) Akar sekawan $= 1$; (II) Pemfaktoran $= \\frac{1}{6}$; (III) Substitusi langsung $= \\frac{3}{2}$',
      },
      {
        letter: 'E',
        text: '(I) Pemfaktoran $= 1$; (II) Substitusi langsung $= 0$; (III) Substitusi langsung $= \\frac{3}{2}$',
      },
    ],
    correctOption: 'A',
    discussion: {
      kunciJawaban: 'A',
      teoriSingkat:
        'Pemilihan strategi penyelesaian limit bergantung pada hasil uji substitusi awal dan struktur aljabar fungsi: jika penyebut tak nol gunakan substitusi langsung; jika $\\frac{0}{0}$ berbentuk rasional polinomial gunakan pemfaktoran; jika $\\frac{0}{0}$ memuat bentuk akar gunakan perkalian akar sekawan.',
      highlightsRumus: [
        '$x^3 - 1 = (x - 1)(x^2 + x + 1)$',
        'Rasionalisasi: kalikan dengan $\\frac{\\sqrt{x+1}+2}{\\sqrt{x+1}+2}$',
      ],
      analisisSoal:
        'Ketiga soal mewakili tiga tipe berbeda yang wajib dibedakan siswa sebelum memulai manipulasi aljabar.',
      penyelesaianSistematis: [
        '1. Analisis bentuk (I): Substitusi $x = 1$ memberi $\\frac{0}{0}$ tanpa bentuk akar $\\implies$ metode Pemfaktoran. $\\lim_{x \\to 1} \\frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 2)} = \\frac{1 + 1 + 1}{1 + 2} = \\frac{3}{3} = 1$.',
        '2. Analisis bentuk (II): Substitusi $x = 3$ memberi $\\frac{\\sqrt{4}-2}{9-9} = \\frac{0}{0}$ dengan bentuk akar $\\implies$ metode Akar Sekawan. Kalikan $\\sqrt{x + 1} + 2$: $\\lim_{x \\to 3} \\frac{(x + 1) - 4}{(x - 3)(x + 3)(\\sqrt{x + 1} + 2)} = \\lim_{x \\to 3} \\frac{1}{(x + 3)(\\sqrt{x + 1} + 2)} = \\frac{1}{6 \\cdot 4} = \\frac{1}{24}$.',
        '3. Analisis bentuk (III): Substitusi $x = 2$ memberi penyebut $2 + 4 = 6 \\neq 0$ $\\implies$ metode Substitusi Langsung. Hasil: $\\frac{2^2 + 3(2) - 1}{2 + 4} = \\frac{9}{6} = \\frac{3}{2}$.',
      ],
      kesimpulan:
        'Pasangan metode dan nilai limit yang tepat untuk (I), (II), dan (III) berturut-turut ditunjukkan pada opsi A.',
    },
  },
  {
    id: 8,
    type: 'pg',
    topicCode: 'A',
    topicName: 'Limit Fungsi Aljabar',
    indicator:
      'Menentukan nilai limit fungsi trigonometri menggunakan nilai atau rumus trigonometri yang sesuai.',
    stimulusText:
      'Perhatikan grafik fungsi $y = \\frac{\\cos 2x}{\\cos x - \\sin x}$ pada selang $0 \\le x \\le \\frac{\\pi}{2}$ berikut, yang menunjukkan adanya diskontinuitas terhapuskan tepat pada $x = \\frac{\\pi}{4}$.',
    visualKind: 'q8_trig_pi4',
    visualCaption: 'Kurva fungsi $y = \\frac{\\cos 2x}{\\cos x - \\sin x}$ di sekitar $x = \\frac{\\pi}{4}$.',
    prompt:
      'Nilai dari $\\lim_{x \\to \\frac{\\pi}{4}} \\frac{\\cos 2x}{\\cos x - \\sin x}$ adalah $\\dots$',
    options: [
      { letter: 'A', text: '$0$' },
      { letter: 'B', text: '$\\frac{1}{2}\\sqrt{2}$' },
      { letter: 'C', text: '$1$' },
      { letter: 'D', text: '$\\sqrt{2}$' },
      { letter: 'E', text: '$2\\sqrt{2}$' },
    ],
    correctOption: 'D',
    discussion: {
      kunciJawaban: 'D. $\\sqrt{2}$',
      teoriSingkat:
        'Limit fungsi trigonometri yang variabelnya tidak mendekati nol ($x \\to c \\neq 0$) dan menghasilkan bentuk tak tentu $\\frac{0}{0}$ dapat diselesaikan dengan mengubah fungsi menggunakan identitas trigonometri (seperti sudut rangkap) lalu memfaktorkan dan menyederhanakan pembuat nol.',
      highlightsRumus: [
        '$\\cos 2x = \\cos^2 x - \\sin^2 x = (\\cos x - \\sin x)(\\cos x + \\sin x)$',
        '$\\sin\\left(\\frac{\\pi}{4}\\right) = \\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{1}{2}\\sqrt{2}$',
      ],
      analisisSoal:
        'Pada $x = \\frac{\\pi}{4}$, $\\cos\\left(\\frac{\\pi}{2}\\right) = 0$ dan $\\cos\\left(\\frac{\\pi}{4}\\right) - \\sin\\left(\\frac{\\pi}{4}\\right) = 0$, sehingga berbentuk $\\frac{0}{0}$. Gunakan identitas $\\cos 2x = \\cos^2 x - \\sin^2 x$ untuk memunculkan faktor $(\\cos x - \\sin x)$.',
      penyelesaianSistematis: [
        '1. Uji substitusi $x = \\frac{\\pi}{4}$: $\\frac{\\cos(\\pi/2)}{\\cos(\\pi/4) - \\sin(\\pi/4)} = \\frac{0}{\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}} = \\frac{0}{0}$.',
        '2. Ubah $\\cos 2x$ dengan rumus sudut rangkap dan faktorkan selisih kuadrat:',
        '$$\\lim_{x \\to \\frac{\\pi}{4}} \\frac{\\cos^2 x - \\sin^2 x}{\\cos x - \\sin x} = \\lim_{x \\to \\frac{\\pi}{4}} \\frac{(\\cos x - \\sin x)(\\cos x + \\sin x)}{\\cos x - \\sin x}$$',
        '3. Karena $x \\to \\frac{\\pi}{4}$ ($x \\neq \\frac{\\pi}{4}$), maka $\\cos x - \\sin x \\neq 0$ sehingga dapat disederhanakan menjadi $\\lim_{x \\to \\frac{\\pi}{4}} (\\cos x + \\sin x)$.',
        '4. Substitusi $x = \\frac{\\pi}{4}$: $\\frac{1}{2}\\sqrt{2} + \\frac{1}{2}\\sqrt{2} = \\sqrt{2}$.',
      ],
      kesimpulan:
        'Nilai limit fungsi tersebut adalah $\\sqrt{2}$ (opsi D).',
    },
  },
];

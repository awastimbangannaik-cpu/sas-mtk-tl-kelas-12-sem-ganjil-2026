import type { EssayQuestion } from '../types/assessment';

export const QUESTIONS_GROUP_E: EssayQuestion[] = [
  {
    id: 26,
    type: 'essay',
    topicCode: 'E',
    topicName: 'Soal Analisis dan Penerapan',
    indicator:
      'Menentukan nilai limit fungsi aljabar bentuk tak tentu berdasarkan soal cerita, menggunakan pemfaktoran dan langkah penyelesaian yang tepat.',
    stimulusText:
      'Sebuah perusahaan logistik memodelkan biaya rata-rata pengantaran paket $B(x)$ (dalam ribuan rupiah per paket) untuk volume pengiriman $x$ ratus paket di sekitar kapasitas optimal $x = 4$ sebagai:\n$$B(x) = \\frac{2x^3 - 4x^2 - 16x}{x^2 - 16}$$\nPada nilai tepat $x = 4$, rumus biaya rata-rata tersebut tidak dapat dihitung secara langsung.',
    prompt:
      'Selesaikan persoalan berikut secara sistematis:\na) Buktikan melalui substitusi bahwa pendekatan $x \\to 4$ menghasilkan bentuk tak tentu.\nb) Tentukan nilai $\\lim_{x \\to 4} B(x)$ menggunakan metode pemfaktoran lengkap.\nc) Jelaskan makna matematis hasil limit tersebut dalam konteks biaya rata-rata pengantaran paket.',
    maxPoints: 20,
    rubric: [
      {
        id: 'e26_c1',
        label: '1. Uji Substitusi Awal & Identifikasi Bentuk Tak Tentu',
        description:
          'Mensubstitusikan $x = 4$ ke pembilang dan penyebut serta menyimpulkan bentuk tak tentu $0/0$.',
        maxPoints: 4,
      },
      {
        id: 'e26_c2',
        label: '2. Strategi & Pemfaktoran Pembilang',
        description:
          'Memfaktorkan $2x^3 - 4x^2 - 16x = 2x(x^2 - 2x - 8) = 2x(x - 4)(x + 2)$ secara tepat.',
        maxPoints: 4,
      },
      {
        id: 'e26_c3',
        label: '3. Pemfaktoran Penyebut & Penyederhanaan',
        description:
          'Memfaktorkan $x^2 - 16 = (x - 4)(x + 4)$ dan menyederhanakan $(x - 4)$ dengan syarat $x \\neq 4$.',
        maxPoints: 4,
      },
      {
        id: 'e26_c4',
        label: '4. Perhitungan Akhir Nilai Limit',
        description:
          'Mensubstitusikan $x = 4$ pada $\\frac{2x(x + 2)}{x + 4}$ dan memperoleh nilai $6$.',
        maxPoints: 4,
      },
      {
        id: 'e26_c5',
        label: '5. Interpretasi Kontekstual',
        description:
          'Menjelaskan bahwa saat volume mendekati $400$ paket, biaya rata-rata mendekati $\\text{Rp}6.000{,}00$ per paket.',
        maxPoints: 4,
      },
    ],
    discussion: {
      kunciJawaban: '$\\lim_{x \\to 4} B(x) = 6$ (biaya rata-rata mendekati $\\text{Rp}6.000{,}00$ per paket).',
      teoriSingkat:
        'Suatu fungsi rasional yang menghasilkan $\\frac{0}{0}$ di $x = c$ memiliki faktor sekutu $(x - c)$ pada pembilang dan penyebut. Dalam konsep limit, kita mengevaluasi nilai pendekatan untuk $x \\neq c$ setelah faktor pembuat nol disederhanakan.',
      highlightsRumus: [
        '$a x^3 + b x^2 + cx = x(ax^2 + bx + c)$',
        '$x^2 - a^2 = (x - a)(x + a)$',
      ],
      analisisSoal:
        'Diketahui $B(x) = \\frac{2x^3 - 4x^2 - 16x}{x^2 - 16}$ dengan $x \\to 4$. Pembilang memiliki faktor persekutuan $2x$ yang harus dikeluarkan sebelum memfaktorkan bentuk kuadratnya.',
      penyelesaianSistematis: [
        '1. Diketahui $B(x) = \\frac{2x^3 - 4x^2 - 16x}{x^2 - 16}$ untuk $x \\to 4$.',
        '2. Bagian (a) — Uji substitusi awal pada $x = 4$: Pembilang $= 2(4)^3 - 4(4)^2 - 16(4) = 128 - 64 - 64 = 0$. Penyebut $= 4^2 - 16 = 0$. Karena menghasilkan $\\frac{0}{0}$, maka bentuknya adalah bentuk tak tentu.',
        '3. Bagian (b) — Pemfaktoran pembilang dan penyebut:',
        '$$\\lim_{x \\to 4} \\frac{2x(x^2 - 2x - 8)}{(x - 4)(x + 4)} = \\lim_{x \\to 4} \\frac{2x(x - 4)(x + 2)}{(x - 4)(x + 4)}$$',
        '4. Karena $x \\to 4$ ($x \\neq 4$), faktor $(x - 4)$ tidak nol sehingga dapat disederhanakan:',
        '$$\\lim_{x \\to 4} \\frac{2x(x + 2)}{x + 4} = \\frac{2(4)(4 + 2)}{4 + 4} = \\frac{8 \\cdot 6}{8} = 6$$',
        '5. Bagian (c) — Interpretasi: Karena $x$ dalam satuan ratusan paket dan $B(x)$ dalam ribuan rupiah, ketika volume pengiriman mendekati $400$ paket, biaya rata-rata pengantaran mendekati $6$ ribu rupiah atau $\\text{Rp}6.000{,}00$ per paket.',
      ],
      kesimpulan:
        'Nilai $\\lim_{x \\to 4} B(x) = 6$, yang berarti biaya rata-rata pengantaran konvergen ke $\\text{Rp}6.000{,}00$/paket saat kapasitas mendekati $400$ paket.',
    },
  },
  {
    id: 27,
    type: 'essay',
    topicCode: 'E',
    topicName: 'Soal Analisis dan Penerapan',
    indicator:
      'Menentukan limit fungsi trigonometri menggunakan identitas trigonometri, seperti sin²x + cos²x = 1, serta mengubah bentuk sesuai kebutuhan.',
    prompt:
      'Tentukan nilai limit fungsi trigonometri berikut secara sistematis dengan memanfaatkan identitas Pythagoras $\\sin^2 x + \\cos^2 x = 1$ dan pemfaktoran:\n$$\\lim_{x \\to \\frac{\\pi}{6}} \\frac{2\\cos^2 x + 3\\sin x - 3}{3 - 4\\cos^2 x}$$',
    maxPoints: 20,
    rubric: [
      {
        id: 'e27_c1',
        label: '1. Pengujian Substitusi Awal',
        description:
          'Menunjukkan bahwa substitusi $x = \\frac{\\pi}{6}$ memberi $\\frac{0}{0}$ (bentuk tak tentu).',
        maxPoints: 4,
      },
      {
        id: 'e27_c2',
        label: '2. Penerapan Identitas sin²x + cos²x = 1',
        description:
          'Mengubah $\\cos^2 x = 1 - \\sin^2 x$ pada pembilang maupun penyebut dengan benar.',
        maxPoints: 4,
      },
      {
        id: 'e27_c3',
        label: '3. Pemfaktoran Ekspresi Trigonometri',
        description:
          'Memfaktorkan pembilang menjadi $-(2\\sin x - 1)(\\sin x - 1)$ dan penyebut menjadi $(2\\sin x - 1)(2\\sin x + 1)$.',
        maxPoints: 4,
      },
      {
        id: 'e27_c4',
        label: '4. Penyederhanaan Faktor Pembuat Nol',
        description:
          'Menyederhanakan faktor $(2\\sin x - 1)$ secara sah karena $x \\neq \\frac{\\pi}{6}$.',
        maxPoints: 4,
      },
      {
        id: 'e27_c5',
        label: '5. Substitusi & Hasil Akhir Tepat',
        description:
          'Menghitung $\\frac{-(1/2 - 1)}{2(1/2) + 1} = \\frac{1}{4}$ dan menuliskan kesimpulan.',
        maxPoints: 4,
      },
    ],
    discussion: {
      kunciJawaban: '$\\frac{1}{4}$',
      teoriSingkat:
        'Limit trigonometri pada $x \\to c \\neq 0$ yang menghasilkan $\\frac{0}{0}$ dan memuat campuran $\\cos^2 x$ dan $\\sin x$ diselesaikan dengan menyamakan fungsi trigonometrinya melalui identitas $\\sin^2 x + \\cos^2 x = 1 \\iff \\cos^2 x = 1 - \\sin^2 x$, kemudian memfaktorkan bentuk kuadrat dalam $\\sin x$.',
      highlightsRumus: [
        '$\\sin^2 x + \\cos^2 x = 1 \\implies \\cos^2 x = 1 - \\sin^2 x$',
        '$4\\sin^2 x - 1 = (2\\sin x - 1)(2\\sin x + 1)$',
      ],
      analisisSoal:
        'Pada $x = \\frac{\\pi}{6}$, $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ dan $\\cos\\left(\\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2}$. Mengubah seluruh suku $\\cos^2 x$ menjadi $1 - \\sin^2 x$ akan menyatukan variabel menjadi fungsi $\\sin x$ saja sehingga faktor $(2\\sin x - 1)$ muncul.',
      penyelesaianSistematis: [
        '1. Uji substitusi $x = \\frac{\\pi}{6}$: $\\cos^2\\left(\\frac{\\pi}{6}\\right) = \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{3}{4}$ dan $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$. Pembilang $= 2\\left(\\frac{3}{4}\\right) + 3\\left(\\frac{1}{2}\\right) - 3 = \\frac{3}{2} + \\frac{3}{2} - 3 = 0$. Penyebut $= 3 - 4\\left(\\frac{3}{4}\\right) = 0$. Terbukti bentuk tak tentu $\\frac{0}{0}$.',
        '2. Substitusikan $\\cos^2 x = 1 - \\sin^2 x$ pada pembilang dan penyebut:',
        '$$\\text{Pembilang: } 2(1 - \\sin^2 x) + 3\\sin x - 3 = -2\\sin^2 x + 3\\sin x - 1 = -(2\\sin^2 x - 3\\sin x + 1)$$',
        '$$\\text{Penyebut: } 3 - 4(1 - \\sin^2 x) = 4\\sin^2 x - 1$$',
        '3. Faktorkan pembilang dan penyebut:',
        '$$\\lim_{x \\to \\frac{\\pi}{6}} \\frac{-(2\\sin x - 1)(\\sin x - 1)}{(2\\sin x - 1)(2\\sin x + 1)}$$',
        '4. Karena $x \\neq \\frac{\\pi}{6}$, maka $2\\sin x - 1 \\neq 0$ sehingga dapat disederhanakan:',
        '$$\\lim_{x \\to \\frac{\\pi}{6}} \\frac{-(\\sin x - 1)}{2\\sin x + 1}$$',
        '5. Substitusikan $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$: $\\frac{-\\left(\\frac{1}{2} - 1\\right)}{2\\left(\\frac{1}{2}\\right) + 1} = \\frac{-\\left(-\\frac{1}{2}\\right)}{1 + 1} = \\frac{1/2}{2} = \\frac{1}{4}$.',
      ],
      kesimpulan:
        'Dengan mengubah $\\cos^2 x = 1 - \\sin^2 x$ dan memfaktorkan, diperoleh nilai limit $\\frac{1}{4}$.',
    },
  },
  {
    id: 28,
    type: 'essay',
    topicCode: 'E',
    topicName: 'Soal Analisis dan Penerapan',
    indicator:
      'Menentukan limit fungsi aljabar menuju tak hingga dalam bentuk akar, dengan menganalisis pangkat tertinggi dan menentukan hasil limit.',
    prompt:
      'Tentukan nilai limit menuju tak hingga berikut dengan menganalisis derajat/pangkat tertinggi pembilang dan penyebut secara lengkap:\n$$\\lim_{x \\to \\infty} \\frac{\\sqrt{9x^2 + 6x - 1} - \\sqrt{4x^2 - 4x + 5}}{\\sqrt{x^2 + 3x + 2} + 2x}$$',
    maxPoints: 20,
    rubric: [
      {
        id: 'e28_c1',
        label: '1. Analisis Pangkat Tertinggi Pembilang & Penyebut',
        description:
          'Mengidentifikasi bahwa suku $\\sqrt{x^2}$ berderajat $1$ ($x$ untuk $x > 0$) dan tidak perlu perkalian sekawan karena koefisien $\\sqrt{9} \\neq \\sqrt{4}$.',
        maxPoints: 4,
      },
      {
        id: 'e28_c2',
        label: '2. Pembagian Pangkat Tertinggi Secara Sah',
        description:
          'Membagi setiap suku pembilang dan penyebut dengan $x$ (yaitu $x^2$ di dalam tanda akar karena $x > 0$).',
        maxPoints: 4,
      },
      {
        id: 'e28_c3',
        label: '3. Transformasi Bentuk Rasional-Akar',
        description:
          'Menuliskan bentuk $\\frac{\\sqrt{9 + 6/x - 1/x^2} - \\sqrt{4 - 4/x + 5/x^2}}{\\sqrt{1 + 3/x + 2/x^2} + 2}$ dengan tepat.',
        maxPoints: 4,
      },
      {
        id: 'e28_c4',
        label: '4. Evaluasi Limit Suku $k/x^n \\to 0$',
        description:
          'Mengevaluasi $\\frac{\\sqrt{9} - \\sqrt{4}}{\\sqrt{1} + 2} = \\frac{3 - 2}{1 + 2}$.',
        maxPoints: 4,
      },
      {
        id: 'e28_c5',
        label: '5. Hasil Akhir & Kesimpulan',
        description: 'Memperoleh nilai akhir $\\frac{1}{3}$ beserta alasan matematisnya.',
        maxPoints: 4,
      },
    ],
    discussion: {
      kunciJawaban: '$\\frac{1}{3}$',
      teoriSingkat:
        'Pada bentuk $\\sqrt{ax^2 + bx + c} - \\sqrt{px^2 + qx + r}$ dengan $a \\neq p$, suku dominan pada $x \\to \\infty$ tidak saling meniadakan ($\\sqrt{a}x - \\sqrt{p}x \\neq 0$). Oleh karena itu, cukup membagi pembilang dan penyebut dengan pangkat tertinggi $x$ (mengingat $\\sqrt{x^2} = |x| = x$ untuk $x > 0$) tanpa perlu mengalikan sekawan.',
      highlightsRumus: [
        '$\\sqrt{x^2} = x$ untuk $x \\to +\\infty$',
        '$\\lim_{x \\to \\infty} \\frac{k}{x^n} = 0$ ($n > 0$)',
      ],
      analisisSoal:
        'Di pembilang, pangkat tertinggi di dalam akar adalah $x^2$ sehingga setara dengan pangkat $x^1$. Karena $\\sqrt{9} = 3 \\neq \\sqrt{4} = 2$, pembilang tidak berbentuk $\\infty - \\infty$ tak tentu melainkan menuju $+\\infty$ seorde $x$. Di penyebut, $\\sqrt{x^2 + 3x + 2} + 2x$ juga berorde $x^1$.',
      penyelesaianSistematis: [
        '1. Analisis bentuk awal: untuk $x \\to +\\infty$, pembilang $\\approx 3x - 2x = x$ dan penyebut $\\approx x + 2x = 3x$, sehingga bentuknya $\\frac{\\infty}{\\infty}$ berderajat sama ($x^1$).',
        '2. Bagi pembilang dan penyebut dengan pangkat tertinggi $x$ (untuk $x > 0$, $x = \\sqrt{x^2}$):',
        '$$\\lim_{x \\to \\infty} \\frac{\\frac{\\sqrt{9x^2 + 6x - 1}}{\\sqrt{x^2}} - \\frac{\\sqrt{4x^2 - 4x + 5}}{\\sqrt{x^2}}}{\\frac{\\sqrt{x^2 + 3x + 2}}{\\sqrt{x^2}} + \\frac{2x}{x}}$$',
        '3. Sederhanakan bentuk di dalam tanda akar:',
        '$$\\lim_{x \\to \\infty} \\frac{\\sqrt{9 + \\frac{6}{x} - \\frac{1}{x^2}} - \\sqrt{4 - \\frac{4}{x} + \\frac{5}{x^2}}}{\\sqrt{1 + \\frac{3}{x} + \\frac{2}{x^2}} + 2}$$',
        '4. Evaluasi limit saat $x \\to \\infty$ (suku $\\frac{k}{x}$ dan $\\frac{k}{x^2}$ menuju $0$):',
        '$$\\frac{\\sqrt{9 + 0 - 0} - \\sqrt{4 - 0 + 0}}{\\sqrt{1 + 0 + 0} + 2} = \\frac{3 - 2}{1 + 2} = \\frac{1}{3}$$',
      ],
      kesimpulan:
        'Nilai limit bentuk akar menuju tak hingga tersebut adalah $\\frac{1}{3}$.',
    },
  },
  {
    id: 29,
    type: 'essay',
    topicCode: 'E',
    topicName: 'Soal Analisis dan Penerapan',
    indicator:
      'Menentukan persamaan lingkaran berdasarkan gambar yang diberikan, dengan pusat tertentu, menggunakan bentuk umum persamaan lingkaran.',
    stimulusText:
      'Perhatikan diagram lingkaran pada bidang Kartesius berikut. Lingkaran berpusat di titik $P(3, -4)$ dan melewati titik asal $O(0, 0)$ serta memotong sumbu-$X$ di $Q(6, 0)$ dan sumbu-$Y$ di $R(0, -8)$.',
    visualKind: 'q29_circle_origin',
    visualCaption: 'Diagram lingkaran dengan pusat $P(3, -4)$ melalui titik $O(0, 0)$, $Q(6, 0)$, dan $R(0, -8)$.',
    prompt:
      'Berdasarkan gambar koordinat di atas:\na) Tentukan jari-jari lingkaran $r$ dari koordinat pusat $P$ dan titik yang dilalui lingkaran.\nb) Susunlah bentuk baku persamaan lingkaran tersebut.\nc) Nyatakan persamaan lingkaran dalam bentuk umum $x^2 + y^2 + Ax + By + C = 0$, lalu verifikasi nilai $A$, $B$, dan $C$ menggunakan rumus hubungan pusat dan jari-jari!',
    maxPoints: 20,
    rubric: [
      {
        id: 'e29_c1',
        label: '1. Identifikasi Koordinat Pusat & Titik Keliling',
        description:
          'Menuliskan koordinat pusat $P(3, -4)$ dan salah satu titik pada lingkaran seperti $O(0, 0)$ atau $Q(6, 0)$.',
        maxPoints: 4,
      },
      {
        id: 'e29_c2',
        label: '2. Perhitungan Jari-Jari Lingkaran',
        description:
          'Menghitung $r = \\sqrt{(0 - 3)^2 + (0 - (-4))^2} = \\sqrt{9 + 16} = 5$.',
        maxPoints: 4,
      },
      {
        id: 'e29_c3',
        label: '3. Penyusunan Bentuk Baku',
        description:
          'Menuliskan bentuk baku $(x - 3)^2 + (y + 4)^2 = 25$ secara tepat.',
        maxPoints: 4,
      },
      {
        id: 'e29_c4',
        label: '4. Penjabaran ke Bentuk Umum',
        description:
          'Menjabarkan menjadi $x^2 + y^2 - 6x + 8y = 0$ (nilai $C = 0$).',
        maxPoints: 4,
      },
      {
        id: 'e29_c5',
        label: '5. Verifikasi Konstanta A, B, C',
        description:
          'Memverifikasi $A = -2(3) = -6$, $B = -2(-4) = 8$, dan $r^2 = 3^2 + (-4)^2 - 0 = 25$.',
        maxPoints: 4,
      },
    ],
    discussion: {
      kunciJawaban: '$x^2 + y^2 - 6x + 8y = 0$ (dengan $A = -6$, $B = 8$, $C = 0$, dan $r = 5$).',
      teoriSingkat:
        'Lingkaran dengan pusat $P(a, b)$ dan jari-jari $r$ mempunyai bentuk baku $(x - a)^2 + (y - b)^2 = r^2$ dan bentuk umum $x^2 + y^2 + Ax + By + C = 0$, dengan hubungan $A = -2a$, $B = -2b$, dan $C = a^2 + b^2 - r^2$. Jika lingkaran melewati titik pangkal $O(0, 0)$, konstanta $C$ selalu bernilai $0$.',
      highlightsRumus: [
        'Bentuk baku: $(x - a)^2 + (y - b)^2 = r^2$',
        'Bentuk umum: $x^2 + y^2 + Ax + By + C = 0$',
        '$A = -2a$, $B = -2b$, $C = a^2 + b^2 - r^2$',
      ],
      analisisSoal:
        'Dari gambar terbaca pusat $P(3, -4)$ dan lingkaran melalui $O(0, 0)$. Jarak $PO$ merupakan jari-jari lingkaran.',
      penyelesaianSistematis: [
        '1. Bagian (a) — Jari-jari lingkaran adalah jarak $P(3, -4)$ ke $O(0, 0)$: $r = \\sqrt{(0 - 3)^2 + (0 - (-4))^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.',
        '2. Bagian (b) — Bentuk baku persamaan lingkaran dengan pusat $(3, -4)$ dan $r = 5$ adalah $(x - 3)^2 + (y + 4)^2 = 5^2 = 25$.',
        '3. Bagian (c) — Jabarkan bentuk baku ke bentuk umum:',
        '$$(x^2 - 6x + 9) + (y^2 + 8y + 16) = 25 \\iff x^2 + y^2 - 6x + 8y + 25 - 25 = 0$$',
        'Diperoleh bentuk umum $x^2 + y^2 - 6x + 8y = 0$, sehingga $A = -6$, $B = 8$, dan $C = 0$.',
        '4. Verifikasi: Pusat $\\left(-\\frac{A}{2}, -\\frac{B}{2}\\right) = \\left(-\\frac{-6}{2}, -\\frac{8}{2}\\right) = (3, -4)$ dan $r = \\sqrt{3^2 + (-4)^2 - 0} = \\sqrt{25} = 5$ (sesuai).',
      ],
      kesimpulan:
        'Persamaan lingkaran dalam bentuk umum adalah $x^2 + y^2 - 6x + 8y = 0$, konsisten dengan titik $O(0,0), Q(6,0),$ dan $R(0,-8)$ pada gambar.',
    },
  },
  {
    id: 30,
    type: 'essay',
    topicCode: 'E',
    topicName: 'Soal Analisis dan Penerapan',
    indicator:
      'Menentukan kedudukan suatu titik terhadap lingkaran, apakah titik berada di dalam, di luar, atau tepat pada lingkaran.',
    prompt:
      'Diberikan persamaan lingkaran $L \\equiv 2x^2 + 2y^2 - 16x + 12y - 22 = 0$ dan sebuah titik $T(7, 1)$.\na) Tentukan koordinat titik pusat dan jari-jari lingkaran $L$ dengan cara melengkapkan kuadrat sempurna.\nb) Tentukan kedudukan titik $T(7, 1)$ terhadap lingkaran $L$ dengan membandingkan jarak titik pusat ke titik $T$ terhadap jari-jari lingkaran.\nc) Hitunglah jarak terdekat titik $T$ ke keliling lingkaran $L$ dan simpulkan posisi titik tersebut!',
    maxPoints: 20,
    rubric: [
      {
        id: 'e30_c1',
        label: '1. Normalisasi Persamaan Umum',
        description:
          'Membagi persamaan dengan $2$ menjadi $x^2 + y^2 - 8x + 6y - 11 = 0$.',
        maxPoints: 4,
      },
      {
        id: 'e30_c2',
        label: '2. Melengkapkan Kuadrat & Menentukan Pusat-Jari-jari',
        description:
          'Mengubah ke $(x - 4)^2 + (y + 3)^2 = 36$, sehingga pusat $P(4, -3)$ dan $r = 6$.',
        maxPoints: 4,
      },
      {
        id: 'e30_c3',
        label: '3. Menghitung Jarak Pusat ke Titik T',
        description:
          'Menghitung $PT = \\sqrt{(7 - 4)^2 + (1 - (-3))^2} = \\sqrt{9 + 16} = 5$.',
        maxPoints: 4,
      },
      {
        id: 'e30_c4',
        label: '4. Perbandingan Jarak dengan Jari-Jari',
        description:
          'Menyimpulkan $PT = 5 < r = 6$ (atau kuasa titik $-11 < 0$) sehingga $T$ di dalam lingkaran.',
        maxPoints: 4,
      },
      {
        id: 'e30_c5',
        label: '5. Jarak Terdekat ke Keliling & Kesimpulan',
        description:
          'Menghitung jarak terdekat $r - PT = 6 - 5 = 1$ satuan dengan kesimpulan lengkap.',
        maxPoints: 4,
      },
    ],
    discussion: {
      kunciJawaban: 'Pusat $P(4, -3)$, $r = 6$; titik $T(7, 1)$ berada di dalam lingkaran dengan jarak terdekat ke keliling $= 1$ satuan.',
      teoriSingkat:
        'Untuk menentukan kedudukan titik $T(x_1, y_1)$ terhadap lingkaran berpusat di $P(a, b)$ dan berjari-jari $r$, terlebih dahulu nyatakan lingkaran ke bentuk baku $(x - a)^2 + (y - b)^2 = r^2$ melalui pelengkapan kuadrat, lalu bandingkan jarak $PT$ dengan $r$. Jika $PT < r$, titik berada di dalam lingkaran dan jarak terdekatnya ke keliling adalah $r - PT$.',
      highlightsRumus: [
        'Bentuk baku: $(x - a)^2 + (y - b)^2 = r^2$',
        'Kedudukan titik: $PT < r \\iff$ di dalam lingkaran',
        'Jarak terdekat titik di dalam ke keliling $= r - PT$',
      ],
      analisisSoal:
        'Persamaan awal masih memiliki koefisien $2$ pada $x^2$ dan $y^2$, sehingga wajib dibagi $2$ sebelum melengkapkan kuadrat.',
      penyelesaianSistematis: [
        '1. Bagian (a) — Bagi seluruh suku dengan $2$: $x^2 + y^2 - 8x + 6y - 11 = 0$.',
        '2. Lengkapi kuadrat sempurna:',
        '$$(x^2 - 8x + 16) + (y^2 + 6y + 9) = 11 + 16 + 9 \\iff (x - 4)^2 + (y + 3)^2 = 36$$',
        'Diperoleh koordinat pusat $P(4, -3)$ dan jari-jari $r = \\sqrt{36} = 6$.',
        '3. Bagian (b) — Substitusi $T(7, 1)$ untuk mencari jarak $PT$:',
        '$$PT = \\sqrt{(7 - 4)^2 + (1 - (-3))^2} = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$',
        '(Sebagai verifikasi melalui kuasa bentuk umum standar: $7^2 + 1^2 - 8(7) + 6(1) - 11 = 49 + 1 - 56 + 6 - 11 = -11 < 0$.)',
        '4. Bandingkan jarak dengan jari-jari: karena $PT = 5 < r = 6$, maka titik $T(7, 1)$ terletak di dalam lingkaran $L$.',
        '5. Bagian (c) — Jarak terdekat titik $T$ ke keliling lingkaran $L$ adalah $r - PT = 6 - 5 = 1$ satuan.',
      ],
      kesimpulan:
        'Lingkaran berpusat di $(4, -3)$ dengan jari-jari $6$, dan titik $T(7, 1)$ berada di dalam lingkaran pada jarak $5$ satuan dari pusat serta $1$ satuan dari keliling lingkaran.',
    },
  },
];

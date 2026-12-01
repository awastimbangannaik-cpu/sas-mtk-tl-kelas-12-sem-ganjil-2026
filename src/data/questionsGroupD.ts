import type { PGQuestion } from '../types/assessment';

export const QUESTIONS_GROUP_D: PGQuestion[] = [
  {
    id: 19,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Menganalisis hubungan antar konstanta berdasarkan nilai yang diketahui pada persamaan lingkaran.',
    prompt:
      'Diketahui lingkaran $L \\equiv x^2 + y^2 + Ax + By + C = 0$ memiliki titik pusat $P(-4, 3)$ dan menyinggung sumbu-$Y$. Hubungan konstanta $A$, $B$, dan $C$ yang benar adalah $\\dots$',
    options: [
      { letter: 'A', text: '$A = -8$, $B = 6$, dan $4C = A^2$' },
      { letter: 'B', text: '$A = 8$, $B = -6$, dan $4C = B^2$' },
      { letter: 'C', text: '$A = 8$, $B = -6$, dan $4C = A^2$' },
      { letter: 'D', text: '$A = 4$, $B = -3$, dan $C = 9$' },
      { letter: 'E', text: '$A = 8$, $B = -6$, dan $C = 16$' },
    ],
    correctOption: 'B',
    discussion: {
      kunciJawaban: 'B. $A = 8$, $B = -6$, dan $4C = B^2$',
      teoriSingkat:
        'Bentuk umum persamaan lingkaran $x^2 + y^2 + Ax + By + C = 0$ ekuivalen dengan bentuk baku $(x - a)^2 + (y - b)^2 = r^2$, di mana koordinat pusat $P(a, b) = \\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$ dan $r^2 = a^2 + b^2 - C$. Jika lingkaran berpusat di $(a, b)$ dan menyinggung sumbu-$Y$ ($x = 0$), maka jari-jarinya sama dengan jarak pusat ke sumbu-$Y$, yaitu $r = |a|$.',
      highlightsRumus: [
        'Bentuk umum: $x^2 + y^2 + Ax + By + C = 0$',
        'Pusat $P(a, b) = \\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$ dan $C = a^2 + b^2 - r^2$',
        'Menyinggung sumbu-$Y \\implies r = |a|$',
      ],
      analisisSoal:
        'Diketahui pusat $P(a, b) = (-4, 3)$ dan lingkaran menyinggung sumbu-$Y$. Kita tentukan nilai $A$, $B$, jari-jari $r$, dan konstanta $C$ melalui pengkuadratan sempurna atau hubungan pusat-jari-jari, lalu memeriksa relasi aljabar antara $C$, $A$, dan $B$.',
      penyelesaianSistematis: [
        '1. Dari pusat $P(-4, 3)$: $-\\frac{A}{2} = -4 \\implies A = 8$, dan $-\\frac{B}{2} = 3 \\implies B = -6$.',
        '2. Karena menyinggung sumbu-$Y$, jari-jari lingkaran sama dengan nilai mutlak absis pusat: $r = |-4| = 4$, sehingga $r^2 = 16$.',
        '3. Susun bentuk baku dan uraikan menjadi bentuk umum: $(x + 4)^2 + (y - 3)^2 = 4^2 \\iff x^2 + 8x + 16 + y^2 - 6y + 9 = 16 \\iff x^2 + y^2 + 8x - 6y + 9 = 0$.',
        '4. Diperoleh $C = 9$ (atau dari $r^2 = a^2 + b^2 - C \\implies 16 = 16 + 9 - C \\implies C = 9$).',
        '5. Analisis hubungan $C = 9$ dengan $B = -6$: $B^2 = (-6)^2 = 36 = 4(9) = 4C$. Sementara $A^2 = 64 \\neq 4C$.',
      ],
      kesimpulan:
        'Konstanta yang memenuhi adalah $A = 8$, $B = -6$, dan $4C = B^2$ (opsi B).',
    },
  },
  {
    id: 20,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Menentukan persamaan lingkaran dengan pusat tertentu sesuai kondisi soal.',
    stimulusText:
      'Sebuah menara pemancar sinyal diletakkan pada koordinat $P(2, -3)$ dalam peta kawasan sekolah. Jangkauan sinyal maksimum menara tersebut berbentuk lingkaran dan tepat menyentuh garis batas pagar sekolah yang memiliki persamaan $3x - 4y + 7 = 0$.',
    prompt:
      'Persamaan lingkaran daerah jangkauan sinyal menara pemancar tersebut adalah $\\dots$',
    options: [
      { letter: 'A', text: '$x^2 + y^2 - 4x + 6y - 12 = 0$' },
      { letter: 'B', text: '$x^2 + y^2 + 4x - 6y - 12 = 0$' },
      { letter: 'C', text: '$x^2 + y^2 - 4x + 6y + 8 = 0$' },
      { letter: 'D', text: '$x^2 + y^2 - 4x + 6y - 25 = 0$' },
      { letter: 'E', text: '$x^2 + y^2 - 4x - 6y - 12 = 0$' },
    ],
    correctOption: 'A',
    discussion: {
      kunciJawaban: 'A. $x^2 + y^2 - 4x + 6y - 12 = 0$',
      teoriSingkat:
        'Jika suatu lingkaran berpusat di $P(x_0, y_0)$ menyinggung garis lurus $ax + by + c = 0$, maka jari-jari lingkaran tersebut sama dengan jarak tegak lurus titik pusat $P$ ke garis singgung.',
      highlightsRumus: [
        'Jarak titik $(x_0, y_0)$ ke garis $ax + by + c = 0$: $r = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$',
        'Bentuk baku lingkaran: $(x - x_0)^2 + (y - y_0)^2 = r^2$',
      ],
      analisisSoal:
        'Diketahui pusat $P(2, -3)$ dan garis singgung $3x - 4y + 7 = 0$. Jari-jari $r$ belum diketahui langsung dan harus dihitung dengan rumus jarak titik ke garis.',
      penyelesaianSistematis: [
        '1. Hitung jari-jari $r$ sebagai jarak $P(2, -3)$ ke garis $3x - 4y + 7 = 0$:',
        '$$r = \\frac{|3(2) - 4(-3) + 7|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 12 + 7|}{\\sqrt{9 + 16}} = \\frac{25}{5} = 5$$',
        '2. Tulis bentuk baku persamaan lingkaran dengan pusat $(2, -3)$ dan $r = 5$:',
        '$$(x - 2)^2 + (y + 3)^2 = 5^2$$',
        '3. Uraikan menjadi bentuk umum persamaan lingkaran:',
        '$$(x^2 - 4x + 4) + (y^2 + 6y + 9) = 25 \\implies x^2 + y^2 - 4x + 6y + 13 - 25 = 0$$',
        '4. Diperoleh $x^2 + y^2 - 4x + 6y - 12 = 0$.',
      ],
      kesimpulan:
        'Persamaan lingkaran daerah jangkauan sinyal menara adalah $x^2 + y^2 - 4x + 6y - 12 = 0$ (opsi A).',
    },
  },
  {
    id: 21,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Menentukan persamaan lingkaran berdasarkan gambar yang tersedia dengan pusat dan jari-jari tertentu.',
    stimulusText:
      'Perhatikan gambar lingkaran pada bidang koordinat Kartesius berikut. Lingkaran berpusat di titik $P(-3, 2)$ dan melalui titik $Q(1, 5)$ pada kelilingnya.',
    visualKind: 'q21_circle_center_point',
    visualCaption: 'Lingkaran berpusat di $P(-3, 2)$ melalui titik $Q(1, 5)$.',
    prompt:
      'Berdasarkan koordinat pada gambar tersebut, persamaan lingkaran yang tepat adalah $\\dots$',
    options: [
      { letter: 'A', text: '$(x - 3)^2 + (y + 2)^2 = 25$' },
      { letter: 'B', text: '$(x + 3)^2 + (y - 2)^2 = 5$' },
      { letter: 'C', text: '$x^2 + y^2 + 6x - 4y - 12 = 0$' },
      { letter: 'D', text: '$x^2 + y^2 - 6x + 4y - 12 = 0$' },
      { letter: 'E', text: '$x^2 + y^2 + 6x - 4y + 12 = 0$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $x^2 + y^2 + 6x - 4y - 12 = 0$',
      teoriSingkat:
        'Lingkaran yang berpusat di $P(a, b)$ dan melalui suatu titik $Q(x_1, y_1)$ memiliki jari-jari sebesar jarak Euclidean antara $P$ dan $Q$, yaitu $r^2 = (x_1 - a)^2 + (y_1 - b)^2$. Setelah bentuk baku $(x - a)^2 + (y - b)^2 = r^2$ diperoleh, bentuk umum didapat dengan menjabarkan kedua kuadrat.',
      highlightsRumus: [
        '$r^2 = (x_1 - a)^2 + (y_1 - b)^2$',
        'Bentuk baku: $(x - a)^2 + (y - b)^2 = r^2$',
      ],
      analisisSoal:
        'Dari gambar terbaca pusat $P(-3, 2)$ dan titik keliling $Q(1, 5)$. Perlu ketelitian agar tidak menukar tanda pada $(x - (-3))^2 = (x + 3)^2$ serta mengkuadratkan $r = 5$ menjadi $r^2 = 25$ (bukan $5$).',
      penyelesaianSistematis: [
        '1. Hitung kuadrat jari-jari $r^2$ dari jarak $P(-3, 2)$ ke $Q(1, 5)$:',
        '$$r^2 = (1 - (-3))^2 + (5 - 2)^2 = 4^2 + 3^2 = 16 + 9 = 25 \\implies r = 5$$',
        '2. Substitusikan ke bentuk baku persamaan lingkaran:',
        '$$(x - (-3))^2 + (y - 2)^2 = 25 \\iff (x + 3)^2 + (y - 2)^2 = 25$$',
        '3. Jabarkan ke bentuk umum:',
        '$$x^2 + 6x + 9 + y^2 - 4y + 4 = 25 \\iff x^2 + y^2 + 6x - 4y + 13 - 25 = 0$$',
        '4. Hasil akhir: $x^2 + y^2 + 6x - 4y - 12 = 0$.',
      ],
      kesimpulan:
        'Persamaan lingkaran sesuai gambar adalah $x^2 + y^2 + 6x - 4y - 12 = 0$ (opsi C).',
    },
  },
  {
    id: 22,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Menentukan koordinat titik pusat dari persamaan lingkaran, terutama dari bentuk umum persamaan lingkaran.',
    prompt:
      'Diketahui persamaan lingkaran $2x^2 + 2y^2 - 12x + 20y + k = 0$ mempunyai jari-jari $r = 5$. Koordinat titik pusat lingkaran dan nilai $k$ berturut-turut adalah $\\dots$',
    options: [
      { letter: 'A', text: '$(6, -10)$ dan $k = 18$' },
      { letter: 'B', text: '$(3, -5)$ dan $k = 9$' },
      { letter: 'C', text: '$(-3, 5)$ dan $k = 18$' },
      { letter: 'D', text: '$(3, -5)$ dan $k = 18$' },
      { letter: 'E', text: '$(3, -5)$ dan $k = -18$' },
    ],
    correctOption: 'D',
    discussion: {
      kunciJawaban: 'D. $(3, -5)$ dan $k = 18$',
      teoriSingkat:
        'Sebelum menentukan titik pusat dan jari-jari dari bentuk umum persamaan lingkaran, koefisien $x^2$ dan $y^2$ WAJIB dibuat bernilai $1$ dengan membagi seluruh persamaan oleh koefisien tersebut. Kemudian proses melengkapkan kuadrat sempurna mengubahnya ke bentuk baku $(x - a)^2 + (y - b)^2 = r^2$.',
      highlightsRumus: [
        'Bentuk umum standar: $x^2 + y^2 + Ax + By + C = 0$ (koefisien $x^2$ dan $y^2$ harus $1$)',
        'Melengkapkan kuadrat: $x^2 + Ax = \\left(x + \\frac{A}{2}\\right)^2 - \\left(\\frac{A}{2}\\right)^2$',
      ],
      analisisSoal:
        'Persamaan awal memiliki koefisien $2$ di depan $x^2$ dan $y^2$. Jika lupa membagi $2$ terlebih dahulu, pusat akan keliru terbaca sebagai $(6, -10)$.',
      penyelesaianSistematis: [
        '1. Bagi seluruh suku pada $2x^2 + 2y^2 - 12x + 20y + k = 0$ dengan $2$:',
        '$$x^2 + y^2 - 6x + 10y + \\frac{k}{2} = 0$$',
        '2. Lakukan proses melengkapkan kuadrat sempurna:',
        '$$(x^2 - 6x + 9) + (y^2 + 10y + 25) = -\\frac{k}{2} + 9 + 25$$',
        '$$(x - 3)^2 + (y + 5)^2 = 34 - \\frac{k}{2}$$',
        '3. Dari bentuk baku tersebut, terbaca titik pusat lingkaran adalah $(3, -5)$.',
        '4. Diketahui $r = 5 \\implies r^2 = 25$, sehingga $34 - \\frac{k}{2} = 25 \\implies \\frac{k}{2} = 9 \\implies k = 18$.',
      ],
      kesimpulan:
        'Koordinat titik pusat lingkaran adalah $(3, -5)$ dan nilai $k = 18$ (opsi D).',
    },
  },
  {
    id: 23,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Menentukan nilai parameter yang memenuhi persamaan lingkaran berdasarkan kondisi yang diberikan.',
    prompt:
      'Lingkaran $L \\equiv x^2 + y^2 - 8x + 4y + p = 0$ menyinggung garis $3x + 4y - 19 = 0$. Nilai parameter $p$ yang memenuhi adalah $\\dots$',
    options: [
      { letter: 'A', text: '$4$' },
      { letter: 'B', text: '$9$' },
      { letter: 'C', text: '$11$' },
      { letter: 'D', text: '$14$' },
      { letter: 'E', text: '$17$' },
    ],
    correctOption: 'C',
    discussion: {
      kunciJawaban: 'C. $11$',
      teoriSingkat:
        'Syarat garis menyinggung lingkaran adalah jarak dari titik pusat lingkaran ke garis singgung sama dengan panjang jari-jari lingkaran ($d = r$), yang dalam bentuk persamaan kuadrat berarti $d^2 = r^2$.',
      highlightsRumus: [
        'Pusat $P\\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$ dan $r^2 = \\left(-\\frac{A}{2}\\right)^2 + \\left(-\\frac{B}{2}\\right)^2 - C$',
        '$d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}} = r$',
      ],
      analisisSoal:
        'Dari $x^2 + y^2 - 8x + 4y + p = 0$ diperoleh pusat dan ekspresi $r^2$ dalam $p$. Hitung jarak $d$ pusat ke garis $3x + 4y - 19 = 0$, lalu samakan $r^2 = d^2$.',
      penyelesaianSistematis: [
        '1. Lengkapi kuadrat atau gunakan rumus pusat untuk $x^2 + y^2 - 8x + 4y + p = 0$:',
        '$$(x - 4)^2 + (y + 2)^2 = 16 + 4 - p = 20 - p$$',
        'Diperoleh pusat $P(4, -2)$ dan $r^2 = 20 - p$.',
        '2. Hitung jarak $d$ dari $P(4, -2)$ ke garis $3x + 4y - 19 = 0$:',
        '$$d = \\frac{|3(4) + 4(-2) - 19|}{\\sqrt{3^2 + 4^2}} = \\frac{|12 - 8 - 19|}{5} = \\frac{|-15|}{5} = 3$$',
        '3. Syarat menyinggung: $r = d = 3 \\implies r^2 = 9$.',
        '4. Selesaikan untuk $p$: $20 - p = 9 \\implies p = 11$.',
      ],
      kesimpulan:
        'Nilai parameter $p$ agar lingkaran menyinggung garis tersebut adalah $11$ (opsi C).',
    },
  },
  {
    id: 24,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Menentukan kedudukan titik terhadap lingkaran, yaitu di dalam, di luar, atau tepat pada lingkaran, jika diketahui pusat dan jari-jari.',
    stimulusText:
      'Sebuah stasiun radar maritim berpusat di koordinat $P(-2, 5)$ dengan radius jangkauan deteksi berbentuk lingkaran sejauh $r = 6$ mil laut. Pada suatu saat, sebuah kapal nelayan terdeteksi berada pada koordinat $K(2, 1)$.',
    prompt:
      'Bagaimanakah kedudukan kapal nelayan $K(2, 1)$ terhadap batas lingkaran jangkauan radar tersebut?',
    options: [
      { letter: 'A', text: 'Tepat pada lingkaran karena $PK = 6$ mil laut.' },
      {
        letter: 'B',
        text: 'Di dalam lingkaran karena jarak $PK = 4\\sqrt{2} < 6$ mil laut.',
      },
      {
        letter: 'C',
        text: 'Di luar lingkaran karena jarak $PK = 4\\sqrt{2} > 6$ mil laut.',
      },
      {
        letter: 'D',
        text: 'Di dalam lingkaran karena jarak $PK = 2\\sqrt{6} < 6$ mil laut.',
      },
      {
        letter: 'E',
        text: 'Di luar lingkaran karena jarak $PK = \\sqrt{40} > 6$ mil laut.',
      },
    ],
    correctOption: 'B',
    discussion: {
      kunciJawaban: 'B. Di dalam lingkaran karena jarak $PK = 4\\sqrt{2} < 6$ mil laut.',
      teoriSingkat:
        'Kedudukan sebuah titik $K(x_1, y_1)$ terhadap lingkaran berpusat di $P(a, b)$ dengan jari-jari $r$ ditentukan dengan membandingkan jarak $PK$ terhadap $r$ (atau kuasa titik $(x_1 - a)^2 + (y_1 - b)^2$ terhadap $r^2$): jika $PK < r$ maka di dalam lingkaran; jika $PK = r$ maka tepat pada lingkaran; jika $PK > r$ maka di luar lingkaran.',
      highlightsRumus: [
        '$PK = \\sqrt{(x_1 - a)^2 + (y_1 - b)^2}$',
        '$PK < r \\implies$ di dalam; $PK = r \\implies$ pada; $PK > r \\implies$ di luar',
      ],
      analisisSoal:
        'Substitusikan koordinat pusat $P(-2, 5)$ dan titik $K(2, 1)$ ke rumus jarak dua titik, lalu bandingkan hasilnya dengan $r = 6$.',
      penyelesaianSistematis: [
        '1. Diketahui pusat $P(-2, 5)$, jari-jari $r = 6$ ($r^2 = 36$), dan titik uji $K(2, 1)$.',
        '2. Substitusikan ke bentuk baku $(x + 2)^2 + (y - 5)^2$:',
        '$$PK^2 = (2 - (-2))^2 + (1 - 5)^2 = 4^2 + (-4)^2 = 16 + 16 = 32$$',
        '3. Hitung jarak $PK = \\sqrt{32} = \\sqrt{16 \\cdot 2} = 4\\sqrt{2} \\approx 5{,}66$ mil laut.',
        '4. Bandingkan jarak terhadap jari-jari: karena $PK^2 = 32 < r^2 = 36$, maka $PK = 4\\sqrt{2} < 6$.',
      ],
      kesimpulan:
        'Titik $K(2, 1)$ berada di dalam lingkaran jangkauan radar karena jaraknya ke pusat $4\\sqrt{2}$ mil laut lebih kecil daripada jari-jari $6$ mil laut (opsi B).',
    },
  },
  {
    id: 25,
    type: 'pg',
    topicCode: 'D',
    topicName: 'Persamaan dan Kedudukan pada Lingkaran',
    indicator:
      'Mengevaluasi pernyataan tentang kedudukan beberapa titik terhadap lingkaran (titik A, B, dan C), dengan menentukan apakah setiap pernyataan benar berdasarkan posisi titik.',
    stimulusText:
      'Diketahui lingkaran $L \\equiv (x - 1)^2 + (y + 2)^2 = 25$ dan tiga titik uji yaitu $A(4, 2)$, $B(-2, 1)$, serta $C(5, -6)$.\nDiberikan tiga pernyataan evaluasi berikut:\n(1) Titik $A(4, 2)$ terletak tepat pada lingkaran $L$.\n(2) Titik $B(-2, 1)$ terletak di luar lingkaran $L$.\n(3) Titik $C(5, -6)$ terletak di luar lingkaran $L$, dengan jarak terdekat titik $C$ ke lingkaran adalah $4\\sqrt{2} - 5$.',
    prompt:
      'Manakah evaluasi kebenaran pernyataan (1), (2), dan (3) yang paling tepat?',
    options: [
      { letter: 'A', text: 'Pernyataan (1) Benar, (2) Benar, (3) Salah' },
      { letter: 'B', text: 'Pernyataan (1) Benar, (2) Salah, (3) Benar' },
      { letter: 'C', text: 'Pernyataan (1) Salah, (2) Benar, (3) Benar' },
      { letter: 'D', text: 'Pernyataan (1) Benar, (2) Salah, (3) Salah' },
      { letter: 'E', text: 'Pernyataan (1), (2), dan (3) semuanya Benar' },
    ],
    correctOption: 'B',
    discussion: {
      kunciJawaban: 'B. Pernyataan (1) Benar, (2) Salah, (3) Benar',
      teoriSingkat:
        'Untuk lingkaran $(x - a)^2 + (y - b)^2 = r^2$ berpusat di $P(a, b)$ dan berjari-jari $r$, substitusi koordinat titik $(x_i, y_i)$ ke ruas kiri menghasilkan kuadrat jarak $d_i^2$. Jika titik berada di luar lingkaran ($d > r$), maka jarak terdekat titik tersebut ke keliling lingkaran sepanjang garis hubung ke pusat adalah $d - r$.',
      highlightsRumus: [
        'Kuasa terhadap bentuk baku: $K(x, y) = (x - a)^2 + (y - b)^2 - r^2$',
        'Jarak terdekat titik di luar lingkaran ke lingkaran $= d - r$',
      ],
      analisisSoal:
        'Dari bentuk baku $(x - 1)^2 + (y + 2)^2 = 25$, diperoleh pusat $P(1, -2)$ dan jari-jari $r = 5$ ($r^2 = 25$). Masing-masing titik $A, B, C$ diuji dengan substitusi langsung.',
      penyelesaianSistematis: [
        '1. Uji titik $A(4, 2)$: $PA^2 = (4 - 1)^2 + (2 + 2)^2 = 3^2 + 4^2 = 9 + 16 = 25 = r^2$. Karena $PA = 5 = r$, titik $A$ terletak tepat pada lingkaran $L$. Pernyataan (1) BENAR.',
        '2. Uji titik $B(-2, 1)$: $PB^2 = (-2 - 1)^2 + (1 + 2)^2 = (-3)^2 + 3^2 = 9 + 9 = 18 < 25$. Karena $PB = \\sqrt{18} = 3\\sqrt{2} < 5$, titik $B$ berada di dalam lingkaran $L$, bukan di luar. Pernyataan (2) SALAH.',
        '3. Uji titik $C(5, -6)$: $PC^2 = (5 - 1)^2 + (-6 + 2)^2 = 4^2 + (-4)^2 = 16 + 16 = 32 > 25$. Maka $PC = \\sqrt{32} = 4\\sqrt{2} > 5$, sehingga titik $C$ di luar lingkaran $L$ dan jarak terdekatnya ke keliling lingkaran adalah $PC - r = 4\\sqrt{2} - 5$. Pernyataan (3) BENAR.',
      ],
      kesimpulan:
        'Evaluasi yang benar adalah (1) Benar, (2) Salah, dan (3) Benar (opsi B).',
    },
  },
];

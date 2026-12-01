import type { AssessmentQuestion, TopicGroupCode } from '../types/assessment';
import { QUESTIONS_GROUP_A } from './questionsGroupA';
import { QUESTIONS_GROUP_B } from './questionsGroupB';
import { QUESTIONS_GROUP_C } from './questionsGroupC';
import { QUESTIONS_GROUP_D } from './questionsGroupD';
import { QUESTIONS_GROUP_E } from './questionsGroupE';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  ...QUESTIONS_GROUP_A,
  ...QUESTIONS_GROUP_B,
  ...QUESTIONS_GROUP_C,
  ...QUESTIONS_GROUP_D,
  ...QUESTIONS_GROUP_E,
];

export interface TopicSummaryCard {
  code: TopicGroupCode;
  title: string;
  rangeLabel: string;
  description: string;
}

export const TOPIC_SUMMARIES: TopicSummaryCard[] = [
  {
    code: 'A',
    title: 'Limit Fungsi Aljabar',
    rangeLabel: 'Nomor 1–8 · Pilihan Ganda',
    description:
      'Substitusi langsung, operasi hitung aljabar, perkalian akar sekawan pembilang dan penyebut, pemfaktoran polinomial, pemilihan strategi, serta limit trigonometri berbasis identitas.',
  },
  {
    code: 'B',
    title: 'Limit Fungsi Trigonometri',
    rangeLabel: 'Nomor 9–14 · Pilihan Ganda',
    description:
      'Rumus dasar limit sinus dan tangen saat x mendekati nol, identitas selisih sinus dan selisih cosinus, bentuk pengurangan sudut, serta gabungan fungsi aljabar dan trigonometri.',
  },
  {
    code: 'C',
    title: 'Limit Fungsi Aljabar Menuju Tak Hingga',
    rangeLabel: 'Nomor 15–18 · Pilihan Ganda',
    description:
      'Analisis perbandingan derajat pembilang dan penyebut, selisih bentuk akar menuju tak hingga, pemodelan kontekstual, serta sifat nilai mutlak saat menuju negatif tak hingga.',
  },
  {
    code: 'D',
    title: 'Persamaan dan Kedudukan pada Lingkaran',
    rangeLabel: 'Nomor 19–25 · Pilihan Ganda',
    description:
      'Hubungan konstanta bentuk umum, persamaan dari syarat garis singgung dan grafik Kartesius, pelengkapan kuadrat sempurna, parameter lingkaran, dan evaluasi kedudukan titik.',
  },
  {
    code: 'E',
    title: 'Analisis dan Penerapan',
    rangeLabel: 'Nomor 26–30 · Esai Sistematis',
    description:
      'Pemecahan masalah kontekstual bentuk tak tentu, manipulasi identitas Pythagoras trigonometri, limit akar menuju tak hingga, serta analisis persamaan dan kedudukan titik pada lingkaran.',
  },
];

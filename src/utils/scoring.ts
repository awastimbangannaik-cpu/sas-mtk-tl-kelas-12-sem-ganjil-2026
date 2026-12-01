import type {
  AssessmentQuestion,
  EssayGradeRecord,
  EssayQuestion,
  OptionLetter,
  PGQuestion,
  ScoreSummary,
  TopicCompetency,
  TopicGroupCode,
} from '../types/assessment';

const TOPIC_META: Record<TopicGroupCode, { name: string; recommendation: string }> = {
  A: {
    name: 'Limit Fungsi Aljabar',
    recommendation:
      'Latih kembali penentuan bentuk tak tentu 0/0, pemfaktoran polinomial berderajat dua dan tiga, serta rasionalisasi bentuk akar sekawan pada pembilang maupun penyebut.',
  },
  B: {
    name: 'Limit Fungsi Trigonometri',
    recommendation:
      'Perdalam penggunaan rumus limit dasar sinus dan tangen saat x mendekati nol, rumus selisih sinus/cosinus, serta pengubahan bentuk 1 - cos ax menjadi 2 sin²(ax/2).',
  },
  C: {
    name: 'Limit Fungsi Aljabar Menuju Tak Hingga',
    recommendation:
      'Fokus pada perbandingan derajat pembilang dan penyebut, pembagian pangkat tertinggi, serta sifat nilai mutlak √(x²) = -x saat variabel menuju negatif tak hingga.',
  },
  D: {
    name: 'Persamaan dan Kedudukan pada Lingkaran',
    recommendation:
      'Ulangi hubungan bentuk baku dan bentuk umum persamaan lingkaran, jarak titik pusat ke garis singgung, serta uji kuasa titik terhadap kuadrat jari-jari.',
  },
  E: {
    name: 'Soal Analisis dan Penerapan (Esai)',
    recommendation:
      'Biasakan menuliskan tahapan lengkap: identifikasi kondisi awal, strategi/identitas yang dipilih, transformasi aljabar runtut, dan interpretasi hasil akhir.',
  },
};

export function getProgressStats(
  questions: AssessmentQuestion[],
  pgAnswers: Record<number, OptionLetter>,
  essayAnswers: Record<number, string>,
) {
  let answeredCount = 0;
  for (const q of questions) {
    if (q.type === 'pg') {
      if (pgAnswers[q.id]) answeredCount += 1;
    } else {
      if ((essayAnswers[q.id] ?? '').trim().length > 0) answeredCount += 1;
    }
  }
  const totalCount = questions.length;
  const unansweredCount = totalCount - answeredCount;
  const percentage = totalCount === 0 ? 0 : Math.round((answeredCount / totalCount) * 100);
  return { answeredCount, unansweredCount, totalCount, percentage };
}

export function getEssayEarnedPoints(
  question: EssayQuestion,
  grade?: EssayGradeRecord,
): number {
  if (!grade || grade.status !== 'sudah_dinilai') return 0;
  let sum = 0;
  for (const criterion of question.rubric) {
    const raw = grade.criteriaScores[criterion.id] ?? 0;
    const clamped = Math.max(0, Math.min(criterion.maxPoints, raw));
    sum += clamped;
  }
  return Math.min(question.maxPoints, sum);
}

export function calculateScoreSummary(
  questions: AssessmentQuestion[],
  pgAnswers: Record<number, OptionLetter>,
  essayAnswers: Record<number, string>,
  essayGrades: Record<number, EssayGradeRecord>,
): ScoreSummary {
  const pgQuestions = questions.filter((q): q is PGQuestion => q.type === 'pg');
  const essayQuestions = questions.filter((q): q is EssayQuestion => q.type === 'essay');

  let correctPG = 0;
  let wrongPG = 0;
  let unansweredPG = 0;

  for (const q of pgQuestions) {
    const chosen = pgAnswers[q.id];
    if (!chosen) {
      unansweredPG += 1;
    } else if (chosen === q.correctOption) {
      correctPG += 1;
    } else {
      wrongPG += 1;
    }
  }

  const pgPoints = correctPG * 4; // 25 * 4 = 100 max

  let essayAnsweredCount = 0;
  let essayGradedCount = 0;
  let essayPoints = 0;

  for (const q of essayQuestions) {
    const hasText = (essayAnswers[q.id] ?? '').trim().length > 0;
    if (hasText) essayAnsweredCount += 1;
    const grade = essayGrades[q.id];
    if (grade?.status === 'sudah_dinilai') {
      essayGradedCount += 1;
      essayPoints += getEssayEarnedPoints(q, grade);
    }
  }

  let essayStatusLabel: ScoreSummary['essayStatusLabel'] = 'Belum dinilai';
  if (essayQuestions.length > 0 && essayGradedCount === essayQuestions.length) {
    essayStatusLabel = 'Sudah dinilai';
  } else if (essayAnsweredCount > 0 || essayGradedCount > 0) {
    essayStatusLabel = 'Perlu diperiksa';
  }

  const totalPoints = pgPoints + essayPoints; // out of 200
  const finalScore = Number(((totalPoints / 200) * 100).toFixed(1));
  const percentage = finalScore;

  const groupOrder: TopicGroupCode[] = ['A', 'B', 'C', 'D', 'E'];
  const competencies: TopicCompetency[] = groupOrder.map((code) => {
    const groupQuestions = questions.filter((q) => q.topicCode === code);
    let earnedPoints = 0;
    let maxPoints = 0;
    let correctPGCount = 0;
    let totalPGCount = 0;
    let gradedEssayCount = 0;
    let totalEssayCount = 0;

    for (const q of groupQuestions) {
      if (q.type === 'pg') {
        totalPGCount += 1;
        maxPoints += 4;
        if (pgAnswers[q.id] === q.correctOption) {
          correctPGCount += 1;
          earnedPoints += 4;
        }
      } else {
        totalEssayCount += 1;
        maxPoints += q.maxPoints;
        const g = essayGrades[q.id];
        if (g?.status === 'sudah_dinilai') {
          gradedEssayCount += 1;
          earnedPoints += getEssayEarnedPoints(q, g);
        }
      }
    }

    const compPct = maxPoints === 0 ? 0 : Math.round((earnedPoints / maxPoints) * 100);
    const hasUngradedEssay = totalEssayCount > 0 && gradedEssayCount < totalEssayCount;
    const needsReview = hasUngradedEssay ? compPct < 75 : compPct < 75;

    return {
      code,
      name: TOPIC_META[code].name,
      questionIds: groupQuestions.map((q) => q.id),
      earnedPoints,
      maxPoints,
      percentage: compPct,
      correctPGCount,
      totalPGCount,
      gradedEssayCount,
      totalEssayCount,
      recommendation: TOPIC_META[code].recommendation,
      needsReview,
    };
  });

  const studyRecommendations = competencies
    .filter((c) => c.needsReview)
    .map((c) => `${c.code}. ${c.name}: ${c.recommendation}`);

  if (studyRecommendations.length === 0) {
    studyRecommendations.push(
      'Penguasaan seluruh kompetensi sudah sangat baik (≥ 75%). Pertahankan ketelitian aljabar dan eksplorasi soal-soal pengayaan Olimpiade/UTBK.',
    );
  }

  return {
    correctPG,
    wrongPG,
    unansweredPG,
    pgPoints,
    essayAnsweredCount,
    essayGradedCount,
    essayStatusLabel,
    essayPoints,
    totalPoints,
    finalScore,
    percentage,
    competencies,
    studyRecommendations,
  };
}

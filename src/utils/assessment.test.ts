import test from 'node:test';
import assert from 'node:assert/strict';
import { ASSESSMENT_QUESTIONS } from '../data/questions';
import {
  calculateScoreSummary,
  getEssayEarnedPoints,
  getProgressStats,
} from './scoring';
import { mathToIndonesianSpeech } from './ttsFormatter';
import type { EssayGradeRecord, OptionLetter } from '../types/assessment';

test('exact 30 questions in order 1..30 matching blueprint structure', () => {
  assert.equal(ASSESSMENT_QUESTIONS.length, 30);
  ASSESSMENT_QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    if (q.id <= 25) {
      assert.equal(q.type, 'pg', `Question ${q.id} must be PG`);
      assert.equal(q.options.length, 5, `Question ${q.id} must have 5 options`);
      const letters = q.options.map((o) => o.letter);
      assert.deepEqual(letters, ['A', 'B', 'C', 'D', 'E']);
      assert.ok(
        letters.includes(q.correctOption),
        `Question ${q.id} correctOption must be valid`,
      );
    } else {
      assert.equal(q.type, 'essay', `Question ${q.id} must be essay`);
      assert.equal(q.maxPoints, 20);
      const rubricTotal = q.rubric.reduce((acc, r) => acc + r.maxPoints, 0);
      assert.equal(rubricTotal, 20, `Question ${q.id} rubric must sum to 20`);
    }

    // Topic groups match blueprint ranges
    if (q.id >= 1 && q.id <= 8) assert.equal(q.topicCode, 'A');
    if (q.id >= 9 && q.id <= 14) assert.equal(q.topicCode, 'B');
    if (q.id >= 15 && q.id <= 18) assert.equal(q.topicCode, 'C');
    if (q.id >= 19 && q.id <= 25) assert.equal(q.topicCode, 'D');
    if (q.id >= 26 && q.id <= 30) assert.equal(q.topicCode, 'E');

    // Full 6-part discussion required
    assert.ok(q.discussion.kunciJawaban.trim().length > 0);
    assert.ok(q.discussion.teoriSingkat.trim().length > 20);
    assert.ok(q.discussion.highlightsRumus.length >= 1);
    assert.ok(q.discussion.analisisSoal.trim().length > 20);
    assert.ok(q.discussion.penyelesaianSistematis.length >= 3);
    assert.ok(q.discussion.kesimpulan.trim().length > 15);
  });
});

test('numerical verification of mathematical limits and circles across key questions', () => {
  // Q1: (sqrt(x^2 + 9) + 2x - 1) / (x^2 - x + 2) at x = 4 -> 6/7
  const q1 = (x: number) => (Math.sqrt(x * x + 9) + 2 * x - 1) / (x * x - x + 2);
  assert.ok(Math.abs(q1(4) - 6 / 7) < 1e-12);

  // Q3: (sqrt(3x + 3) - sqrt(x + 7)) / (x^2 - 4) as x -> 2 -> 1/12
  const q3 = (x: number) => (Math.sqrt(3 * x + 3) - Math.sqrt(x + 7)) / (x * x - 4);
  assert.ok(Math.abs(q3(2 + 1e-6) - 1 / 12) < 1e-5);

  // Q5: (x^2 - 2x - 8) / (sqrt(2x + 1) - 3) as x -> 4 -> 18
  const q5 = (x: number) => (x * x - 2 * x - 8) / (Math.sqrt(2 * x + 1) - 3);
  assert.ok(Math.abs(q5(4 + 1e-6) - 18) < 1e-4);

  // Q6: (3x^2 - 5x - 2) / (x^3 - 2x^2 - x + 2) as x -> 2 -> 7/3
  const q6 = (x: number) => (3 * x * x - 5 * x - 2) / (x ** 3 - 2 * x ** 2 - x + 2);
  assert.ok(Math.abs(q6(2 + 1e-6) - 7 / 3) < 1e-4);

  // Q8: cos(2x) / (cos(x) - sin(x)) as x -> pi/4 -> sqrt(2)
  const q8 = (x: number) => Math.cos(2 * x) / (Math.cos(x) - Math.sin(x));
  assert.ok(Math.abs(q8(Math.PI / 4 + 1e-6) - Math.SQRT2) < 1e-5);

  // Q9: (sin(6x) * tan(2x)) / (3x^2 + 2x * sin(3x)) as x -> 0 -> 4/3
  const q9 = (x: number) =>
    (Math.sin(6 * x) * Math.tan(2 * x)) / (3 * x * x + 2 * x * Math.sin(3 * x));
  assert.ok(Math.abs(q9(1e-5) - 4 / 3) < 1e-5);

  // Q10: (sin(8x) - sin(2x)) / (tan(3x) * cos(5x)) as x -> 0 -> 2
  const q10 = (x: number) =>
    (Math.sin(8 * x) - Math.sin(2 * x)) / (Math.tan(3 * x) * Math.cos(5 * x));
  assert.ok(Math.abs(q10(1e-5) - 2) < 1e-5);

  // Q11: (tan(4x) - sin(4x)) / x^3 as x -> 0 -> 32
  const q11 = (x: number) => (Math.tan(4 * x) - Math.sin(4 * x)) / x ** 3;
  assert.ok(Math.abs(q11(1e-3) - 32) < 1e-2);

  // Q12: (cos(5x) - cos(x)) / (x * tan(2x)) as x -> 0 -> -6
  const q12 = (x: number) => (Math.cos(5 * x) - Math.cos(x)) / (x * Math.tan(2 * x));
  assert.ok(Math.abs(q12(1e-4) - -6) < 1e-4);

  // Q14: (x^2 + 2x*sin(3x)) / (1 - cos(4x) - 3x*tan(x)) as x -> 0 -> 7/5
  const q14 = (x: number) =>
    (x * x + 2 * x * Math.sin(3 * x)) / (1 - Math.cos(4 * x) - 3 * x * Math.tan(x));
  assert.ok(Math.abs(q14(1e-4) - 7 / 5) < 1e-4);

  // Q16: sqrt(9x^2 + 12x - 2) - sqrt(9x^2 - 6x + 5) as x -> inf -> 3
  const q16 = (x: number) =>
    Math.sqrt(9 * x * x + 12 * x - 2) - Math.sqrt(9 * x * x - 6 * x + 5);
  assert.ok(Math.abs(q16(1e6) - 3) < 1e-4);

  // Q18: sqrt(4x^2 - 8x + 7) + 2x - 3 as x -> -inf -> -1
  const q18 = (x: number) => Math.sqrt(4 * x * x - 8 * x + 7) + 2 * x - 3;
  assert.ok(Math.abs(q18(-1e6) - -1) < 1e-4);

  // Q26: (2x^3 - 4x^2 - 16x) / (x^2 - 16) as x -> 4 -> 6
  const q26 = (x: number) => (2 * x ** 3 - 4 * x ** 2 - 16 * x) / (x * x - 16);
  assert.ok(Math.abs(q26(4 + 1e-6) - 6) < 1e-4);

  // Q27: (2cos^2(x) + 3sin(x) - 3) / (3 - 4cos^2(x)) as x -> pi/6 -> 1/4
  const q27 = (x: number) =>
    (2 * Math.cos(x) ** 2 + 3 * Math.sin(x) - 3) / (3 - 4 * Math.cos(x) ** 2);
  assert.ok(Math.abs(q27(Math.PI / 6 + 1e-6) - 0.25) < 1e-4);

  // Q28: (sqrt(9x^2+6x-1) - sqrt(4x^2-4x+5)) / (sqrt(x^2+3x+2) + 2x) as x -> inf -> 1/3
  const q28 = (x: number) =>
    (Math.sqrt(9 * x * x + 6 * x - 1) - Math.sqrt(4 * x * x - 4 * x + 5)) /
    (Math.sqrt(x * x + 3 * x + 2) + 2 * x);
  assert.ok(Math.abs(q28(1e6) - 1 / 3) < 1e-5);
});

test('scoring calculations follow (totalPoints / 200) * 100 rule', () => {
  const allCorrectPG: Record<number, OptionLetter> = {};
  for (const q of ASSESSMENT_QUESTIONS) {
    if (q.type === 'pg') {
      allCorrectPG[q.id] = q.correctOption;
    }
  }

  // Case 1: All PG correct, no essays graded yet
  const s1 = calculateScoreSummary(ASSESSMENT_QUESTIONS, allCorrectPG, {}, {});
  assert.equal(s1.correctPG, 25);
  assert.equal(s1.pgPoints, 100);
  assert.equal(s1.essayPoints, 0);
  assert.equal(s1.essayStatusLabel, 'Belum dinilai');
  assert.equal(s1.finalScore, 50);

  // Case 2: Essays answered, not yet graded -> Perlu diperiksa
  const s2 = calculateScoreSummary(
    ASSESSMENT_QUESTIONS,
    allCorrectPG,
    { 26: 'Langkah 1...' },
    {},
  );
  assert.equal(s2.essayStatusLabel, 'Perlu diperiksa');

  // Case 3: All essays graded at 16/20 (80 points total)
  const fullGrades: Record<number, EssayGradeRecord> = {};
  for (const q of ASSESSMENT_QUESTIONS) {
    if (q.type === 'essay') {
      const criteriaScores: Record<string, number> = {};
      q.rubric.forEach((r, idx) => {
        criteriaScores[r.id] = idx < 4 ? 4 : 0; // 16 out of 20
      });
      fullGrades[q.id] = { status: 'sudah_dinilai', criteriaScores };
    }
  }
  const s3 = calculateScoreSummary(
    ASSESSMENT_QUESTIONS,
    allCorrectPG,
    { 26: 'a', 27: 'b', 28: 'c', 29: 'd', 30: 'e' },
    fullGrades,
  );
  assert.equal(s3.essayStatusLabel, 'Sudah dinilai');
  assert.equal(s3.essayPoints, 80);
  assert.equal(s3.totalPoints, 180);
  assert.equal(s3.finalScore, 90);

  const q26 = ASSESSMENT_QUESTIONS.find((q) => q.id === 26);
  assert.ok(q26 && q26.type === 'essay');
  assert.equal(getEssayEarnedPoints(q26, fullGrades[26]), 16);
});

test('progress stats count both PG and non-empty essay answers', () => {
  const stats = getProgressStats(
    ASSESSMENT_QUESTIONS,
    { 1: 'B', 2: 'D' },
    { 26: '   ', 27: 'Jawabannya 1/4' },
  );
  assert.equal(stats.answeredCount, 3);
  assert.equal(stats.unansweredCount, 27);
  assert.equal(stats.percentage, 10);
});

test('Indonesian math-to-speech formatter converts LaTeX into natural spoken Indonesian', () => {
  const spoken = mathToIndonesianSpeech(
    'Hitung $\\lim_{x \\to 0} \\frac{\\sin 6x}{x^2}$ dan $\\sqrt{x + 4} + \\pi$.',
  );
  assert.ok(spoken.includes('limit x mendekati nol'));
  assert.ok(spoken.includes('sinus 6x'));
  assert.ok(spoken.includes('x kuadrat'));
  assert.ok(spoken.includes('akar kuadrat dari'));
  assert.ok(spoken.includes('pi'));
  assert.ok(!spoken.includes('\\frac'));
  assert.ok(!spoken.includes('\\lim'));
});

import React, { useState } from 'react';
import {
  LayoutDashboard,
  RotateCcw,
  CheckCircle2,
  XCircle,
  MinusCircle,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { EssayGradeRecord, StudentSession } from '../types/assessment';
import { ASSESSMENT_QUESTIONS } from '../data/questions';
import { calculateScoreSummary, getEssayEarnedPoints } from '../utils/scoring';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';
import { DiscussionAccordion } from './DiscussionAccordion';
import { TopConfirmModal } from './TopConfirmModal';

interface ResultsViewProps {
  session: StudentSession;
  onUpdateEssayGrade: (questionId: number, grade: EssayGradeRecord) => void;
  onGoDashboard: () => void;
  onResetProgress: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  session,
  onUpdateEssayGrade,
  onGoDashboard,
  onResetProgress,
}) => {
  const [reviewQuestionId, setReviewQuestionId] = useState<number>(1);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const summary = calculateScoreSummary(
    ASSESSMENT_QUESTIONS,
    session.pgAnswers,
    session.essayAnswers,
    session.essayGrades,
  );

  const reviewedQuestion =
    ASSESSMENT_QUESTIONS.find((q) => q.id === reviewQuestionId) ??
    ASSESSMENT_QUESTIONS[0];

  const submittedDateFormatted = session.submittedAt
    ? new Date(session.submittedAt).toLocaleString('id-ID', {
        dateStyle: 'full',
        timeStyle: 'short',
      })
    : '-';

  const buildQuestionSpeech = () => {
    const parts = [`Soal nomor ${reviewedQuestion.id}. ${reviewedQuestion.topicName}.`];
    if (reviewedQuestion.stimulusText) parts.push(reviewedQuestion.stimulusText);
    parts.push(reviewedQuestion.prompt);
    return parts.join(' ');
  };

  const handleCriterionScoreChange = (
    questionId: number,
    criterionId: string,
    score: number,
  ) => {
    const current = session.essayGrades[questionId] ?? {
      status: 'sudah_dinilai',
      criteriaScores: {},
    };
    const next: EssayGradeRecord = {
      ...current,
      status: 'sudah_dinilai',
      criteriaScores: {
        ...current.criteriaScores,
        [criterionId]: score,
      },
    };
    onUpdateEssayGrade(questionId, next);
  };

  const handleMarkEssayReviewed = (questionId: number) => {
    const q = ASSESSMENT_QUESTIONS.find((item) => item.id === questionId);
    if (!q || q.type !== 'essay') return;
    const current = session.essayGrades[questionId] ?? {
      status: 'sudah_dinilai',
      criteriaScores: {},
    };
    const criteriaScores: Record<string, number> = { ...current.criteriaScores };
    for (const c of q.rubric) {
      if (typeof criteriaScores[c.id] !== 'number') {
        criteriaScores[c.id] = 0;
      }
    }
    onUpdateEssayGrade(questionId, {
      ...current,
      status: 'sudah_dinilai',
      criteriaScores,
    });
  };

  return (
    <div className="min-h-screen px-3 py-4 sm:px-6 sm:py-6">
      <TopConfirmModal
        open={confirmResetOpen}
        title="Konfirmasi Reset & Ulangi Latihan"
        description="Reset progres akan menghapus seluruh jawaban dan penilaian saat ini agar Anda dapat mengerjakan ulang dari awal."
        cancelLabel="BATAL"
        confirmLabel="YA, RESET PROGRES"
        confirmTone="danger"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          setConfirmResetOpen(false);
          onResetProgress();
        }}
      />

      <div className="mx-auto max-w-5xl space-y-5">
        {/* TOP-ONLY ACTION BAR */}
        <header className="rounded-2xl border border-teal-200 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-teal-700">
                Laporan Hasil Evaluasi · {session.studentName} · Kelas {session.studentClass}
              </div>
              <h1 className="mt-1 text-lg sm:text-2xl font-bold text-slate-900">
                Hasil Latihan Sumatif Akhir Semester
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Dikumpulkan pada: {submittedDateFormatted}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onGoDashboard}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" />
                <span>Dashboard</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-rose-700 hover:bg-rose-50 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>Reset & Ulangi</span>
              </button>
            </div>
          </div>

          {/* Score Metrics Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5">
              <div className="text-xs font-medium text-teal-800">Nilai Akhir (0–100)</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-teal-950">
                {summary.finalScore}
              </div>
              <div className="mt-0.5 text-[11px] text-teal-700 font-mono-num">
                Total {summary.totalPoints}/200 poin · {summary.percentage}%
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-600">Nilai Pilihan Ganda</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900">
                {summary.pgPoints}
                <span className="text-sm font-normal text-slate-500">/100</span>
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600 font-mono-num">
                Benar {summary.correctPG} · Salah {summary.wrongPG} · Kosong {summary.unansweredPG}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-600">Nilai Esai (No. 26–30)</div>
              <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900">
                {summary.essayGradedCount > 0 ? summary.essayPoints : '—'}
                <span className="text-sm font-normal text-slate-500">/100</span>
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600 font-mono-num">
                Dinilai {summary.essayGradedCount}/5 soal
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-600">Status Esai</div>
              <div className="mt-1 text-base sm:text-lg font-bold text-slate-900">
                {summary.essayStatusLabel}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600">
                {summary.essayStatusLabel === 'Sudah dinilai'
                  ? 'Semua rubrik esai terisi'
                  : 'Periksa esai pakai rubrik'}
              </div>
            </div>
          </div>
        </header>

        {/* Competency Analysis & Study Recommendations */}
        <section className="rounded-2xl border border-teal-200/80 bg-white p-4 sm:p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Analisis Kompetensi per Kelompok Materi
          </h2>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {summary.competencies.map((comp) => (
              <div
                key={comp.code}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-bold text-slate-900">
                    {comp.code}. {comp.name}
                  </div>
                  <span className="font-mono-num text-xs font-bold text-teal-800">
                    {comp.earnedPoints}/{comp.maxPoints} ({comp.percentage}%)
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      comp.percentage >= 75 ? 'bg-teal-600' : 'bg-amber-500'
                    }`}
                    style={{ width: `${comp.percentage}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    {comp.totalPGCount > 0
                      ? `Pilihan Ganda benar: ${comp.correctPGCount} dari ${comp.totalPGCount} soal`
                      : `Esai dinilai: ${comp.gradedEssayCount} dari ${comp.totalEssayCount} soal`}
                  </span>
                  <span
                    className={`font-semibold ${
                      comp.percentage >= 75 ? 'text-teal-700' : 'text-amber-700'
                    }`}
                  >
                    {comp.percentage >= 75 ? 'Kompetensi Tercapai' : 'Perlu Penguatan'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4">
            <h3 className="text-sm font-bold text-teal-950">
              Rekomendasi Materi yang Perlu Dipelajari Kembali
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs sm:text-sm leading-relaxed text-slate-700">
              {summary.studyRecommendations.map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* TOP REVIEW NAVIGATOR + SINGLE REVIEWED QUESTION + PER-QUESTION ACCORDION */}
        <section className="rounded-2xl border border-teal-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-3.5">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Tinjauan Soal, Rubrik Esai & Pembahasan
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Pilih nomor soal di bawah ini untuk meninjau jawaban dan membuka pembahasan sistematis.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={reviewQuestionId <= 1}
                onClick={() => setReviewQuestionId((id) => Math.max(1, id - 1))}
                className="min-h-[42px] inline-flex items-center gap-1 rounded-xl border border-teal-200 bg-white px-3 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                disabled={reviewQuestionId >= 30}
                onClick={() => setReviewQuestionId((id) => Math.min(30, id + 1))}
                className="min-h-[42px] inline-flex items-center gap-1 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-100 disabled:opacity-40 cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 1-30 Review Matrix at top of review section */}
          <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
            {ASSESSMENT_QUESTIONS.map((q) => {
              const active = q.id === reviewQuestionId;
              let statusClass =
                'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
              if (q.type === 'pg') {
                const ans = session.pgAnswers[q.id];
                if (!ans) {
                  statusClass = 'border border-slate-300 bg-slate-100 text-slate-600';
                } else if (ans === q.correctOption) {
                  statusClass = 'border border-emerald-500 bg-emerald-50 text-emerald-900';
                } else {
                  statusClass = 'border border-rose-400 bg-rose-50 text-rose-900';
                }
              } else {
                const graded = session.essayGrades[q.id]?.status === 'sudah_dinilai';
                statusClass = graded
                  ? 'border border-teal-500 bg-teal-50 text-teal-900'
                  : 'border border-amber-400 bg-amber-50 text-amber-900';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setReviewQuestionId(q.id)}
                  aria-label={`Tinjau soal nomor ${q.id}`}
                  className={`min-h-[40px] rounded-lg font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white ring-2 ring-teal-500 ring-offset-1'
                      : statusClass
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>

          {/* Selected Reviewed Question */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="text-xs font-semibold text-teal-800">
                Bagian {reviewedQuestion.topicCode} · {reviewedQuestion.topicName} · Soal{' '}
                {reviewedQuestion.id}
              </div>

              {reviewedQuestion.type === 'pg' ? (
                (() => {
                  const chosen = session.pgAnswers[reviewedQuestion.id];
                  if (!chosen) {
                    return (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                        <MinusCircle className="h-4 w-4" />
                        <span>Tidak Dijawab (0 poin)</span>
                      </span>
                    );
                  }
                  if (chosen === reviewedQuestion.correctOption) {
                    return (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Benar · Jawaban Anda: {chosen} (+4 poin)</span>
                      </span>
                    );
                  }
                  return (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
                      <XCircle className="h-4 w-4" />
                      <span>
                        Salah · Jawaban Anda: {chosen} (Kunci: {reviewedQuestion.correctOption})
                      </span>
                    </span>
                  );
                })()
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800">
                  <ClipboardCheck className="h-4 w-4" />
                  <span>
                    {session.essayGrades[reviewedQuestion.id]?.status === 'sudah_dinilai'
                      ? `Sudah dinilai (${getEssayEarnedPoints(
                          reviewedQuestion,
                          session.essayGrades[reviewedQuestion.id],
                        )}/${reviewedQuestion.maxPoints} poin)`
                      : 'Perlu diperiksa berdasarkan rubrik'}
                  </span>
                </span>
              )}
            </div>

            {reviewedQuestion.stimulusText && (
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-800">
                <MathText text={reviewedQuestion.stimulusText} />
              </div>
            )}

            {reviewedQuestion.visualKind && (
              <div className="rounded-xl border border-teal-100 bg-white p-3">
                <MathVisual
                  kind={reviewedQuestion.visualKind}
                  caption={reviewedQuestion.visualCaption}
                />
              </div>
            )}

            <div className="text-base font-medium text-slate-900">
              <MathText text={reviewedQuestion.prompt} />
            </div>

            {reviewedQuestion.type === 'pg' ? (
              <div className="space-y-2">
                {reviewedQuestion.options.map((opt) => {
                  const isCorrect = opt.letter === reviewedQuestion.correctOption;
                  const isChosen = session.pgAnswers[reviewedQuestion.id] === opt.letter;
                  let rowStyle = 'border-slate-200 bg-white text-slate-800';
                  if (isCorrect) {
                    rowStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                  } else if (isChosen && !isCorrect) {
                    rowStyle = 'border-rose-400 bg-rose-50/70 text-rose-950';
                  }

                  return (
                    <div
                      key={opt.letter}
                      className={`flex items-start gap-3 rounded-xl border p-3 text-sm ${rowStyle}`}
                    >
                      <span className="font-mono-num font-bold">{opt.letter}.</span>
                      <div className="min-w-0 flex-1">
                        <MathText text={opt.text} />
                      </div>
                      {isCorrect && (
                        <span className="text-xs font-bold text-emerald-700 shrink-0">
                          Kunci
                        </span>
                      )}
                      {isChosen && !isCorrect && (
                        <span className="text-xs font-bold text-rose-700 shrink-0">
                          Pilihan Anda
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Student Essay Response */}
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="text-xs font-bold text-slate-600">
                    Jawaban Esai Siswa
                  </div>
                  <div className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                    {(session.essayAnswers[reviewedQuestion.id] ?? '').trim() ||
                      '(Siswa tidak mengisi jawaban pada nomor ini.)'}
                  </div>
                </div>

                {/* Rubric Grading Panel */}
                <div className="rounded-xl border border-teal-200 bg-white p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Rubrik Pemeriksaan Tahapan Esai (Maks. 20 Poin)
                      </h3>
                      <p className="text-xs text-slate-600">
                        Berikan skor 0–4 pada setiap tahapan sesuai kesesuaian langkah penyelesaian siswa dengan pembahasan.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleMarkEssayReviewed(reviewedQuestion.id)}
                      className="min-h-[40px] rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap cursor-pointer"
                    >
                      Simpan Status Dinilai
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {reviewedQuestion.rubric.map((criterion) => {
                      const val =
                        session.essayGrades[reviewedQuestion.id]?.criteriaScores?.[
                          criterion.id
                        ] ?? 0;
                      return (
                        <div
                          key={criterion.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-xs sm:text-sm font-semibold text-slate-900">
                              {criterion.label}
                            </div>
                            <div className="text-xs text-slate-600 mt-0.5">
                              <MathText text={criterion.description} />
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {[0, 1, 2, 3, 4].map((pts) => (
                              <button
                                key={pts}
                                type="button"
                                onClick={() =>
                                  handleCriterionScoreChange(
                                    reviewedQuestion.id,
                                    criterion.id,
                                    pts,
                                  )
                                }
                                aria-label={`Beri skor ${pts} untuk ${criterion.label}`}
                                className={`min-h-[38px] min-w-[38px] rounded-lg font-mono-num text-xs font-bold transition-colors cursor-pointer ${
                                  val === pts
                                    ? 'bg-teal-700 text-white'
                                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-teal-50'
                                }`}
                              >
                                {pts}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Collapsible Pembahasan Directly Below Reviewed Question */}
            <DiscussionAccordion
              key={reviewedQuestion.id}
              questionId={reviewedQuestion.id}
              questionSpeechSource={buildQuestionSpeech()}
              discussion={reviewedQuestion.discussion}
            />
          </div>
        </section>

        {/* MANDATORY EMPTY BOTTOM SAFE ZONE */}
        <div
          className="min-h-[220px] select-none pointer-events-none"
          data-testid="bottom-safe-zone"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

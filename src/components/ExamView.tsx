import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Send,
  LayoutDashboard,
  RotateCcw,
  Check,
} from 'lucide-react';
import type { OptionLetter, StudentSession } from '../types/assessment';
import { ASSESSMENT_QUESTIONS } from '../data/questions';
import { getProgressStats } from '../utils/scoring';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';
import { MrJoNarrator } from './MrJoNarrator';
import { TopConfirmModal } from './TopConfirmModal';

interface ExamViewProps {
  session: StudentSession;
  onSelectPG: (questionId: number, option: OptionLetter) => void;
  onChangeEssay: (questionId: number, text: string) => void;
  onNavigateQuestion: (questionId: number) => void;
  onSubmitExam: () => void;
  onGoDashboard: () => void;
  onResetProgress: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  session,
  onSelectPG,
  onChangeEssay,
  onNavigateQuestion,
  onSubmitExam,
  onGoDashboard,
  onResetProgress,
}) => {
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const currentQuestion =
    ASSESSMENT_QUESTIONS.find((q) => q.id === session.currentQuestionId) ??
    ASSESSMENT_QUESTIONS[0];

  const stats = getProgressStats(
    ASSESSMENT_QUESTIONS,
    session.pgAnswers,
    session.essayAnswers,
  );

  const isAnswered = (id: number) => {
    const q = ASSESSMENT_QUESTIONS.find((item) => item.id === id);
    if (!q) return false;
    if (q.type === 'pg') return Boolean(session.pgAnswers[id]);
    return (session.essayAnswers[id] ?? '').trim().length > 0;
  };

  const buildQuestionSpeech = () => {
    const parts: string[] = [
      `Soal nomor ${currentQuestion.id}. ${currentQuestion.topicName}.`,
    ];
    if (currentQuestion.stimulusText) {
      parts.push(currentQuestion.stimulusText);
    }
    parts.push(currentQuestion.prompt);
    if (currentQuestion.type === 'pg') {
      parts.push('Pilihan jawaban:');
      for (const opt of currentQuestion.options) {
        parts.push(`Pilihan ${opt.letter}: ${opt.text}.`);
      }
    } else {
      parts.push(
        'Soal ini berbentuk esai. Tuliskan langkah-langkah penyelesaian Anda secara sistematis.',
      );
    }
    return parts.join(' ');
  };

  const hasPrev = currentQuestion.id > 1;
  const hasNext = currentQuestion.id < ASSESSMENT_QUESTIONS.length;

  return (
    <div className="min-h-screen px-3 py-3 sm:px-6 sm:py-5">
      {/* Top-Anchored Submit Confirmation Modal */}
      <TopConfirmModal
        open={confirmSubmitOpen}
        title="Konfirmasi Pengumpulan Jawaban"
        description="Setelah jawaban dikumpulkan, Anda akan langsung masuk ke halaman hasil evaluasi beserta kunci jawaban dan pembahasan lengkap. Pastikan semua soal sudah diperiksa."
        details={[
          { label: 'Soal Terjawab', value: `${stats.answeredCount} Soal` },
          { label: 'Belum Dijawab', value: `${stats.unansweredCount} Soal` },
        ]}
        cancelLabel="BATAL"
        confirmLabel="YA, KUMPULKAN"
        confirmTone="teal"
        onCancel={() => setConfirmSubmitOpen(false)}
        onConfirm={() => {
          setConfirmSubmitOpen(false);
          onSubmitExam();
        }}
      />

      {/* Top-Anchored Reset Confirmation Modal */}
      <TopConfirmModal
        open={confirmResetOpen}
        title="Konfirmasi Reset Progres"
        description="Apakah Anda yakin ingin menghapus seluruh jawaban yang telah diisi dan mengulang dari awal?"
        details={[
          { label: 'Soal Terjawab', value: `${stats.answeredCount} / 30` },
          { label: 'Progres', value: `${stats.percentage}%` },
        ]}
        cancelLabel="BATAL"
        confirmLabel="YA, RESET"
        confirmTone="danger"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          setConfirmResetOpen(false);
          onResetProgress();
        }}
      />

      <div className="mx-auto max-w-5xl space-y-4">
        {/* STRICT TOP-ONLY CONTROL PANEL */}
        <header
          className="rounded-2xl border border-teal-200 bg-white p-3.5 sm:p-5 shadow-sm"
          aria-label="Panel Navigasi Soal Bagian Atas"
        >
          {/* Row 1: Identity & Primary Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-teal-700 truncate">
                {session.studentName} · Kelas {session.studentClass}
              </div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Latihan Sumatif Akhir Semester Matematika Tingkat Lanjut Pro
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onGoDashboard}
                className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" />
                <span>Dashboard</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>Reset Progres</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>KUMPULKAN JAWABAN</span>
              </button>
            </div>
          </div>

          {/* Row 2: Progress Indicator & Prev/Next Controls */}
          <div className="mt-4 border-t border-slate-100 pt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>
                  Progres: <span className="font-mono-num">{stats.answeredCount}/30</span> Terjawab
                </span>
                <span className="font-mono-num text-teal-800">{stats.percentage}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-teal-100">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => hasPrev && onNavigateQuestion(currentQuestion.id - 1)}
                className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1 rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={!hasNext}
                onClick={() => hasNext && onNavigateQuestion(currentQuestion.id + 1)}
                className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1 rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2 text-xs sm:text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-100 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Row 3: Question Matrix 1-30 */}
          <div className="mt-3.5 border-t border-slate-100 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 mb-2">
              <span className="font-semibold text-slate-800">
                Navigasi Nomor Soal (1–25 PG · 26–30 Esai)
              </span>
              <span className="text-[11px] text-slate-500">
                Aktif: Lingkar Tebal · Terjawab: Tosca + Centang · Belum: Putih
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
              {ASSESSMENT_QUESTIONS.map((q) => {
                const active = q.id === currentQuestion.id;
                const answered = isAnswered(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onNavigateQuestion(q.id)}
                    aria-label={`Pilih soal nomor ${q.id}${answered ? ', sudah dijawab' : ', belum dijawab'}${active ? ', aktif' : ''}`}
                    aria-current={active ? 'step' : undefined}
                    className={`min-h-[40px] flex items-center justify-center gap-0.5 rounded-lg font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white ring-2 ring-teal-500 ring-offset-1'
                        : answered
                          ? 'border border-teal-500 bg-teal-50 text-teal-900 hover:bg-teal-100'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{q.id}</span>
                    {answered && !active && (
                      <Check className="h-3 w-3 shrink-0 text-teal-700" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* QUESTION WORKSPACE CARD (No Navigation or Submit Buttons Below) */}
        <main className="rounded-2xl border border-teal-200/80 bg-white p-4 sm:p-6 shadow-sm space-y-4">
          {/* Unboxed Metadata Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="text-xs font-semibold text-teal-800">
              Bagian {currentQuestion.topicCode} · {currentQuestion.topicName} ·{' '}
              {currentQuestion.type === 'pg' ? 'Pilihan Ganda' : 'Esai Sistematis'}
            </div>
            <div className="font-mono-num text-xs font-bold text-slate-700">
              Soal {currentQuestion.id} dari 30
            </div>
          </div>

          {/* MR JO Voice Narrator */}
          <MrJoNarrator
            questionSpeechSource={buildQuestionSpeech()}
            allowDiscussion={false}
          />

          {/* Visual & Textual Stimulus */}
          {(currentQuestion.stimulusText || currentQuestion.visualKind) && (
            <section
              aria-label="Stimulus Soal"
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 space-y-3"
            >
              <div className="text-xs font-bold text-slate-600">
                Stimulus dan Informasi Kontekstual
              </div>

              {currentQuestion.stimulusText && (
                <MathText
                  text={currentQuestion.stimulusText}
                  className="text-sm sm:text-[15px] text-slate-800"
                />
              )}

              {currentQuestion.visualKind && (
                <div className="rounded-xl border border-teal-100 bg-white p-2.5 sm:p-4">
                  <MathVisual
                    kind={currentQuestion.visualKind}
                    caption={currentQuestion.visualCaption}
                  />
                  {currentQuestion.visualCaption && (
                    <div className="mt-2 text-center text-xs text-slate-600">
                      <MathText text={currentQuestion.visualCaption} />
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Question Prompt */}
          <section aria-label="Pertanyaan">
            <div className="flex items-start gap-2.5">
              <span className="font-mono-num mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-xs font-bold text-white">
                {currentQuestion.id}
              </span>
              <div className="min-w-0 flex-1 text-base sm:text-[17px] font-medium text-slate-900">
                <MathText text={currentQuestion.prompt} />
              </div>
            </div>
          </section>

          {/* Answer Input Area */}
          {currentQuestion.type === 'pg' ? (
            <fieldset className="space-y-2.5 pt-1">
              <legend className="sr-only">
                Pilihan jawaban soal nomor {currentQuestion.id}
              </legend>
              {currentQuestion.options.map((opt) => {
                const selected = session.pgAnswers[currentQuestion.id] === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    onClick={() => onSelectPG(currentQuestion.id, opt.letter)}
                    aria-pressed={selected}
                    className={`w-full min-h-[52px] flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-teal-600 bg-teal-50/90 ring-1 ring-teal-600'
                        : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/30'
                    }`}
                  >
                    <span
                      className={`font-mono-num mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        selected
                          ? 'bg-teal-700 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {opt.letter}
                    </span>
                    <div className="min-w-0 flex-1 text-sm sm:text-[15px] text-slate-900">
                      <MathText text={opt.text} />
                    </div>
                  </button>
                );
              })}
            </fieldset>
          ) : (
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`essay-input-${currentQuestion.id}`}
                  className="text-sm font-semibold text-slate-800"
                >
                  Lembar Jawaban Esai Sistematis (Soal {currentQuestion.id})
                </label>
                <span className="text-xs text-teal-700 font-medium">
                  {(session.essayAnswers[currentQuestion.id] ?? '').trim().length > 0
                    ? 'Tersimpan otomatis'
                    : 'Belum diisi'}
                </span>
              </div>
              <textarea
                id={`essay-input-${currentQuestion.id}`}
                rows={8}
                value={session.essayAnswers[currentQuestion.id] ?? ''}
                onChange={(e) => onChangeEssay(currentQuestion.id, e.target.value)}
                placeholder="Tuliskan langkah penyelesaian secara runtut:&#10;1. Diketahui & uji bentuk awal...&#10;2. Strategi / identitas yang digunakan...&#10;3. Langkah perhitungan aljabar...&#10;4. Hasil akhir dan kesimpulan..."
                className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              <p className="text-xs text-slate-500">
                Penilaian esai menggunakan rubrik 5 tahapan penyelesaian (maksimal 20 poin per soal).
              </p>
            </div>
          )}
        </main>

        {/* MANDATORY EMPTY BOTTOM SAFE ZONE: NO BUTTONS, LINKS, OR CLICKABLE ELEMENTS */}
        <div
          className="min-h-[220px] select-none pointer-events-none"
          data-testid="bottom-safe-zone"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

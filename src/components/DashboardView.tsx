import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  LogOut,
  BarChart3,
} from 'lucide-react';
import type { StudentSession } from '../types/assessment';
import { ASSESSMENT_QUESTIONS, TOPIC_SUMMARIES } from '../data/questions';
import { getProgressStats } from '../utils/scoring';
import { TopConfirmModal } from './TopConfirmModal';

interface DashboardViewProps {
  session: StudentSession;
  onStartOrContinue: () => void;
  onViewResults: () => void;
  onResetProgress: () => void;
  onSwitchStudent: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  session,
  onStartOrContinue,
  onViewResults,
  onResetProgress,
  onSwitchStudent,
}) => {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const stats = getProgressStats(
    ASSESSMENT_QUESTIONS,
    session.pgAnswers,
    session.essayAnswers,
  );

  const hasExistingProgress =
    stats.answeredCount > 0 || session.currentQuestionId > 1 || session.isSubmitted;

  return (
    <div className="min-h-screen px-3 py-4 sm:px-6 sm:py-6">
      <TopConfirmModal
        open={confirmResetOpen}
        title="Konfirmasi Reset Progres"
        description="Seluruh jawaban Pilihan Ganda, Esai, status pengumpulan, dan hasil penilaian sementara akan dihapus. Identitas siswa tetap dipertahankan."
        details={[
          { label: 'Soal Terjawab', value: `${stats.answeredCount} / 30` },
          { label: 'Progres Saat Ini', value: `${stats.percentage}%` },
        ]}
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
        {/* Top Action & Navigation Panel (All Interactive Controls Strictly at Top) */}
        <header className="rounded-2xl border border-teal-200/80 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-teal-700">
                Dashboard Siswa · {session.studentName} · Kelas {session.studentClass}
              </div>
              <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Latihan Sumatif Akhir Semester Matematika Tingkat Lanjut Pro
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {session.isSubmitted ? (
                <button
                  type="button"
                  onClick={onViewResults}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer"
                >
                  <BarChart3 className="h-4 w-4 shrink-0" />
                  <span>LIHAT HASIL & PEMBAHASAN</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStartOrContinue}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer"
                >
                  <Play className="h-4 w-4 shrink-0" />
                  <span>
                    {hasExistingProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>RESET PROGRESS</span>
              </button>

              <button
                type="button"
                onClick={onSwitchStudent}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span>Ganti Siswa</span>
              </button>
            </div>
          </div>

          {/* Progress Bar & Summary Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Layers className="h-3.5 w-3.5 text-teal-700" />
                <span>Total Soal</span>
              </div>
              <div className="mt-1 font-mono-num text-lg font-bold text-slate-900">
                30 Soal
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-700" />
                <span>Pilihan Ganda</span>
              </div>
              <div className="mt-1 font-mono-num text-lg font-bold text-slate-900">
                25 Soal
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <FileText className="h-3.5 w-3.5 text-teal-700" />
                <span>Esai Sistematis</span>
              </div>
              <div className="mt-1 font-mono-num text-lg font-bold text-slate-900">
                5 Soal
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5 text-teal-700" />
                <span>Estimasi Waktu</span>
              </div>
              <div className="mt-1 font-mono-num text-lg font-bold text-slate-900">
                90 Menit
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>
                Progres Pengerjaan ({stats.answeredCount} dari {stats.totalCount} soal terjawab)
              </span>
              <span className="font-mono-num text-teal-800">{stats.percentage}%</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-teal-100">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>
        </header>

        {/* Instructions Section */}
        <section className="rounded-2xl border border-teal-200/70 bg-white p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Petunjuk Pengerjaan Asesmen
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Kerjakan <strong>25 soal Pilihan Ganda</strong> (Nomor 1–25, bobot 4 poin per soal) dan <strong>5 soal Esai</strong> (Nomor 26–30, bobot maksimal 20 poin per soal berdasarkan rubrik tahapan penyelesaian).
            </li>
            <li>
              Seluruh tombol navigasi soal dan tombol <strong>KUMPULKAN JAWABAN</strong> tersedia khusus pada panel bagian atas halaman agar nyaman dan aman saat digunakan.
            </li>
            <li>
              Jawaban Anda tersimpan secara otomatis setiap kali memilih opsi atau mengetikkan langkah penyelesaian esai.
            </li>
            <li>
              Gunakan fitur audio <strong>MR JO</strong> pada bagian atas setiap kartu soal apabila ingin mendengarkan pembacaan narasi soal dan notasi matematika dalam Bahasa Indonesia.
            </li>
            <li>
              Kunci jawaban, skor otomatis Pilihan Ganda, rubrik pemeriksaan Esai, serta pembahasan sistematis buku teks akan terbuka setelah Anda menekan tombol <strong>KUMPULKAN JAWABAN</strong>.
            </li>
          </ol>
        </section>

        {/* Topic Blueprint Summaries */}
        <section className="rounded-2xl border border-teal-200/70 bg-white p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Ringkasan Kisi-Kisi Materi (30 Soal)
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {TOPIC_SUMMARIES.map((topic) => (
              <div
                key={topic.code}
                className="rounded-xl border border-slate-200/90 bg-slate-50/50 p-4"
              >
                <div className="text-xs font-semibold text-teal-700">
                  Bagian {topic.code} · {topic.rangeLabel}
                </div>
                <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Safe Zone: strictly no buttons, links, or interactive controls */}
        <div className="min-h-[200px]" aria-hidden="true" />
      </div>
    </div>
  );
};

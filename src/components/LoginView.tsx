import React, { useState } from 'react';
import { GraduationCap, ArrowRight, ShieldCheck } from 'lucide-react';

interface LoginViewProps {
  onLogin: (studentName: string, studentClass: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedClass = studentClass.trim();

    if (!trimmedName || !trimmedClass) {
      setError('Nama Lengkap Siswa dan Kelas wajib diisi sebelum masuk ke latihan.');
      return;
    }

    setError('');
    onLogin(trimmedName, trimmedClass);
  };

  return (
    <main className="min-h-screen px-3 py-6 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <section className="rounded-2xl border border-teal-200/80 bg-white p-5 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 text-teal-800">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 border border-teal-200">
              <GraduationCap className="h-6 w-6 text-teal-700" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-teal-700">
                Evaluasi Akademik SMA · Matematika Tingkat Lanjut
              </p>
              <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900">
                Latihan Sumatif Akhir Semester Matematika Tingkat Lanjut Pro
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Platform asesmen interaktif berisi 30 butir soal HOTS (25 Pilihan Ganda dan 5 Esai Sistematis) mencakup Limit Fungsi Aljabar, Limit Fungsi Trigonometri, Limit Menuju Tak Hingga, serta Persamaan dan Kedudukan pada Lingkaran.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-semibold text-slate-800"
              >
                Nama Lengkap Siswa
              </label>
              <input
                id="student-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Contoh: Nadira Putri Kusuma"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                autoComplete="name"
                required
              />
            </div>

            <div>
              <label
                htmlFor="student-class"
                className="block text-sm font-semibold text-slate-800"
              >
                Kelas
              </label>
              <input
                id="student-class"
                type="text"
                value={studentClass}
                onChange={(e) => {
                  setStudentClass(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Contoh: XII IPA 2 / XII-F1"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                required
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-800"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 cursor-pointer"
            >
              <span>MASUK KE LATIHAN</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </form>

          <div className="mt-5 flex items-start gap-2.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700 mt-0.5" />
            <span>
              Progres jawaban tersimpan otomatis di perangkat Anda sehingga aman apabila halaman dimuat ulang.
            </span>
          </div>
        </section>

        {/* Bottom Safe Zone */}
        <div className="min-h-[180px]" aria-hidden="true" />
      </div>
    </main>
  );
};

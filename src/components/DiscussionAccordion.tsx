import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookCheck } from 'lucide-react';
import type { DiscussionSection } from '../types/assessment';
import { MathText } from './MathText';
import { MrJoNarrator } from './MrJoNarrator';

interface DiscussionAccordionProps {
  questionId: number;
  questionSpeechSource: string;
  discussion: DiscussionSection;
}

export const DiscussionAccordion: React.FC<DiscussionAccordionProps> = ({
  questionId,
  questionSpeechSource,
  discussion,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const discussionSpeech = [
    `Kunci jawaban soal nomor ${questionId}: ${discussion.kunciJawaban}.`,
    `Teori singkat: ${discussion.teoriSingkat}`,
    `Analisis soal: ${discussion.analisisSoal}`,
    `Penyelesaian sistematis: ${discussion.penyelesaianSistematis.join(' ')}`,
    `Kesimpulan: ${discussion.kesimpulan}`,
  ].join(' ');

  return (
    <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/35 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={`discussion-panel-${questionId}`}
        className="flex w-full min-h-[48px] items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-teal-50 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 text-sm font-bold text-teal-900">
          <BookCheck className="h-4 w-4 shrink-0 text-teal-700" />
          <span>
            {isOpen
              ? `Tutup Pembahasan Soal Nomor ${questionId}`
              : `Buka Pembahasan & Kunci Jawaban Nomor ${questionId}`}
          </span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-teal-700" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-teal-700" />
        )}
      </button>

      {isOpen && (
        <div
          id={`discussion-panel-${questionId}`}
          className="border-t border-teal-200/80 bg-white p-4 sm:p-5 space-y-5"
        >
          <MrJoNarrator
            questionSpeechSource={questionSpeechSource}
            discussionSpeechSource={discussionSpeech}
            allowDiscussion={true}
          />

          {/* A. Kunci Jawaban */}
          <div>
            <h4 className="text-sm font-bold text-teal-900">
              A. Kunci Jawaban
            </h4>
            <div className="mt-1.5 rounded-xl border border-teal-200 bg-teal-50/60 px-3.5 py-2.5 text-sm font-semibold text-teal-950">
              <MathText text={discussion.kunciJawaban} />
            </div>
          </div>

          {/* B. Teori Singkat */}
          <div>
            <h4 className="text-sm font-bold text-teal-900">
              B. Teori Singkat
            </h4>
            <div className="mt-1.5 text-sm text-slate-700">
              <MathText text={discussion.teoriSingkat} />
            </div>
          </div>

          {/* C. Highlights Rumus */}
          <div>
            <h4 className="text-sm font-bold text-teal-900">
              C. Highlights Rumus Utama
            </h4>
            <ul className="mt-2 space-y-2">
              {discussion.highlightsRumus.map((formula, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900"
                >
                  <MathText text={formula} />
                </li>
              ))}
            </ul>
          </div>

          {/* D. Analisis Soal */}
          <div>
            <h4 className="text-sm font-bold text-teal-900">
              D. Analisis Soal
            </h4>
            <div className="mt-1.5 text-sm text-slate-700">
              <MathText text={discussion.analisisSoal} />
            </div>
          </div>

          {/* E. Penyelesaian Sistematis */}
          <div>
            <h4 className="text-sm font-bold text-teal-900">
              E. Penyelesaian Sistematis
            </h4>
            <div className="mt-2 space-y-2.5">
              {discussion.penyelesaianSistematis.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/40 px-3.5 py-2.5 text-sm text-slate-800"
                >
                  <MathText text={step} />
                </div>
              ))}
            </div>
          </div>

          {/* F. Kesimpulan */}
          <div>
            <h4 className="text-sm font-bold text-teal-900">
              F. Kesimpulan
            </h4>
            <div className="mt-1.5 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5 text-sm font-medium text-emerald-950">
              <MathText text={discussion.kesimpulan} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

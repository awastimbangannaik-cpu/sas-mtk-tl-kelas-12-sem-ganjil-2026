import React, { useEffect, useState } from 'react';
import { Volume2, Pause, Play, Square, BookOpen } from 'lucide-react';
import { mathToIndonesianSpeech } from '../utils/ttsFormatter';

interface MrJoNarratorProps {
  questionSpeechSource: string;
  discussionSpeechSource?: string;
  allowDiscussion?: boolean;
}

type PlaybackState = 'idle' | 'playing' | 'paused';

export const MrJoNarrator: React.FC<MrJoNarratorProps> = ({
  questionSpeechSource,
  discussionSpeechSource,
  allowDiscussion = false,
}) => {
  const [status, setStatus] = useState<PlaybackState>('idle');
  const [activeMode, setActiveMode] = useState<'soal' | 'pembahasan' | null>(null);
  const [rate, setRate] = useState<number>(0.95);
  const [supported, setSupported] = useState<boolean>(true);
  const [statusNote, setStatusNote] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speech when switching questions
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
    setActiveMode(null);
  }, [questionSpeechSource]);

  const pickBestIndonesianMaleVoice = (): SpeechSynthesisVoice | null => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const idVoices = voices.filter((v) =>
      v.lang.toLowerCase().startsWith('id'),
    );
    if (idVoices.length === 0) return null;
    const maleHint = idVoices.find((v) =>
      /(male|pria|ardhi|ardi|damar|budi|andi|google bahasa indonesia)/i.test(v.name),
    );
    return maleHint ?? idVoices[0];
  };

  const speakText = (rawText: string, mode: 'soal' | 'pembahasan') => {
    if (!supported || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatusNote('Browser Anda belum mendukung pemutaran suara Web Speech API.');
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const converted = mathToIndonesianSpeech(rawText);
    const intro =
      mode === 'soal'
        ? 'Halo, saya Pak Jo. Mari kita cermati soal berikut dengan tenang. '
        : 'Baik, mari kita bahas langkah demi langkah bersama Pak Jo. ';

    const utterance = new SpeechSynthesisUtterance(intro + converted);
    utterance.lang = 'id-ID';
    utterance.rate = rate;
    utterance.pitch = 0.92; // Warm, authoritative male teacher tone

    const voice = pickBestIndonesianMaleVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      setStatus('playing');
      setActiveMode(mode);
      setStatusNote('');
    };
    utterance.onpause = () => {
      setStatus('paused');
    };
    utterance.onresume = () => {
      setStatus('playing');
    };
    utterance.onend = () => {
      setStatus('idle');
      setActiveMode(null);
    };
    utterance.onerror = () => {
      setStatus('idle');
      setActiveMode(null);
    };

    setStatus('playing');
    setActiveMode(mode);
    synth.speak(utterance);
  };

  const handlePause = () => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const handleResume = () => {
    if (!supported) return;
    window.speechSynthesis.resume();
    setStatus('playing');
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveMode(null);
  };

  return (
    <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 sm:p-3.5">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="text-xs font-semibold tracking-wide text-teal-800">
            MR JO · Pendamping Belajar Matematika
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            {status === 'playing'
              ? activeMode === 'soal'
                ? 'Sedang membacakan soal dan stimulus...'
                : 'Sedang membacakan pembahasan sistematis...'
              : status === 'paused'
                ? 'Narasi dijeda sementara.'
                : 'Klik tombol audio untuk mendengarkan pembacaan soal atau pembahasan.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
            <span className="whitespace-nowrap">Kecepatan</span>
            <select
              aria-label="Kecepatan suara MR JO"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="min-h-[38px] rounded-lg border border-teal-200 bg-white px-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value={0.8}>0,8x (Lambat)</option>
              <option value={0.95}>0,95x (Normal)</option>
              <option value={1.1}>1,1x (Cepat)</option>
              <option value={1.25}>1,25x (Lebih Cepat)</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => speakText(questionSpeechSource, 'soal')}
          disabled={!supported}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="h-4 w-4 shrink-0" />
          <span>DENGARKAN SOAL</span>
        </button>

        {allowDiscussion && discussionSpeechSource && (
          <button
            type="button"
            onClick={() => speakText(discussionSpeechSource, 'pembahasan')}
            disabled={!supported}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-teal-600 bg-white px-3.5 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-50 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>DENGARKAN PEMBAHASAN</span>
          </button>
        )}

        {status === 'playing' && (
          <button
            type="button"
            onClick={handlePause}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pause className="h-4 w-4 shrink-0" />
            <span>PAUSE</span>
          </button>
        )}

        {status === 'paused' && (
          <button
            type="button"
            onClick={handleResume}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-teal-300 bg-white px-3 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-4 w-4 shrink-0" />
            <span>LANJUTKAN</span>
          </button>
        )}

        {status !== 'idle' && (
          <button
            type="button"
            onClick={handleStop}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Square className="h-3.5 w-3.5 shrink-0" />
            <span>HENTIKAN</span>
          </button>
        )}
      </div>

      {statusNote && (
        <p className="mt-2 text-xs text-rose-700">{statusNote}</p>
      )}
    </div>
  );
};

import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface TopConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  details?: { label: string; value: string }[];
  cancelLabel: string;
  confirmLabel: string;
  confirmTone?: 'teal' | 'danger';
  onCancel: () => void;
  onConfirm: () => void;
}

export const TopConfirmModal: React.FC<TopConfirmModalProps> = ({
  open,
  title,
  description,
  details,
  cancelLabel,
  confirmLabel,
  confirmTone = 'teal',
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-3 pt-3 sm:pt-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="top-modal-title"
      data-testid="top-confirm-modal"
    >
      <div className="w-full max-w-lg rounded-2xl border border-teal-200 bg-white p-4 sm:p-5 shadow-xl">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              confirmTone === 'danger'
                ? 'bg-rose-50 text-rose-700'
                : 'bg-teal-50 text-teal-700'
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              id="top-modal-title"
              className="text-base sm:text-lg font-bold text-slate-900"
            >
              {title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {description}
            </p>
          </div>
        </div>

        {details && details.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            {details.map((item) => (
              <div key={item.label}>
                <div className="text-xs text-slate-500">{item.label}</div>
                <div className="mt-0.5 font-mono-num text-base font-bold text-slate-900">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold text-white transition-colors whitespace-nowrap cursor-pointer ${
              confirmTone === 'danger'
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-teal-700 hover:bg-teal-800'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

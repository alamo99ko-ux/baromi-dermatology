import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ConsultationForm } from './ConsultationForm';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetTreatment?: string;
}

export function ConsultationModal({
  isOpen,
  onClose,
  presetTreatment,
}: ConsultationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-5">
          <div>
            <p className="text-xs font-medium text-[#8C6D53]">
              {CLINIC_INFO.name} · 휴대폰문자 {CLINIC_INFO.smsPhoneDisplay} · 구글폼
            </p>
            <h2
              id="consultation-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-zinc-900"
            >
              1:1 맞춤 상담 신청 창
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="상담 신청 창 닫기"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-stone-200 text-zinc-600 transition-colors hover:bg-stone-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <ConsultationForm presetTreatment={presetTreatment} compact />
        </div>
      </div>
    </div>
  );
}

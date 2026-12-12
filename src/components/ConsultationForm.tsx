import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  Settings2,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const GOOGLE_FORM_STORAGE_KEY = 'varomi_google_form_url';
const QUICK_TOPICS = ['입술필러', '힐로웨이브', '래디어스', '울쎄라 리프팅'];

interface ConsultationFormProps {
  presetTreatment?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function ConsultationForm({
  presetTreatment,
  onSuccess,
  compact = false,
}: ConsultationFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    message: presetTreatment ? `[관심 시술: ${presetTreatment}] ` : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'sms' | 'phone' | null>(null);
  const [showFormConfig, setShowFormConfig] = useState(false);
  const [googleFormUrl, setGoogleFormUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(GOOGLE_FORM_STORAGE_KEY) || CLINIC_INFO.defaultGoogleFormUrl;
    } catch {
      return CLINIC_INFO.defaultGoogleFormUrl;
    }
  });
  const [draftGoogleFormUrl, setDraftGoogleFormUrl] = useState(googleFormUrl);
  const [configSaved, setConfigSaved] = useState(false);

  useEffect(() => {
    if (presetTreatment) {
      setValues((prev) => {
        if (prev.message.includes(presetTreatment)) return prev;
        const prefix = `[관심 시술: ${presetTreatment}] `;
        return {
          ...prev,
          message: prev.message.trim() ? `${prefix}${prev.message}` : prefix,
        };
      });
      setSubmitted(false);
    }
  }, [presetTreatment]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = '성함을 2글자 이상 입력해 주세요.';
    }

    const phoneDigits = values.phone.replace(/\D/g, '');
    if (!/^01[016789]\d{7,8}$/.test(phoneDigits)) {
      nextErrors.phone = '올바른 휴대폰 번호(예: 010-1234-5678)를 입력해 주세요.';
    }

    const emailTrimmed = values.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailTrimmed.length > 0 && !emailRegex.test(emailTrimmed)) {
      nextErrors.email = '입력하신 이메일 형식을 확인해 주세요.';
    }

    if (!values.message.trim() || values.message.trim().length < 4) {
      nextErrors.message = '궁금하신 시술 부위나 상담 내용을 간단히 적어 주세요.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formattedSmsText = [
    '[청담 바로미의원 상담신청]',
    `성함: ${values.name.trim() || '미입력'}`,
    `휴대번호: ${values.phone.trim() || '미입력'}`,
    `이메일: ${values.email.trim() || '미입력'}`,
    `상담내용: ${values.message.trim() || '시술 상담 문의'}`,
  ].join('\n');

  const smsHref = `sms:${CLINIC_INFO.smsPhoneRaw}?body=${encodeURIComponent(formattedSmsText)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    onSuccess?.();
  };

  const handleAppendTopic = (topic: string) => {
    setValues((prev) => {
      if (prev.message.includes(topic)) return prev;
      const spacer = prev.message.trim().length > 0 ? ' ' : '';
      return {
        ...prev,
        message: `${prev.message.trim()}${spacer}[${topic}]`,
      };
    });
    if (errors.message) {
      setErrors((prev) => ({ ...prev, message: undefined }));
    }
  };

  const handleCopy = async (text: string, key: 'sms' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSaveGoogleFormUrl = () => {
    const trimmed = draftGoogleFormUrl.trim();
    const valid =
      trimmed.startsWith('https://') || trimmed.startsWith('http://')
        ? trimmed
        : CLINIC_INFO.defaultGoogleFormUrl;
    setGoogleFormUrl(valid);
    setDraftGoogleFormUrl(valid);
    try {
      localStorage.setItem(GOOGLE_FORM_STORAGE_KEY, valid);
    } catch {
      // Ignore storage errors
    }
    setConfigSaved(true);
    window.setTimeout(() => setConfigSaved(false), 2000);
  };

  return (
    <div className={compact ? '' : 'rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 lg:p-10'}>
      {submitted ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-serif text-lg font-semibold text-zinc-900">
                  상담 신청 내용이 준비되었습니다
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                  입력하신 내용을 바탕으로 아래 버튼을 눌러{' '}
                  <strong className="font-semibold text-zinc-900">
                    휴대폰문자({CLINIC_INFO.smsPhoneDisplay})
                  </strong>{' '}
                  전송 또는 <strong className="font-semibold text-zinc-900">구글폼</strong>으로
                  바로 접수하실 수 있습니다.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-[#F8F7F4] p-5 text-sm">
            <p className="text-xs font-semibold text-zinc-500">작성된 상담 요약</p>
            <pre className="mt-2 whitespace-pre-wrap font-sans leading-relaxed text-zinc-800">
              {formattedSmsText}
            </pre>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={smsHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 py-3.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#735741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                휴대폰문자 보내기 ({CLINIC_INFO.smsPhoneDisplay})
              </span>
            </a>

            <a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void handleCopy(formattedSmsText, 'sms')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-5 py-3.5 text-sm font-medium text-zinc-900 whitespace-nowrap transition-colors duration-150 hover:border-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>구글폼으로 바로 연결</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 text-xs">
            <button
              type="button"
              onClick={() => void handleCopy(formattedSmsText, 'sms')}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-zinc-700 hover:text-zinc-900"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {copiedKey === 'sms'
                  ? '상담 내용이 클립보드에 복사되었습니다'
                  : '상담 내용 텍스트 복사하기'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="cursor-pointer font-medium text-[#735741] hover:underline underline-offset-4"
            >
              내용 수정하기
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <p className="mb-2 text-xs font-medium text-zinc-500">
              관심 시술 빠른 선택 (상담내용에 자동 추가)
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TOPICS.map((topic) => {
                const active = values.message.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleAppendTopic(topic)}
                    className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-white'
                        : 'border-stone-200 bg-[#F8F7F4] text-zinc-700 hover:border-stone-400'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={compact ? 'modal-name' : 'page-name'}
                className="block text-xs font-semibold text-zinc-800"
              >
                이름 <span className="text-[#8C6D53]">*</span>
              </label>
              <input
                id={compact ? 'modal-name' : 'page-name'}
                type="text"
                autoComplete="name"
                placeholder="성함을 입력해 주세요"
                value={values.name}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={compact ? 'modal-phone' : 'page-phone'}
                className="block text-xs font-semibold text-zinc-800"
              >
                휴대번호 <span className="text-[#8C6D53]">*</span>
              </label>
              <input
                id={compact ? 'modal-phone' : 'page-phone'}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="010-0000-0000"
                value={values.phone}
                onChange={(e) => {
                  const formatted = formatKoreanPhone(e.target.value);
                  setValues((prev) => ({ ...prev, phone: formatted }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 tabular-nums placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={compact ? 'modal-email' : 'page-email'}
              className="block text-xs font-semibold text-zinc-800"
            >
              이메일 <span className="font-normal text-zinc-500">(선택)</span>
            </label>
            <input
              id={compact ? 'modal-email' : 'page-email'}
              type="email"
              autoComplete="email"
              placeholder="선택 입력 (예: example@email.com)"
              value={values.email}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={compact ? 'modal-message' : 'page-message'}
              className="block text-xs font-semibold text-zinc-800"
            >
              상담내용 <span className="text-[#8C6D53]">*</span>
            </label>
            <textarea
              id={compact ? 'modal-message' : 'page-message'}
              rows={4}
              placeholder="고민 부위(예: 입술 비율, 인중 길이, 턱선 탄력, 울쎄라 샷수), 희망 방문 요일 또는 문의 사항을 입력해 주세요."
              value={values.message}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, message: e.target.value }));
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              aria-invalid={Boolean(errors.message)}
              className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-md bg-zinc-900 px-5 py-3.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#735741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
            >
              상담 내용 정리 및 접수하기
            </button>

            <a
              href={smsHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-[#F8F7F4] px-4 py-3.5 text-sm font-medium text-zinc-900 whitespace-nowrap transition-colors duration-150 hover:border-zinc-900 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
            >
              <MessageSquare className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
              <span className="tabular-nums">휴대폰문자 {CLINIC_INFO.smsPhoneDisplay}</span>
            </a>

            <a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void handleCopy(formattedSmsText, 'sms')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-3.5 text-sm font-medium text-zinc-900 whitespace-nowrap transition-colors duration-150 hover:border-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
            >
              <ExternalLink className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
              <span>구글폼 연결</span>
            </a>
          </div>

          <div className="border-t border-stone-200 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleCopy(CLINIC_INFO.smsPhoneDisplay, 'phone')}
                  className="inline-flex cursor-pointer items-center gap-1 hover:text-zinc-900"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">
                    {copiedKey === 'phone'
                      ? '010-3962-7856 복사 완료'
                      : `휴대폰문자 번호 복사 (${CLINIC_INFO.smsPhoneDisplay})`}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowFormConfig((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1 text-zinc-500 hover:text-zinc-900"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>구글폼 링크 URL 설정</span>
              </button>
            </div>

            {showFormConfig && (
              <div className="mt-3 rounded-lg border border-stone-200 bg-[#F8F7F4] p-3.5">
                <label
                  htmlFor={compact ? 'modal-gform' : 'page-gform'}
                  className="block text-xs font-medium text-zinc-700"
                >
                  연결할 구글폼 주소 (https://docs.google.com/forms/...)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id={compact ? 'modal-gform' : 'page-gform'}
                    type="url"
                    value={draftGoogleFormUrl}
                    onChange={(e) => setDraftGoogleFormUrl(e.target.value)}
                    placeholder="https://docs.google.com/forms/d/e/.../viewform"
                    className="flex-1 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveGoogleFormUrl}
                    className="cursor-pointer rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#735741]"
                  >
                    {configSaved ? '저장됨' : '저장'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

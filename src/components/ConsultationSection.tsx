import { MessageSquare, ExternalLink, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ConsultationForm } from './ConsultationForm';

interface ConsultationSectionProps {
  presetTreatment?: string;
}

export function ConsultationSection({ presetTreatment }: ConsultationSectionProps) {
  return (
    <section id="consultation" className="bg-[#F8F7F4] py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#8C6D53]">
                1:1 프라이빗 상담 · 간편 예약 접수
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl text-balance">
                휴대폰문자 또는 구글폼으로
                <br />
                빠른 상담을 신청하세요
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                이름, 휴대번호, 이메일(선택), 궁금하신 상담내용을 입력하시면{' '}
                <strong className="font-semibold text-zinc-900">
                  휴대폰문자({CLINIC_INFO.smsPhoneDisplay})
                </strong>{' '}
                및 <strong className="font-semibold text-zinc-900">구글폼</strong>으로 바로
                연결할 수 있도록 정리해 드립니다.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-xl border border-stone-200 bg-white p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-900">
                    <MessageSquare className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
                    <span className="tabular-nums">
                      휴대폰문자 직통 상담 ({CLINIC_INFO.smsPhoneDisplay})
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-600">
                    작성하신 상담 정보가 휴대폰문자 메시지에 자동 완성되어 원내 전담 상담실로
                    바로 전달됩니다.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-200 bg-white p-5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-900">
                    <ExternalLink className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
                    <span>구글폼 온라인 접수 연동</span>
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-600">
                    구글폼 링크와 연결되며, 클릭 시 입력 내용이 클립보드에 자동 복사되어
                    번거로운 재입력 없이 접수할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-2.5 text-xs text-zinc-500">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D53]" aria-hidden="true" />
              <span>
                입력하신 연락처와 상담 내용은 오직 청담 바로미의원 예약 및 시술 안내 목적에만
                사용됩니다.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm presetTreatment={presetTreatment} />
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import {
  CLINIC_GALLERY,
  SYNERGY_PLANS,
  TREATMENTS,
  type TreatmentId,
} from '../data/clinicData';

interface TreatmentsSectionProps {
  selectedTreatmentId: TreatmentId;
  onSelectTreatment: (id: TreatmentId) => void;
  onConsultTreatment: (treatmentName: string) => void;
}

export function TreatmentsSection({
  selectedTreatmentId,
  onSelectTreatment,
  onConsultTreatment,
}: TreatmentsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeTreatment =
    TREATMENTS.find((item) => item.id === selectedTreatmentId) ?? TREATMENTS[0];

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="treatments" className="border-b border-stone-200/80 bg-[#F8F7F4] py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8C6D53]">
              시그니처 진료 프로그램 · 4대 전문 솔루션
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl text-balance">
              비율과 탄력을 설계하는
              <br />
              청담 바로미의원 핵심 시술
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="시그니처 시술 선택"
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-stone-200 bg-white p-1.5"
          >
            {TREATMENTS.map((treatment) => {
              const isSelected = treatment.id === activeTreatment.id;
              return (
                <button
                  key={treatment.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectTreatment(treatment.id)}
                  className={`cursor-pointer rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53] ${
                    isSelected
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:bg-stone-100 hover:text-zinc-900'
                  }`}
                >
                  {treatment.index}. {treatment.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-stone-200 bg-stone-100 lg:min-h-[420px]">
              {failedImages[activeTreatment.id] ? (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-stone-100 via-[#F4EFEA] to-stone-200 p-8 text-center">
                  <Sparkles className="h-8 w-8 text-[#8C6D53]" aria-hidden="true" />
                  <p className="mt-4 font-serif text-xl font-semibold text-zinc-900">
                    {activeTreatment.name}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">{activeTreatment.englishName}</p>
                </div>
              ) : (
                <img
                  src={activeTreatment.imageSrc}
                  alt={activeTreatment.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activeTreatment.id)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span className="font-medium text-[#8C6D53]">{activeTreatment.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTreatment.englishName}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTreatment.videoConnection}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
                {activeTreatment.name}
              </h3>
              <p className="mt-2 text-base font-medium text-zinc-800">
                {activeTreatment.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                {activeTreatment.summary}
              </p>

              <div className="mt-6 rounded-xl border border-stone-200 bg-[#F8F7F4] p-5">
                <p className="text-xs font-semibold text-zinc-900">해부학적 디자인 포인트</p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  {activeTreatment.keyMechanism}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-zinc-900">이런 분께 적합합니다</p>
                <ul className="mt-3 space-y-2.5">
                  {activeTreatment.idealFor.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D53]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-stone-200 pt-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {activeTreatment.details.map((detail) => (
                  <div key={detail.label}>
                    <p className="text-xs text-zinc-500">{detail.label}</p>
                    <p className="mt-1 text-sm font-medium text-zinc-900 tabular-nums">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onConsultTreatment(activeTreatment.name)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-zinc-900 px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#735741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
                >
                  <span>{activeTreatment.name} 상담 신청하기</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-zinc-900">
              맞춤 시너지 프로그램 조합
            </h3>
            <p className="text-xs text-zinc-500">
              개인별 피부 두께 · 지방층 · 골격 비율에 따라 1:1 설계
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {SYNERGY_PLANS.map((plan, index) => (
              <div
                key={plan.title}
                className={`flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 ${
                  index === 2 ? 'md:col-span-5' : index === 0 ? 'md:col-span-4' : 'md:col-span-3'
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-[#8C6D53]">{plan.combination}</p>
                  <h4 className="mt-2 font-serif text-lg font-semibold text-zinc-900">
                    {plan.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => onConsultTreatment(plan.combination)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-[#735741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
                  >
                    <span>이 조합으로 문의하기</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-zinc-900">
              청담 바로미의원 진료 환경 및 시술 모습
            </h3>
            <p className="text-xs text-zinc-500">
              프라이빗 1인 시술실 · 정밀 비율 디자인 · 시술 후 케어 공간
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_GALLERY.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  {failedImages[item.id] ? (
                    <div className="flex h-full items-center justify-center bg-stone-100 p-4 text-center text-xs text-zinc-500">
                      {item.title}
                    </div>
                  ) : (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(item.id)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <figcaption className="p-4">
                  <p className="font-serif text-sm font-semibold text-zinc-900">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

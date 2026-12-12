import { ArrowDownRight, MessageSquareText } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onOpenConsultation: (presetTreatment?: string) => void;
}

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-stone-200/80 bg-[#F8F7F4]">
      <div className="mx-auto max-w-[1240px] px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-500">
                <span>청담동 31-12 (삼성로725)</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">청담역 8번출구 138m</span>
                <span aria-hidden="true">·</span>
                <span>{CLINIC_INFO.directorName}</span>
                <span aria-hidden="true">·</span>
                <span>1:1 해부학적 비율 디자인</span>
              </div>

              <h1
                className="font-serif font-semibold tracking-tight text-zinc-900 text-balance"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)', lineHeight: 1.24 }}
              >
                본래의 매력은 지키고,
                <br />
                비율의 완성도를 높이다
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600">
                청담 바로미의원 유재욱 대표원장은 과도한 변화 대신 타고난 눈·코·입의
                구조적 균형을 바탕으로{' '}
                <strong className="font-semibold text-zinc-900">
                  입술필러 · 힐로웨이브 · 래디어스 · 울쎄라 리프팅
                </strong>
                을 정교하게 조합하여 자연스럽고 세련된 윤곽을 설계합니다.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-zinc-900 px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#735741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>1:1 맞춤 상담 신청</span>
              </button>

              <a
                href="#video-analysis"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
              >
                <span>원장 비율 분석 영상 보기</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-stone-200 bg-stone-200 lg:min-h-[460px]">
              <img
                src={CLINIC_INFO.heroImage}
                alt="청담 바로미의원 프라이빗 상담 라운지"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-left scale-[1.24] origin-left"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
              />
              <div className="absolute right-6 bottom-6 left-6 flex flex-wrap items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-editorial text-xs tracking-widest text-white/80">
                    {CLINIC_INFO.englishName}
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium">
                    안면 비율과 조화를 설계하는 청담 프라이빗 클리닉
                  </p>
                </div>
                <span className="text-xs text-white/85 tabular-nums">
                  청담역 8번출구 138m · {CLINIC_INFO.clinicPhone}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white px-6 py-5">
            <p className="text-xs font-medium text-zinc-500">대표원장 학술 경력</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-zinc-900">
              전·현직 대한필러학회 회장
            </p>
          </div>
          <div className="bg-white px-6 py-5">
            <p className="text-xs font-medium text-zinc-500">주력 시그니처 시술</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-zinc-900">
              입술필러 · 힐로웨이브 · 래디어스 · 울쎄라
            </p>
          </div>
          <div className="bg-white px-6 py-5">
            <p className="text-xs font-medium text-zinc-500">휴대폰문자 직통 상담</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-zinc-900 tabular-nums">
              {CLINIC_INFO.smsPhoneDisplay}
            </p>
          </div>
          <div className="bg-white px-6 py-5">
            <p className="text-xs font-medium text-zinc-500">야간 진료 안내</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-zinc-900 tabular-nums">
              화 · 목 19:00 – 21:00
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

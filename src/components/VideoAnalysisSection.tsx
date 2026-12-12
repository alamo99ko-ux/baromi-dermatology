import { useRef, useState } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, VIDEO_CHAPTERS, type TreatmentId } from '../data/clinicData';

interface VideoAnalysisSectionProps {
  onSelectTreatment: (id: TreatmentId) => void;
  onConsultTreatment: (treatmentName: string) => void;
}

export function VideoAnalysisSection({
  onSelectTreatment,
  onConsultTreatment,
}: VideoAnalysisSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(VIDEO_CHAPTERS[0].id);

  const handleJumpToChapter = (chapterId: string, timeSeconds: number) => {
    setActiveChapterId(chapterId);
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = timeSeconds;
      void videoEl.play().catch(() => {
        // Autoplay may be blocked by browser policy; seek position still updates.
      });
    }
  };

  return (
    <section id="video-analysis" className="border-b border-stone-200/80 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8C6D53]">
              원장 비율 분석 리포트 · 안면 조화의 원리
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl text-balance">
              “크게 바꾸지 않아도 예뻐지는 이유,
              <br />
              답은 얼굴의 미세 비율에 있습니다”
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              유재욱 대표원장이 영상에서 설명한 4가지 안면 조화 포인트입니다. 아래 각 포인트를
              클릭하면 영상의 해당 설명 구간으로 바로 이동하며, 연관 시술 정보를 확인할 수
              있습니다.
            </p>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-stone-200 bg-[#F8F7F4] p-3.5 shrink-0">
            <img
              src={CLINIC_INFO.doctorPortraits.analysis}
              alt="청담 바로미의원 유재욱 대표원장"
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 rounded-lg border border-stone-200 object-cover object-top"
            />
            <div>
              <p className="font-serif text-sm font-semibold text-zinc-900">
                {CLINIC_INFO.directorName}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                마취통증의학과 전문의 · 전 대한필러학회 회장
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-zinc-950">
              <div className="aspect-[9/16] max-h-[600px] w-full bg-zinc-950 flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={CLINIC_INFO.videoSrc}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  브라우저가 비디오 재생을 지원하지 않습니다.
                </video>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-950 px-5 py-3.5 text-xs text-zinc-300">
                <span>청담 바로미의원 유재욱 원장 비율 분석 영상</span>
                <span className="tabular-nums text-zinc-400">01:36</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="space-y-4">
              {VIDEO_CHAPTERS.map((chapter, idx) => {
                const isActive = chapter.id === activeChapterId;
                return (
                  <div
                    key={chapter.id}
                    className={`rounded-xl border transition-colors duration-150 ${
                      isActive
                        ? 'border-[#8C6D53] bg-[#F8F7F4]'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => handleJumpToChapter(chapter.id, chapter.timeSeconds)}
                          className="inline-flex cursor-pointer items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
                        >
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-stone-200 bg-white text-zinc-900">
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="font-serif text-lg font-semibold text-zinc-900">
                            0{idx + 1}. {chapter.title}
                          </span>
                        </button>

                        <span className="text-xs font-medium text-zinc-500 tabular-nums">
                          영상 {chapter.timestampLabel} 구간
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                        {chapter.insight}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 pt-3.5">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span>추천 솔루션</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-zinc-900">
                            {chapter.recommendedTreatmentLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <a
                            href="#treatments"
                            onClick={() => onSelectTreatment(chapter.recommendedTreatmentId)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 whitespace-nowrap shrink-0 hover:text-zinc-900 hover:underline underline-offset-4"
                          >
                            <span>시술 자세히 보기</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => onConsultTreatment(chapter.recommendedTreatmentLabel)}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#735741] whitespace-nowrap shrink-0 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
                          >
                            <span>이 포인트 상담하기</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

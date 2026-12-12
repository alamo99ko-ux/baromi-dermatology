import { CLINIC_INFO, NAVER_CHANNELS } from '../data/clinicData';

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-[1240px] px-6 py-12">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-800 pb-10 md:flex-row md:items-start">
          <div>
            <p className="font-serif text-lg font-semibold text-white">{CLINIC_INFO.name}</p>
            <p className="mt-2 text-xs text-zinc-400">
              대표원장: 유재욱 · {CLINIC_INFO.address}
            </p>
            <p className="mt-1 text-xs text-zinc-400 tabular-nums">
              대표전화: {CLINIC_INFO.clinicPhone} · 휴대폰문자상담: {CLINIC_INFO.smsPhoneDisplay}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-zinc-400">
            <a href="#video-analysis" className="hover:text-white">
              영상 분석
            </a>
            <a href="#treatments" className="hover:text-white">
              시그니처 시술
            </a>
            <a href="#director" className="hover:text-white">
              원장 철학
            </a>
            <a href="#consultation" className="hover:text-white">
              상담 신청
            </a>
            <a
              href={NAVER_CHANNELS[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              네이버 플레이스
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-zinc-500 sm:flex-row">
          <p>
            개인의 피부 상태 및 해부학적 특성에 따라 시술 결과와 회복 기간에는 차이가 있을 수
            있으며, 의료진과의 충분한 상담 후 진행됩니다.
          </p>
          <p className="shrink-0 tabular-nums">© 2026 청담 바로미의원. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

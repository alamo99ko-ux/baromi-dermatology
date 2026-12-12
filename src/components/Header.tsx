import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onOpenConsultation: () => void;
}

export function Header({ onOpenConsultation }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#F8F7F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D53]"
        >
          {CLINIC_INFO.name}
        </a>

        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#video-analysis"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D53]"
          >
            영상 분석
          </a>
          <a
            href="#treatments"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D53]"
          >
            시그니처 시술
          </a>
          <a
            href="#director"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D53]"
          >
            원장 철학
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D53]"
          >
            오시는 길
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="cursor-pointer rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#735741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
          >
            상담 신청
          </button>
        </div>
      </div>
    </header>
  );
}

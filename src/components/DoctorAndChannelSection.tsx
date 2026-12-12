import { ExternalLink, MapPin, Phone, Clock } from 'lucide-react';
import { CLINIC_INFO, NAVER_CHANNELS } from '../data/clinicData';

export function DoctorAndChannelSection() {
  return (
    <>
      <section id="director" className="border-b border-stone-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#8C6D53]">대표원장 소개 · 진료 철학</p>

              <div className="mt-4 flex items-center gap-5">
                <img
                  src={CLINIC_INFO.doctorPortraits.profile}
                  alt="청담 바로미의원 유재욱 대표원장 프로필"
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 shrink-0 rounded-xl border border-stone-200 object-cover object-top sm:h-28 sm:w-28"
                />
                <div>
                  <h2 className="font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl text-balance">
                    {CLINIC_INFO.directorName}
                  </h2>
                  <p className="mt-1 font-editorial text-base text-zinc-500">
                    {CLINIC_INFO.directorEnglish}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-zinc-600">
                “예뻐 보인다는 것은 남의 얼굴을 닮아가는 것이 아니라, 본래 가진 이목구비의
                구조 속에서 가장 균형 잡힌 비율을 찾아내는 일입니다. 청담 바로미의원은
                과잉 시술 없이 안전하고 정밀한 1:1 맞춤 디자인을 약속합니다.”
              </p>

              <ul className="mt-8 space-y-3 border-t border-stone-200 pt-6">
                {CLINIC_INFO.credentials.map((credential, idx) => (
                  <li
                    key={credential}
                    className="flex items-baseline gap-3 text-sm text-zinc-700"
                  >
                    <span className="text-xs font-medium text-[#8C6D53] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                  네이버 플레이스 · 블로그 · 카페 아카이브
                </h3>
                <span className="text-xs text-zinc-500">
                  공식 채널 및 실제 내원 후기 바로가기
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {NAVER_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-[#F8F7F4] p-6 transition-colors duration-150 hover:border-[#8C6D53] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D53]"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#8C6D53]">{channel.platform}</p>
                      <h4 className="mt-2 font-serif text-lg font-semibold text-zinc-900">
                        {channel.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {channel.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-zinc-900 group-hover:text-[#735741]">
                      <span>{channel.actionLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="border-b border-stone-200/80 bg-[#F8F7F4] py-14 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#8C6D53]">오시는 길 및 진료 시간</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-zinc-900 sm:text-3xl">
                {CLINIC_INFO.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                7호선 청담역 8번출구에서 138m(도보 약 2분) 거리에 위치해 있어 편리하게
                내원하실 수 있습니다. 예약제 중심의 프라이빗한 1:1 진료를 운영합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
                  <MapPin className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
                  <span>클리닉 위치</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                  {CLINIC_INFO.lotAddress} (도로명: {CLINIC_INFO.roadAddress})
                </p>
                <p className="mt-2 text-xs font-medium text-zinc-600 tabular-nums">
                  {CLINIC_INFO.subway}
                </p>
                <a
                  href={NAVER_CHANNELS[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#735741] hover:underline underline-offset-4"
                >
                  <span>네이버 지도로 길찾기</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
                  <Clock className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
                  <span>진료 시간 안내</span>
                </div>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {CLINIC_INFO.hours.map((item) => (
                    <div key={item.day}>
                      <dt className="text-xs text-zinc-500">{item.day}</dt>
                      <dd className="font-medium text-zinc-900 tabular-nums">{item.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
                  <Phone className="h-4 w-4 text-[#8C6D53]" aria-hidden="true" />
                  <span>상담 연락처</span>
                </div>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-xs text-zinc-500">휴대폰문자 상담 전용</p>
                    <a
                      href={`sms:${CLINIC_INFO.smsPhoneRaw}`}
                      className="mt-0.5 block text-base font-semibold text-zinc-900 tabular-nums hover:text-[#735741]"
                    >
                      {CLINIC_INFO.smsPhoneDisplay}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">대표 진료 문의 전화</p>
                    <a
                      href={`tel:${CLINIC_INFO.clinicPhone.replace(/-/g, '')}`}
                      className="mt-0.5 block text-sm font-medium text-zinc-700 tabular-nums hover:text-zinc-900"
                    >
                      {CLINIC_INFO.clinicPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

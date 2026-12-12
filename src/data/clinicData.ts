export type TreatmentId = 'lip-filler' | 'hilowave' | 'radiesse' | 'ultherapy';

export interface TreatmentItem {
  id: TreatmentId;
  index: string;
  name: string;
  englishName: string;
  subtitle: string;
  summary: string;
  keyMechanism: string;
  idealFor: string[];
  details: {
    label: string;
    value: string;
  }[];
  imageSrc: string;
  imageAlt: string;
  videoConnection: string;
}

export interface VideoChapter {
  id: string;
  timeSeconds: number;
  timestampLabel: string;
  title: string;
  insight: string;
  recommendedTreatmentId: TreatmentId;
  recommendedTreatmentLabel: string;
}

export interface ChannelLink {
  id: string;
  platform: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
}

export const CLINIC_INFO = {
  name: '청담 바로미의원',
  englishName: 'VAROMI CLINIC CHEONGDAM',
  directorName: '유재욱 대표원장',
  directorEnglish: 'Dr. Yoo Jae-wook, M.D.',
  smsPhoneDisplay: '010-3962-7856',
  smsPhoneRaw: '01039627856',
  clinicPhone: '02-543-4041',
  address: '서울특별시 강남구 삼성로 725, 피제이빌딩 4층 (청담동 31-12)',
  roadAddress: '서울특별시 강남구 삼성로725, 피제이빌딩 4층',
  lotAddress: '청담동 31-12',
  subway: '지하철 7호선 청담역 8번출구 138m (도보 약 2분)',
  hours: [
    { day: '월 · 수 · 금', time: '10:30 – 19:00' },
    { day: '화 · 목 (야간진료)', time: '10:30 – 21:00' },
    { day: '토요일 · 공휴일', time: '예약제 운영 (방문 전 전화 확인)' },
  ],
  credentials: [
    '마취통증의학과 전문의',
    '전·현직 대한필러학회 회장',
    '대한비만미용학회 수석부회장',
    '국내외 미용의학 학술대회(KIMES 등) 초청 강연 다수',
  ],
  heroImage: '/src/assets/images/hero_cheongdam_clinic_1797023679782.jpg',
  videoSrc: '/assets/aistudio/2026_12_12_06_05_553088a1.mp4',
  doctorPortraits: {
    profile: '/assets/clinic/dr_yoo_smile.jpg',
    analysis: '/assets/clinic/dr_yoo_d.jpg',
  },
  defaultGoogleFormUrl: 'https://docs.google.com/forms/u/0/',
};

export interface ClinicGalleryItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export const CLINIC_GALLERY: ClinicGalleryItem[] = [
  {
    id: 'lounge',
    title: '청담동 프라이빗 라운지',
    caption: '예약 고객을 위한 조용하고 프라이빗한 원내 대기 공간',
    imageSrc: '/src/assets/images/clinic_interior_lounge_1797024296048.jpg',
    imageAlt: '청담 바로미의원 프라이빗 로비 및 대기 라운지',
  },
  {
    id: 'petit-design',
    title: '1:1 비율 마킹 · 쁘띠 시술',
    caption: '입술·윤곽 시술 전 해부학적 비율 라인을 정밀하게 설계하는 과정',
    imageSrc: '/src/assets/images/procedure_petit_filler_1797024296018.jpg',
    imageAlt: '쁘띠 필러 시술 전 비율 디자인 모습',
  },
  {
    id: 'ultherapy-suite',
    title: '울쎄라 전용 프라이빗 룸',
    caption: '실시간 초음파 모니터링과 통증 경감 케어가 이루어지는 시술실',
    imageSrc: '/src/assets/images/treatment_ultherapy_1797023682958.jpg',
    imageAlt: '청담 바로미의원 울쎄라 리프팅 전용 시술실',
  },
  {
    id: 'powder-suite',
    title: '시술 후 케어 · 파우더 스위트',
    caption: '시술 후 편안하게 휴식하고 정돈할 수 있는 독립 파우더 공간',
    imageSrc: '/src/assets/images/clinic_powder_suite_1797024296649.jpg',
    imageAlt: '청담 바로미의원 프라이빗 파우더룸',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'lip-filler',
    index: '01',
    name: '입술필러',
    englishName: 'Lip & Philtrum Ratio Design',
    subtitle: '인중 단축 효과와 하안면 밸런스를 설계하는 입체 입술 디자인',
    summary:
      '단순히 입술 두께만 키우는 시술이 아닙니다. 윗입술과 아랫입술의 1:1.3 비율, 입꼬리 각도, 그리고 인중의 시각적 길이까지 정교하게 계산하여 과하지 않으면서도 생기 있는 하안면 인상을 완성합니다.',
    keyMechanism:
      '입술 볼륨이 적절히 살아나면 코와 윗입술 사이의 인중이 시각적으로 짧아 보이며, 하안면이 길어 보이던 인상이 부드럽고 세련되게 정돈됩니다.',
    idealFor: [
      '인중이 길어 보이거나 하안면 비율을 개선하고 싶은 경우',
      '입술이 얇고 입꼬리가 처져 무표정이 딱딱해 보이는 경우',
      '티 나지 않고 본래 입술처럼 자연스러운 촉감과 윤곽을 원하는 경우',
    ],
    details: [
      { label: '시술 시간', value: '약 15 – 20분' },
      { label: '마취 방식', value: '연고 및 세심한 국소 마취' },
      { label: '일상 복귀', value: '시술 직후 가능 (미세 붓기 2–3일)' },
      { label: '원장 포인트', value: '미세한 층별 주입으로 이물감 최소화' },
    ],
    imageSrc: '/src/assets/images/treatment_lip_filler_1797023681272.jpg',
    imageAlt: '청담 바로미의원 자연스러운 입술필러 시술 무드',
    videoConnection: '영상 속 인중 단축·하안면 조화 분석 핵심 시술',
  },
  {
    id: 'hilowave',
    index: '02',
    name: '힐로웨이브',
    englishName: 'Hilowave Dual-HA Booster',
    subtitle: '고분자·저분자 히알루론산이 채우는 탄력 물광과 자연 미세 볼륨',
    summary:
      '고분자와 저분자 히알루론산이 정교하게 배합된 프리미엄 스킨·볼륨 부스터입니다. 일반 필러 특유의 묵직한 이물감이나 엠보싱 부담을 낮추면서 속건조 개선, 피부결 탄력, 자연스러운 볼륨 회복을 동시에 기대할 수 있습니다.',
    keyMechanism:
      '진피층 전반에 수분 매트릭스를 형성해 속당김을 잡아주고, 꺼진 볼·앞광대·눈밑 부위에 매끄러운 생기를 채워 줍니다.',
    idealFor: [
      '필러의 인위적인 볼륨감 대신 자연스러운 볼광·탄력을 원하는 경우',
      '피부 속건조와 잔주름, 칙칙한 피부결이 동시에 고민인 경우',
      '엠보싱·다운타임이 적어 빠른 일상 복귀가 필요한 직장인·예비신부',
    ],
    details: [
      { label: '시술 시간', value: '약 20 – 30분' },
      { label: '핵심 성분', value: '고·저분자 복합 히알루론산' },
      { label: '일상 복귀', value: '당일 세안 및 메이크업 가능' },
      { label: '권장 주기', value: '1개월 간격 2–3회 또는 맞춤 디자인' },
    ],
    imageSrc: '/src/assets/images/treatment_hilowave_1797023682348.jpg',
    imageAlt: '힐로웨이브 히알루론산 스킨부스터 이미지',
    videoConnection: '과한 성형 티 없이 피부 바탕의 탄력과 윤기를 끌어올리는 솔루션',
  },
  {
    id: 'radiesse',
    index: '03',
    name: '래디어스',
    englishName: 'Radiesse CaHA Collagen Booster',
    subtitle: '칼슘 미네랄 성분의 자가 콜라겐 재생과 견고한 윤곽 지지력',
    summary:
      '체내 미네랄과 동일한 칼슘 하이드록시아파타이트(CaHA) 성분이 즉각적인 지지력을 제공하는 동시에, 시간이 지날수록 피부 스스로 콜라겐과 엘라스틴을 생성하도록 유도하는 하이브리드 윤곽·탄력 부스터입니다.',
    keyMechanism:
      '턱끝·턱선·팔자 등 구조적 지지가 필요한 부위를 탄탄하게 받쳐 주어, 날렵하면서도 과장되지 않은 자연스러운 페이스 라인을 유지합니다.',
    idealFor: [
      '뾰족하거나 과장되지 않으면서도 선명한 턱끝·턱선을 원하는 경우',
      '시간이 지나며 무너진 하안면 탄력과 볼륨 지지력을 보강하고 싶은 경우',
      '오래 유지되는 자가 콜라겐 리모델링 효과를 선호하는 경우',
    ],
    details: [
      { label: '시술 시간', value: '약 20 – 30분' },
      { label: '핵심 기전', value: 'Type I · III 자가 콜라겐 생성 유도' },
      { label: '유지 기간', value: '개인차에 따라 약 12 – 18개월' },
      { label: '원장 포인트', value: '대한필러학회 전 회장 유재욱 원장의 해부학적 층별 디자인' },
    ],
    imageSrc: '/src/assets/images/treatment_radiesse_1797023680402.jpg',
    imageAlt: '래디어스 턱선 및 윤곽 콜라겐 시술 무드',
    videoConnection: '영상 속 과하지 않게 선명해진 턱끝·턱선 프로필 구현에 특화',
  },
  {
    id: 'ultherapy',
    index: '04',
    name: '울쎄라 리프팅',
    englishName: 'Ultherapy Precision HIFU Lifting',
    subtitle: '실시간 초음파 영상으로 SMAS 근막층을 정밀 타겟하는 비수술 리프팅',
    summary:
      '고강도 집속 초음파(HIFU) 에너지를 피부 가장 깊은 SMAS(근막)층까지 정확히 전달하여 느슨해진 조직을 수축·리프팅합니다. 실시간 초음파 모니터링(DeepSEE)으로 개인의 피부 두께를 확인하며 1샷 1샷 맞춤 에너지를 조사합니다.',
    keyMechanism:
      '동글동글 퍼져 보이는 하안면과 심부볼 라인의 근막을 탄탄하게 끌어올려, 살을 뺀 듯 슬림하고 정돈된 달걀형 V라인을 완성합니다.',
    idealFor: [
      '얼굴 윤곽이 둥글고 넓어 보여 슬림한 달걀형 라인을 원하는 경우',
      '이중턱, 심부볼, 무너진 턱선을 수술 없이 리프팅하고 싶은 경우',
      '볼 패임 걱정 없이 개인별 지방·근막 두께에 맞는 정밀 샷 설계가 필요한 경우',
    ],
    details: [
      { label: '시술 시간', value: '약 40 – 60분 (마취 시간 별도)' },
      { label: '타겟 깊이', value: '1.5mm · 3.0mm · 4.5mm SMAS층' },
      { label: '정품 인증', value: '정품 팁 · 실시간 초음파 영상 확인' },
      { label: '원장 포인트', value: '마취통증의학과 전문의의 통증 경감 맞춤 케어' },
    ],
    imageSrc: '/src/assets/images/treatment_ultherapy_1797023682958.jpg',
    imageAlt: '청담 바로미의원 울쎄라 리프팅 전용 진료실',
    videoConnection: '영상 속 둥근 얼굴형에서 슬림한 달걀형 윤곽으로 변화하는 핵심 리프팅',
  },
];

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'contour',
    timeSeconds: 0,
    timestampLabel: '00:00',
    title: '둥근 인상에서 슬림한 달걀형 윤곽으로',
    insight:
      '귀엽고 둥글던 얼굴 윤곽이 전반적으로 정돈되면서 슬림한 달걀형 V라인으로 변화한 포인트. 무리한 윤곽 변화가 아닌 라인 정리만으로도 세련미가 살아납니다.',
    recommendedTreatmentId: 'ultherapy',
    recommendedTreatmentLabel: '울쎄라 리프팅',
  },
  {
    id: 'lips',
    timeSeconds: 19,
    timestampLabel: '00:19',
    title: '입술 볼륨이 만드는 인중 단축과 하안면 비율',
    insight:
      '윗입술·아랫입술 볼륨을 미세하게 채우면 코와 입술 사이의 인중이 시각적으로 짧아 보입니다. 상대적으로 길어 보이던 하안면 비율이 균형을 되찾는 핵심 포인트입니다.',
    recommendedTreatmentId: 'lip-filler',
    recommendedTreatmentLabel: '입술필러',
  },
  {
    id: 'chin-profile',
    timeSeconds: 38,
    timestampLabel: '00:38',
    title: '날렵하지만 과하지 않은 턱끝·윤곽 포인트',
    insight:
      '턱끝의 볼륨을 지나치게 뾰족하거나 과장되지 않게 보완하면, 콧대와 입술, 턱끝으로 이어지는 측면 라인이 또렷해지면서 얼굴 전체가 한층 입체적으로 보입니다.',
    recommendedTreatmentId: 'radiesse',
    recommendedTreatmentLabel: '래디어스',
  },
  {
    id: 'harmony',
    timeSeconds: 53,
    timestampLabel: '00:53',
    title: '본래의 눈·코·입 구조를 살리는 높은 미적 감각',
    insight:
      '타고난 이목구비의 기본 밸런스를 해치지 않고 각 부위의 장점만을 극대화하는 디자인. 티 나지 않게 자연스러움을 유지하면서 인상의 완성도를 높이는 것이 바로미의 철학입니다.',
    recommendedTreatmentId: 'hilowave',
    recommendedTreatmentLabel: '힐로웨이브',
  },
];

export const SYNERGY_PLANS = [
  {
    title: '달걀형 V라인 · 윤곽 리프팅 코스',
    combination: '울쎄라 리프팅 + 래디어스',
    description:
      '울쎄라로 처진 근막층을 끌어올려 얼굴 여백을 줄이고, 래디어스로 턱끝·턱선의 구조적 지지력과 콜라겐 탄력을 보완합니다.',
  },
  {
    title: '인중 단축 · 생기 볼륨 쁘띠 코스',
    combination: '입술필러 + 힐로웨이브',
    description:
      '입술필러로 하안면과 인중의 황금 비율을 맞춘 뒤, 힐로웨이브로 건조함 없이 촉촉하고 매끄러운 피부 바탕을 더합니다.',
  },
  {
    title: '토탈 안티에이징 · 풀페이스 밸런스',
    combination: '울쎄라 + 래디어스 + 힐로웨이브',
    description:
      '깊은 층 탄력(SMAS)부터 진피 콜라겐, 표피 수분광채까지 3개 피부 층을 입체적으로 설계하는 유재욱 원장의 시그니처 프로그램입니다.',
  },
];

export const NAVER_CHANNELS: ChannelLink[] = [
  {
    id: 'naver-place',
    platform: 'NAVER MAP · PLACE',
    title: '청담 바로미의원 네이버 플레이스',
    description: '7호선 청담역 8번출구 138m 위치, 실시간 진료시간, 방문자 리뷰 및 길찾기 확인',
    href: 'https://map.naver.com/p/search/%EC%B2%AD%EB%8B%B4%20%EB%B0%94%EB%A1%9C%EB%AF%B8%EC%9D%98%EC%9B%90',
    actionLabel: '네이버 지도 열기',
  },
  {
    id: 'naver-blog',
    platform: 'NAVER BLOG',
    title: '유재욱 원장 시술 칼럼 · 블로그 후기',
    description: '입술필러 비율 설계, 힐로웨이브·래디어스·울쎄라 원리 및 칼럼 모아보기',
    href: 'https://section.blog.naver.com/Search/Post.naver?keyword=%EC%B2%AD%EB%8B%B4%20%EB%B0%94%EB%A1%9C%EB%AF%B8%EC%9D%98%EC%9B%90',
    actionLabel: '블로그 후기 보기',
  },
  {
    id: 'naver-cafe',
    platform: 'NAVER CAFE',
    title: '성형·피부 카페 실제 내원 후기',
    description: '여우야·성형·피부 커뮤니티 내 청담 바로미의원 시술 경험담 검색',
    href: 'https://section.cafe.naver.com/ca-fe/home/search/articles?q=%EC%B2%AD%EB%8B%B4%20%EB%B0%94%EB%A1%9C%EB%AF%B8%EC%9D%98%EC%9B%90',
    actionLabel: '카페 후기 검색',
  },
  {
    id: 'official-site',
    platform: 'OFFICIAL ARCHIVE',
    title: '청담 바로미의원 공식 홈페이지',
    description: 'varomi.net 공식 웹사이트에서 병원 소개 및 추가 진료 과목 확인',
    href: 'https://www.varomi.net',
    actionLabel: '공식 사이트 이동',
  },
];

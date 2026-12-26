/**
 * Simple & Clean Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 공개 스위치 ──
  // false: 링크를 열어도 빈 흰 페이지 (음악도 안 나옴)
  // true : 청첩장 공개  ← 공개할 때 이 줄만 true 로 바꾸고 저장
  open: false,

  // ── 초대장 열기 ──
  useCurtain: false, // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 카운트다운 (결혼식까지 D-day 타이머) ──
  useCountdown: false, // true: 표시, false: 숨김

  // ── 배경 음악 ──
  bgm: {
    enabled: true, // false면 버튼 숨김
    file: "audio/bgm.mp3", // 음악 파일 경로
    volume: 0.5, // 음량 (0 ~ 1)
  },

  // ── 갤러리 ──
  // images/gallery/ 에 1.jpg ~ N.jpg, images/gallery/thumb/ 에 동일 개수 썸네일
  // 사진 추가/제거 시 이 숫자만 맞춰주면 됨
  gallery: {
    count: 9,
    // 폴라로이드에서 보이는 위치 (기본: 사진 중앙)
    // 특정 사진만 바꾸려면 번호: "가로 세로" 로 적기. 예) 3: "center 20%" → 3번 사진을 조금 위쪽으로
    positions: {},
  },

  // ── 메인 (히어로) ──
  groom: {
    name: "전윤석",
    phone: "010-2669-4339",
    relation: "아들", // 가족 표시
    father: "전혜성",
    fatherPhone: "010-6488-8107",
    mother: "양영미",
    motherPhone: "010-2495-4339",
    fatherDeceased: false,
    motherDeceased: false,
  },

  bride: {
    name: "허운지",
    phone: "010-9109-2607",
    relation: "딸", // 가족 표시
    father: "허윤",
    fatherPhone: "010-3944-1277",
    mother: "정해심",
    motherPhone: "010-8344-1277",
    fatherDeceased: false,
    motherDeceased: false,
  },

  wedding: {
    date: "2027-03-27",
    time: "17:30",
    venue: "아펠가모 공덕",
    hall: "마리에홀",
    address: "서울시 마포구 마포대로 92, 효성해링턴스퀘어 B동 7층",
    tel: "",
    mapLinks: {
      kakao: "https://map.kakao.com/link/map/아펠가모 공덕,37.54232,126.95250",
      naver: "https://map.naver.com/p/search/아펠가모 공덕",
    },
  },

  // ── 네이버 지도 (Web Dynamic Map) ──
  naverMap: {
    clientId: "9lb1de89ap",
    lat: 37.54232,
    lng: 126.9525,
    zoom: 17,
  },

  // ── 오시는 길 - 교통 안내 ──
  transport: [
    {
      icon: "🚇",
      title: "지하철",
      desc: "공덕역 10번 출구 (경의중앙선, 공항철도) 도보 30초",
    },
    {
      icon: "🚌",
      title: "버스",
      desc: "공덕역(중) 하차: 160, 260, 600, 7013A, 7013B, 7611, 1002, 6015\n공덕역 10번출구 하차: 마포01, 마포02\n공덕전철역 하차: 마포10",
    },
    {
      icon: "🚗",
      title: "자가용",
      desc: "네비게이션 검색 시 '공덕역 10번 출구'로 검색하시면 주차장 입구 쪽으로 안내 됩니다.\n효성해링턴스퀘어 본 건물 주차 (2시간 무료)",
    },
    {
      icon: "🏷️",
      title: "안내",
      desc: "연회장은 7층에 위치해 있으며, 17:00 - 19:00 이용 가능합니다.\n웨딩홀 규정으로 축하 화환은 정중히 사양합니다.",
    },
  ],

  // ── 인사말 ──
  greeting: {
    content:
      "처음 만난 날은 봄이었습니다.\n\n서로 다른 듯했지만\n함께 걷는 길은 이상하게 잘 맞았고\n같이 있는 시간은 점점 더 즐거워졌습니다.\n\n많이 이야기하고 웃으며 지내다 보니\n문득 앞으로도 나란히 걷고 싶어졌습니다.\n\n그렇게 다시 맞이한 3월,\n저희의 새로운 봄에 초대합니다.",
  },

  // ── 우리의 이야기 ──
  story: {
    title: ".",
    content: ".",
  },

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      {
        role: "신랑",
        name: "전윤석",
        bank: "카카오뱅크",
        number: "3333-01-4664599",
      },
      {
        role: "아버지",
        name: "전혜성",
        bank: "농협",
        number: "352-1985-8972-53",
      },
      {
        role: "어머니",
        name: "양영미",
        bank: "농협",
        number: "352-1363-6967-63",
      },
    ],
    bride: [
      {
        role: "신부",
        name: "허운지",
        bank: "카카오뱅크",
        number: "3333-07-2897459",
      },
      {
        role: "아버지",
        name: "허윤",
        bank: "하나은행",
        number: "182-910830-11507",
      },
      {
        role: "어머니",
        name: "정해심",
        bank: "IBK기업은행",
        number: "075-011313-03-014",
      },
    ],
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "전윤석 & 허운지 결혼합니다.",
    description: "2027년 3월 27일 17시 30분 아펠가모 공덕 7층 마리에홀",
  },
};

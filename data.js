/* =========================================================
 * 오늘 뭐 입지? — 데이터 모음
 *  - 쇼핑몰 검색 URL
 *  - 색상(HEX) 사전
 *  - 16가지 퍼스널컬러별 추천/비추천 색 (웹 검색 자료 기반 정리)
 *  - 상·하의·신발 색 조합 (패션 매거진/컬러 분석 자료 기반 정리)
 *  - 기온/장소별 아이템 풀 (shape: 일러스트 모양)
 * ========================================================= */

/* ---------- 쇼핑몰 ---------- */
// 각 쇼핑몰의 "검색 결과" 페이지로 이동합니다. 검색 결과에서 상품을 누르면 상세(구매) 페이지로 이동해요.
const SHOPS = [
  {
    id: "musinsa", name: "무신사", color: "#000000",
    url: (kw, g) => `https://www.musinsa.com/search/goods?keyword=${encodeURIComponent(kw)}&gf=${g === "m" ? "M" : g === "f" ? "F" : "A"}`,
  },
  {
    id: "zigzag", name: "지그재그", color: "#FA5A91", womenOnly: true,
    url: (kw) => `https://zigzag.kr/search?keyword=${encodeURIComponent(kw)}`,
  },
  {
    id: "ably", name: "에이블리", color: "#FF3D5A", womenOnly: true,
    url: (kw) => `https://m.a-bly.com/search?keyword=${encodeURIComponent(kw)}`,
  },
  {
    id: "29cm", name: "29CM", color: "#1A1A1A",
    url: (kw) => `https://www.29cm.co.kr/store/search?keyword=${encodeURIComponent(kw)}`,
  },
];

/* ---------- 색상 사전 ---------- */
const COLORS = {
  // 뉴트럴
  "화이트": "#FFFFFF", "퓨어화이트": "#FFFFFF", "오프화이트": "#F7F4EC", "아이보리": "#F6F0E1",
  "크림": "#F3E7C9", "라이트베이지": "#E8DCC4", "베이지": "#D9C3A0", "피치베이지": "#E9C2A6",
  "토프": "#A0907E", "웜그레이": "#A9A196", "라이트그레이": "#D3D5D9", "그레이": "#9A9CA1",
  "쿨그레이": "#8E949C", "실버그레이": "#B9BEC6", "슬레이트그레이": "#6C7682", "차콜": "#3A3B3F",
  "블랙": "#111111",
  // 브라운
  "라이트카멜": "#D2AE7F", "카멜": "#C19A6B", "모카": "#8A6A54", "브라운": "#7B5134",
  "로즈브라운": "#9C6E6A", "다크브라운": "#4A3324", "초콜릿": "#3E2A1F",
  // 레드·핑크·오렌지
  "코랄": "#FF7F66", "코랄핑크": "#F8A39B", "더스티코랄": "#D98C7A", "피치": "#FFC3A0",
  "라이트피치": "#FFD8C2", "살몬핑크": "#F5A08A", "토마토레드": "#E5432F", "브릭레드": "#A23E2E",
  "러스트": "#A8502A", "테라코타": "#C2603F", "오렌지": "#F08A24", "펌킨": "#D9731F",
  "체리레드": "#C8102E", "버건디": "#7E1F2D", "와인": "#6D2133", "라즈베리": "#B0305C",
  "딥로즈": "#B85A78", "로즈핑크": "#E8A0B4", "더스티핑크": "#D3A2A8", "베이비핑크": "#F6C9D3",
  "아이시핑크": "#F4DDE8", "핫핑크": "#E5338A", "푸시아": "#C2187A",
  // 옐로우·그린
  "페일옐로우": "#FAF0B4", "라이트옐로우": "#FBE7A1", "브라이트옐로우": "#FFD43B", "레몬옐로우": "#F4E04D",
  "골든옐로우": "#E9B53C", "머스터드": "#D4A017", "골드": "#C89B3C",
  "연두": "#B5D98A", "애플그린": "#8CCB5E", "세이지": "#A7B49A", "올리브": "#7A7A3A",
  "카키": "#6B6B3D", "다크올리브": "#4F5229", "딥그린": "#2F5D46", "에메랄드": "#0F8A6A",
  "민트": "#A8E0CF", "블루그린": "#3E9E9A", "틸": "#2E7C7A", "터콰이즈": "#21B3B3",
  // 블루·퍼플
  "아쿠아블루": "#6EC5D8", "아이시블루": "#DCEBF7", "파우더블루": "#B8D0EB", "스카이블루": "#9CC9EA",
  "더스티블루": "#8EA3B8", "미디엄블루": "#5B84C4", "스틸블루": "#5B7591", "로열블루": "#2350B8",
  "소프트네이비": "#3E4F73", "네이비": "#1F2A44", "다크네이비": "#141C33",
  "라일락": "#C9B5DD", "라벤더": "#C8B6E2", "모브": "#A88AA0", "플럼": "#6E3B5C",
  "퍼플": "#6A3FA0", "딥퍼플": "#4B2A5E",
  // 데님 워싱
  "연청": "#A9C3DE", "중청": "#6E8FB8", "진청": "#2F4A72", "흑청": "#2B2E35",
};

/* ---------- 퍼스널컬러 (16타입) ----------
 * 계절(봄·여름·가을·겨울) × 4가지 세부 톤.
 * 명도(라이트/딥)·채도(브라이트/뮤트)·대표 톤(트루)·강한 대비(스트롱) 기준으로 세분화.
 * 참고: Vogue Korea 퍼스널 컬러 색 조합, Kettlewell Colours·Roberta Style Lee 16/12 시즌 가이드,
 *       allure Korea 딥톤 기사 등 (타입 명칭·색은 진단 기관마다 조금씩 다를 수 있어요)
 */
const SEASONS = {
  spring: { label: "봄 웜", emoji: "🌸", desc: "노란기 도는 밝고 따뜻한 색" },
  summer: { label: "여름 쿨", emoji: "🌊", desc: "푸른기 도는 부드럽고 시원한 색" },
  autumn: { label: "가을 웜", emoji: "🍂", desc: "깊고 차분한 어스톤" },
  winter: { label: "겨울 쿨", emoji: "❄️", desc: "선명하고 대비가 강한 차가운 색" },
};

const PERSONAL_COLORS = {
  /* 🌸 봄 웜 */
  sp_light: {
    season: "spring", tone: "라이트", label: "봄 웜 라이트", emoji: "🌸", short: "맑은 파스텔",
    desc: "밝고 맑은 파스텔 웜톤. 고명도·중저채도로 노란기가 살짝 도는 가벼운 색",
    best: ["아이보리", "라이트피치", "페일옐로우", "코랄핑크", "연두", "아쿠아블루", "라이트베이지", "크림"],
    avoid: ["블랙", "버건디", "차콜", "다크브라운"],
    tip: "무겁고 어두운 색은 얼굴을 칙칙하게 만들어요. 블랙 대신 라이트베이지·카멜, 흰색은 아이보리로 골라보세요.",
  },
  sp_bright: {
    season: "spring", tone: "브라이트", label: "봄 웜 브라이트", emoji: "🌸", short: "쨍한 비비드",
    desc: "선명하고 생기 있는 웜톤. 고채도의 맑은 원색이 잘 어울려요",
    best: ["코랄", "오렌지", "브라이트옐로우", "애플그린", "터콰이즈", "토마토레드", "아이보리", "카멜"],
    avoid: ["그레이", "더스티핑크", "차콜", "모브"],
    tip: "회색빛 도는 뮤트 컬러보다 쨍한 색이 이목구비를 살려줘요. 컬러 아이템 하나에 아이보리로 정리하면 세련돼요.",
  },
  sp_true: {
    season: "spring", tone: "트루", label: "봄 웜 트루", emoji: "🌸", short: "화사한 정석",
    desc: "노란기·오렌지기가 도는 따뜻하고 화사한 정석 봄 컬러",
    best: ["피치", "살몬핑크", "골든옐로우", "코랄", "연두", "카멜", "아이보리", "라이트베이지"],
    avoid: ["블랙", "푸시아", "라벤더", "실버그레이"],
    tip: "붉은기보다 노란기 도는 색이 안색을 환하게 해요. 블랙 대신 브라운·카멜을 써보세요.",
  },
  sp_mute: {
    season: "spring", tone: "뮤트", label: "봄 웜 뮤트", emoji: "🌸", short: "은은한 소프트",
    desc: "회기가 살짝 섞인 부드러운 웜톤. 차분한 피치·베이지 계열",
    best: ["피치베이지", "살몬핑크", "라이트카멜", "세이지", "웜그레이", "크림", "더스티코랄", "토프"],
    avoid: ["블랙", "푸시아", "로열블루", "퓨어화이트"],
    tip: "너무 쨍하거나 차가운 색보다 한 톤 눌러진 웜 컬러가 편안하고 고급스러워 보여요.",
  },
  /* 🌊 여름 쿨 */
  su_light: {
    season: "summer", tone: "라이트", label: "여름 쿨 라이트", emoji: "🌊", short: "맑은 파스텔",
    desc: "고명도·저채도의 밝고 맑은 쿨 파스텔",
    best: ["베이비핑크", "라벤더", "파우더블루", "민트", "라이트그레이", "오프화이트", "스카이블루", "라일락"],
    avoid: ["블랙", "오렌지", "머스터드", "다크브라운"],
    tip: "회기가 적고 밝은 파스텔 위주로 고르세요. 어두운 색은 하의·신발에만 써도 충분해요.",
  },
  su_bright: {
    season: "summer", tone: "브라이트", label: "여름 쿨 브라이트", emoji: "🌊", short: "산뜻한 클리어",
    desc: "맑고 산뜻한 쿨톤. 중~고채도의 깨끗한 블루·핑크",
    best: ["로즈핑크", "라즈베리", "스카이블루", "미디엄블루", "블루그린", "라벤더", "퓨어화이트", "소프트네이비"],
    avoid: ["오렌지", "카키", "머스터드", "카멜"],
    tip: "푸른기 도는 깨끗한 색이 피부를 맑게 보이게 해요. 노란기 강한 어스톤은 피하는 게 좋아요.",
  },
  su_true: {
    season: "summer", tone: "트루", label: "여름 쿨 트루", emoji: "🌊", short: "시원한 정석",
    desc: "푸른기가 도는 시원하고 부드러운 정석 여름 컬러",
    best: ["로즈핑크", "파우더블루", "라벤더", "딥로즈", "소프트네이비", "쿨그레이", "오프화이트", "민트"],
    avoid: ["오렌지", "브라운", "골드", "카키"],
    tip: "쨍한 원색보다 회색이 살짝 섞인 파스텔이 얼굴을 맑아 보이게 해요. 같은 계열 명도 차이(톤온톤)도 잘 어울려요.",
  },
  su_mute: {
    season: "summer", tone: "뮤트", label: "여름 쿨 뮤트", emoji: "🌊", short: "차분한 그레이시",
    desc: "회보라·잿빛 블루·로즈 브라운처럼 톤다운된 쿨 컬러",
    best: ["모브", "더스티핑크", "더스티블루", "로즈브라운", "쿨그레이", "슬레이트그레이", "세이지", "소프트네이비"],
    avoid: ["오렌지", "브라이트옐로우", "블랙", "퓨어화이트"],
    tip: "비비드한 원색은 얼굴보다 옷이 먼저 보여요. 회기 있는 색끼리 톤온톤으로 맞추면 우아해 보여요.",
  },
  /* 🍂 가을 웜 */
  au_mute: {
    season: "autumn", tone: "뮤트", label: "가을 웜 뮤트", emoji: "🍂", short: "부드러운 어스",
    desc: "부드럽고 차분한 저채도 어스톤. 베이지·카키·토프 계열",
    best: ["베이지", "토프", "카키", "세이지", "모카", "더스티코랄", "크림", "올리브"],
    avoid: ["블랙", "푸시아", "로열블루", "퓨어화이트"],
    tip: "선명한 색보다 자연스러운 뉴트럴 어스톤이 편안해요. 블랙 대신 모카·토프로 무게감을 주세요.",
  },
  au_true: {
    season: "autumn", tone: "트루", label: "가을 웜 트루", emoji: "🍂", short: "따뜻한 정석",
    desc: "깊고 따뜻한 정석 가을. 카멜·머스터드·테라코타",
    best: ["카멜", "브라운", "머스터드", "테라코타", "올리브", "펌킨", "크림", "카키"],
    avoid: ["푸시아", "라벤더", "실버그레이", "퓨어화이트"],
    tip: "테라코타·머스터드·올리브 같은 어스톤이 가장 안전해요. 흰색은 크림으로, 블랙은 다크 브라운으로 바꿔보세요.",
  },
  au_deep: {
    season: "autumn", tone: "딥", label: "가을 웜 딥", emoji: "🍂", short: "짙은 딥톤",
    desc: "짙고 묵직한 웜톤. 다크브라운·버건디·딥그린",
    best: ["다크브라운", "초콜릿", "버건디", "딥그린", "다크올리브", "러스트", "틸", "머스터드"],
    avoid: ["베이비핑크", "라벤더", "파우더블루", "퓨어화이트"],
    tip: "가벼운 파스텔보다 깊은 색이 얼굴에 힘을 줘요. 딥그린·버건디는 가을 딥의 대표 포인트 컬러예요.",
  },
  au_strong: {
    season: "autumn", tone: "스트롱", label: "가을 웜 스트롱", emoji: "🍂", short: "강렬한 대비",
    desc: "선명하고 강한 웜톤. 대비가 있는 러스트·브릭레드·틸",
    best: ["러스트", "브릭레드", "펌킨", "골드", "딥그린", "틸", "카멜", "다크브라운"],
    avoid: ["더스티핑크", "라벤더", "실버그레이", "베이비핑크"],
    tip: "레드 × 그린처럼 대비가 큰 조합도 잘 소화해요. 흐릿한 파스텔은 오히려 얼굴이 흐려 보일 수 있어요.",
  },
  /* ❄️ 겨울 쿨 */
  wi_bright: {
    season: "winter", tone: "브라이트", label: "겨울 쿨 브라이트", emoji: "❄️", short: "쨍한 원색",
    desc: "쨍하고 선명한 쿨 원색·비비드. 블랙 & 화이트 대비",
    best: ["퓨어화이트", "블랙", "체리레드", "핫핑크", "로열블루", "에메랄드", "레몬옐로우", "아이시블루"],
    avoid: ["베이지", "카멜", "머스터드", "토프"],
    tip: "선명한 원색이나 형광빛 컬러도 잘 소화해요. 올블랙 코디에 브라이트 컬러 하나로 포인트를 주세요.",
  },
  wi_true: {
    season: "winter", tone: "트루", label: "겨울 쿨 트루", emoji: "❄️", short: "차가운 정석",
    desc: "차갑고 대비가 강한 정석 겨울. 블랙·화이트·보석톤",
    best: ["블랙", "퓨어화이트", "네이비", "로열블루", "와인", "푸시아", "실버그레이", "아이시핑크"],
    avoid: ["베이지", "카멜", "오렌지", "피치"],
    tip: "블랙 & 화이트처럼 명도 대비를 크게 주면 이목구비가 또렷해 보여요. 애매한 중간톤보다 선명한 색을 추천해요.",
  },
  wi_deep: {
    season: "winter", tone: "딥", label: "겨울 쿨 딥", emoji: "❄️", short: "깊은 다크",
    desc: "어둡고 깊은 쿨톤. 다크네이비·와인·딥퍼플",
    best: ["블랙", "다크네이비", "차콜", "와인", "딥퍼플", "에메랄드", "플럼", "퓨어화이트"],
    avoid: ["피치", "라이트옐로우", "카멜", "베이지"],
    tip: "어두운 쿨 컬러가 가장 잘 어울려요. 전체를 어둡게 입을 땐 퓨어화이트 이너로 대비를 주세요.",
  },
  wi_mute: {
    season: "winter", tone: "뮤트", label: "겨울 쿨 뮤트", emoji: "❄️", short: "부드러운 쿨",
    desc: "부드럽고 차분한 겨울. 더스티 블루·슬레이트 그레이·차콜",
    best: ["슬레이트그레이", "차콜", "더스티블루", "스틸블루", "플럼", "쿨그레이", "오프화이트", "네이비"],
    avoid: ["오렌지", "머스터드", "레몬옐로우", "카멜"],
    tip: "쨍한 원색보다 회색이 섞인 차가운 색이 세련돼 보여요. 차콜·슬레이트를 기본으로 블루 계열을 더해보세요.",
  },
  none: {
    season: null, tone: "", label: "잘 모르겠어요", emoji: "🤍", short: "무난한 베이직",
    desc: "누구에게나 무난한 뉴트럴·베이직 컬러 위주로 추천",
    best: ["화이트", "네이비", "그레이", "베이지", "블랙", "연청"],
    avoid: [],
    tip: "얼굴과 가까운 상의는 화이트·아이보리처럼 밝은 뉴트럴로, 포인트 컬러는 가방·신발 같은 소품에 써보세요.",
  },
};
const PC_LEGACY = { spring: "sp_true", summer: "su_true", autumn: "au_true", winter: "wi_true" }; // 예전 4타입 저장값 변환

/* ---------- 색 조합 꿀팁 (검색 자료 정리) ---------- */
const COLOR_TIPS = [
  { icon: "🎭", title: "주인공 하나, 나머지는 조연", text: "컬러 아이템이 두 개 이상이면 한 가지 색만 주인공으로 두고 나머지는 뉴트럴로 받쳐주세요." },
  { icon: "🤍", title: "흰색으로 밸런스", text: "어울리는 두 색을 옷·가방·신발에 나눠 쓰고, 흰색으로 전체 균형을 잡으면 실패가 적어요." },
  { icon: "🎚️", title: "톤온톤은 명도 차이로", text: "같은 계열끼리 맞출 땐 하늘색 + 네이비처럼 밝기 차이를 주면 밋밋하지 않아요." },
  { icon: "🌰", title: "입문은 어스톤", text: "테라코타·머스터드·버건디·올리브 같은 자연의 색은 서로 잘 섞여서 컬러 입문용으로 안전해요." },
  { icon: "🙂", title: "퍼스널컬러는 상의부터", text: "얼굴과 가깝고 면적이 넓은 상의 색이 안색에 가장 큰 영향을 줘요. 하의는 자유롭게!" },
  { icon: "🟫", title: "브라운은 짝꿍에 따라", text: "브라운에 아이보리·라이트그레이를 더하면 담백하게, 블랙과 함께하면 선명하고 세련되게." },
];

/* ---------- 상·하의·신발 색 조합 ----------
 * C(상의, 하의, 아우터, 신발, 데님워싱, [어울리는 퍼스널컬러], [기분], 설명)
 */
function C(top, bottom, outer, shoes, denim, pcs, moods, desc) {
  return { name: `${top} × ${bottom}`, top, bottom, outer, shoes, denim, pcs, moods, desc };
}
const COMBOS = [
  // 🌸 봄 웜 라이트
  C("라이트피치", "아이보리", "라이트베이지", "화이트", "연청", ["sp_light", "sp_true"], ["romantic", "calm"], "복숭앗빛 상의를 아이보리로 받쳐 화사하고 부드럽게."),
  C("페일옐로우", "화이트", "아이보리", "화이트", "연청", ["sp_light"], ["bright", "comfy"], "옅은 노랑에 화이트·연청을 더한 산뜻한 봄 라이트 정석."),
  C("코랄핑크", "라이트베이지", "크림", "화이트", "연청", ["sp_light"], ["romantic"], "사랑스러운 코랄핑크와 라이트베이지의 톤온톤."),
  C("아쿠아블루", "크림", "라이트베이지", "베이지", "연청", ["sp_light", "sp_bright"], ["bright", "calm"], "맑은 아쿠아블루에 크림을 더해 시원하면서 따뜻하게."),
  // 🌸 봄 웜 브라이트
  C("코랄", "아이보리", "카멜", "화이트", "연청", ["sp_bright", "sp_true"], ["bright", "romantic"], "생기 있는 코랄을 주인공으로, 아이보리로 깔끔하게."),
  C("터콰이즈", "아이보리", "아이보리", "화이트", "중청", ["sp_bright"], ["bright"], "선명한 터콰이즈를 아이보리로 정리해 경쾌하게."),
  C("토마토레드", "크림", "카멜", "카멜", "중청", ["sp_bright"], ["bright", "chic"], "쨍한 토마토레드에 크림·카멜로 따뜻한 대비."),
  C("브라이트옐로우", "연청", "아이보리", "화이트", "연청", ["sp_bright"], ["bright", "comfy"], "밝은 노랑 + 연청 데님, 봄 브라이트의 활기찬 데일리룩."),
  C("애플그린", "베이지", "아이보리", "화이트", "중청", ["sp_bright", "sp_light"], ["bright"], "상큼한 애플그린을 베이지가 안정감 있게 잡아줘요."),
  // 🌸 봄 웜 트루
  C("피치", "라이트베이지", "카멜", "카멜", "연청", ["sp_true", "sp_light"], ["romantic", "calm"], "피치와 베이지의 따뜻한 톤온톤 조합."),
  C("골든옐로우", "카멜", "아이보리", "브라운", "중청", ["sp_true"], ["bright"], "골든옐로우와 카멜로 햇살 같은 웜 무드."),
  C("살몬핑크", "크림", "크림", "베이지", "연청", ["sp_true", "sp_mute"], ["romantic"], "로맨틱한 살몬핑크와 크림의 부드러운 매치."),
  C("아이보리", "카멜", "카멜", "브라운", "중청", ["sp_true", "au_true", "sp_mute"], ["calm", "chic"], "웜톤 베이직의 정석. 깔끔하고 고급스러워요."),
  C("연두", "베이지", "아이보리", "화이트", "중청", ["sp_true", "sp_light"], ["bright"], "봄 느낌 가득한 연두를 베이지가 차분하게."),
  // 🌸 봄 웜 뮤트
  C("피치베이지", "웜그레이", "라이트카멜", "베이지", "연청", ["sp_mute"], ["calm", "comfy"], "회기 섞인 피치베이지와 웜그레이로 은은하게."),
  C("세이지", "크림", "베이지", "베이지", "중청", ["sp_mute", "au_mute"], ["calm", "comfy"], "차분한 세이지 그린에 크림을 더한 내추럴 무드."),
  C("더스티코랄", "라이트베이지", "라이트카멜", "카멜", "연청", ["sp_mute", "au_mute"], ["romantic", "calm"], "한 톤 눌러진 코랄로 부드럽고 성숙하게."),
  C("크림", "토프", "라이트카멜", "브라운", "중청", ["sp_mute", "au_mute"], ["chic", "calm"], "크림 + 토프의 세련된 뉴트럴 톤온톤."),
  // 🌊 여름 쿨 라이트
  C("라벤더", "라이트그레이", "오프화이트", "화이트", "연청", ["su_light", "su_true"], ["romantic", "calm"], "은은한 라벤더를 라이트그레이가 차분하게 정리."),
  C("베이비핑크", "오프화이트", "라이트그레이", "화이트", "연청", ["su_light"], ["romantic"], "여리여리한 베이비핑크와 오프화이트."),
  C("파우더블루", "오프화이트", "소프트네이비", "화이트", "연청", ["su_light", "su_true"], ["calm", "comfy"], "맑고 깨끗한 쿨톤 파스텔 조합."),
  C("민트", "라이트그레이", "오프화이트", "화이트", "연청", ["su_light"], ["bright"], "청량한 민트에 라이트그레이로 시원하게."),
  C("라일락", "연청", "오프화이트", "화이트", "연청", ["su_light"], ["bright", "romantic"], "라일락 + 연청 데님으로 가볍고 사랑스럽게."),
  // 🌊 여름 쿨 브라이트
  C("라즈베리", "오프화이트", "소프트네이비", "화이트", "연청", ["su_bright"], ["bright", "romantic"], "선명한 라즈베리 핑크를 오프화이트로 깔끔하게."),
  C("스카이블루", "소프트네이비", "소프트네이비", "화이트", "진청", ["su_bright", "su_true", "none"], ["calm", "chic"], "하늘색 + 네이비, 명도 차이를 준 블루 톤온톤."),
  C("블루그린", "화이트", "라이트그레이", "화이트", "연청", ["su_bright"], ["bright"], "푸른빛 그린은 여름 쿨에게도 안성맞춤. 화이트로 산뜻하게."),
  C("로즈핑크", "연청", "라이트그레이", "화이트", "연청", ["su_bright", "su_true"], ["bright", "romantic"], "로즈핑크 + 연청 데님의 화사한 쿨 데일리룩."),
  C("미디엄블루", "화이트", "소프트네이비", "화이트", "중청", ["su_bright"], ["calm", "bright"], "깨끗한 블루와 화이트로 시원하고 단정하게."),
  // 🌊 여름 쿨 트루
  C("로즈핑크", "그레이", "라이트그레이", "화이트", "중청", ["su_true"], ["romantic"], "로즈핑크는 그레이와 만날 때 가장 세련돼 보여요."),
  C("딥로즈", "쿨그레이", "소프트네이비", "화이트", "중청", ["su_true", "su_mute"], ["romantic", "chic"], "차분한 딥로즈를 쿨그레이로 우아하게."),
  C("라이트그레이", "소프트네이비", "그레이", "화이트", "진청", ["su_true", "su_mute"], ["calm", "chic"], "차분하고 단정한 오피스룩에 좋아요."),
  C("민트", "쿨그레이", "오프화이트", "화이트", "중청", ["su_true"], ["bright", "calm"], "민트 + 쿨그레이로 시원하고 편안하게."),
  // 🌊 여름 쿨 뮤트
  C("모브", "쿨그레이", "슬레이트그레이", "화이트", "중청", ["su_mute", "wi_mute"], ["calm", "romantic"], "회보라 + 쿨그레이, 여름 뮤트의 차분한 정석."),
  C("더스티블루", "오프화이트", "소프트네이비", "화이트", "연청", ["su_mute"], ["calm", "comfy"], "잿빛 블루를 오프화이트로 맑게 정리."),
  C("더스티핑크", "로즈브라운", "쿨그레이", "로즈브라운", "중청", ["su_mute"], ["romantic"], "더스티핑크와 로즈브라운의 부드러운 톤온톤."),
  C("세이지", "슬레이트그레이", "오프화이트", "화이트", "중청", ["su_mute"], ["comfy", "calm"], "회기 있는 세이지와 슬레이트로 편안하게."),
  // 🍂 가을 웜 뮤트
  C("베이지", "카키", "토프", "브라운", "중청", ["au_mute"], ["comfy", "calm"], "베이지 + 카키로 자연스러운 어스톤 데일리룩."),
  C("모카", "크림", "카멜", "브라운", "중청", ["au_mute", "au_true"], ["calm", "chic"], "모카와 크림의 부드러운 커피 톤."),
  C("더스티코랄", "토프", "베이지", "카멜", "중청", ["au_mute"], ["romantic"], "더스티코랄 포인트에 토프로 차분하게."),
  C("올리브", "베이지", "카멜", "브라운", "중청", ["au_mute", "au_true"], ["calm", "comfy"], "실패 없는 올리브 × 베이지 어스톤 조합."),
  // 🍂 가을 웜 트루
  C("크림", "브라운", "카멜", "브라운", "진청", ["au_true"], ["calm", "chic"], "카멜·브라운 톤온톤으로 따뜻하고 고급스럽게."),
  C("머스터드", "브라운", "브라운", "브라운", "진청", ["au_true", "au_deep"], ["bright", "comfy"], "머스터드 포인트로 경쾌한 가을 무드."),
  C("테라코타", "크림", "브라운", "브라운", "중청", ["au_true", "au_strong"], ["bright", "romantic"], "따뜻한 테라코타를 크림이 부드럽게 받쳐줘요."),
  C("크림", "카키", "카키", "브라운", "진청", ["au_true", "au_mute"], ["comfy", "chic"], "카키와 크림으로 내추럴하면서 멋스럽게."),
  // 🍂 가을 웜 딥
  C("버건디", "베이지", "카멜", "초콜릿", "진청", ["au_deep", "au_true"], ["chic", "romantic"], "깊은 버건디로 분위기 있게, 베이지로 가볍게."),
  C("딥그린", "크림", "다크브라운", "다크브라운", "진청", ["au_deep", "au_strong"], ["chic", "calm"], "가을 웜에게 잘 받는 딥그린을 크림으로 부드럽게."),
  C("러스트", "다크올리브", "다크브라운", "초콜릿", "진청", ["au_deep"], ["chic", "bright"], "러스트와 다크올리브, 깊이 있는 어스톤 대비."),
  C("다크브라운", "아이보리", "카멜", "다크브라운", "진청", ["au_deep"], ["calm", "chic"], "브라운에 아이보리를 더해 담백하고 편안하게."),
  // 🍂 가을 웜 스트롱
  C("브릭레드", "크림", "다크브라운", "다크브라운", "진청", ["au_strong"], ["bright", "romantic"], "강렬한 브릭레드를 크림으로 정돈."),
  C("틸", "카멜", "다크브라운", "브라운", "진청", ["au_strong", "au_deep"], ["chic", "bright"], "틸 × 카멜, 보색에 가까운 세련된 대비."),
  C("펌킨", "다크브라운", "카멜", "다크브라운", "진청", ["au_strong", "au_true"], ["bright", "comfy"], "펌킨 오렌지와 다크브라운의 진한 가을 무드."),
  C("골드", "초콜릿", "카멜", "초콜릿", "진청", ["au_strong"], ["bright", "chic"], "골드 컬러 상의로 고급스러운 포인트."),
  // ❄️ 겨울 쿨 브라이트
  C("체리레드", "블랙", "블랙", "블랙", "흑청", ["wi_bright", "wi_true"], ["bright", "chic"], "선명한 레드 + 블랙, 강렬한 대비."),
  C("핫핑크", "화이트", "블랙", "화이트", "연청", ["wi_bright"], ["bright", "romantic"], "쨍한 핫핑크를 화이트로 깨끗하게."),
  C("로열블루", "블랙", "차콜", "블랙", "흑청", ["wi_bright", "wi_true"], ["bright", "chic"], "브라이트 블루는 블랙과 만나면 차분해져요."),
  C("에메랄드", "블랙", "블랙", "블랙", "흑청", ["wi_bright", "wi_deep"], ["bright", "chic"], "보석톤 에메랄드로 세련된 포인트."),
  C("아이시블루", "네이비", "네이비", "화이트", "진청", ["wi_bright"], ["calm"], "얼음처럼 맑은 아이시블루와 네이비."),
  // ❄️ 겨울 쿨 트루
  C("퓨어화이트", "블랙", "블랙", "블랙", "흑청", ["wi_true", "wi_bright", "none"], ["chic"], "명도 대비가 가장 큰 모노톤. 겨울 쿨의 정석."),
  C("퓨어화이트", "네이비", "네이비", "화이트", "진청", ["wi_true", "su_bright", "none"], ["calm", "chic"], "단정하고 깔끔한 클래식 조합."),
  C("푸시아", "블랙", "블랙", "블랙", "흑청", ["wi_true", "wi_bright"], ["bright", "romantic"], "강렬한 푸시아 포인트, 나머지는 블랙으로."),
  C("아이시핑크", "차콜", "차콜", "블랙", "흑청", ["wi_true"], ["romantic", "calm"], "차가운 아이시핑크를 차콜로 또렷하게."),
  C("실버그레이", "네이비", "네이비", "화이트", "진청", ["wi_true", "wi_mute"], ["calm"], "차갑고 차분한 쿨톤 무채색 조합."),
  // ❄️ 겨울 쿨 딥
  C("와인", "차콜", "차콜", "블랙", "흑청", ["wi_deep", "wi_true"], ["romantic", "chic"], "쿨한 와인 컬러로 성숙하고 분위기 있게."),
  C("딥퍼플", "블랙", "블랙", "블랙", "흑청", ["wi_deep"], ["chic", "romantic"], "딥퍼플 + 블랙, 신비로운 다크 무드."),
  C("퓨어화이트", "다크네이비", "다크네이비", "블랙", "진청", ["wi_deep"], ["calm", "chic"], "어두운 네이비에 화이트 이너로 선명한 대비."),
  C("에메랄드", "차콜", "블랙", "블랙", "흑청", ["wi_deep"], ["bright", "chic"], "깊은 에메랄드와 차콜로 고급스럽게."),
  // ❄️ 겨울 쿨 뮤트
  C("슬레이트그레이", "차콜", "차콜", "블랙", "흑청", ["wi_mute"], ["calm", "chic"], "슬레이트와 차콜의 차분한 그라데이션."),
  C("더스티블루", "차콜", "네이비", "블랙", "진청", ["wi_mute", "su_mute"], ["calm"], "더스티블루 + 차콜, 부드러운 겨울 무드."),
  C("스틸블루", "오프화이트", "차콜", "화이트", "진청", ["wi_mute"], ["calm", "comfy"], "차가운 스틸블루를 오프화이트로 가볍게."),
  C("플럼", "쿨그레이", "차콜", "블랙", "흑청", ["wi_mute", "wi_deep"], ["romantic", "chic"], "플럼과 쿨그레이로 은은한 분위기."),
  // 🤍 베이직 (누구나)
  C("화이트", "베이지", "네이비", "화이트", "연청", ["none"], ["comfy", "bright"], "흰 티 + 베이지/연청, 가장 무난한 데일리 조합."),
  C("그레이", "블랙", "차콜", "블랙", "흑청", ["none"], ["chic", "calm"], "시크한 무채색 그라데이션."),
  C("블랙", "베이지", "베이지", "블랙", "흑청", ["none"], ["chic", "calm"], "가장 흔하지만 가장 실패 없는 베이지 + 블랙."),
  C("네이비", "베이지", "베이지", "화이트", "연청", ["none"], ["calm", "comfy"], "단정하면서 부드러운 클래식 캐주얼."),
  C("스카이블루", "베이지", "아이보리", "화이트", "연청", ["none"], ["bright", "comfy"], "5:5로 배치하면 산뜻함과 안정감을 동시에."),
];

/* ---------- 장소 / 기분 ---------- */
const PLACES = {
  office: { label: "출근·오피스", emoji: "💼" },
  date: { label: "데이트", emoji: "💕" },
  campus: { label: "학교·캠퍼스", emoji: "🎒" },
  travel: { label: "여행·나들이", emoji: "🧳" },
  active: { label: "운동·액티브", emoji: "🏃" },
  home: { label: "집앞·동네", emoji: "🏠" },
  party: { label: "모임·파티", emoji: "🥂" },
  formal: { label: "격식·하객", emoji: "🎩" },
};

const MOODS = {
  calm: { label: "차분하게", emoji: "😌" },
  bright: { label: "활기차게", emoji: "😆" },
  romantic: { label: "로맨틱하게", emoji: "🥰" },
  chic: { label: "시크하게", emoji: "😎" },
  comfy: { label: "편안하게", emoji: "🧸" },
};

/* ---------- 기온 단계 (체감온도 기준, 일반적인 기온별 옷차림 가이드) ---------- */
// lv 0(더움) ~ 7(매우 추움)
const TEMP_LEVELS = [
  { lv: 0, min: 28, label: "무더위", hint: "민소매·반팔·반바지·린넨" },
  { lv: 1, min: 23, label: "더움", hint: "반팔·얇은 셔츠·면바지" },
  { lv: 2, min: 20, label: "따뜻함", hint: "긴팔티·얇은 가디건·면바지" },
  { lv: 3, min: 17, label: "선선함", hint: "얇은 니트·맨투맨·가디건" },
  { lv: 4, min: 12, label: "쌀쌀함", hint: "자켓·가디건·청바지" },
  { lv: 5, min: 9, label: "꽤 쌀쌀함", hint: "트렌치코트·니트·자켓" },
  { lv: 6, min: 5, label: "추움", hint: "코트·가죽자켓·니트·히트텍" },
  { lv: 7, min: -99, label: "매우 추움", hint: "패딩·두꺼운 코트·목도리" },
];

/* ---------- 아이템 풀 ----------
 * lv: [최소, 최대] 기온 단계 / places: "all" 또는 배열 / g: "all" | "f" | "m"
 * shape: 일러스트 모양 (icons.js) / kind: 하의 종류 (pants | skirt | shorts)
 * denim: 데님 아이템 (조합의 데님 워싱 색 사용) / onePiece: 하의 생략
 * sport: 운동용 아이템 — "운동·액티브"를 고르면 이 아이템들만 추천해요
 */
const A = "all";
const ITEMS = {
  outer: [
    { name: "얇은 가디건", shape: "cardigan", lv: [2, 3], places: ["office", "date", "campus", "travel", "party", "home"], g: A, tip: "어깨에 걸치거나 허리에 묶어도 좋아요. 실내 냉방 대비용으로도 딱." },
    { name: "셔츠 자켓", shape: "jacket", lv: [3, 4], places: ["campus", "travel", "date", "home"], g: A, tip: "단추를 풀고 이너가 보이게 입으면 레이어드가 자연스러워요." },
    { name: "데님 자켓", shape: "jacket", lv: [3, 4], places: ["campus", "travel", "date", "home"], g: A, denim: true, tip: "하의를 데님이 아닌 슬랙스·스커트로 맞추면 청청 부담이 없어요." },
    { name: "블레이저", shape: "blazer", lv: [3, 5], places: ["office", "formal", "date", "party"], g: A, tip: "어깨가 맞는 사이즈를 고르면 단정함이 확 살아나요." },
    { name: "가디건", shape: "cardigan", lv: [4, 5], places: ["office", "date", "campus", "travel", "party", "home", "formal"], g: A, tip: "도톰한 니트 가디건은 아우터 겸 이너로 활용도가 높아요." },
    { name: "트렌치코트", shape: "trench", lv: [4, 5], places: ["office", "date", "travel", "formal", "party"], g: A, tip: "벨트를 뒤로 묶거나 풀어서 루즈하게 연출해보세요." },
    { name: "야상 자켓", shape: "jacket", lv: [4, 5], places: ["campus", "travel", "home"], g: A, tip: "후드 티와 레이어드하면 캐주얼한 무드가 완성돼요." },
    { name: "경량 패딩", shape: "padding", lv: [5, 6], places: ["travel", "campus", "home"], g: A, tip: "코트 안에 이너로 입어도 따뜻해요." },
    { name: "플리스 자켓", shape: "fleece", lv: [5, 6], places: ["campus", "travel", "home"], g: A, tip: "포근한 질감이라 편안한 날 데일리로 좋아요." },
    { name: "레더 자켓", shape: "jacket", lv: [5, 6], places: ["date", "party", "campus"], g: A, tip: "부드러운 니트와 매치하면 소재 대비가 멋스러워요." },
    { name: "울 코트", shape: "coat", lv: [6, 7], places: ["office", "date", "formal", "party", "travel"], g: A, tip: "롱 코트는 이너를 한 톤으로 맞추면 키가 커 보여요." },
    { name: "무스탕", shape: "coat", lv: [6, 7], places: ["date", "travel", "campus"], g: A, tip: "볼륨감이 있으니 하의는 슬림하게 맞춰보세요." },
    { name: "숏 패딩", shape: "padding", lv: [6, 7], places: ["campus", "travel", "home", "date"], g: A, tip: "와이드 팬츠와 매치하면 요즘 느낌의 실루엣이 돼요." },
    { name: "롱 패딩", shape: "longPadding", lv: [7, 7], places: ["campus", "travel", "home", "office"], g: A, tip: "한파엔 무릎 아래까지 덮는 기장이 가장 따뜻해요." },
    // 운동용
    { name: "트레이닝 집업", shape: "zipup", sport: true, lv: [2, 4], places: ["active"], g: A, tip: "운동 전 워밍업 때 입고, 몸이 데워지면 벗기 편해요." },
    { name: "바람막이", shape: "windbreaker", sport: true, lv: [3, 5], places: ["active", "travel", "campus"], g: A, tip: "가볍고 방풍이 돼서 야외 운동·러닝에 좋아요." },
    { name: "러닝 경량 패딩 베스트", shape: "vest", sport: true, lv: [5, 6], places: ["active"], g: A, tip: "팔이 자유로워서 쌀쌀한 날 러닝·등산에 딱." },
    { name: "기모 트레이닝 자켓", shape: "zipup", sport: true, lv: [5, 7], places: ["active"], g: A, tip: "안감 기모로 추운 날 야외 운동에도 따뜻해요." },
    { name: "스포츠 패딩 점퍼", shape: "padding", sport: true, lv: [7, 7], places: ["active"], g: A, tip: "가볍고 활동성 좋은 패딩으로 한파 운동도 거뜬히." },
  ],
  top: [
    { name: "민소매 탑", shape: "tank", lv: [0, 0], places: ["date", "travel", "party", "home"], g: "f", tip: "얇은 셔츠를 걸치면 실내 냉방에도 대비할 수 있어요." },
    { name: "반팔 티셔츠", shape: "tee", lv: [0, 1], places: ["campus", "travel", "home", "date"], g: A, tip: "핏 좋은 무지 반팔은 어떤 하의와도 잘 어울려요." },
    { name: "린넨 셔츠", shape: "shirtShort", lv: [0, 1], places: ["office", "date", "travel", "party"], g: A, tip: "통기성이 좋아 더운 날에도 단정함을 유지할 수 있어요." },
    { name: "반팔 니트", shape: "knitShort", lv: [0, 1], places: ["office", "date", "party"], g: A, tip: "여름 니트는 반팔 티보다 한층 차려입은 느낌을 줘요." },
    { name: "반팔 블라우스", shape: "blouseShort", lv: [0, 1], places: ["office", "date", "formal"], g: "f", tip: "슬랙스·스커트 어디에나 잘 어울리는 만능 아이템." },
    { name: "반팔 셔츠", shape: "shirtShort", lv: [0, 1], places: ["office", "campus", "travel"], g: A, tip: "단추 한두 개를 풀어 편안하게 연출해보세요." },
    { name: "린넨 원피스", shape: "dress", lv: [0, 1], places: ["date", "travel", "party"], g: "f", onePiece: true, tip: "하나만 입어도 완성되는 여름 원피스." },
    { name: "드레스 셔츠", shape: "shirt", lv: [0, 7], places: ["formal"], g: "m", tip: "넥타이 유무로 격식 정도를 조절해보세요." },
    { name: "긴팔 티셔츠", shape: "longTee", lv: [2, 3], places: ["campus", "home", "travel"], g: A, tip: "소매를 살짝 걷어 입으면 경쾌해 보여요." },
    { name: "오버핏 셔츠", shape: "shirt", lv: [2, 3], places: ["campus", "travel", "date"], g: A, tip: "이너로 티셔츠를 받치고 아우터처럼 입어도 좋아요." },
    { name: "셔츠 원피스", shape: "dressLong", lv: [2, 3], places: ["date", "office"], g: "f", onePiece: true, tip: "벨트로 허리 라인을 잡아주면 더 깔끔해요." },
    { name: "블라우스", shape: "blouse", lv: [2, 4], places: ["office", "date", "formal", "party"], g: "f", tip: "하의에 앞부분만 살짝 넣어 입으면 비율이 좋아 보여요." },
    { name: "옥스포드 셔츠", shape: "shirt", lv: [2, 4], places: ["office", "campus", "date"], g: A, tip: "단정하면서 캐주얼에도 어울리는 기본 셔츠." },
    { name: "얇은 니트", shape: "knit", lv: [3, 4], places: ["office", "date", "party", "campus"], g: A, tip: "셔츠 위에 레이어드하면 단정한 느낌이 나요." },
    { name: "카라 니트", shape: "polo", lv: [3, 5], places: ["office", "date"], g: A, tip: "셔츠보다 편하면서 단정함은 그대로." },
    { name: "맨투맨", shape: "sweat", lv: [3, 5], places: ["campus", "home", "travel"], g: A, tip: "셔츠 카라를 살짝 빼 입으면 캐주얼해도 깔끔해요." },
    { name: "후드 티셔츠", shape: "hoodie", lv: [3, 5], places: ["campus", "home", "travel"], g: A, tip: "아우터 안에 입으면 후드가 포인트가 돼요." },
    { name: "니트", shape: "knit", lv: [5, 7], places: ["office", "date", "campus", "travel", "party", "formal"], g: A, tip: "울 함량이 높을수록 따뜻하고 보풀이 적어요." },
    { name: "터틀넥 니트", shape: "turtleneck", lv: [5, 7], places: ["office", "date", "party", "formal"], g: A, tip: "목이 따뜻하고 코트와 매치하면 세련돼 보여요." },
    { name: "니트 원피스", shape: "dressLong", lv: [4, 7], places: ["date", "party", "formal"], g: "f", onePiece: true, tip: "롱부츠와 매치하면 따뜻하고 우아해요." },
    { name: "기모 맨투맨", shape: "sweat", lv: [6, 7], places: ["campus", "home", "travel"], g: A, tip: "안감 기모로 한겨울에도 포근해요." },
    // 운동용
    { name: "기능성 민소매", shape: "tank", sport: true, lv: [0, 0], places: ["active"], g: A, tip: "땀 배출이 잘 되는 소재라 한여름 운동에 시원해요." },
    { name: "기능성 반팔 티", shape: "tee", sport: true, lv: [0, 2], places: ["active"], g: A, tip: "땀이 빨리 마르는 소재를 고르세요." },
    { name: "기능성 긴팔 티", shape: "longTee", sport: true, lv: [2, 5], places: ["active"], g: A, tip: "얇게 여러 겹 입고 체온에 따라 벗어주세요." },
    { name: "트레이닝 후드", shape: "hoodie", sport: true, lv: [3, 5], places: ["active"], g: A, tip: "가벼운 홈트·산책 운동에 편해요." },
    { name: "기모 기능성 티", shape: "longTee", sport: true, lv: [5, 7], places: ["active"], g: A, tip: "안쪽 기모가 체온을 지켜주고 땀은 빠르게 말려줘요." },
    { name: "플리스 집업", shape: "fleece", sport: true, lv: [6, 7], places: ["active"], g: A, tip: "보온성이 좋아 겨울 운동 레이어로 딱." },
  ],
  bottom: [
    { name: "반바지", shape: "shorts", kind: "shorts", lv: [0, 1], places: ["campus", "travel", "home"], g: A, tip: "무릎 위 기장이 다리가 길어 보여요." },
    { name: "데님 쇼츠", shape: "shorts", kind: "shorts", lv: [0, 0], places: ["campus", "travel", "date"], g: A, denim: true, tip: "한여름엔 가볍고 시원한 데님 쇼츠." },
    { name: "린넨 팬츠", shape: "wide", kind: "pants", lv: [0, 1], places: ["office", "date", "travel"], g: A, tip: "통기성 좋고 구김도 자연스러운 멋." },
    { name: "와이드 슬랙스", shape: "wide", kind: "pants", lv: [1, 5], places: ["office", "date", "party", "formal"], g: A, tip: "상의를 짧거나 넣어 입으면 비율이 좋아져요." },
    { name: "슬랙스", shape: "slacks", kind: "pants", lv: [0, 7], places: ["office", "formal", "date"], g: A, tip: "발목이 살짝 보이는 기장이 깔끔해요." },
    { name: "롱스커트", shape: "skirtLong", kind: "skirt", lv: [0, 4], places: ["date", "office", "party", "formal"], g: "f", tip: "상의는 짧게 넣어 입어 허리 라인을 살려주세요." },
    { name: "미니스커트", shape: "skirtMini", kind: "skirt", lv: [0, 3], places: ["date", "party", "campus"], g: "f", tip: "상의를 루즈하게 입으면 균형이 맞아요." },
    { name: "데님 팬츠", shape: "jeans", kind: "pants", lv: [1, 6], places: ["campus", "date", "travel", "home", "party"], g: A, denim: true, tip: "어디에나 어울리는 만능 하의. 핏은 스트레이트가 무난해요." },
    { name: "치노 팬츠", shape: "pants", kind: "pants", lv: [1, 5], places: ["office", "campus", "date", "travel"], g: A, tip: "슬랙스보다 편하고 청바지보다 단정해요." },
    { name: "플리츠 스커트", shape: "skirtPleat", kind: "skirt", lv: [1, 4], places: ["date", "office", "campus"], g: "f", tip: "니트·블라우스와 잘 어울려요." },
    { name: "카고 팬츠", shape: "cargo", kind: "pants", lv: [2, 5], places: ["campus", "travel"], g: A, tip: "상의는 슬림하게 맞추면 깔끔해 보여요." },
    { name: "스웨트 팬츠", shape: "jogger", kind: "pants", lv: [3, 7], places: ["home", "campus"], g: A, tip: "맨투맨과 세트로 맞추면 편하면서도 깔끔해요." },
    { name: "코듀로이 팬츠", shape: "pants", kind: "pants", lv: [4, 7], places: ["campus", "date", "travel"], g: A, tip: "골지 질감이 따뜻한 계절감을 더해줘요." },
    { name: "롱 울스커트", shape: "skirtLong", kind: "skirt", lv: [5, 7], places: ["date", "office", "formal", "party"], g: "f", tip: "부츠와 매치하면 보온성과 분위기 모두 챙겨요." },
    { name: "기모 슬랙스", shape: "slacks", kind: "pants", lv: [6, 7], places: ["office", "formal", "date"], g: A, tip: "겉은 슬랙스, 안은 기모라 한겨울 출근룩에 딱." },
    { name: "기모 데님 팬츠", shape: "jeans", kind: "pants", lv: [7, 7], places: ["campus", "date", "travel", "home", "party"], g: A, denim: true, tip: "한파에도 청바지를 포기할 수 없다면." },
    // 운동용 (편한 바지만 — 스커트·데님 없음)
    { name: "러닝 쇼츠", shape: "shorts", kind: "shorts", sport: true, lv: [0, 1], places: ["active"], g: A, tip: "안쪽 이너가 있는 제품이 활동하기 편해요." },
    { name: "트레이닝 팬츠", shape: "jogger", kind: "pants", sport: true, lv: [1, 5], places: ["active"], g: A, tip: "밑단 조거 핏이 활동하기 편해요." },
    { name: "조거 팬츠", shape: "jogger", kind: "pants", sport: true, lv: [2, 6], places: ["active"], g: A, tip: "허리 밴딩 + 밑단 시보리로 움직임이 자유로워요." },
    { name: "레깅스", shape: "leggings", kind: "pants", sport: true, lv: [1, 6], places: ["active"], g: "f", tip: "요가·필라테스·러닝 모두 편해요. 롱 티와 매치해도 좋아요." },
    { name: "기모 트레이닝 팬츠", shape: "jogger", kind: "pants", sport: true, lv: [6, 7], places: ["active"], g: A, tip: "안감 기모라 추운 날 야외 운동에도 따뜻해요." },
  ],
  shoes: [
    { name: "샌들", shape: "sandal", lv: [0, 1], places: ["travel", "home", "date", "campus"], g: A, tip: "발등을 가리는 스트랩 샌들은 오래 걸어도 편해요." },
    { name: "슬리퍼", shape: "slipper", lv: [0, 1], places: ["home"], g: A, tip: "동네 마실엔 가볍게!" },
    { name: "캔버스 스니커즈", shape: "sneaker", lv: [0, 3], places: ["campus", "travel", "date", "home"], g: A, tip: "어떤 캐주얼에도 어울리는 기본템." },
    { name: "스니커즈", shape: "sneaker", lv: [0, 7], places: ["campus", "travel", "date", "home", "party", "office"], g: A, tip: "깔끔한 가죽 스니커즈는 세미 정장에도 어울려요." },
    { name: "뮬", shape: "mule", lv: [0, 2], places: ["date", "office", "party"], g: "f", tip: "신고 벗기 편하고 여성스러운 무드." },
    { name: "로퍼", shape: "loafer", lv: [1, 6], places: ["office", "date", "campus", "formal", "party"], g: A, tip: "흰 양말이나 컬러 양말로 포인트를 줘보세요." },
    { name: "메리제인 슈즈", shape: "maryjane", lv: [1, 5], places: ["date", "party", "campus"], g: "f", tip: "스커트와 찰떡인 사랑스러운 슈즈." },
    { name: "펌프스 힐", shape: "heels", lv: [0, 6], places: ["formal", "party", "office"], g: "f", tip: "5cm 내외 굽이 오래 신어도 편해요." },
    { name: "더비 슈즈", shape: "derby", lv: [1, 7], places: ["office", "formal", "date"], g: A, tip: "슬랙스·치노 팬츠와 잘 어울리는 단정한 구두." },
    { name: "첼시 부츠", shape: "chelsea", lv: [4, 7], places: ["date", "office", "party", "campus", "travel"], g: A, tip: "바지 밑단을 부츠 위로 살짝 덮으면 깔끔해요." },
    { name: "앵클 부츠", shape: "ankleBoot", lv: [4, 7], places: ["date", "party", "office"], g: "f", tip: "스커트·슬랙스 모두 잘 어울려요." },
    { name: "롱부츠", shape: "longBoot", lv: [5, 7], places: ["date", "party"], g: "f", tip: "스커트와 매치하면 따뜻하고 다리가 길어 보여요." },
    { name: "어그 부츠", shape: "ugg", lv: [6, 7], places: ["home", "campus", "travel"], g: A, tip: "포근하지만 눈·비 오는 날은 피해주세요." },
    // 운동용
    { name: "러닝화", shape: "runner", sport: true, lv: [0, 7], places: ["active", "travel"], g: A, tip: "쿠션감 좋은 러닝화로 오래 걸어도 편하게." },
    { name: "트레이닝화", shape: "runner", sport: true, lv: [0, 7], places: ["active"], g: A, tip: "밑창이 평평하고 접지력이 좋아 헬스·실내 운동에 좋아요." },
  ],
  // 비 / 눈 오는 날 전용 신발
  rainShoes: [
    { name: "레인부츠", shape: "rainBoot", lv: [0, 7], places: A, g: A, tip: "비 오는 날 발이 젖지 않게! 바지는 부츠 안에 넣어 입어도 좋아요." },
    { name: "방수 스니커즈", shape: "sneaker", lv: [0, 7], places: A, g: A, tip: "고어텍스 등 방수 소재 스니커즈면 비 와도 걱정 없어요." },
    { name: "방수 러닝화", shape: "runner", sport: true, lv: [0, 7], places: ["active"], g: A, tip: "방수 갑피에 미끄럼 방지 밑창이면 비 오는 날 운동도 안전해요." },
  ],
  snowShoes: [
    { name: "방한 부츠", shape: "ugg", lv: [0, 7], places: A, g: A, tip: "미끄럼 방지 밑창인지 꼭 확인하세요." },
    { name: "방수 워커", shape: "worker", lv: [0, 7], places: A, g: A, tip: "눈길에도 미끄럽지 않고 방수가 돼요." },
    { name: "트레일 러닝화", shape: "runner", sport: true, lv: [0, 7], places: ["active"], g: A, tip: "깊은 접지 패턴으로 눈길에서도 덜 미끄러워요." },
  ],
};

/* ---------- 날씨 코드 (WMO) ---------- */
function weatherInfo(code) {
  if (code === 0) return { emoji: "☀️", label: "맑음", cond: "clear" };
  if (code === 1 || code === 2) return { emoji: "⛅", label: "구름 조금", cond: "clear" };
  if (code === 3) return { emoji: "☁️", label: "흐림", cond: "cloudy" };
  if (code === 45 || code === 48) return { emoji: "🌫️", label: "안개", cond: "cloudy" };
  if (code >= 51 && code <= 57) return { emoji: "🌦️", label: "이슬비", cond: "rain" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { emoji: "🌧️", label: "비", cond: "rain" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { emoji: "❄️", label: "눈", cond: "snow" };
  if (code >= 95) return { emoji: "⛈️", label: "뇌우", cond: "rain" };
  return { emoji: "🌡️", label: "알 수 없음", cond: "cloudy" };
}

// 직접 선택용 날씨
const MANUAL_CONDS = {
  clear: { code: 0 },
  cloudy: { code: 3 },
  rain: { code: 63 },
  snow: { code: 73 },
};

/* =========================================================
 * 오늘 뭐 입지? — 데이터 모음
 *  - 쇼핑몰 검색 URL
 *  - 색상(HEX) 사전
 *  - 퍼스널컬러별 추천/비추천 색 (웹 검색 자료 기반 정리)
 *  - 상·하의·신발 색 조합 (패션 매거진/기사 기반 정리)
 *  - 기온/장소별 아이템 풀
 * ========================================================= */

/* ---------- 쇼핑몰 ---------- */
// 각 쇼핑몰의 "검색 결과" 페이지로 이동합니다. 검색 결과에서 상품을 누르면 상세(구매) 페이지로 이동해요.
// URL 형식이 바뀌면 여기만 수정하면 됩니다.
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
  "화이트": "#FFFFFF", "퓨어화이트": "#FFFFFF", "오프화이트": "#F7F4EC", "아이보리": "#F6F0E1",
  "크림": "#F3E7C9", "라이트베이지": "#E8DCC4", "베이지": "#D9C3A0", "카멜": "#C19A6B",
  "브라운": "#7B5134", "초콜릿": "#4E3426", "코랄": "#FF7F66", "피치": "#FFC3A0",
  "살몬핑크": "#F5A08A", "라이트옐로우": "#FBE7A1", "머스터드": "#D4A017", "오렌지": "#F08A24",
  "연두": "#B5D98A", "올리브": "#7A7A3A", "카키": "#6B6B3D", "테라코타": "#C2603F",
  "버건디": "#7E1F2D", "와인": "#6D2133", "라벤더": "#C8B6E2", "파우더블루": "#B8D0EB",
  "스카이블루": "#9CC9EA", "아쿠아블루": "#6EC5D8", "로즈핑크": "#E8A0B4", "민트": "#A8E0CF",
  "라이트그레이": "#D3D5D9", "그레이": "#9A9CA1", "실버그레이": "#B9BEC6", "차콜": "#3A3B3F",
  "소프트네이비": "#3E4F73", "네이비": "#1F2A44", "블랙": "#111111", "로열블루": "#2350B8",
  "푸시아": "#C2187A", "에메랄드": "#0F8A6A",
  "연청": "#A9C3DE", "중청": "#6E8FB8", "진청": "#2F4A72", "흑청": "#2B2E35",
};

/* ---------- 퍼스널컬러 ---------- */
const PERSONAL_COLORS = {
  spring: {
    label: "봄 웜톤", emoji: "🌸",
    desc: "밝고 따뜻한 색. 노란기·오렌지기가 도는 고명도·고채도 컬러",
    best: ["아이보리", "코랄", "피치", "살몬핑크", "라이트옐로우", "연두", "아쿠아블루", "카멜", "라이트베이지"],
    avoid: ["블랙", "차콜", "버건디", "푸시아"],
    tip: "블랙 대신 브라운·카멜을, 퓨어화이트 대신 아이보리를 골라보세요. 붉은기보다 노란기 도는 색이 안색을 환하게 해요.",
  },
  summer: {
    label: "여름 쿨톤", emoji: "🌊",
    desc: "푸른기가 도는 부드러운 파스텔·뮤트 컬러",
    best: ["라벤더", "파우더블루", "스카이블루", "로즈핑크", "민트", "라이트그레이", "오프화이트", "소프트네이비"],
    avoid: ["오렌지", "머스터드", "카키", "브라운"],
    tip: "쨍한 원색보다 회색이 살짝 섞인 부드러운 파스텔이 얼굴을 맑아 보이게 해요. 같은 계열 명도 차이(톤온톤)도 잘 어울려요.",
  },
  autumn: {
    label: "가을 웜톤", emoji: "🍂",
    desc: "깊고 차분한 따뜻한 색. 톤다운된 어스톤 컬러",
    best: ["카멜", "브라운", "카키", "올리브", "머스터드", "테라코타", "버건디", "베이지", "크림"],
    avoid: ["푸시아", "로열블루", "퓨어화이트", "라벤더"],
    tip: "테라코타·머스터드·올리브 같은 어스톤이 가장 안전해요. 흰색은 크림·아이보리로, 블랙은 다크 브라운으로 바꿔보세요.",
  },
  winter: {
    label: "겨울 쿨톤", emoji: "❄️",
    desc: "선명하고 대비가 강한 차가운 색. 블랙·화이트·보석톤",
    best: ["블랙", "퓨어화이트", "차콜", "네이비", "로열블루", "와인", "푸시아", "에메랄드", "실버그레이"],
    avoid: ["베이지", "카멜", "머스터드", "피치"],
    tip: "블랙 & 화이트처럼 명도 대비를 크게 주면 이목구비가 또렷해 보여요. 애매한 중간톤보다 선명한 보석톤을 추천해요.",
  },
  none: {
    label: "잘 모르겠어요", emoji: "🤍",
    desc: "누구에게나 무난한 뉴트럴·베이직 컬러 위주로 추천",
    best: ["화이트", "네이비", "그레이", "베이지", "블랙", "연청"],
    avoid: [],
    tip: "얼굴과 가까운 상의는 화이트·아이보리처럼 밝은 뉴트럴로, 포인트 컬러는 가방·신발 같은 소품에 써보세요.",
  },
};

/* ---------- 색 조합 꿀팁 (검색 자료 정리) ---------- */
const COLOR_TIPS = [
  { icon: "🎭", title: "주인공 하나, 나머지는 조연", text: "컬러 아이템이 두 개 이상이면 한 가지 색만 주인공으로 두고 나머지는 뉴트럴로 받쳐주세요." },
  { icon: "🤍", title: "흰색으로 밸런스", text: "어울리는 두 색을 옷·가방·신발에 나눠 쓰고, 흰색으로 전체 균형을 잡으면 실패가 적어요." },
  { icon: "🎚️", title: "톤온톤은 명도 차이로", text: "같은 계열끼리 맞출 땐 하늘색 + 네이비처럼 밝기 차이를 주면 밋밋하지 않아요." },
  { icon: "🌰", title: "입문은 어스톤", text: "테라코타·머스터드·버건디·올리브 같은 자연의 색은 서로 잘 섞여서 컬러 입문용으로 안전해요." },
  { icon: "🙂", title: "퍼스널컬러는 상의부터", text: "얼굴과 가깝고 면적이 넓은 상의 색이 안색에 가장 큰 영향을 줘요. 하의는 자유롭게!" },
  { icon: "👖", title: "기준 아이템 먼저", text: "바지·스커트·재킷처럼 눈에 가장 띄는 옷을 먼저 정하고 나머지 색을 맞춰가세요." },
];

/* ---------- 상·하의·신발 색 조합 ----------
 * outer/top/bottom/shoes: 색 이름 (COLORS 키)
 * denim: 데님 아이템일 때 사용할 워싱
 * pcs: 어울리는 퍼스널컬러, moods: 어울리는 기분
 */
const COMBOS = [
  // 봄 웜
  { name: "코랄 × 아이보리", outer: "라이트베이지", top: "코랄", bottom: "아이보리", denim: "연청", shoes: "화이트", pcs: ["spring"], moods: ["bright", "romantic"], desc: "생기 있는 코랄을 주인공으로, 아이보리로 부드럽게 받쳐줘요." },
  { name: "피치 × 라이트베이지", outer: "카멜", top: "피치", bottom: "라이트베이지", denim: "연청", shoes: "카멜", pcs: ["spring"], moods: ["romantic", "calm"], desc: "피치와 베이지의 따뜻한 톤온톤 조합." },
  { name: "라이트옐로우 × 화이트", outer: "아이보리", top: "라이트옐로우", bottom: "화이트", denim: "연청", shoes: "화이트", pcs: ["spring"], moods: ["bright", "comfy"], desc: "밝은 옐로우에 화이트·연청으로 산뜻하게." },
  { name: "연두 × 베이지", outer: "아이보리", top: "연두", bottom: "베이지", denim: "중청", shoes: "화이트", pcs: ["spring"], moods: ["bright"], desc: "봄 느낌 가득한 연두를 베이지가 안정감 있게 잡아줘요." },
  { name: "살몬핑크 × 크림", outer: "크림", top: "살몬핑크", bottom: "크림", denim: "연청", shoes: "베이지", pcs: ["spring"], moods: ["romantic"], desc: "로맨틱한 살몬핑크와 크림의 부드러운 매치." },
  { name: "아쿠아블루 × 아이보리", outer: "베이지", top: "아쿠아블루", bottom: "아이보리", denim: "연청", shoes: "화이트", pcs: ["spring"], moods: ["bright", "comfy"], desc: "노란기 도는 청록 블루로 시원하고 화사하게." },
  { name: "아이보리 × 카멜", outer: "카멜", top: "아이보리", bottom: "카멜", denim: "중청", shoes: "브라운", pcs: ["spring", "autumn"], moods: ["calm", "chic"], desc: "웜톤 베이직의 정석. 깔끔하고 고급스러워요." },
  // 여름 쿨
  { name: "라벤더 × 라이트그레이", outer: "오프화이트", top: "라벤더", bottom: "라이트그레이", denim: "연청", shoes: "화이트", pcs: ["summer"], moods: ["romantic", "calm"], desc: "은은한 라벤더를 그레이가 차분하게 정리해줘요." },
  { name: "파우더블루 × 오프화이트", outer: "소프트네이비", top: "파우더블루", bottom: "오프화이트", denim: "연청", shoes: "화이트", pcs: ["summer"], moods: ["calm", "comfy"], desc: "맑고 깨끗한 쿨톤 파스텔 조합." },
  { name: "로즈핑크 × 그레이", outer: "라이트그레이", top: "로즈핑크", bottom: "그레이", denim: "중청", shoes: "화이트", pcs: ["summer"], moods: ["romantic"], desc: "로즈핑크는 그레이와 만날 때 가장 세련돼 보여요." },
  { name: "민트 × 오프화이트", outer: "오프화이트", top: "민트", bottom: "오프화이트", denim: "연청", shoes: "화이트", pcs: ["summer"], moods: ["bright"], desc: "청량한 민트에 화이트로 시원하게." },
  { name: "스카이블루 × 소프트네이비", outer: "소프트네이비", top: "스카이블루", bottom: "소프트네이비", denim: "진청", shoes: "화이트", pcs: ["summer", "none"], moods: ["calm", "chic"], desc: "하늘색 + 네이비, 명도 차이를 준 블루 톤온톤." },
  { name: "라이트그레이 × 소프트네이비", outer: "그레이", top: "라이트그레이", bottom: "소프트네이비", denim: "진청", shoes: "화이트", pcs: ["summer"], moods: ["calm", "chic"], desc: "차분하고 단정한 오피스룩에 좋아요." },
  // 가을 웜
  { name: "크림 × 브라운", outer: "카멜", top: "크림", bottom: "브라운", denim: "진청", shoes: "브라운", pcs: ["autumn"], moods: ["calm", "chic"], desc: "카멜·브라운 톤온톤으로 따뜻하고 고급스럽게." },
  { name: "머스터드 × 브라운", outer: "브라운", top: "머스터드", bottom: "브라운", denim: "진청", shoes: "브라운", pcs: ["autumn"], moods: ["bright", "comfy"], desc: "머스터드 포인트로 경쾌한 가을 무드." },
  { name: "올리브 × 베이지", outer: "카멜", top: "올리브", bottom: "베이지", denim: "중청", shoes: "브라운", pcs: ["autumn"], moods: ["calm", "comfy"], desc: "자연스러운 어스톤 조합. 실패 없는 데일리룩." },
  { name: "테라코타 × 크림", outer: "브라운", top: "테라코타", bottom: "크림", denim: "중청", shoes: "브라운", pcs: ["autumn"], moods: ["bright", "romantic"], desc: "따뜻한 테라코타를 크림이 부드럽게 받쳐줘요." },
  { name: "버건디 × 베이지", outer: "카멜", top: "버건디", bottom: "베이지", denim: "진청", shoes: "초콜릿", pcs: ["autumn"], moods: ["chic", "romantic"], desc: "깊은 버건디로 분위기 있게, 베이지로 가볍게." },
  { name: "크림 × 카키", outer: "카키", top: "크림", bottom: "카키", denim: "진청", shoes: "브라운", pcs: ["autumn"], moods: ["comfy", "chic"], desc: "카키와 크림으로 내추럴하면서 멋스럽게." },
  // 겨울 쿨
  { name: "블랙 × 화이트", outer: "블랙", top: "퓨어화이트", bottom: "블랙", denim: "흑청", shoes: "블랙", pcs: ["winter", "none"], moods: ["chic"], desc: "명도 대비가 가장 큰 모노톤. 겨울 쿨톤의 정석." },
  { name: "네이비 × 화이트", outer: "네이비", top: "퓨어화이트", bottom: "네이비", denim: "진청", shoes: "화이트", pcs: ["winter", "summer", "none"], moods: ["calm", "chic"], desc: "단정하고 깔끔한 클래식 조합." },
  { name: "로열블루 × 블랙", outer: "차콜", top: "로열블루", bottom: "블랙", denim: "흑청", shoes: "블랙", pcs: ["winter"], moods: ["bright", "chic"], desc: "선명한 로열블루를 블랙이 또렷하게 살려줘요." },
  { name: "와인 × 차콜", outer: "차콜", top: "와인", bottom: "차콜", denim: "흑청", shoes: "블랙", pcs: ["winter"], moods: ["romantic", "chic"], desc: "쿨한 와인 컬러로 성숙하고 분위기 있게." },
  { name: "푸시아 × 블랙", outer: "블랙", top: "푸시아", bottom: "블랙", denim: "흑청", shoes: "블랙", pcs: ["winter"], moods: ["bright", "romantic"], desc: "강렬한 푸시아 포인트, 나머지는 블랙으로 정리." },
  { name: "에메랄드 × 차콜", outer: "블랙", top: "에메랄드", bottom: "차콜", denim: "흑청", shoes: "블랙", pcs: ["winter"], moods: ["bright", "chic"], desc: "보석톤 에메랄드로 세련된 포인트." },
  { name: "실버그레이 × 네이비", outer: "네이비", top: "실버그레이", bottom: "네이비", denim: "진청", shoes: "화이트", pcs: ["winter", "summer"], moods: ["calm"], desc: "차갑고 차분한 쿨톤 무채색 조합." },
  // 베이직 (누구나)
  { name: "화이트 × 베이지", outer: "네이비", top: "화이트", bottom: "베이지", denim: "연청", shoes: "화이트", pcs: ["none", "summer", "spring"], moods: ["comfy", "bright"], desc: "흰 티 + 베이지/연청, 가장 무난한 데일리 조합." },
  { name: "그레이 × 블랙", outer: "차콜", top: "그레이", bottom: "블랙", denim: "흑청", shoes: "블랙", pcs: ["none", "winter", "summer"], moods: ["chic", "calm"], desc: "시크한 무채색 그라데이션." },
  { name: "블랙 × 베이지", outer: "베이지", top: "블랙", bottom: "베이지", denim: "흑청", shoes: "블랙", pcs: ["none"], moods: ["chic", "calm"], desc: "가장 흔하지만 가장 실패 없는 베이지 + 블랙." },
  { name: "네이비 × 베이지", outer: "베이지", top: "네이비", bottom: "베이지", denim: "연청", shoes: "화이트", pcs: ["none", "summer"], moods: ["calm", "comfy"], desc: "단정하면서 부드러운 클래식 캐주얼." },
  { name: "스카이블루 × 베이지", outer: "아이보리", top: "스카이블루", bottom: "베이지", denim: "연청", shoes: "화이트", pcs: ["none", "summer", "spring"], moods: ["bright", "comfy"], desc: "5:5로 배치하면 산뜻함과 안정감을 동시에." },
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
  comfy: { label: "편안하게", emoji: "🛋️" },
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
 * denim: 데님 아이템 (조합의 데님 워싱 색 사용) / onePiece: 하의 생략
 */
const A = "all";
const ITEMS = {
  outer: [
    { name: "얇은 가디건", lv: [2, 3], places: ["office", "date", "campus", "travel", "party", "home"], g: A, tip: "어깨에 걸치거나 허리에 묶어도 좋아요. 실내 냉방 대비용으로도 딱." },
    { name: "셔츠 자켓", lv: [3, 4], places: ["campus", "travel", "date", "home"], g: A, tip: "단추를 풀고 이너가 보이게 입으면 레이어드가 자연스러워요." },
    { name: "데님 자켓", lv: [3, 4], places: ["campus", "travel", "date", "home"], g: A, denim: true, tip: "하의를 데님이 아닌 슬랙스·스커트로 맞추면 청청 부담이 없어요." },
    { name: "블레이저", lv: [3, 5], places: ["office", "formal", "date", "party"], g: A, tip: "어깨가 맞는 사이즈를 고르면 단정함이 확 살아나요." },
    { name: "바람막이", lv: [3, 5], places: ["active", "travel", "campus"], g: A, tip: "가볍고 방풍이 돼서 야외 활동에 좋아요." },
    { name: "가디건", lv: [4, 5], places: ["office", "date", "campus", "travel", "party", "home", "formal"], g: A, tip: "도톰한 니트 가디건은 아우터 겸 이너로 활용도가 높아요." },
    { name: "트렌치코트", lv: [4, 5], places: ["office", "date", "travel", "formal", "party"], g: A, tip: "벨트를 뒤로 묶거나 풀어서 루즈하게 연출해보세요." },
    { name: "야상 자켓", lv: [4, 5], places: ["campus", "travel", "home"], g: A, tip: "후드 티와 레이어드하면 캐주얼한 무드가 완성돼요." },
    { name: "경량 패딩", lv: [5, 6], places: ["travel", "active", "campus", "home"], g: A, tip: "코트 안에 이너로 입어도 따뜻해요." },
    { name: "플리스 자켓", lv: [5, 6], places: ["campus", "travel", "home", "active"], g: A, tip: "포근한 질감이라 편안한 날 데일리로 좋아요." },
    { name: "레더 자켓", lv: [5, 6], places: ["date", "party", "campus"], g: A, tip: "부드러운 니트와 매치하면 소재 대비가 멋스러워요." },
    { name: "울 코트", lv: [6, 7], places: ["office", "date", "formal", "party", "travel"], g: A, tip: "롱 코트는 이너를 한 톤으로 맞추면 키가 커 보여요." },
    { name: "무스탕", lv: [6, 7], places: ["date", "travel", "campus"], g: A, tip: "볼륨감이 있으니 하의는 슬림하게 맞춰보세요." },
    { name: "숏 패딩", lv: [6, 7], places: ["campus", "travel", "home", "active", "date"], g: A, tip: "와이드 팬츠와 매치하면 요즘 느낌의 실루엣이 돼요." },
    { name: "롱 패딩", lv: [7, 7], places: ["campus", "travel", "home", "active", "office"], g: A, tip: "한파엔 무릎 아래까지 덮는 기장이 가장 따뜻해요." },
  ],
  top: [
    { name: "민소매 탑", lv: [0, 0], places: ["date", "travel", "party", "home"], g: "f", tip: "얇은 셔츠를 걸치면 실내 냉방에도 대비할 수 있어요." },
    { name: "반팔 티셔츠", lv: [0, 1], places: ["campus", "travel", "home", "date"], g: A, tip: "핏 좋은 무지 반팔은 어떤 하의와도 잘 어울려요." },
    { name: "린넨 셔츠", lv: [0, 1], places: ["office", "date", "travel", "party"], g: A, tip: "통기성이 좋아 더운 날에도 단정함을 유지할 수 있어요." },
    { name: "반팔 니트", lv: [0, 1], places: ["office", "date", "party"], g: A, tip: "여름 니트는 반팔 티보다 한층 차려입은 느낌을 줘요." },
    { name: "반팔 블라우스", lv: [0, 1], places: ["office", "date", "formal"], g: "f", tip: "슬랙스·스커트 어디에나 잘 어울리는 만능 아이템." },
    { name: "반팔 셔츠", lv: [0, 1], places: ["office", "campus", "travel"], g: A, tip: "단추 한두 개를 풀어 편안하게 연출해보세요." },
    { name: "린넨 원피스", lv: [0, 1], places: ["date", "travel", "party"], g: "f", onePiece: true, tip: "하나만 입어도 완성되는 여름 원피스." },
    { name: "기능성 반팔 티", lv: [0, 2], places: ["active"], g: A, tip: "땀이 빨리 마르는 소재를 고르세요." },
    { name: "드레스 셔츠", lv: [0, 7], places: ["formal"], g: "m", tip: "넥타이 유무로 격식 정도를 조절해보세요." },
    { name: "긴팔 티셔츠", lv: [2, 3], places: ["campus", "home", "travel"], g: A, tip: "소매를 살짝 걷어 입으면 경쾌해 보여요." },
    { name: "오버핏 셔츠", lv: [2, 3], places: ["campus", "travel", "date"], g: A, tip: "이너로 티셔츠를 받치고 아우터처럼 입어도 좋아요." },
    { name: "셔츠 원피스", lv: [2, 3], places: ["date", "office"], g: "f", onePiece: true, tip: "벨트로 허리 라인을 잡아주면 더 깔끔해요." },
    { name: "블라우스", lv: [2, 4], places: ["office", "date", "formal", "party"], g: "f", tip: "하의에 앞부분만 살짝 넣어 입으면 비율이 좋아 보여요." },
    { name: "옥스포드 셔츠", lv: [2, 4], places: ["office", "campus", "date"], g: A, tip: "단정하면서 캐주얼에도 어울리는 기본 셔츠." },
    { name: "기능성 긴팔 티", lv: [3, 5], places: ["active"], g: A, tip: "얇게 여러 겹 입고 체온에 따라 벗어주세요." },
    { name: "얇은 니트", lv: [3, 4], places: ["office", "date", "party", "campus"], g: A, tip: "셔츠 위에 레이어드하면 단정한 느낌이 나요." },
    { name: "카라 니트", lv: [3, 5], places: ["office", "date"], g: A, tip: "셔츠보다 편하면서 단정함은 그대로." },
    { name: "맨투맨", lv: [3, 5], places: ["campus", "home", "travel"], g: A, tip: "셔츠 카라를 살짝 빼 입으면 캐주얼해도 깔끔해요." },
    { name: "후드 티셔츠", lv: [3, 5], places: ["campus", "home", "active", "travel"], g: A, tip: "아우터 안에 입으면 후드가 포인트가 돼요." },
    { name: "니트", lv: [5, 7], places: ["office", "date", "campus", "travel", "party", "formal"], g: A, tip: "울 함량이 높을수록 따뜻하고 보풀이 적어요." },
    { name: "터틀넥 니트", lv: [5, 7], places: ["office", "date", "party", "formal"], g: A, tip: "목이 따뜻하고 코트와 매치하면 세련돼 보여요." },
    { name: "니트 원피스", lv: [4, 7], places: ["date", "party", "formal"], g: "f", onePiece: true, tip: "롱부츠와 매치하면 따뜻하고 우아해요." },
    { name: "기모 맨투맨", lv: [6, 7], places: ["campus", "home", "travel"], g: A, tip: "안감 기모로 한겨울에도 포근해요." },
    { name: "플리스 집업", lv: [6, 7], places: ["active", "home"], g: A, tip: "보온성이 좋아 겨울 운동 레이어로 딱." },
  ],
  bottom: [
    { name: "반바지", lv: [0, 1], places: ["campus", "travel", "home"], g: A, tip: "무릎 위 기장이 다리가 길어 보여요." },
    { name: "데님 쇼츠", lv: [0, 0], places: ["campus", "travel", "date"], g: A, denim: true, tip: "한여름엔 가볍고 시원한 데님 쇼츠." },
    { name: "트레이닝 쇼츠", lv: [0, 1], places: ["active"], g: A, tip: "안쪽 이너가 있는 제품이 활동하기 편해요." },
    { name: "린넨 팬츠", lv: [0, 1], places: ["office", "date", "travel"], g: A, tip: "통기성 좋고 구김도 자연스러운 멋." },
    { name: "와이드 슬랙스", lv: [1, 5], places: ["office", "date", "party", "formal"], g: A, tip: "상의를 짧거나 넣어 입으면 비율이 좋아져요." },
    { name: "슬랙스", lv: [0, 7], places: ["office", "formal", "date"], g: A, tip: "발목이 살짝 보이는 기장이 깔끔해요." },
    { name: "롱스커트", lv: [0, 4], places: ["date", "office", "party", "formal"], g: "f", tip: "상의는 짧게 넣어 입어 허리 라인을 살려주세요." },
    { name: "미니스커트", lv: [0, 3], places: ["date", "party", "campus"], g: "f", tip: "상의를 루즈하게 입으면 균형이 맞아요." },
    { name: "데님 팬츠", lv: [1, 6], places: ["campus", "date", "travel", "home", "party"], g: A, denim: true, tip: "어디에나 어울리는 만능 하의. 핏은 스트레이트가 무난해요." },
    { name: "치노 팬츠", lv: [1, 5], places: ["office", "campus", "date", "travel"], g: A, tip: "슬랙스보다 편하고 청바지보다 단정해요." },
    { name: "플리츠 스커트", lv: [1, 4], places: ["date", "office", "campus"], g: "f", tip: "니트·블라우스와 잘 어울려요." },
    { name: "트레이닝 팬츠", lv: [2, 7], places: ["active", "home"], g: A, tip: "밑단 조거 핏이 활동하기 편해요." },
    { name: "카고 팬츠", lv: [2, 5], places: ["campus", "travel"], g: A, tip: "상의는 슬림하게 맞추면 깔끔해 보여요." },
    { name: "스웨트 팬츠", lv: [3, 7], places: ["home", "campus"], g: A, tip: "맨투맨과 세트로 맞추면 편하면서도 깔끔해요." },
    { name: "코듀로이 팬츠", lv: [4, 7], places: ["campus", "date", "travel"], g: A, tip: "골지 질감이 따뜻한 계절감을 더해줘요." },
    { name: "롱 울스커트", lv: [5, 7], places: ["date", "office", "formal", "party"], g: "f", tip: "부츠와 매치하면 보온성과 분위기 모두 챙겨요." },
    { name: "기모 슬랙스", lv: [6, 7], places: ["office", "formal", "date"], g: A, tip: "겉은 슬랙스, 안은 기모라 한겨울 출근룩에 딱." },
    { name: "기모 데님 팬츠", lv: [7, 7], places: ["campus", "date", "travel", "home", "party"], g: A, denim: true, tip: "한파에도 청바지를 포기할 수 없다면." },
  ],
  shoes: [
    { name: "샌들", lv: [0, 1], places: ["travel", "home", "date", "campus"], g: A, tip: "발등을 가리는 스트랩 샌들은 오래 걸어도 편해요." },
    { name: "슬리퍼", lv: [0, 1], places: ["home"], g: A, tip: "동네 마실엔 가볍게!" },
    { name: "캔버스 스니커즈", lv: [0, 3], places: ["campus", "travel", "date", "home"], g: A, tip: "어떤 캐주얼에도 어울리는 기본템." },
    { name: "스니커즈", lv: [0, 7], places: ["campus", "travel", "date", "home", "party", "office"], g: A, tip: "깔끔한 가죽 스니커즈는 세미 정장에도 어울려요." },
    { name: "러닝화", lv: [0, 7], places: ["active", "travel"], g: A, tip: "쿠션감 좋은 러닝화로 오래 걸어도 편하게." },
    { name: "뮬", lv: [0, 2], places: ["date", "office", "party"], g: "f", tip: "신고 벗기 편하고 여성스러운 무드." },
    { name: "로퍼", lv: [1, 6], places: ["office", "date", "campus", "formal", "party"], g: A, tip: "흰 양말이나 컬러 양말로 포인트를 줘보세요." },
    { name: "메리제인 슈즈", lv: [1, 5], places: ["date", "party", "campus"], g: "f", tip: "스커트와 찰떡인 사랑스러운 슈즈." },
    { name: "펌프스 힐", lv: [0, 6], places: ["formal", "party", "office"], g: "f", tip: "5cm 내외 굽이 오래 신어도 편해요." },
    { name: "더비 슈즈", lv: [1, 7], places: ["office", "formal", "date"], g: A, tip: "슬랙스·치노 팬츠와 잘 어울리는 단정한 구두." },
    { name: "첼시 부츠", lv: [4, 7], places: ["date", "office", "party", "campus", "travel"], g: A, tip: "바지 밑단을 부츠 위로 살짝 덮으면 깔끔해요." },
    { name: "앵클 부츠", lv: [4, 7], places: ["date", "party", "office"], g: "f", tip: "스커트·슬랙스 모두 잘 어울려요." },
    { name: "롱부츠", lv: [5, 7], places: ["date", "party"], g: "f", tip: "스커트와 매치하면 따뜻하고 다리가 길어 보여요." },
    { name: "어그 부츠", lv: [6, 7], places: ["home", "campus", "travel"], g: A, tip: "포근하지만 눈·비 오는 날은 피해주세요." },
  ],
  // 비 / 눈 오는 날 전용 신발
  rainShoes: [
    { name: "레인부츠", lv: [0, 7], places: A, g: A, tip: "비 오는 날 발이 젖지 않게! 바지는 부츠 안에 넣어 입어도 좋아요." },
    { name: "방수 스니커즈", lv: [0, 7], places: A, g: A, tip: "고어텍스 등 방수 소재 스니커즈면 비 와도 걱정 없어요." },
  ],
  snowShoes: [
    { name: "방한 부츠", lv: [0, 7], places: A, g: A, tip: "미끄럼 방지 밑창인지 꼭 확인하세요." },
    { name: "방수 워커", lv: [0, 7], places: A, g: A, tip: "눈길에도 미끄럽지 않고 방수가 돼요." },
  ],
};

/* ---------- 날씨 코드 (WMO) ---------- */
function weatherInfo(code) {
  if (code === 0) return { emoji: "☀️", label: "맑음", cond: "clear" };
  if (code === 1 || code === 2) return { emoji: "🌤️", label: "구름 조금", cond: "clear" };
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

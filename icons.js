/* =========================================================
 * 옷 일러스트 (SVG)
 *  - 아이템마다 실제 모양(shape)대로 그려서, 추천 색으로 채워요.
 *  - 이모지는 기기마다 모양이 다르고 '스커트'도 바지(👖)로 보이는 문제가 있어서
 *    옷·신발·소품은 모두 SVG로 그립니다.
 *  viewBox 0 0 100 100 / body: 색을 채울 외곽선, parts: 추가 면, line: 디테일 선
 * ========================================================= */
const GARMENT = (() => {
  // 공통 실루엣
  const LONG = "M34 16 L44 12 Q50 18 56 12 L66 16 L79 25 Q84 29 85 36 L90 74 L80 76 L72 44 L71 88 L29 88 L28 44 L20 76 L10 74 L15 36 Q16 29 21 25 Z";
  const SHORT = "M34 16 L44 12 Q50 18 56 12 L66 16 L86 30 L79 44 L71 39 L71 88 L29 88 L29 39 L21 44 L14 30 Z";
  const OUTER = "M33 15 L44 11 L50 20 L56 11 L67 15 L80 24 Q85 28 86 35 L91 78 L81 80 L74 46 L73 90 L27 90 L26 46 L19 80 L9 78 L14 35 Q15 28 20 24 Z";
  const COAT = "M33 13 L44 9 L50 19 L56 9 L67 13 L80 22 Q85 26 86 33 L91 76 L81 78 L75 44 L77 97 L23 97 L25 44 L19 78 L9 76 L14 33 Q15 26 20 22 Z";
  const LONGRIB = "M30 82 H70 M30 85 H70 M11.5 70 L20.5 72 M79.5 72 L88.5 70";
  const SHOE_SOLE = "M9 72 H93 Q94 80 86 80 H15 Q9 80 9 72 Z";

  const S = {
    /* ---------- 상의 ---------- */
    tee: { body: SHORT, line: "M44 12 Q50 21 56 12" },
    tank: { body: "M38 12 L44 12 Q50 27 56 12 L62 12 Q62 28 70 34 L70 88 L30 88 L30 34 Q38 28 38 12 Z", line: "M44 12 Q50 27 56 12" },
    longTee: { body: LONG, line: "M44 12 Q50 21 56 12" },
    shirt: { body: LONG, line: "M44 12 L42 22 L50 19 L58 22 L56 12 M50 19 V87 M50 30 v.1 M50 42 v.1 M50 54 v.1 M50 66 v.1 M50 78 v.1 M36 34 H44 V40" },
    shirtShort: { body: SHORT, line: "M44 12 L42 22 L50 19 L58 22 L56 12 M50 19 V87 M50 30 v.1 M50 42 v.1 M50 54 v.1 M50 66 v.1 M50 78 v.1" },
    knit: { body: LONG, line: "M44 12 Q50 21 56 12 M43 14 Q50 24 57 14 " + LONGRIB },
    knitShort: { body: SHORT, line: "M44 12 Q50 21 56 12 M43 14 Q50 24 57 14 M30 82 H70 M30 85 H70" },
    turtleneck: { parts: [["M42 3 H58 V16 H42 Z", "self"]], body: LONG, line: "M42 7 H58 M42 11 H58 " + LONGRIB },
    polo: { body: LONG, line: "M44 12 L40 22 L50 18 L60 22 L56 12 M50 18 V32 M50 24 v.1 M50 29 v.1 " + LONGRIB },
    sweat: { body: LONG, line: "M44 12 Q50 21 56 12 M42 14 Q50 25 58 14 M30 82 H70 " + "M11.5 70 L20.5 72 M79.5 72 L88.5 70" },
    hoodie: {
      parts: [["M35 18 Q36 3 50 3 Q64 3 65 18 Q50 27 35 18 Z", "self"]],
      body: LONG, line: "M47 22 V36 M53 22 V36 M37 64 H63 L66 80 H34 Z M30 84 H70 M11.5 70 L20.5 72 M79.5 72 L88.5 70",
    },
    blouse: { body: LONG, line: "M44 12 Q50 22 56 12 M50 19 l-7 7 M50 19 l7 7 M50 19 v.1 M21 25 Q26 31 25 38 M79 25 Q74 31 75 38 M12 68 Q16 72 21 71 M88 68 Q84 72 79 71" },
    blouseShort: { body: SHORT, line: "M44 12 Q50 22 56 12 M50 19 l-7 7 M50 19 l7 7 M50 19 v.1 M21 44 Q18 38 16 32 M79 44 Q82 38 84 32" },
    /* ---------- 원피스 ---------- */
    dress: { body: "M38 10 L45 10 Q50 17 55 10 L62 10 L71 17 L66 28 L63 25 L63 38 L82 92 Q50 98 18 92 L37 38 L37 25 L34 28 L29 17 Z", line: "M45 10 Q50 17 55 10 M37 38 H63 M45 42 L39 92 M55 42 L61 92" },
    dressLong: { body: "M38 10 L45 10 Q50 17 55 10 L62 10 L73 17 L82 54 L74 56 L65 30 L64 38 L82 92 Q50 98 18 92 L36 38 L35 30 L26 56 L18 54 L27 17 Z", line: "M45 10 Q50 17 55 10 M36 38 H64 M45 42 L39 92 M55 42 L61 92" },
    /* ---------- 아우터 ---------- */
    cardigan: { body: OUTER, line: "M44 11 L50 42 L56 11 M50 42 V89 M53 50 v.1 M53 61 v.1 M53 72 v.1 M27 84 H73 M10 72 L19.5 74 M80.5 74 L90 72" },
    jacket: { body: OUTER, line: "M50 20 V89 M44 11 L41 26 L50 34 M56 11 L59 26 L50 34 M32 40 H43 V48 H32 Z M57 40 H68 V48 H57 Z M53 46 v.1 M53 60 v.1 M53 74 v.1" },
    blazer: { body: OUTER, line: "M44 11 L39 30 L50 52 L61 30 L56 11 M50 52 V89 M53 60 v.1 M53 70 v.1 M32 66 H43 M57 66 H68 M60 38 H67" },
    trench: { body: COAT, line: "M44 9 L37 26 L50 40 L63 26 L56 9 M50 40 V96 M43 50 v.1 M57 50 v.1 M43 62 v.1 M57 62 v.1 M25 60 H75 M47 56 H53 V64 H47 Z M20 66 L13 66" },
    coat: { body: COAT, line: "M44 9 L38 28 L50 44 L62 28 L56 9 M50 44 V96 M54 54 v.1 M54 68 v.1 M31 70 H42 M58 70 H69" },
    padding: {
      body: "M32 15 Q50 8 68 15 L81 25 Q86 29 87 36 L92 72 Q86 79 80 76 L72 47 L72 82 Q50 89 28 82 L28 47 L20 76 Q14 79 8 72 L13 36 Q14 29 19 25 Z",
      line: "M50 12 V86 M28 31 Q50 36 72 31 M28 46 Q50 51 72 46 M28 61 Q50 66 72 61 M28 75 Q50 80 72 75 M14 46 L23 44 M77 44 L86 46 M12 60 L22 58 M78 58 L88 60",
    },
    longPadding: {
      body: "M32 13 Q50 6 68 13 L81 23 Q86 27 87 34 L92 74 Q86 81 80 78 L74 46 L76 96 Q50 100 24 96 L26 46 L20 78 Q14 81 8 74 L13 34 Q14 27 19 23 Z",
      line: "M50 10 V97 M27 28 Q50 33 73 28 M26 42 Q50 47 74 42 M26 56 Q50 61 74 56 M25 70 Q50 75 75 70 M24 84 Q50 89 76 84",
    },
    vest: { body: "M36 12 L45 11 L50 20 L55 11 L64 12 Q66 26 73 30 L73 86 Q50 92 27 86 L27 30 Q34 26 36 12 Z", line: "M50 20 V88 M27 40 Q50 45 73 40 M27 54 Q50 59 73 54 M27 68 Q50 73 73 68" },
    fleece: { body: OUTER, line: "M50 12 V89 M43 12 L45 5 H55 L57 12 M27 84 H73 M10 72 L19.5 74 M80.5 74 L90 72 M36 36 v.1 M40 52 v.1 M34 64 v.1 M62 40 v.1 M66 56 v.1 M60 70 v.1" },
    zipup: { body: OUTER, line: "M50 12 V89 M43 12 L45 5 H55 L57 12 M27 84 H73 M10 72 L19.5 74 M80.5 74 L90 72 M24 34 L26 76 M76 34 L74 76" },
    windbreaker: {
      parts: [["M38 15 Q40 5 50 5 Q60 5 62 15 L56 11 L50 20 L44 11 Z", "self"]],
      body: OUTER, line: "M50 20 V89 M27 44 H73 M27 84 H73 M10 72 L19.5 74 M80.5 74 L90 72 M58 30 H66",
    },
    /* ---------- 하의 ---------- */
    pants: { body: "M29 8 H71 L75 94 H55 L50 34 L45 94 H25 Z", line: "M29 15 H71 M50 15 V30 M31 15 Q37 24 30 27 M69 15 Q63 24 70 27" },
    slacks: { body: "M29 8 H71 L75 94 H55 L50 34 L45 94 H25 Z", line: "M29 15 H71 M50 15 V30 M38 22 L35 92 M62 22 L65 92 M31 15 Q37 24 30 27 M69 15 Q63 24 70 27" },
    jeans: { body: "M29 8 H71 L75 94 H55 L50 34 L45 94 H25 Z", line: "M29 15 H71 M50 15 V32 Q50 36 46 36 M31 15 Q37 25 30 28 M69 15 Q63 25 70 28 M36 15 V9 M64 15 V9 M26 88 H44 M56 88 H74" },
    wide: { body: "M30 8 H70 L85 94 H54 L50 38 L46 94 H15 Z", line: "M30 15 H70 M50 15 V32 M40 22 L31 92 M60 22 L69 92" },
    cargo: { body: "M29 8 H71 L77 94 H55 L50 34 L45 94 H23 Z", line: "M29 15 H71 M50 15 V30 M23 50 H37 L36 66 H24 Z M63 50 H77 L76 66 H64 Z M24 56 H36 M64 56 H76" },
    jogger: { body: "M30 8 H70 L72 84 Q72 91 66 91 H56 L50 34 L44 91 H34 Q28 91 28 84 Z", line: "M30 16 H70 M47 16 L45 26 M53 16 L55 26 M29 84 H44 M56 84 H71 M33 22 L32 80 M67 22 L68 80" },
    leggings: { body: "M33 8 H67 L64 94 H54 L50 34 L46 94 H36 Z", line: "M33 15 H67" },
    shorts: { body: "M27 16 H73 L80 64 H55 L50 40 L45 64 H20 Z", line: "M27 23 H73 M50 23 V36 M29 23 Q35 32 27 34 M71 23 Q65 32 73 34" },
    skirtMini: { body: "M33 22 H67 L81 70 Q50 77 19 70 Z", line: "M33 29 H67 M44 34 L40 72 M56 34 L60 72" },
    skirtLong: { body: "M35 8 H65 L82 92 Q50 98 18 92 Z", line: "M35 15 H65 M45 20 L38 94 M55 20 L62 94" },
    skirtPleat: { body: "M33 14 H67 L83 78 Q50 84 17 78 Z", line: "M33 21 H67 M41 22 L33 80 M46 22 L42 82 M50 22 V82 M54 22 L58 82 M59 22 L67 80" },
    /* ---------- 신발 (옆모습, 앞코 오른쪽) ---------- */
    sneaker: { body: "M12 72 Q11 52 24 47 L40 45 Q48 57 66 59 L84 62 Q92 64 92 72 Z", parts: [[SHOE_SOLE, "sole"]], line: "M43 51 L50 48 M47 55 L54 52 M52 58 L59 55 M14 64 H90" },
    runner: { body: "M14 70 Q12 50 26 46 L40 44 Q50 56 68 58 L84 61 Q93 64 92 70 Z", parts: [["M10 70 H93 Q95 82 84 82 H18 Q9 82 10 70 Z", "sole"]], line: "M28 64 Q52 70 80 60 M44 50 L51 47 M48 54 L55 51" },
    loafer: { body: "M11 72 Q12 56 28 56 L58 56 Q76 58 88 64 Q93 67 92 72 Z", parts: [["M9 72 H93 V78 H9 Z", "dark"]], line: "M46 57 Q54 66 66 60 M50 61 H62" },
    derby: { body: "M11 72 Q12 54 28 54 L56 55 Q76 58 88 64 Q93 67 92 72 Z", parts: [["M9 72 H93 V78 H9 Z", "dark"]], line: "M40 55 Q48 64 60 60 M44 58 L50 56 M48 61 L54 59" },
    heels: { body: "M16 44 Q24 42 30 49 Q44 63 64 65 L84 67 Q93 69 92 78 L70 80 Q46 78 32 66 Q22 59 16 59 Z", parts: [["M15 57 L24 60 L22 92 L18 92 Z", "dark"]], line: "M30 49 Q40 56 50 58" },
    mule: { body: "M42 58 Q54 52 66 60 L84 65 Q93 68 92 77 L70 79 Q52 78 42 68 Z", parts: [["M14 56 Q30 60 44 70 Q60 78 92 78 L92 82 Q58 83 40 75 Q28 66 14 61 Z", "dark"], ["M15 58 L22 60 L21 92 H17 Z", "dark"]], line: "" },
    maryjane: { body: "M12 72 Q12 56 26 56 Q32 56 38 60 Q56 62 76 62 Q90 63 92 68 Q92 72 86 72 Z", parts: [["M10 72 H93 V77 H10 Z", "dark"], ["M18 72 H28 L27 82 H19 Z", "dark"]], line: "M36 60 L48 52 M46 52 h.1" },
    chelsea: { body: "M28 16 H52 L54 52 Q72 54 86 60 Q93 64 92 74 L26 74 Z", parts: [["M22 74 H93 Q94 82 86 82 H22 Z", "dark"]], line: "M38 22 Q42 40 52 50 M28 22 H52" },
    ankleBoot: { body: "M30 16 H52 L54 52 Q72 54 86 60 Q93 64 92 72 L30 72 Z", parts: [["M24 72 H93 V76 H24 Z", "dark"], ["M26 72 H36 L35 90 H28 Z", "dark"]], line: "M48 20 V50" },
    longBoot: { body: "M30 4 H52 L54 54 Q72 56 86 61 Q93 65 92 73 L30 73 Z", parts: [["M24 73 H93 V77 H24 Z", "dark"], ["M26 73 H36 L35 91 H28 Z", "dark"]], line: "M48 8 V50" },
    worker: { body: "M26 14 H52 L54 50 Q72 52 86 58 Q93 63 92 72 L24 72 Z", parts: [["M20 72 H94 Q95 84 86 84 H20 Z", "dark"]], line: "M26 20 H52 M42 24 L50 26 M42 32 L50 34 M42 40 L50 42 M44 48 L52 50 M20 78 H94" },
    ugg: { body: "M26 22 Q38 17 54 22 L56 54 Q76 56 88 64 Q94 70 90 78 L24 78 Q21 50 26 22 Z", parts: [["M24 18 Q40 12 56 18 V28 Q40 23 24 28 Z", "light"], ["M20 78 H92 Q92 84 86 84 H22 Z", "dark"]], line: "" },
    rainBoot: { body: "M26 8 H56 L58 56 Q76 58 88 64 Q94 68 92 78 L24 78 Z", parts: [["M20 78 H93 Q94 86 86 86 H20 Z", "dark"]], line: "M26 16 H56 M40 24 V48" },
    sandal: { body: "M10 74 Q10 68 18 68 H86 Q93 68 93 74 Q93 80 86 80 H16 Q10 80 10 74 Z", parts: [["M30 68 Q42 46 58 68 L52 68 Q42 56 36 68 Z", "self"], ["M60 68 Q70 52 82 68 L77 68 Q70 59 65 68 Z", "self"], ["M14 68 Q20 54 34 58 L33 62 Q22 60 19 68 Z", "self"]], line: "" },
    slipper: { body: "M10 74 Q10 68 18 68 H86 Q93 68 93 74 Q93 80 86 80 H16 Q10 80 10 74 Z", parts: [["M40 68 Q58 42 86 66 L86 68 Z", "self"]], line: "M50 60 H76" },
    /* ---------- 소품 ---------- */
    umbrella: { body: "M8 52 Q50 2 92 52 Q81 45 71 52 Q61 45 50 52 Q39 45 29 52 Q19 45 8 52 Z", parts: [["M48 50 H52 V84 Q52 94 42 92 L42 88 Q48 89 48 84 Z", "dark"]], line: "M50 14 Q38 30 29 52 M50 14 Q62 30 71 52 M50 10 V52" },
    gloves: { body: "M30 92 V46 Q30 18 52 18 Q72 18 72 46 V92 Z", parts: [["M31 58 Q14 54 19 40 Q24 34 33 44 Z", "self"]], line: "M30 78 H72 M30 84 H72 M30 90 H72" },
    scarf: { body: "M18 20 Q50 34 82 20 L82 36 Q50 50 18 36 Z", parts: [["M56 38 L70 36 L74 86 L60 88 Z", "self"]], line: "M62 88 V94 M66 87 V93 M70 87 V93 M60 46 L70 45 M61 56 L71 55" },
    beanie: { body: "M22 68 Q22 24 50 24 Q78 24 78 68 Z", parts: [["M18 62 H82 V80 Q50 84 18 80 Z", "self"], ["M50 26 m-9 -4 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0", "self"]], line: "M28 64 V80 M36 64 V81 M44 64 V82 M52 64 V82 M60 64 V82 M68 64 V81 M76 64 V80" },
    cap: { body: "M16 62 Q16 26 50 26 Q80 26 80 62 Z", parts: [["M60 60 Q88 54 96 64 Q90 72 60 70 Z", "self"]], line: "M48 27 Q42 44 44 62 M48 26 v.1" },
    bucket: { body: "M30 58 Q30 26 50 26 Q70 26 70 58 Z", parts: [["M12 72 Q16 54 30 54 H70 Q84 54 88 72 Q50 82 12 72 Z", "self"]], line: "M30 52 H70" },
    sunglasses: { body: "M10 40 H46 Q46 66 28 66 Q10 66 10 40 Z M54 40 H90 Q90 66 72 66 Q54 66 54 40 Z", parts: [], line: "M46 44 Q50 38 54 44 M10 40 L4 36 M90 40 L96 36" },
  };

  // 색 도우미
  const toRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = (r, g, b) => "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const mix = (h, t, a) => { const [r, g, b] = toRgb(h), [r2, g2, b2] = toRgb(t); return toHex(r + (r2 - r) * a, g + (g2 - g) * a, b + (b2 - b) * a); };
  const lum = (h) => { const [r, g, b] = toRgb(h); return 0.299 * r + 0.587 * g + 0.114 * b; };

  // 페이지에 공통 그라데이션(입체감) 한 번만 넣기
  function ensureDefs() {
    if (document.getElementById("garmentDefs")) return;
    const d = document.createElement("div");
    d.innerHTML = `<svg id="garmentDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <linearGradient id="gShade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    </defs></svg>`;
    document.body.appendChild(d.firstChild);
  }

  /** shape 이름과 색(HEX)으로 SVG 문자열을 만들어요 */
  function svg(shape, color = "#cfd3da", cls = "garment") {
    ensureDefs();
    const s = S[shape] || S.tee;
    const dark = lum(color) < 60;
    const stroke = dark ? mix(color, "#ffffff", 0.35) : mix(color, "#000000", 0.38);
    const soleFill = lum(color) > 225 ? "#e6e7ea" : "#f7f7f5";
    const darkFill = dark ? mix(color, "#ffffff", 0.18) : mix(color, "#000000", 0.55);
    const lightFill = mix(color, "#ffffff", 0.6);
    const fillOf = (k) => (k === "sole" ? soleFill : k === "dark" ? darkFill : k === "light" ? lightFill : color);
    const sw = `stroke="${stroke}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
    const parts = (s.parts || []).map(([d, k]) =>
      `<path d="${d}" fill="${fillOf(k)}" ${sw}/><path d="${d}" fill="url(#gShade)"/>`).join("");
    // 소매 앞에 몸판이 오도록: 후드·목 같은 parts를 먼저 그림 (신발은 밑창을 나중에)
    const isShoe = /sneaker|runner|loafer|derby|heels|mule|maryjane|chelsea|ankleBoot|longBoot|worker|ugg|rainBoot/.test(shape);
    const body = `<path d="${s.body}" fill="${color}" ${sw}/><path d="${s.body}" fill="url(#gShade)"/>`;
    const line = s.line ? `<path d="${s.line}" fill="none" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>` : "";
    return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${isShoe ? body + parts : parts + body}${line}</svg>`;
  }

  return { svg, has: (k) => k in S, mix, lum };
})();

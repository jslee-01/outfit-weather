/* =========================================================
 * 오늘 뭐 입지? — 앱 로직
 * ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);
  const LS = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    del: (k) => { try { localStorage.removeItem(k); } catch {} },
  };

  const state = {
    auto: null,        // { temp, feels, code, min, max, pop, humidity, place }
    manual: null,      // { cond, temp }
    place: null,
    mood: null,
    pc: (() => { const v = LS.get("pc"); return PC_LEGACY[v] || (PERSONAL_COLORS[v] ? v : null); })(),
    gender: LS.get("gender") || "all",
    seed: Date.now(),
    comboName: null,
    outfit: [],
  };

  /* ---------- 유틸 ---------- */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (arr, r) => arr[Math.floor(r() * arr.length)];
  const hex = (name) => COLORS[name] || "#ddd";
  function isLight(h) {
    const n = parseInt(h.slice(1), 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 160;
  }
  const SEARCH_COLOR = { "퓨어화이트": "화이트", "소프트네이비": "네이비", "실버그레이": "그레이", "라이트옐로우": "연노랑" };
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2600);
  }

  /* ---------- 날씨 ---------- */
  function currentWeather() {
    if (state.manual) {
      const code = MANUAL_CONDS[state.manual.cond].code;
      return { temp: state.manual.temp, feels: state.manual.temp, code, manual: true };
    }
    return state.auto;
  }
  const levelOf = (t) => TEMP_LEVELS.find((l) => t >= l.min);

  async function loadWeather(lat, lon, placeName) {
    $("#weatherView").className = "wx wx-loading";
    $("#weatherView").innerHTML = wxShell("", "⏳", `<div class="wx-body"><div class="wx-loc"><span class="wx-pin">📍</span>${esc(placeName)}</div><div class="wx-temp">--°</div><div class="wx-desc">날씨를 불러오는 중…</div></div>`);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,is_day` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status);
      const d = await res.json();
      state.auto = {
        temp: d.current.temperature_2m,
        feels: d.current.apparent_temperature,
        code: d.current.weather_code,
        humidity: d.current.relative_humidity_2m,
        isDay: d.current.is_day,
        min: d.daily.temperature_2m_min[0],
        max: d.daily.temperature_2m_max[0],
        pop: d.daily.precipitation_probability_max?.[0],
        place: placeName,
      };
    } catch (e) {
      state.auto = null;
      toast("날씨를 불러오지 못했어요. 날씨를 직접 선택해주세요.");
      openManual();
    }
    renderWeather();
  }

  async function reverseGeocode(lat, lon) {
    try {
      const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=ko`);
      const d = await r.json();
      const parts = [d.city || d.principalSubdivision, d.locality].filter(Boolean);
      return [...new Set(parts)].join(" ") || "현재 위치";
    } catch { return "현재 위치"; }
  }

  function locate() {
    if (!("geolocation" in navigator)) {
      toast("이 브라우저는 위치 서비스를 지원하지 않아요. 지역을 선택해주세요.");
      restoreLocation();
      return;
    }
    $("#btnLocate").textContent = "📍 찾는 중…";
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        $("#btnLocate").textContent = "📍 현재 위치";
        // 개인정보 보호: 약 1km 단위로 좌표를 줄여서 사용
        const lat = Math.round(pos.coords.latitude * 100) / 100;
        const lon = Math.round(pos.coords.longitude * 100) / 100;
        $("#countrySelect").value = "__current";
        showLocFields("current");
        const name = await reverseGeocode(lat, lon);
        loadWeather(lat, lon, name);
      },
      (err) => {
        $("#btnLocate").textContent = "📍 현재 위치";
        const msg = err.code === 1
          ? "브라우저에서 위치 권한이 거부되었어요. 지역을 직접 선택해주세요."
          : "현재 위치를 가져오지 못했어요. 지역을 직접 선택해주세요.";
        toast(msg);
        restoreLocation();
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 }
    );
  }

  /* ---------- 지역 선택 (국가 → 시·도 → 시·군·구 / 해외 도시 / 검색) ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DEFAULT_LOC = { type: "kr", sido: "서울특별시", sigungu: "중구" };
  const countryOf = (code) => COUNTRIES.find((c) => c.code === code);

  // 윈도우 등 국기 이모지를 지원하지 않는 기기에서는 "KR" 같은 글자로 깨져 보여서 국기를 빼고 표시
  const FLAG_OK = (() => {
    try {
      const c = document.createElement("canvas"); c.width = c.height = 32;
      const x = c.getContext("2d"); x.font = "28px sans-serif"; x.textBaseline = "top";
      x.fillText("\u{1F1F0}\u{1F1F7}", 0, 0);
      const d = x.getImageData(0, 0, 32, 32).data;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0 && (Math.abs(d[i] - d[i + 1]) > 40 || Math.abs(d[i + 1] - d[i + 2]) > 40)) return true;
      return false;
    } catch { return true; }
  })();
  function fillCountries() {
    $("#countrySelect").innerHTML =
      `<option value="__current">📍 현재 위치</option>` +
      COUNTRIES.map((c) => `<option value="${c.code}">${FLAG_OK ? c.flag + " " : ""}${c.name}</option>`).join("");
  }
  function fillSido() {
    $("#sidoSelect").innerHTML = Object.keys(KOREA).map((s) => `<option value="${s}">${s}</option>`).join("");
  }
  function fillSigungu(sido) {
    $("#sigunguSelect").innerHTML = KOREA[sido].map(([n], i) => `<option value="${i}">${n}</option>`).join("");
  }
  function fillCities(code) {
    const c = countryOf(code);
    $("#citySelect").innerHTML = (c?.cities || []).map(([n], i) => `<option value="${i}">${n}</option>`).join("");
  }
  // mode: "kr" | "intl" | "current"
  function showLocFields(mode) {
    $("#sidoField").hidden = mode !== "kr";
    $("#sigunguField").hidden = mode !== "kr";
    $("#cityField").hidden = mode !== "intl";
  }
  // 검색으로 고른 곳을 셀렉트에 임시 옵션으로 표시
  function setSearchOption(sel, label) {
    sel.querySelector("option[data-search]")?.remove();
    if (!label) return;
    const o = document.createElement("option");
    o.value = "__search"; o.dataset.search = "1"; o.textContent = "🔍 " + label;
    sel.prepend(o); sel.value = "__search";
  }

  function selectKorea(sido, sigunguIdx = 0) {
    $("#countrySelect").value = "KR";
    showLocFields("kr");
    $("#sidoSelect").value = sido;
    fillSigungu(sido);
    $("#sigunguSelect").value = String(sigunguIdx);
    const [n, lat, lon] = KOREA[sido][sigunguIdx];
    LS.set("loc", JSON.stringify({ type: "kr", sido, sigungu: n }));
    loadWeather(lat, lon, `${sido} ${n}`);
  }
  function selectCity(code, idx = 0) {
    const c = countryOf(code);
    $("#countrySelect").value = code;
    showLocFields("intl");
    fillCities(code);
    $("#citySelect").value = String(idx);
    const [n, lat, lon] = c.cities[idx];
    LS.set("loc", JSON.stringify({ type: "city", code, city: n }));
    loadWeather(lat, lon, `${c.name} ${n}`);
  }
  function selectSearched(r) {
    const code = r.country_code;
    const known = countryOf(code);
    const label = [r.name, r.admin1].filter(Boolean).join(", ");
    const cs = $("#countrySelect");
    cs.querySelector("option[data-search]")?.remove();
    if (code === "KR") {
      cs.value = "KR"; showLocFields("kr");
      setSearchOption($("#sigunguSelect"), r.name);
    } else {
      if (known) cs.value = code;
      else setSearchOption(cs, r.country || code);
      showLocFields("intl");
      if (known) fillCities(code); else $("#citySelect").innerHTML = "";
      setSearchOption($("#citySelect"), label);
    }
    const name = code === "KR" ? label : `${r.country || ""} ${r.name}`.trim();
    LS.set("loc", JSON.stringify({ type: "search", r: { name: r.name, admin1: r.admin1, country: r.country, country_code: code, latitude: r.latitude, longitude: r.longitude } }));
    loadWeather(r.latitude, r.longitude, name);
  }

  function restoreLocation() {
    let saved = null;
    try { saved = JSON.parse(LS.get("loc")); } catch {}
    const s = saved || DEFAULT_LOC;
    if (s.type === "kr" && KOREA[s.sido]) {
      const i = KOREA[s.sido].findIndex(([n]) => n === s.sigungu);
      return selectKorea(s.sido, Math.max(0, i));
    }
    if (s.type === "city" && countryOf(s.code)?.cities) {
      const i = countryOf(s.code).cities.findIndex(([n]) => n === s.city);
      return selectCity(s.code, Math.max(0, i));
    }
    if (s.type === "search" && s.r) return selectSearched(s.r);
    selectKorea(DEFAULT_LOC.sido, KOREA[DEFAULT_LOC.sido].findIndex(([n]) => n === DEFAULT_LOC.sigungu));
  }

  async function searchLocation(q) {
    const list = $("#searchResults");
    q = q.trim();
    if (!q) { list.hidden = true; return; }
    list.hidden = false;
    list.innerHTML = `<li class="empty">검색 중…</li>`;
    const code = $("#countrySelect").value;
    const filter = /^[A-Z]{2}$/.test(code) ? `&countryCode=${code}` : "";
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10&language=ko&format=json${filter}`);
      const d = await r.json();
      const results = d.results || [];
      if (!results.length) {
        list.innerHTML = `<li class="empty">검색 결과가 없어요.${filter ? " 국가를 바꾸거나" : ""} 영문 이름(예: Kyoto)으로도 검색해보세요.</li>`;
        return;
      }
      state.searchResults = results;
      list.innerHTML = results.map((x, i) => `
        <li><button type="button" data-i="${i}">${esc(x.name)}<small>${esc([x.admin1, x.country].filter(Boolean).join(" · "))}</small></button></li>`).join("");
    } catch {
      list.innerHTML = `<li class="empty">검색에 실패했어요. 잠시 후 다시 시도해주세요.</li>`;
    }
  }

  function wxShell(cls, emoji, inner) {
    return `<div class="wx-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="wx-orb" aria-hidden="true"></div>
      <div class="wx-emoji" aria-hidden="true">${emoji}</div>${inner}`;
  }
  function renderWeather() {
    const w = currentWeather();
    const view = $("#weatherView");
    if (!w) {
      view.className = "wx wx-cloudy";
      view.innerHTML = wxShell("", "🌡️", `<div class="wx-body"><div class="wx-temp">--°</div><div class="wx-desc">날씨 정보가 없어요. 직접 선택해주세요.</div></div>`);
      return;
    }
    const info = weatherInfo(w.code);
    const lv = levelOf(w.feels);
    const night = !w.manual && w.isDay === 0;
    const emoji = night && info.cond === "clear" ? "🌙" : info.emoji;
    view.className = `wx wx-${info.cond}${night ? " wx-night" : ""}`;
    const stat = (k, v) => `<div class="wx-stat"><small>${k}</small><b>${v}</b></div>`;
    const stats = w.manual
      ? stat("기준", "직접 선택") + stat("체감", `${Math.round(w.feels)}°`)
      : stat("체감", `${Math.round(w.feels)}°`) +
        stat("최저 / 최고", `${Math.round(w.min)}° / ${Math.round(w.max)}°`) +
        stat("강수확률", w.pop != null ? `${w.pop}%` : "-") +
        stat("습도", `${w.humidity}%`);
    view.innerHTML = wxShell("", emoji, `
      <div class="wx-body">
        <div class="wx-loc"><span class="wx-pin">📍</span>${esc(w.manual ? "직접 선택한 날씨" : w.place)}</div>
        <div class="wx-temp">${Math.round(w.temp)}<span>°C</span></div>
        <div class="wx-desc">${info.label} · ${lv.label}</div>
      </div>
      <div class="wx-stats">${stats}</div>
      <div class="wx-badge">👕 오늘은 <b>${lv.hint}</b> 입기 좋은 날</div>`);
    if (!$("#result").hidden) recommend(false);
  }

  /* ---------- 직접 선택 ---------- */
  function openManual() {
    $("#manualPanel").hidden = false;
    $("#btnManualToggle").setAttribute("aria-expanded", "true");
    if (!state.manual) {
      const a = state.auto;
      state.manual = { cond: a ? weatherInfo(a.code).cond : "clear", temp: a ? Math.round(a.feels) : 15 };
    }
    syncManualUI();
    renderWeather();
  }
  function syncManualUI() {
    document.querySelectorAll("#condChips .chip").forEach((c) => c.classList.toggle("active", state.manual?.cond === c.dataset.cond));
    if (state.manual) {
      $("#tempRange").value = state.manual.temp;
      $("#tempOut").textContent = `${state.manual.temp}°C`;
    }
  }

  /* ---------- 선택 UI ---------- */
  function renderChips(el, data, key) {
    el.innerHTML = Object.entries(data)
      .map(([k, v]) => `<button class="chip" data-k="${k}">${v.emoji} ${v.label}</button>`)
      .join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      state[key] = b.dataset.k;
      el.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
      if (!$("#result").hidden) recommend(false);
    });
  }

  function renderPcGrid() {
    const el = $("#pcGrid");
    const card = (k, p, name) => `
      <button class="pc-card${state.pc === k ? " active" : ""}" data-k="${k}" title="${p.label} — ${p.desc}">
        <div class="pc-name">${name}</div>
        <div class="pc-short">${p.short}</div>
        <div class="pc-dots">${p.best.slice(0, 5).map((c) => `<i style="background:${hex(c)}"></i>`).join("")}</div>
      </button>`;
    el.innerHTML = Object.entries(SEASONS).map(([sk, s]) => `
      <div class="pc-season pc-${sk}">
        <div class="pc-season-head"><span>${s.emoji} ${s.label}</span><small>${s.desc}</small></div>
        <div class="pc-row">${Object.entries(PERSONAL_COLORS).filter(([, p]) => p.season === sk).map(([k, p]) => card(k, p, p.tone)).join("")}</div>
      </div>`).join("") +
      `<div class="pc-season pc-none"><div class="pc-row">${card("none", PERSONAL_COLORS.none, "🤍 잘 모르겠어요")}</div></div>`;
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".pc-card"); if (!b) return;
      state.pc = b.dataset.k; LS.set("pc", state.pc);
      el.querySelectorAll(".pc-card").forEach((c) => c.classList.toggle("active", c === b));
      state.comboName = null;
      if (!$("#result").hidden) recommend(false);
    });
  }

  function renderGender() {
    const seg = $("#genderSeg");
    const sync = () => seg.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.g === state.gender));
    sync();
    seg.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      state.gender = b.dataset.g; LS.set("gender", state.gender); sync();
      if (!$("#result").hidden) recommend(false);
    });
  }

  /* ---------- 추천 로직 ---------- */
  // 같은 타입 +10, 같은 계절 +5, 기분 +4
  function comboFit(c) {
    const pc = state.pc || "none";
    if (c.pcs.includes(pc)) return "exact";
    const season = PERSONAL_COLORS[pc]?.season;
    if (season && c.pcs.some((k) => PERSONAL_COLORS[k]?.season === season)) return "season";
    return null;
  }
  function rankCombos(r) {
    return COMBOS
      .map((c) => {
        const fit = comboFit(c);
        return { c, s: (fit === "exact" ? 10 : fit === "season" ? 5 : 0) + (c.moods.includes(state.mood) ? 4 : 0) + r() };
      })
      .sort((a, b) => b.s - a.s)
      .map((x) => x.c);
  }

  /* 아이템 고르기
   *  - 반드시 지키는 조건(완화하지 않음): 성별, 운동 여부
   *    · 운동·액티브 → 운동용(sport) 아이템만 (스커트·데님·원피스·구두 제외)
   *    · 그 외 장소 → 운동 전용 아이템 제외
   *  - 상황에 따라 완화하는 조건: 장소 → 기온(가장 가까운 단계)
   */
  const ACTIVE_ONLY = (it) => Array.isArray(it.places) && it.places.length === 1 && it.places[0] === "active";
  function filterItems(pool, lv, avoidDenim) {
    const g = state.gender;
    const active = state.place === "active";
    const genderOk = (it) => it.g === "all" || (g === "f" && it.g === "f") || (g === "m" && it.g === "m");
    const sportOk = (it) => (active ? it.sport === true && !it.denim && it.kind !== "skirt" && !it.onePiece : !ACTIVE_ONLY(it));
    const levelOk = (it) => lv >= it.lv[0] && lv <= it.lv[1];
    const placeOk = (it) => it.places === "all" || it.places.includes(state.place);
    let base = pool.filter((it) => genderOk(it) && sportOk(it));
    if (!base.length) base = pool.filter(sportOk);
    if (!base.length) base = pool.filter(genderOk);
    let list = base.filter((it) => levelOk(it) && placeOk(it));
    if (!list.length) list = base.filter(levelOk);                                         // 장소 조건 완화
    if (!list.length) {                                                                    // 가장 가까운 기온 단계
      const dist = (it) => Math.min(Math.abs(lv - it.lv[0]), Math.abs(lv - it.lv[1]));
      const best = Math.min(...base.map(dist));
      list = base.filter((it) => dist(it) === best);
    }
    if (avoidDenim && list.some((it) => !it.denim)) list = list.filter((it) => !it.denim); // 청청 방지
    return list;
  }

  function buildOutfit() {
    const r = rng(state.seed);
    const w = currentWeather();
    const t = w.feels;
    const lv = levelOf(t).lv;
    const cond = weatherInfo(w.code).cond;
    const range = w.manual ? 0 : w.max - w.min;

    const ranked = rankCombos(r);
    const combo = (state.comboName && COMBOS.find((c) => c.name === state.comboName)) || pick(ranked.slice(0, 3), r);
    state.comboName = combo.name;

    const out = [];
    const colorOf = (it, role) => (it.denim ? combo.denim : combo[role]);
    const add = (cat, it, role, catLabel) => {
      if (!it) return;
      const color = role ? colorOf(it, role) : null;
      out.push({ ...it, cat, catLabel, color, role });
    };
    const BOTTOM_LABEL = { skirt: "스커트", shorts: "반바지", pants: "바지" };

    // 아우터: 17°C 이하이거나, 일교차가 크거나 실내 냉방이 있는 날
    const needOuter = lv >= 3 || (lv === 2 && state.place !== "active" && (range >= 8 || state.place === "office"));
    let outer = null;
    if (needOuter) { outer = pick(filterItems(ITEMS.outer, lv), r); add("outer", outer, "outer", "아우터"); }

    const top = pick(filterItems(ITEMS.top, lv), r);
    add("top", top, "top", top.onePiece ? "원피스" : "상의");

    if (!top.onePiece) {
      const bottom = pick(filterItems(ITEMS.bottom, lv, outer?.denim), r);
      add("bottom", bottom, "bottom", `하의 · ${BOTTOM_LABEL[bottom.kind] || "바지"}`);
    }

    let shoePool = ITEMS.shoes;
    if (cond === "rain" && state.place !== "formal") shoePool = ITEMS.rainShoes;
    if (cond === "snow") shoePool = ITEMS.snowShoes;
    add("shoes", pick(filterItems(shoePool, lv), r), "shoes", "신발");

    // 소품 (art: 일러스트용 색 — 검색 키워드에는 안 들어가요)
    const extras = [];
    if (cond === "rain") extras.push({ name: "장우산", shape: "umbrella", tip: "강수확률이 높아요. 큰 장우산을 챙기세요.", color: null, art: hex(combo.outer) });
    if (cond === "snow") extras.push({ name: "장갑", shape: "gloves", tip: "눈 오는 날엔 방수 장갑이 좋아요.", color: combo.outer });
    if (lv >= 6) extras.push({ name: "머플러", shape: "scarf", tip: "얼굴 가까이 두르는 소품이라 퍼스널컬러 색을 고르면 안색이 살아나요.", color: combo.top });
    if (lv === 7 && ["campus", "travel", "home", "active"].includes(state.place)) extras.push({ name: "비니", shape: "beanie", tip: "체온은 머리로 많이 빠져나가요.", color: combo.outer });
    if (cond === "clear" && lv <= 1) {
      if (state.place === "active") extras.push({ name: "볼캡", shape: "cap", tip: "햇빛을 가려주고 땀도 막아줘요.", color: combo.shoes });
      else if (["travel", "campus", "home"].includes(state.place)) extras.push({ name: "버킷햇", shape: "bucket", tip: "햇빛 가리개 겸 포인트 아이템.", color: combo.shoes });
      extras.push({ name: "선글라스", shape: "sunglasses", tip: "자외선이 강한 날엔 눈 보호도 잊지 마세요.", color: null, art: "#2b2e35" });
    }
    extras.slice(0, 2).forEach((x) => out.push({ ...x, cat: "extra", catLabel: "소품", role: null }));

    return { items: out, combo, ranked, t, lv, cond, range };
  }

  function keywordOf(it) {
    const prefix = state.gender === "m" ? "남성 " : "";
    const color = it.color ? (SEARCH_COLOR[it.color] || it.color) + " " : "";
    return `${prefix}${color}${it.name}`.trim();
  }

  function recommend(scroll = true) {
    if (!currentWeather()) { toast("먼저 날씨를 불러오거나 직접 선택해주세요."); return; }
    if (!state.place) { toast("오늘 갈 장소를 선택해주세요."); return; }
    if (!state.mood) { toast("오늘의 기분을 선택해주세요."); return; }
    if (!state.pc) { toast("퍼스널컬러를 선택해주세요. (모르면 '잘 모르겠어요')"); return; }

    const res = buildOutfit();
    state.outfit = res.items;
    state.last = res;
    renderResult(res);
    const el = $("#result");
    el.hidden = false;
    $('#mSteps [data-target="result"]').disabled = false;
    if (scroll) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- 일러스트 도우미 ---------- */
  const itemTitle = (it) => `${it.color ? it.color + " " : ""}${it.name}`;
  const artColor = (it) => (it.color ? hex(it.color) : it.art || "#cfd3da");
  const artOf = (it, cls) => GARMENT.svg(it.shape, artColor(it), cls);

  /* ---------- 결과 렌더링 ---------- */
  function renderResult(res) {
    const w = currentWeather();
    const info = weatherInfo(w.code);
    const pc = PERSONAL_COLORS[state.pc];
    $("#summary").innerHTML = [
      `${info.emoji} ${Math.round(w.temp)}°C ${info.label}`,
      `${PLACES[state.place].emoji} ${PLACES[state.place].label}`,
      `${MOODS[state.mood].emoji} ${MOODS[state.mood].label}`,
      `${pc.emoji} ${pc.label}`,
    ].map((s) => `<span>${s}</span>`).join("");

    const notes = [`체감 ${Math.round(res.t)}°C, ${TEMP_LEVELS[res.lv].label} 날씨에 맞춘 '${res.combo.name}' 코디예요.`];
    if (res.range >= 8) notes.push(`일교차가 ${Math.round(res.range)}°C로 커서 걸칠 아우터를 넣었어요.`);
    if (res.cond === "rain") notes.push("비 소식이 있어 방수 신발과 우산을 추천해요.");
    if (res.cond === "snow") notes.push("눈 소식이 있어 미끄럼 방지 신발을 추천해요.");
    $("#outfitNote").textContent = notes.join(" ");

    // 코디 보드: 실제 옷 모양 일러스트로 한눈에
    const idx = (cat) => res.items.map((it, i) => ({ it, i })).filter((x) => x.it.cat === cat);
    const piece = ({ it, i }, rot) => `
      <button class="piece piece-${it.cat}${it.onePiece ? " piece-dress" : ""}" data-i="${i}" style="--rot:${rot}deg" aria-label="${it.catLabel} ${esc(itemTitle(it))} 상세 보기">
        ${artOf(it, "garment")}
        <span class="piece-label">${esc(itemTitle(it))}</span>
      </button>`;
    const outerP = idx("outer"), extraP = idx("extra");
    $("#outfitBoard").innerHTML = `
      ${outerP.length ? `<div class="board-col board-side">${outerP.map((x) => piece(x, -4)).join("")}</div>` : ""}
      <div class="board-col board-main">
        ${idx("top").map((x) => piece(x, 2)).join("")}
        ${idx("bottom").map((x) => piece(x, -1.5)).join("")}
        ${idx("shoes").map((x) => piece(x, 3)).join("")}
      </div>
      ${extraP.length ? `<div class="board-col board-acc">${extraP.map((x, k) => piece(x, k ? -6 : 6)).join("")}</div>` : ""}`;
    $("#outfitBoard").classList.toggle("no-outer", !outerP.length);

    $("#outfitGrid").innerHTML = res.items.map((it, i) => {
      const c = artColor(it);
      return `
        <button class="item-card" data-i="${i}" style="--tint:${c}">
          <div class="item-swatch">${artOf(it, "garment")}</div>
          <div class="item-info">
            <div class="item-cat">${it.catLabel}</div>
            <div class="item-name">${esc(itemTitle(it))}</div>
            <div class="item-more">상세 보기 · 쇼핑하기 ›</div>
          </div>
        </button>`;
    }).join("");

    // 색 조합
    $("#comboList").innerHTML = res.ranked.slice(0, 6).map((c) => {
      const fit = comboFit(c);
      const tag = state.pc === "none" ? "" : fit === "exact" ? `<span class="combo-tag">${pc.label}</span>`
        : fit === "season" ? `<span class="combo-tag soft">${SEASONS[pc.season].label} 계열</span>` : "";
      return `
        <button class="combo${c.name === res.combo.name ? " active" : ""}" data-name="${c.name}">
          <div class="combo-mini" title="상의 / 하의 / 신발">
            ${GARMENT.svg("tee", hex(c.top), "mini")}${GARMENT.svg("pants", hex(c.bottom), "mini")}${GARMENT.svg("sneaker", hex(c.shoes), "mini")}
          </div>
          <div>
            <div class="combo-name">${c.name}${tag}</div>
            <div class="combo-desc">${c.desc}</div>
            <div class="combo-desc">상의 ${c.top} · 하의 ${c.bottom}/${c.denim} 데님 · 신발 ${c.shoes}</div>
          </div>
        </button>`;
    }).join("");

    // 퍼스널컬러 팔레트
    $("#pcTitle").textContent = `${pc.emoji} ${pc.label} 팔레트`;
    $("#pcDesc").textContent = pc.desc;
    const sw = (c) => `<div class="swatch"><i style="background:${hex(c)}"></i>${c}</div>`;
    $("#pcBest").innerHTML = pc.best.map(sw).join("");
    $("#pcAvoidWrap").hidden = !pc.avoid.length;
    $("#pcAvoid").innerHTML = pc.avoid.map(sw).join("");
    $("#pcTip").textContent = "💡 " + pc.tip;

    $("#tipList").innerHTML = COLOR_TIPS.map((t) => `<div class="tip"><b>${t.icon} ${t.title}</b><p>${t.text}</p></div>`).join("");
  }

  /* ---------- 상세 모달 ---------- */
  function openDetail(i) {
    const it = state.outfit[i];
    const res = state.last;
    const pc = PERSONAL_COLORS[state.pc];
    const lvInfo = TEMP_LEVELS[res.lv];
    const kw = keywordOf(it);

    const reasons = [`🌡️ 체감 ${Math.round(res.t)}°C (${lvInfo.label}) — ${lvInfo.hint}을 입기 좋은 날씨`];
    if (it.places === "all" || it.places?.includes(state.place)) reasons.push(`${PLACES[state.place].emoji} ${PLACES[state.place].label}에 잘 어울리는 아이템`);
    if (it.cat === "shoes" && res.cond === "rain") reasons.push("🌧️ 비 오는 날 발이 젖지 않는 신발");
    if (it.cat === "shoes" && res.cond === "snow") reasons.push("❄️ 눈길에서도 미끄럽지 않은 신발");
    if (it.color) {
      if (it.cat === "bottom" && state.place === "active") reasons.push("🏃 운동할 때 편하게 움직일 수 있는 하의");
      if (pc.best.includes(it.color)) reasons.push(`${pc.emoji} ${pc.label}에게 잘 어울리는 ${it.color} 컬러`);
      else reasons.push(`🎨 '${res.combo.name}' 조합에 맞춘 ${it.color} 컬러`);
      if (it.cat === "top") reasons.push("🙂 얼굴과 가까운 상의라 퍼스널컬러를 우선 반영했어요");
    }

    const others = state.outfit.map((o, j) => ({ o, j })).filter(({ j }) => j !== i);
    const shops = SHOPS.map((s) => `
      <a class="shop-btn" href="${s.url(kw, state.gender)}" target="_blank" rel="noopener noreferrer">
        <span><span class="dot" style="background:${s.color}"></span>${s.name}</span>
        <small>${s.womenOnly && state.gender === "m" ? "여성 의류 중심 ↗" : "검색 결과 ↗"}</small>
      </a>`).join("");

    $("#detailBody").innerHTML = `
      <div class="detail-hero" style="--tint:${artColor(it)}">${artOf(it, "garment")}</div>
      <div class="detail-cat">${it.catLabel}${it.color ? " · " + it.color : ""}</div>
      <div class="detail-title" id="detailTitle">${esc(itemTitle(it))}</div>

      <div class="detail-sec">
        <h4>왜 추천했나요?</h4>
        <ul class="reasons">${reasons.map((r) => `<li>${r}</li>`).join("")}</ul>
      </div>

      <div class="detail-sec">
        <h4>스타일링 팁</h4>
        <ul class="reasons"><li>💡 ${it.tip}</li></ul>
      </div>

      ${others.length ? `<div class="detail-sec">
        <h4>함께 입으면 좋은 아이템</h4>
        <div class="with-list">${others.map(({ o, j }) => `<button data-j="${j}">${artOf(o, "tiny")}${esc(itemTitle(o))}</button>`).join("")}</div>
      </div>` : ""}

      <div class="detail-sec">
        <h4>검색 키워드</h4>
        <div class="kw"><input id="kwInput" readonly /><button class="btn ghost small" id="btnCopy">복사</button></div>
      </div>

      <div class="detail-sec">
        <h4>쇼핑몰에서 상품 보기</h4>
        <div class="shop-grid">${shops}</div>
        <p class="note">각 쇼핑몰의 검색 결과가 새 탭으로 열려요. 마음에 드는 상품을 누르면 상세 페이지에서 바로 구매할 수 있어요.</p>
      </div>`;
    $("#kwInput").value = kw;
    $("#btnCopy").onclick = async () => {
      try { await navigator.clipboard.writeText(kw); toast("검색 키워드를 복사했어요."); }
      catch { $("#kwInput").select(); toast("키워드를 선택했어요. Ctrl+C로 복사하세요."); }
    };
    $("#detailBody .with-list")?.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-j]"); if (b) openDetail(+b.dataset.j);
    });
    $("#detailModal").hidden = false;
    $("#detailModal .modal-box").scrollTop = 0;
  }

  /* ---------- 위치 동의 ---------- */
  function askConsent() { $("#consentModal").hidden = false; }

  /* ---------- 화면 버전 (PC / 모바일) ----------
   * 우선순위: 주소의 ?view=mobile|pc  >  저장된 선택  >  화면 폭(768px 이하면 모바일)
   */
  function initView() {
    const param = new URLSearchParams(location.search).get("view");
    const saved = LS.get("view");
    const initial = ["pc", "mobile"].includes(param) ? param
      : ["pc", "mobile"].includes(saved) ? saved
      : (window.matchMedia("(max-width: 768px)").matches ? "mobile" : "pc");
    applyView(initial, false);

    $("#viewToggle").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-view]"); if (!b) return;
      applyView(b.dataset.view, true);
      toast(b.dataset.view === "mobile" ? "📱 모바일 버전으로 바꿨어요." : "🖥️ PC 버전으로 바꿨어요.");
    });

    // 단계 탭: 누르면 해당 섹션으로 이동, 스크롤 위치에 따라 활성 표시
    $("#mSteps").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-target]"); if (!b || b.disabled) return;
      document.getElementById(b.dataset.target).scrollIntoView({ behavior: "smooth", block: "start" });
    });
    const tabs = [...document.querySelectorAll("#mSteps button")];
    const onScroll = () => {
      if (!document.body.classList.contains("m")) return;
      let current = tabs[0];
      for (const t of tabs) {
        const sec = document.getElementById(t.dataset.target);
        if (!sec.hidden && sec.getBoundingClientRect().top < 160) current = t;
      }
      tabs.forEach((t) => t.classList.toggle("active", t === current));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function applyView(view, save) {
    document.body.classList.toggle("m", view === "mobile");
    document.querySelectorAll("#viewToggle button").forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    if (save) {
      LS.set("view", view);
      const url = new URL(location.href);
      url.searchParams.set("view", view);
      history.replaceState(null, "", url);
    }
  }

  /* ---------- 테마 (라이트 / 다크) ---------- */
  function initTheme() {
    const sync = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      const b = $("#themeToggle");
      b.textContent = dark ? "☀️" : "🌙";
      b.title = dark ? "라이트 모드" : "다크 모드";
      b.setAttribute("aria-label", dark ? "라이트 모드로 바꾸기" : "다크 모드로 바꾸기");
      document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#181b21" : "#ffffff");
    };
    sync();
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      LS.set("theme", next);
      sync();
      toast(next === "dark" ? "🌙 다크 모드로 바꿨어요." : "☀️ 라이트 모드로 바꿨어요.");
    });
    // 직접 고른 적이 없으면 기기 설정이 바뀔 때 따라가기
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
      if (LS.get("theme")) return;
      document.documentElement.setAttribute("data-theme", e.matches ? "dark" : "light");
      sync();
    });
  }

  /* ---------- 초기화 ---------- */
  function init() {
    initView();
    initTheme();
    fillCountries();
    fillSido();

    renderChips($("#placeChips"), PLACES, "place");
    renderChips($("#moodChips"), MOODS, "mood");
    renderPcGrid();
    renderGender();

    // 지역 선택 이벤트
    $("#countrySelect").addEventListener("change", (e) => {
      const v = e.target.value;
      $("#countrySelect").querySelector("option[data-search]")?.remove();
      $("#searchResults").hidden = true;
      if (v === "__current") {
        showLocFields("current");
        if (LS.get("locConsent") === "yes") locate(); else askConsent();
      } else if (v === "KR") selectKorea(Object.keys(KOREA)[0], 0);
      else selectCity(v, 0);
    });
    $("#sidoSelect").addEventListener("change", (e) => selectKorea(e.target.value, 0));
    $("#sigunguSelect").addEventListener("change", (e) => {
      if (e.target.value === "__search") return;
      selectKorea($("#sidoSelect").value, +e.target.value);
    });
    $("#citySelect").addEventListener("change", (e) => {
      if (e.target.value === "__search") return;
      selectCity($("#countrySelect").value, +e.target.value);
    });
    $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); searchLocation($("#locSearch").value); });
    $("#searchResults").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]"); if (!b) return;
      selectSearched(state.searchResults[+b.dataset.i]);
      $("#searchResults").hidden = true;
      $("#locSearch").value = "";
    });

    $("#btnLocate").addEventListener("click", () => (LS.get("locConsent") === "yes" ? locate() : askConsent()));
    $("#btnConsentYes").addEventListener("click", () => { LS.set("locConsent", "yes"); $("#consentModal").hidden = true; locate(); });
    $("#btnConsentNo").addEventListener("click", () => {
      LS.set("locConsent", "no"); $("#consentModal").hidden = true;
      if ($("#countrySelect").value === "__current") restoreLocation();
      toast("지역을 직접 선택해 날씨를 확인할 수 있어요.");
    });
    $("#btnConsentReset").addEventListener("click", () => { LS.del("locConsent"); askConsent(); });

    $("#btnManualToggle").addEventListener("click", () => {
      if ($("#manualPanel").hidden) openManual();
      else { $("#manualPanel").hidden = true; $("#btnManualToggle").setAttribute("aria-expanded", "false"); }
    });
    $("#condChips").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      state.manual = { ...(state.manual || { temp: 15 }), cond: b.dataset.cond };
      syncManualUI(); renderWeather();
    });
    $("#tempRange").addEventListener("input", (e) => {
      state.manual = { ...(state.manual || { cond: "clear" }), temp: +e.target.value };
      syncManualUI(); renderWeather();
    });
    $("#btnUseAuto").addEventListener("click", () => {
      if (!state.auto) { toast("실시간 날씨 정보가 없어요."); return; }
      state.manual = null; $("#manualPanel").hidden = true;
      $("#btnManualToggle").setAttribute("aria-expanded", "false");
      syncManualUI(); renderWeather();
    });

    $("#btnRecommend").addEventListener("click", () => { state.seed = Date.now(); state.comboName = null; recommend(true); });
    $("#btnShuffle").addEventListener("click", () => {
      state.seed = Date.now();
      // 다른 조합 중에서 새로 고르기
      const top = rankCombos(rng(state.seed)).slice(0, 4).filter((c) => c.name !== state.comboName);
      state.comboName = pick(top, rng(state.seed + 1)).name;
      recommend(false);
    });
    $("#comboList").addEventListener("click", (e) => {
      const b = e.target.closest(".combo"); if (!b) return;
      state.comboName = b.dataset.name; recommend(false);
      $("#outfitGrid").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    $("#outfitGrid").addEventListener("click", (e) => {
      const b = e.target.closest(".item-card"); if (b) openDetail(+b.dataset.i);
    });

    const closeDetail = () => ($("#detailModal").hidden = true);
    $("#btnDetailClose").addEventListener("click", closeDetail);
    $("#detailModal").addEventListener("click", (e) => { if (e.target.id === "detailModal") closeDetail(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });

    // 위치 동의 상태에 따라 시작
    const consent = LS.get("locConsent");
    if (consent === "yes") locate();
    else {
      restoreLocation(); // 저장된 지역 또는 기본(서울 중구)
      if (consent !== "no") askConsent();
    }
  }

  init();
})();

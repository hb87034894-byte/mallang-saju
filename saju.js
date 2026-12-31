// 만세력 계산 엔진: 외부 라이브러리와 통신 없이 태양 황경과 합삭을 직접 계산한다.
const Saju = (() => {
  const D = Math.PI / 180, mod = (a, n) => ((a % n) + n) % n;
  const L0 = [[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114]];
  const L1 = [[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42]];
  const L2 = [[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152]];
  const sum = (a, t) => a.reduce((s, [A, B, C]) => s + A * Math.cos(B + C * t), 0);

  // 지구 자전 보정(초), 연도별 근삿값
  const DT = [[1900,-3],[1920,21],[1940,24],[1950,29],[1960,33],[1970,40],[1980,51],[1990,57],[2000,64],[2010,66],[2020,69],[2050,75]];
  const deltaT = jd => {
    const y = 2000 + (jd - 2451545) / 365.25;
    for (let i = 1; i < DT.length; i++) if (y <= DT[i][0] || i === DT.length - 1) {
      const [a, p] = DT[i - 1], [b, q] = DT[i];
      return (p + (q - p) * (y - a) / (b - a)) / 86400;
    }
  };

  // 태양 겉보기 황경(도), jd는 UT
  const sunLon = jd => {
    const t = (jd + deltaT(jd) - 2451545) / 365250, T = t * 10;
    const L = (sum(L0, t) + sum(L1, t) * t + sum(L2, t) * t * t) / 1e8 / D;
    const om = (125.04452 - 1934.136261 * T) * D, ls = (280.4665 + 36000.7698 * T) * D;
    const nut = (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * ls)) / 3600;
    const R = 1 - .0167 * Math.cos((357.529 + 35999.05 * T) * D);
    return mod(L + 180 + nut - 20.4898 / 3600 / R, 360);
  };
  // guess 근처에서 황경이 lon이 되는 순간
  const termNear = (guess, lon) => {
    let j = guess;
    for (let i = 0; i < 8; i++) j += (mod(lon - sunLon(j) + 180, 360) - 180) / .98564736;
    return j;
  };

  const newMoon = k => {
    const T = k / 1236.85, s = x => Math.sin(x * D), E = 1 - .002516 * T;
    const M = 2.5534 + 29.1053567 * k, P = 201.5643 + 385.81693528 * k + .0107582 * T * T;
    const F = 160.7108 + 390.67050284 * k - .0016118 * T * T, O = 124.7746 - 1.56375588 * k;
    let j = 2451550.09766 + 29.530588861 * k + .00015437 * T * T;
    j += -.4072*s(P) + .17241*E*s(M) + .01608*s(2*P) + .01039*s(2*F) + .00739*E*s(P-M) - .00514*E*s(P+M)
      + .00208*E*E*s(2*M) - .00111*s(P-2*F) - .00057*s(P+2*F) + .00056*E*s(2*P+M) - .00042*s(3*P)
      + .00042*E*s(M+2*F) + .00038*E*s(M-2*F) - .00024*E*s(2*P-M) - .00017*s(O) - .00007*s(P+2*M);
    j += [[299.77,.107408,325],[251.88,.016321,165],[251.83,26.651886,164],[349.42,36.412478,126],[84.66,18.206239,110],[141.74,53.303771,62],[207.14,2.453732,60],[154.84,7.30686,56],[34.52,27.261239,47]]
      .reduce((a, [p, q, r]) => a + r * 1e-6 * s(p + q * k), 0);
    return j - deltaT(j);
  };

  const jdn = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5) + 2440588;
  const fromJdn = n => { const d = new Date((n - 2440588) * 864e5); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; };
  // 당시 표준시 기준의 날짜(1954.3.21~1961.8.9는 UTC+8:30)
  const kday = jd => Math.floor(jd + .5 + (jd >= 2434822.5 && jd < 2437520.5 ? 8.5 : 9) / 24);

  // 동지가 든 달을 11월로 놓고, 중기가 없는 첫 달을 윤달로 삼는다
  const cache = {};
  const sui = y => {
    if (cache[y]) return cache[y];
    const ws = v => kday(termNear(jdn(v, 12, 22) - .5, 270)), a = ws(y - 1), b = ws(y);
    let k = Math.round((a - 2451550) / 29.530588861) + 1;
    while (kday(newMoon(k)) > a) k--;
    const st = [];
    for (;; k++) { const n = kday(newMoon(k)); st.push(n); if (n > b) break; }
    st.splice(-1); // 마지막 원소는 다음 해 11월의 시작
    const n = st.length - 1, zq = [];
    for (let i = 0; i < 13; i++) zq.push(kday(termNear(a + i * 30.44, mod(270 + i * 30, 360))));
    let leap = -1;
    if (n === 13) for (let i = 1; i < n; i++) if (!zq.some(z => z >= st[i] && z < st[i + 1])) { leap = i; break; }
    let num = 10, out = [];
    for (let i = 0; i < n; i++) {
      if (i !== leap) num++;
      const m = (num - 1) % 12 + 1;
      out.push({ y: num <= 12 ? y - 1 : y, m, leap: i === leap, start: st[i], len: st[i + 1] - st[i] });
    }
    return cache[y] = out;
  };
  const lunarToSolar = (y, m, d, leap) => {
    const f = [...sui(y), ...sui(y + 1)].find(x => x.y === y && x.m === m && x.leap === !!leap);
    return f && d >= 1 && d <= f.len ? fromJdn(f.start + d - 1) : null;
  };
  const solarToLunar = (y, m, d) => {
    const n = jdn(y, m, d), f = [...sui(y), ...sui(y + 1)].find(x => n >= x.start && n < x.start + x.len);
    return { y: f.y, m: f.m, d: n - f.start + 1, leap: f.leap };
  };

  // 한국 시계 시각 → UT (서머타임과 과거 표준시는 브라우저의 시간대 자료를 쓴다)
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  const toJd = (y, m, d, h, mi) => {
    const want = Date.UTC(y, m - 1, d, h, mi); let u = want - 324e5;
    for (let i = 0; i < 3; i++) {
      const p = {}; fmt.formatToParts(u).forEach(x => p[x.type] = +x.value);
      u += want - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
    }
    return u / 864e5 + 2440587.5;
  };

  const SE = i => i >> 1, BE = [4,2,0,0,2,1,1,2,3,3,2,4]; // 0목 1화 2토 3금 4수
  const BY = [0,1,0,1,0,1,0,1,0,1,0,1], MAIN = [9,5,0,1,4,2,3,5,6,7,4,8]; // 지지의 본기
  const GODS = ['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'];
  const god = (me, s) => GODS[mod(SE(s) - SE(me), 5) * 2 + (me % 2 === s % 2 ? 0 : 1)];
  const gz = i => ({ s: mod(i, 10), b: mod(i, 12) });

  // o: {y,m,d,h,mi,noTime,cal:'solar'|'lunar'|'leap',male}
  const calc = o => {
    let { y, m, d } = o;
    if (o.cal !== 'solar') {
      const s = lunarToSolar(y, m, d, o.cal === 'leap');
      if (!s) return { error: o.cal === 'leap' ? `음력 ${y}년에는 윤${m}월 ${d}일이 없어요. 평달인지 확인해 주세요.` : `음력 ${y}년 ${m}월에는 ${d}일이 없어요.` };
      ({ y, m, d } = s);
    } else {
      const t = new Date(Date.UTC(y, m - 1, d));
      if (t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return { error: `${y}년 ${m}월에는 ${d}일이 없어요.` };
    }
    const jd = o.noTime ? toJd(y, m, d, 12, 0) : toJd(y, m, d, o.h, o.mi), lon = sunLon(jd);
    const mi = Math.floor(mod(lon - 315, 360) / 30), yy = m <= 2 && lon > 200 && lon < 315 ? y - 1 : y;
    const Y = gz(yy - 4), M = { s: mod(Y.s % 5 * 2 + 2 + mi, 10), b: (mi + 2) % 12 };
    // 시주는 서울 평균태양시에 맞춰 30분을 빼고, 자시(시계로 23:30)부터 다음 날로 본다
    const loc = jd + .5 + 8.5 / 24 + 1e-7, dn = o.noTime ? jdn(y, m, d) : Math.floor(loc + 1 / 24);
    const T = gz(dn + 49);
    let H = null;
    if (!o.noTime) { const b = Math.floor(mod(loc + 1 / 24, 1) * 12); H = { s: (T.s % 5 * 2 + b) % 10, b }; }
    const pillars = [H, T, M, Y], el = [0,0,0,0,0];
    pillars.forEach(p => { if (p) { el[SE(p.s)]++; el[BE[p.b]]++; } });
    // 대운: 양년 남자와 음년 여자는 순행, 나머지는 역행
    const fwd = (Y.s % 2 === 0) === !!o.male, edge = mod(315 + (mi + (fwd ? 1 : 0)) * 30, 360);
    const gap = fwd ? mod(edge - lon, 360) : -mod(lon - edge, 360);
    const days = Math.abs(termNear(jd + gap / .9856, edge) - jd), start = Math.max(1, Math.round(days / 3));
    let mIdx = 0; while (mIdx % 10 !== M.s || mIdx % 12 !== M.b) mIdx++;
    const luck = Array.from({ length: 9 }, (_, i) => ({ age: start + i * 10, year: y + start + i * 10, ...gz(mIdx + (fwd ? i + 1 : -i - 1)) }));
    // 시간을 모르는데 그날 절기가 바뀌면 월주가 달라질 수 있다
    const at = h => Math.floor(mod(sunLon(toJd(y, m, d, h, h ? 59 : 0)) - 315, 360) / 30);
    return { solar: { y, m, d }, lunar: solarToLunar(y, m, d), pillars, el, luck, unsure: !!o.noTime && at(0) !== at(23) };
  };
  return { calc, god, SE, BE, MAIN, GODS, lunarToSolar, solarToLunar, sunLon, termNear, jdn, fromJdn, sui };
})();
if (typeof module !== 'undefined') module.exports = Saju;

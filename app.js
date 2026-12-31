{
const $ = i => document.getElementById(i), esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const G = '갑을병정무기경신임계', GH = '甲乙丙丁戊己庚辛壬癸', J = '자축인묘진사오미신유술해', JH = '子丑寅卯辰巳午未申酉戌亥';
const col = e => `var(--c${e})`, now = new Date();

// 캐릭터 그림: 몸통 + 공통 얼굴
const face = (y = 112, c = '#3b1016') => `<g fill="${c}"><circle cx="82" cy="${y}" r="6"/><circle cx="118" cy="${y}" r="6"/></g><path d="M91 ${y + 10}q9 10 18 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><g fill="#ff7d84" opacity=".75"><circle cx="66" cy="${y + 11}" r="8"/><circle cx="134" cy="${y + 11}" r="8"/></g>`;
const ring = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 100 105)">${f}</g>`).join('');
const ART = [
  `<path d="M84 130h32l6 54H78z" fill="#9a5a34"/><path d="M103 130h13l6 54h-17z" fill="#7b4325"/><g fill="#23794a"><circle cx="62" cy="112" r="38"/><circle cx="138" cy="112" r="38"/><circle cx="100" cy="120" r="42"/></g><g fill="#3fae6c"><circle cx="66" cy="96" r="38"/><circle cx="132" cy="96" r="38"/><circle cx="100" cy="66" r="44"/><circle cx="100" cy="106" r="42"/></g>` + face(100),
  `<path d="M100 130q-30 20-4 36t-2 24" fill="none" stroke="#2c8f55" stroke-width="10" stroke-linecap="round"/><path d="M92 158q-42-14-48 14 30 16 48-14zM104 164q38-20 50 6-26 20-50-6z" fill="#3fae6c"/>` + ring(6, '<circle cx="100" cy="56" r="29" fill="#ff8fa8"/>') + `<circle cx="100" cy="105" r="46" fill="#ffe27a"/>` + face(100),
  ring(10, '<path d="M88 44l12-32 12 32z" fill="#ff9a2e"/>') + `<circle cx="100" cy="105" r="62" fill="#f58a1f"/><circle cx="97" cy="101" r="58" fill="#ffd23c"/>` + face(100),
  `<ellipse cx="100" cy="180" rx="58" ry="12" fill="#c92c1e"/><path d="M66 92h68v88H66z" fill="#fff7ee"/><path d="M116 92h18v88h-18z" fill="#f0d5c8"/><path d="M66 92q8 26 16 0t17 0 17 0 18 0v-6H66z" fill="#fff"/><path d="M100 14q34 38 14 62-14 14-28 0-18-24 14-62z" fill="#ff7a2e"/><path d="M100 42q16 20 6 32-6 6-12 0-10-12 6-32z" fill="#ffe27a"/>` + face(126),
  `<path d="M8 180L84 44q16-22 32 0l76 136z" fill="#c78a3a"/><path d="M106 32q6 4 10 12l76 136h-62z" fill="#a56d25"/><path d="M62 84l22-40q16-22 32 0l22 40-16-7-12 13-12-13-14 13-8-11z" fill="#fff"/>` + face(122),
  `<ellipse cx="100" cy="146" rx="84" ry="42" fill="#7b4a2b"/><ellipse cx="100" cy="134" rx="84" ry="42" fill="#b97845"/><path d="M58 98V66M100 92V48M142 98V66" stroke="#2c8f55" stroke-width="7" stroke-linecap="round"/><path d="M58 70q-24-2-22-22 24 0 22 22zq22-2 20-20-20 0-20 20zM100 54q-28-2-26-28 28 2 26 28zq28-2 26-28-28 2-26 28zM142 70q-22-2-20-20 20 0 20 20zq24-2 22-22-24 0-22 22z" fill="#3fae6c"/>` + face(128),
  `<path d="M40 74l40-36 54 6 34 48-10 62-50 24-60-16-18-46z" fill="#8c98b0"/><path d="M40 74l40-36 54 6-18 38-52 10z" fill="#c9d2e2"/><path d="M116 82l18-38 34 48-10 62-50 24z" fill="#74809a"/>` + face(122),
  `<path d="M52 46h96l36 44-84 94L16 90z" fill="#8fd6ee"/><path d="M52 46h96l-20 44H72z" fill="#e4f8ff"/><path d="M128 90h56l-84 94z" fill="#5db4d6"/><path d="M16 90h56l28 94z" fill="#b5e8f8"/>` + face(108),
  `<circle cx="100" cy="105" r="80" fill="#8ec5ff"/><path d="M20 100q20-22 40 0t40 0 40 0 40 0a80 80 0 0 1-160 5z" fill="#2f74dc"/><path d="M26 136q18-14 37 0t37 0 37 0 37 0a80 80 0 0 1-148 0z" fill="#1f56b4"/><path d="M132 70q-18-34 14-42-4 18 26 18-6 28-40 24z" fill="#fff"/>` + face(116, '#fff'),
  `<path d="M100 14q62 72 62 110a62 62 0 0 1-124 0q0-38 62-110z" fill="#7fbdf5"/><path d="M118 38q44 58 44 86a62 62 0 0 1-88 56q62-14 62-66 0-34-18-76z" fill="#5a9de0"/><path d="M62 104q6-22 20-40" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 40q9 12 9 18a9 9 0 0 1-18 0q0-6 9-18zM176 52q9 12 9 18a9 9 0 0 1-18 0q0-6 9-18z" fill="#5a9de0"/>` + face(122)
];
const svg = i => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600">${ART[i]}</svg>`;
const inl = i => svg(i).replace(' width="600" height="600"', ` role="img" aria-label="${TXT.me[i].name} 캐릭터"`);

const sunI = '<circle cx="30" cy="30" r="15" fill="#ffd23c"/>', cl = (c, y = 0) => `<path transform="translate(0 ${y})" d="M16 44a10 10 0 0 1 2-20 14 14 0 0 1 27 3 9 9 0 0 1-1 17z" fill="${c}"/>`;
const SKY = [cl('#c9b3b8', -8) + '<path d="M20 42l-4 10M31 42l-4 10M42 42l-4 10" stroke="#9fd0ff" stroke-width="4" stroke-linecap="round"/>', cl('#e2d0d3'), '<circle cx="40" cy="22" r="12" fill="#ffd23c"/>' + cl('#fff', 4), sunI,
  sunI + Array.from({ length: 8 }, (_, i) => `<path d="M30 9V3" transform="rotate(${i * 45} 30 30)" stroke="#ffd23c" stroke-width="5" stroke-linecap="round"/>`).join('')];
const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .8-5.200 4.900 1.400 7.200L12 18l-6.200 3.500 1.400-7.200L2 9.400l7-.8z" fill="${on ? '#ffd23c' : '#94190e'}"/></svg>`;

const HAP = [1,0,11,10,9,8,7,6,5,4,3,2];
const months = r => Array.from({ length: 12 }, (_, i) => {
  const s = (8 + i) % 10, b = (2 + i) % 12, d = r.pillars[1].b; // 2027년 2월은 임인월
  let v = 2; // 부족한 기운이 오면 맑고, 넘치는 기운이 오면 흐리다
  for (const e of [Saju.SE(s), Saju.BE[b]]) v += r.el[e] === 0 ? 1 : r.el[e] === 1 ? .5 : r.el[e] >= 3 ? -1 : 0;
  if (HAP[d] === b) v++; else if (b !== d && (b - d + 12) % 4 === 0) v += .5; else if ((d + 6) % 12 === b) v -= 1.5;
  return { m: (i + 1) % 12 + 1, v: Math.max(0, Math.min(4, Math.round(v))) };
});

const card = (p, me, t) => {
  if (!p) return `<div><i>${t}</i><i class="sm">&nbsp;</i><b class="no">모름</b><b class="no">모름</b></div>`;
  const e1 = Saju.SE(p.s), e2 = Saju.BE[p.b];
  return `<div><i>${t}</i><i class="sm">${t === '일주' ? '나' : Saju.god(me, p.s)}</i><b style="background:${col(e1)}">${GH[p.s]}<small>${G[p.s]} ${TXT.elName[e1]}</small></b><b style="background:${col(e2)}">${JH[p.b]}<small>${J[p.b]} ${TXT.elName[e2]}</small></b><i class="sm">${Saju.god(me, Saju.MAIN[p.b])}</i></div>`;
};

let last;
const show = (o, demo) => {
  const r = Saju.calc(o);
  if (r.error) { $('err').textContent = r.error; return false; }
  $('err').textContent = '';
  const [H, D, M, Y] = r.pillars, t = TXT.me[D.s], who = o.nick ? `${o.nick} 님은` : '당신은', L = r.lunar;
  const max = Math.max(...r.el), tot = r.el.reduce((a, b) => a + b), top = r.el.indexOf(max), tops = r.el.flatMap((n, i) => n === max ? i : []), none = r.el.flatMap((n, i) => n ? [] : i);
  const low = none.length ? none : [r.el.indexOf(Math.min(...r.el))];
  // 별점: [돈, 사랑, 일, 건강] 기본값에 일지 관계와 부족한 기운을 더한다
  const st = [...t.st], b = D.b, add = (i, n) => st[i] = Math.max(1, Math.min(5, st[i] + n));
  if (b === 6) add(1, 1); if (b === 3 || b === 11) add(2, 1); if (b === 1) add(3, -1); if (b === 0) add(1, -1); if (!r.el[1]) add(3, 1); if (r.el[1] >= 4) add(3, -1);
  const yr = Year.read(r), mo = months(r), hi = Math.max(...mo.map(x => x.v)), best = mo.filter(x => x.v === hi).slice(0, 3).map(x => x.m + '월').join(', ');
  const cy = now.getFullYear(), cur = r.luck.findLastIndex(x => x.year <= cy);
  const dp = Deep.read(r, mo, cur);
  last = { r, t, nick: o.nick, best, D, demo: !!demo }; duoReset();
  $('out').innerHTML = `
<section class="who"><div class="in">${inl(D.s)}<div><span class="tag">${demo ? '예시 결과예요. 생일을 넣으면 내 결과로 바뀌어요' : ''}</span><h2>${esc(who)}<br>${t.name}</h2><p class="big jua">${t.line}</p><p>${t.self}</p><p style="margin-top:10px">그리고 마음속에는 ${TXT.soul[D.b]}</p><div class="bt"><button type="button" id="to-yr">2027년 운세</button><button type="button" id="to-deep">깊이 읽기</button><button type="button" id="to-duo">우리 궁합</button></div></div></div></section>
<section class="white"><div class="in two"><div><h2>내 여덟 글자</h2><div class="pil">${[H, D, M, Y].map((p, i) => card(p, D.s, ['시주', '일주', '월주', '년주'][i])).join('')}</div>
<p class="sm note">양력 ${r.solar.y}년 ${r.solar.m}월 ${r.solar.d}일, 음력 ${L.y}년 ${L.leap ? '윤' : ''}${L.m}월 ${L.d}일.${r.unsure ? ' 이날은 절기가 바뀌는 날이라 태어난 시간에 따라 월주나 년주가 달라질 수 있어요.' : ''}</p></div>
<div><h2>오행 밸런스</h2><div style="margin-top:18px">${r.el.map((n, i) => `<div class="bar"><span class="jua" style="color:${col(i)};font-size:19px">${TXT.el[i]} ${TXT.elName[i]}</span><u><i style="width:${n / tot * 100}%;background:${col(i)}"></i></u><span>${n}</span></div>`).join('')}</div>
<p class="note"><b>${tops.map(i => TXT.elName[i]).join(', ')} 기운이 ${tops.length > 1 ? '나란히 ' : ''}가장 많아요.</b> ${TXT.much[top]}</p><p class="note"><b>${low.map(i => TXT.elName[i]).join(', ')} 기운을 채워 주세요.</b> 행운템은 ${low.length > 1 ? low.map(i => TXT.need[i][0]).join(', ') : TXT.need[low[0]].join(', ')}.</p></div></div></section>
<section class="yr" id="yr"><div class="in"><div class="two"><div><h2>2027년, ${t.y}</h2><p class="big">${t.yt}</p><p class="tip">올해의 한 가지: ${t.tip}</p></div>
<div class="jm">${[['丁', '하늘 글자 정화', yr.sky, 1], ['未', '땅 글자 미토', yr.land, 2]].map(x => `<div><b style="background:${col(x[3])}">${x[0]}</b><p>${x[1]}<br><span class="jua" style="font-size:20px">나에게는 ${x[2]}</span><br><span class="sm">${TXT.luck[x[2]].replace('시기', '기운')}</span></p></div>`).join('')}</div></div>
<h3 style="margin-top:40px">땅 글자 미토가 내 사주를 만나면</h3><p style="margin-top:8px">${yr.earth}</p>
<div class="rel">${yr.rows.map(x => `<div><b style="background:${col(Saju.BE[x.b])}">${JH[x.b]}</b><div><span class="sm">${x.pos}, ${x.area}</span><br><span class="jua" style="font-size:20px">${x.mood}</span> <span class="sm">${x.name}</span><p>${x.text}</p></div></div>`).join('')}</div>
${yr.extra.map(x => `<p class="note">${x}</p>`).join('')}${[11, 3, 7].includes(Y.b) ? '<p class="note">참고로 돼지, 토끼, 양띠는 삼재의 마지막 해예요. 짐을 내려놓는 해라고 생각하면 가벼워요.</p>' : ''}
<h3 style="margin-top:40px">분야별로 자세히</h3><div class="area">${['돈', '사랑', '일', '건강'].map((n, i) => `<div><div class="star"><span class="jua">${n}</span><span role="img" aria-label="별 5개 중 ${st[i]}개">${[0,1,2,3,4].map(k => star(k < st[i])).join('')}</span></div><p>${yr.areas[i]}</p></div>`).join('')}</div>
<h3 style="margin-top:40px">월별 운세 날씨</h3><p>가장 화창한 달은 ${best}이에요.</p><div class="mon">${mo.map((x, i) => `<div><svg viewBox="0 0 60 60" aria-hidden="true">${SKY[x.v]}</svg><div><span class="jua">${x.m === 1 ? '2028년 1월' : x.m + '월'}</span> <span class="sm">${TXT.sky[x.v]}</span><p>${dp.months[i]}</p></div></div>`).join('')}</div><p class="sm note">사주의 새해는 입춘인 2월 4일에 시작해서 2월부터 보여 드려요.</p></div></section>
<section class="white" id="deep"><div class="in"><h2>내 사주 깊이 읽기</h2><div class="deep">${dp.topics.map(([h, ps]) => `<div><h3>${h}</h3>${ps.filter(Boolean).map(x => `<p>${x}</p>`).join('')}</div>`).join('')}</div></div></section>
<section class="yel"><div class="in"><h2>10년마다 바뀌는 대운</h2><p style="margin-top:8px">${cur < 0 ? `첫 대운은 ${r.luck[0].year}년에 시작해요.` : `지금은 ${TXT.luck[Saju.god(D.s, r.luck[cur].s)]}예요.`}</p>${dp.luck.length ? `<div class="deep">${dp.luck.map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>` : ''}<div class="luck" tabindex="0" role="group" aria-label="대운 흐름">${r.luck.map((x, i) => `<div${i === cur ? ' class="now"' : ''}><span class="jua" style="font-size:22px">${x.age}세${i === cur ? ', 지금' : ''}</span><br><span class="sm">${x.year}년부터<br>${G[x.s]}${J[x.b]} ${Saju.god(D.s, x.s)}</span><p style="margin-top:6px;line-height:1.4">${TXT.luck[Saju.god(D.s, x.s)]}</p></div>`).join('')}</div></div></section>
<section class="who share"><div class="in"><img id="img" alt="${esc(who)} ${t.name}. ${t.line}. 2027년은 ${t.y}."><div><h2>친구에게 보여 주기</h2><p style="margin-top:10px">${hint}생년월일과 사주 글자는 카드에 들어가지 않아요.</p><div class="bt">${btns('my')}<button type="button" id="copy">결과 글 복사</button><button type="button" id="again" class="alt">다른 사람 보기</button></div><p id="msg" class="sm" role="status"></p><textarea id="txt" readonly aria-label="공유할 글" hidden style="width:100%;height:130px;font:inherit;border:0;border-radius:14px;padding:12px"></textarea></div></div></section>`;
  const nowEl = document.querySelector('.now'); if (nowEl) nowEl.parentNode.scrollLeft = nowEl.offsetLeft - nowEl.parentNode.offsetLeft - 20;
  $('copy').onclick = copy; wire('my', 'img', 'msg', '말랑사주', myText); $('to-duo').onclick = () => $('duo').scrollIntoView(); $('to-yr').onclick = () => $('yr').scrollIntoView(); $('to-deep').onclick = () => $('deep').scrollIntoView(); $('again').onclick = () => { $('nick').value = ''; scrollTo(0, 0); $('nick').focus({ preventScroll: true }); };
  draw(last);
  return true;
};

const clip = async (s, msg, txt) => {
  try { await navigator.clipboard.writeText(s); $(msg).textContent = '복사했어요. 채팅방에 붙여 넣어 보세요.'; }
  catch { $(txt).hidden = false; $(txt).value = s; $(txt).select(); $(msg).textContent = '자동 복사가 막혀 있어요. 아래 글을 직접 복사해 주세요.'; }
};
// 내 주소(깃허브 페이지)로 열었을 때만 저장·공유 버튼을 보여 준다. claude.ai 안에서는 브라우저가 막는다.
const site = window.top === window && !/claude/.test(location.hostname), home = location.origin + location.pathname;
const canShare = site && !!navigator.canShare?.({ files: [new File([''], 'a.png', { type: 'image/png' })] });
const btns = id => site ? `<button type="button" id="${id}-save">이미지 저장</button>${canShare ? `<button type="button" id="${id}-share">공유하기</button>` : ''}` : '';
const hint = site ? '' : '이미지를 길게 누르거나 오른쪽 클릭하면 저장할 수 있어요. ';
const wire = (id, img, msg, name, text) => {
  if (!site) return;
  const file = () => { const [, b] = $(img).src.split(','); return new File([Uint8Array.from(atob(b), c => c.charCodeAt())], name + '.png', { type: 'image/png' }); };
  const ready = () => $(img).src.startsWith('data:image/png') || ($(msg).textContent = '카드를 그리는 중이에요. 잠시 뒤에 다시 눌러 주세요.', false);
  $(id + '-save').onclick = () => {
    if (!ready()) return;
    const a = document.createElement('a'); a.href = URL.createObjectURL(file()); a.download = name + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3);
    $(msg).textContent = '저장을 시작했어요. 안 되면 카드를 길게 눌러 저장해 주세요.';
  };
  if (canShare) $(id + '-share').onclick = async () => {
    if (!ready()) return;
    try { await navigator.share({ files: [file()], text: text() }); }
    catch (e) { if (e.name !== 'AbortError') $(msg).textContent = '공유 창을 열지 못했어요. 이미지 저장이나 글 복사를 써 주세요.'; }
  };
};
const link = s => site ? s + '\n\n너도 해봐: ' + home : s;
const myText = () => { const { t, nick, best } = last; return link(`[말랑 사주] ${nick ? nick + ' 님은' : '나는'} ${t.name}!\n${t.line}\n\n2027년은 ${t.y}\n화창한 달: ${best}\n올해의 한 가지: ${t.tip}`); };
const copy = () => clip(myText(), 'msg', 'txt');

const load = i => { const m = new Image(); m.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(i)); return m; };
const canvas = async (ims, words) => {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1350;
  try { await Promise.all([...ims.map(m => m.decode()), Promise.race([document.fonts.load('60px Jua', words), new Promise(r => setTimeout(r, 3000))])]); } catch {}
  const T = (s, y, z, f, cx = 540, w = 960) => { x.textAlign = 'center'; x.fillStyle = f; do x.font = `${z}px Jua, sans-serif`; while (x.measureText(s).width > w && --z); x.fillText(s, cx, y); };
  const pic = (m, ...a) => m.naturalWidth && x.drawImage(m, ...a);
  x.fillStyle = '#ffd5da'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#ffd23c'; x.beginPath(); x.arc(540, 420, 330, 0, 7); x.fill();
  x.fillStyle = '#ee4430'; x.beginPath(); x.moveTo(0, 1030); x.quadraticCurveTo(540, 960, 1080, 1030); x.lineTo(1080, 1350); x.lineTo(0, 1350); x.fill();
  return { c, T, pic };
};
const draw = async me => {
  const { t, nick, best, D } = me, im = load(D.s), head = nick ? `${nick} 님은` : '나는';
  const { c, T, pic } = await canvas([im], head + t.name + t.line + t.y + best + '말랑 사주2027년 화창한 달');
  if (me !== last) return;
  pic(im, 290, 170, 500, 500);
  T(head, 800, 48, '#3b1016'); T(t.name, 893, 96, '#3b1016'); T(t.line, 958, 42, '#3b1016');
  T(`2027년, ${t.y}`, 1130, 68, '#fff'); T(`화창한 달 ${best}`, 1205, 44, '#ffe27a'); T('말랑 사주', 1300, 36, '#fff');
  $('img').src = c.toDataURL('image/png');
};

// 궁합
let pair = null;
const duoReset = () => {
  pair = null; $('p-err').textContent = '';
  $('duo-me').textContent = last.demo ? '먼저 맨 위에서 내 생일을 넣어 주세요. 그다음 상대 생일을 넣으면 돼요.' : `${last.nick ? last.nick + ' 님' : '나'}(${last.t.name})의 짝꿍은 누구인가요?`;
  $('duo-out').innerHTML = `<div class="pair">${inl(last.D.s)}<span class="score">+</span>${inl((last.D.s + 5) % 10)}</div><p class="note">${last.t.name}의 천생연분 캐릭터는 ${Duo.jo(TXT.me[(last.D.s + 5) % 10].name, '이에요', '예요')}. 내 주변에 있는지 찾아보세요.</p>`;
};
const readP = () => ({ nick: $('p-nick').value.trim(), y: +$('p-yy').value, m: +$('p-mm').value, d: +$('p-dd').value, h: +$('p-hh').value, mi: +$('p-mi').value, noTime: $('p-nt').checked, cal: document.querySelector('[name=pcal]:checked').value });
const duo = () => {
  if (last.demo) { $('p-err').textContent = '내 생일이 아직 없어요. 맨 위에서 내 사주를 먼저 봐 주세요.'; return false; }
  const o = readP(), B = Saju.calc(o);
  $('p-err').textContent = B.error || ''; if (B.error) return false;
  const love = $('kind-love').checked, a = last.nick ? last.nick + ' 님' : '나', b = o.nick ? o.nick + ' 님' : '상대', ia = last.D.s, ib = B.pillars[1].s, q = Duo.run(last.r, B, esc(a), esc(b), love);
  const me = pair = { q, a, b, ia, ib, love };
  $('duo-out').innerHTML = `<div class="pair"><div>${inl(ia)}<br>${esc(a)}<br><b>${TXT.me[ia].name}</b></div><div><span class="score">${q.score}</span><br><b>점</b></div><div>${inl(ib)}<br>${esc(b)}<br><b>${TXT.me[ib].name}</b></div></div>
<h2 style="margin-top:24px">${q.title}</h2><p style="margin-top:10px">${q.open}</p>${q.rows.map(x => `<h3><span style="color:var(--deep)">${x[0]}</span> ${x[1]}</h3>${x[2].map(z => `<p>${z}</p>`).join('')}`).join('')}<p class="tip" style="background:var(--pink)">둘을 위한 한 가지: ${q.tip}</p>
<img class="card" id="duo-img" alt="${esc(a)}, ${esc(b)} 궁합 ${q.score}점. ${q.title}."><p class="sm note">${hint}생일은 카드에 들어가지 않아요.</p><div class="bt">${btns('duo')}<button type="button" id="duo-copy">궁합 글 복사</button></div><p id="duo-msg" class="sm" role="status"></p><textarea id="duo-txt" readonly aria-label="공유할 궁합 글" hidden style="width:100%;height:130px;font:inherit;border:2px solid var(--pink);border-radius:14px;padding:12px"></textarea>`;
  const text = () => link(`[말랑 사주] ${love ? '연애' : '친구'} 궁합 ${q.score}점!\n${a}(${TXT.me[ia].name}) + ${b}(${TXT.me[ib].name})\n${q.title}\n\n둘을 위한 한 가지: ${q.tip}`);
  $('duo-copy').onclick = () => clip(text(), 'duo-msg', 'duo-txt'); wire('duo', 'duo-img', 'duo-msg', '말랑사주-궁합', text);
  drawDuo(me); return true;
};
const drawDuo = async me => {
  const { q, a, b, ia, ib, love } = me, A = load(ia), B = load(ib), na = TXT.me[ia].name, nb = TXT.me[ib].name, k = love ? '연애 궁합' : '친구 궁합';
  const { c, T, pic } = await canvas([A, B], a + b + na + nb + k + q.title + q.tip + '0123456789점말랑 사주');
  if (me !== pair) return;
  T(k, 190, 52, '#3b1016'); pic(A, 60, 260, 430, 430); pic(B, 590, 260, 430, 430);
  T(a, 755, 44, '#3b1016', 275, 430); T(b, 755, 44, '#3b1016', 805, 430); T(na, 812, 50, '#3b1016', 275, 430); T(nb, 812, 50, '#3b1016', 805, 430);
  T(`${q.score}점`, 965, 140, '#c92c1e'); T(q.title, 1130, 68, '#fff'); T(q.tip, 1205, 44, '#ffe27a'); T('말랑 사주', 1300, 36, '#fff');
  $('duo-img').src = c.toDataURL('image/png');
};

// 맨 위로 가는 버튼: 조금 내려왔을 때만 보인다
const upBtn = () => $('up').classList.toggle('on', scrollY > 500);
addEventListener('scroll', upBtn, { passive: true }); upBtn();
$('up').onclick = () => scrollTo(0, 0);

const opt = (id, a, b, u, sel, step = 1) => { let h = ''; for (let i = a; step > 0 ? i <= b : i >= b; i += step) h += `<option value="${i}"${i === sel ? ' selected' : ''}>${i}${u}</option>`; $(id).innerHTML = h; };
opt('yy', now.getFullYear(), 1920, '년', 2000, -1); opt('mm', 1, 12, '월', 1); opt('dd', 1, 31, '일', 1); opt('hh', 0, 23, '시', 12); opt('mi', 0, 59, '분', 0);
opt('p-yy', now.getFullYear(), 1920, '년', 2000, -1); opt('p-mm', 1, 12, '월', 1); opt('p-dd', 1, 31, '일', 1); opt('p-hh', 0, 23, '시', 12); opt('p-mi', 0, 59, '분', 0);
const pnt = () => $('p-time').hidden = $('p-nt').checked; $('p-nt').onchange = pnt;
$('g').onsubmit = e => { e.preventDefault(); if (duo()) { $('duo-out').scrollIntoView(); $('duo-out').focus({ preventScroll: true }); } };
const nt = () => $('hh').disabled = $('mi').disabled = $('nt').checked; $('nt').onchange = nt;
const read = () => ({ nick: $('nick').value.trim(), y: +$('yy').value, m: +$('mm').value, d: +$('dd').value, h: +$('hh').value, mi: +$('mi').value, noTime: $('nt').checked, cal: document.querySelector('[name=cal]:checked').value, male: $('sex-m').checked });
const go = () => { const ok = show(read()); if (ok) { $('out').scrollIntoView(); $('out').focus({ preventScroll: true }); } return ok; };
$('f').onsubmit = e => { e.preventDefault(); done = go(); };

// 새 버전이 올라와 화면이 새로 열려도 입력과 결과를 되돌린다
let done = false;
const ids = ['nick', 'yy', 'mm', 'dd', 'hh', 'mi', 'p-nick', 'p-yy', 'p-mm', 'p-dd', 'p-hh', 'p-mi'], cks = ['cal-solar', 'cal-lunar', 'cal-leap', 'nt', 'sex-f', 'sex-m', 'kind-pal', 'kind-love', 'pcal-solar', 'pcal-lunar', 'pcal-leap', 'p-nt'], hot = window.claude?.hot;
const start = s => {
  if (s?.v) { ids.forEach((k, i) => { if (s.v[i] !== undefined) $(k).value = s.v[i]; }); cks.forEach((k, i) => { if (s.c[i] !== undefined) $(k).checked = s.c[i]; }); nt(); pnt(); }
  if (!(s?.done && show(read()))) show({ nick: '', y: 2000, m: 5, d: 5, h: 9, mi: 30, cal: 'solar', male: false }, true); else { done = true; if (s.duo) duo(); }
};
hot?.snapshot?.(() => ({ v: ids.map(k => $(k).value), c: cks.map(k => $(k).checked), done, duo: !!pair }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}

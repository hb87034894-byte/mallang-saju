// 궁합: 두 사람의 일간, 일지, 띠, 오행을 견줘 점수와 문구를 만든다. 순서를 바꿔 넣어도 점수는 같다.
const Duo = (() => {
  const HAP = [1,0,11,10,9,8,7,6,5,4,3,2], WON = [7,6,9,8,11,10,1,0,3,2,5,4];
  const br = (a, b) => a === b ? 'same' : HAP[a] === b ? 'hap' : (a + 6) % 12 === b ? 'chung' : WON[a] === b ? 'won' : (a - b + 12) % 4 === 0 ? 'sam' : 'plain';
  // 받침에 맞는 조사
  const jo = (n, a, b) => n === '나' && a === '이' ? '내가' : n + ((n.charCodeAt(n.length - 1) - 44032) % 28 ? a : b);
  const STEM = {
    hap: () => ['자석처럼 끌리는 천간합', '정반대 같은데 이상하게 끌려요. 처음 만나도 어디서 본 것 같은 사이예요.'],
    gen: (g, r) => ['키워 주고 힘이 되는 사이', `${jo(g, '이', '가')} 기운을 주고 ${jo(r, '이', '가')} 쑥쑥 자라요. 받는 쪽이 고맙다는 말을 아끼지 않으면 오래가요.`],
    same: () => ['거울을 보는 듯한 사이', '생각하는 방식이 닮아서 말이 금방 통해요. 단점까지 닮아서 가끔 뜨끔해요.'],
    ctrl: (g, r) => ['티격태격 긴장감 있는 사이', `${jo(g, '이', '가')} 은근히 주도권을 잡아요. ${jo(r, '은', '는')} 져 주는 척하며 다 계획이 있어요.`]
  };
  const BR = {
    hap: ['속마음까지 찰떡', '말 안 해도 통하는 육합이에요. 같이 있으면 시간이 순식간에 사라져요.'],
    sam: ['손발이 척척', '같은 팀이 되면 강해지는 삼합이에요. 여행 계획도 역할 분담이 저절로 돼요.'],
    same: ['취향이 복사 붙여넣기', '쉬고 싶은 때도 배고픈 때도 비슷해요. 둘 다 고집부릴 땐 가위바위보로 정하세요.'],
    chung: ['부딪히며 정드는 사이', '리듬이 반대라 자주 투닥거려요. 대신 심심할 틈은 절대 없어요.'],
    won: ['좋은데 가끔 얄미운 사이', '사소한 데서 서운해지기 쉬워요. 서운한 건 그날 말하면 금방 풀려요.'],
    plain: ['편안하고 담백한 사이', '큰 파도 없이 무난해요. 추억을 쌓는 만큼 가까워져요.']
  };
  const TIER = [
    [90, '전생에 한 이불 덮은 사이', '전생에 나라를 같이 구한 절친'],
    [80, '심쿵 주의보 발령', '만나면 막차 끊기는 사이'],
    [70, '볼수록 스며드는 사이', '은근히 제일 오래갈 친구'],
    [0, '밀당 끝판왕 커플', '싸우다 정든 톰과 제리']
  ];
  const TIP = {
    love: { hap: '당연하게 여기지 말고 고맙다고 말하기', sam: '둘만의 프로젝트 하나 시작하기', same: '데이트 코스는 번갈아 정하기', chung: '다툰 날엔 맛있는 것부터 먹기', won: '서운한 건 자정 전에 말하기', plain: '한 달에 한 번 안 해본 데이트 하기' },
    pal: { hap: '올해 안에 같이 여행 가기', sam: '같이 배울 것 하나 정하기', same: '메뉴는 가위바위보로 정하기', chung: '약속 시간은 10분 여유 두기', won: '장난은 세 번까지만 치기', plain: '분기마다 정기 모임 만들기' }
  };
  const run = (A, B, a, b, love) => {
    const S = Saju, x = A.pillars[1], y = B.pillars[1], d = (S.SE(y.s) - S.SE(x.s) + 5) % 5;
    const k = Math.abs(x.s - y.s) === 5 ? 'hap' : d === 0 ? 'same' : d === 1 || d === 4 ? 'gen' : 'ctrl';
    const first = d === 1 || d === 2, stem = STEM[k](...(first ? [a, b] : [b, a])), q = br(x.b, y.b), z = br(A.pillars[3].b, B.pillars[3].b);
    const give = (P, Q) => P.el.flatMap((n, i) => n >= 2 && !Q.el[i] ? [i] : []), ab = give(A, B), ba = give(B, A), nm = l => l.map(i => TXT.elName[i]).join(', ');
    const fill = [ab.length && `${jo(a, '이', '가')} ${b}에게 없는 ${nm(ab)} 기운을 나눠 줘요.`, ba.length && `${jo(b, '이', '가')} ${a}에게 없는 ${nm(ba)} 기운을 나눠 줘요.`].filter(Boolean).join(' ');
    const score = Math.max(50, Math.min(99, 62 + { hap: 16, gen: 10, same: 6, ctrl: 2 }[k] + { hap: 12, sam: 9, same: 5, plain: 3, won: -4, chung: -6 }[q]
      + { hap: 4, sam: 4, same: 2, plain: 0, won: -1, chung: -2 }[z] + Math.min(9, 3 * (ab.length + ba.length))));
    return { score, title: TIER.find(t => score >= t[0])[love ? 1 : 2], tip: TIP[love ? 'love' : 'pal'][q],
      rows: [['성격', ...stem], ['속마음', ...BR[q]], ['오행', fill ? '빈 곳을 채워 주는 사이' : '각자 알아서 잘 사는 사이', fill || '서로에게 기대기보다 나란히 걷는 쪽이에요. 간섭이 적어서 오히려 편해요.']] };
  };
  return { run, jo, br };
})();

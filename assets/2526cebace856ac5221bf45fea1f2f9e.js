/*! [light: renders at 1x while playing, full res when stopped]  Seoul Book Station — logo motion player, generated from the motion editor. Usage: README.md */
(() => {
if (customElements.get('seoul-book-station-motion')) return;
const TXT = {"ko": ["M68.63,14.19q1.78,2.2,3.53,3.31l-2.26,2.53q-1.4-.98-2.88-2.61t-2.51-3.32q-1.92,3.82-5.22,6.38l-2.28-2.44q2.31-1.85,3.67-3.99,1.37-2.14,1.99-4.78.61-2.65.71-6.16l3.52.34q-.08,3.57-.84,6.47Q66.85,11.99,68.63,14.19ZM73.74,9.28V.65h3.59v23.42h-3.59v-11.81h-4.14v-2.98H73.74Z", "M102.05,10.07v2.7h-9.1v1.36h6.08v5.95h-12.3v1.13h12.96v2.61h-16.55v-6.03h12.32v-1.05h-12.32v-2.61h6.22v-1.36h-9.08v-2.7H102.05ZM85.03,8.14q-2.09-1.05-2.09-3.09t2.09-3.1,6.13-1.06,6.12,1.06,2.09,3.1-2.09,3.09-6.12,1.04T85.03,8.14ZM87.7,3.89q-1.17.4-1.17,1.16,0,1.52,4.63,1.52,4.64,0,4.65-1.52,0-.76-1.19-1.16-1.18-.39-3.46-.39Q88.87,3.5,87.7,3.89Z", "M131.33,11.67v2.83h-9.1v1.89h6.08v7.78h-3.62v-5.02h-12.45v-2.76h6.4v-1.89h-9.08v-2.83H131.33ZM124.66,1.14h3.55v9.03h-15.55V1.14h3.57v1.84h8.43V1.14ZM116.23,7.51h8.43v-1.94h-8.43V7.51Z", "M132.44,21.63v-3h21.77v3H132.44ZM139.51,13.21q-2.1,1.36-4.41,1.95l-1.73-2.95q3.94-.89,6.19-3.35t2.35-6.2l3.62.4q-.03,1.82-.67,3.59,1.09,1.84,3.5,3.38,2.41,1.54,4.97,2.03l-1.77,3q-2.29-.64-4.7-2.1-2.41-1.46-3.77-3.06Q141.62,11.84,139.51,13.21Z", "M159.8,16.69q.69.05,1.15.05,1.28,0,2.62-.2t2.38-.59l.57,2.73q-1.28.42-2.96.64-1.67.22-3.47.22-1.94,0-3.69-.27V3.92h9.01v2.8h-5.61v3.47h5.09v2.73h-5.09V16.69ZM165.95,10.04h1.92V1.19h3.32v21.72h-3.32v-9.91h-1.92V10.04ZM172.69,24.07V.65h3.37v23.42H172.69Z", "M180.63,18.11q-1.64-2.19-1.64-6.39t1.64-6.4,4.78-2.17,4.79,2.17,1.63,6.42-1.63,6.4-4.79,2.16T180.63,18.11ZM187.55,15.94q.69-1.34.69-4.2,0-2.88-.69-4.23-.69-1.35-2.14-1.35-1.45,0-2.14,1.35-.69,1.35-.69,4.23,0,2.86.69,4.2.69,1.34,2.14,1.34Q186.86,17.28,187.55,15.94ZM198.13,24.07h-3.59V.65h3.59V24.07Z", "M202.83,15.43l-2.02-2.46q2.19-1.33,3.48-2.89t1.9-3.48.7-4.45l3.47.36q-.03,2.44-.72,4.56.74,1.52,2.39,3.1,1.65,1.57,3.27,2.38l-1.94,2.54q-1.38-.72-2.83-2-1.45-1.27-2.46-2.65Q206.2,13.39,202.83,15.43ZM208.86,15.97v4.78h12.91v2.75h-16.51v-7.53H208.86ZM221.04,17.74h-3.57v-6.52h-4.11v-2.8h4.11v-1.85h-4.11v-2.82h4.11V.65h3.57V17.74Z"], "en": ["M68.74,38.19q-.39-1.28-1.29-1.97t-2.28-.69-2.2.49-.82,1.48q0,.66.35,1.03.36.37,1.25.67.88.29,2.75.69,2.96.64,4.4,1.85,1.43,1.22,1.43,3.56,0,2.8-1.84,4.24-1.85,1.44-5.29,1.44-3,0-4.85-1.31-1.84-1.32-2.68-3.9l3.52-1.28q.56,1.65,1.61,2.4,1.05.75,2.64.75,3.2,0,3.2-2.07,0-.69-.4-1.13-.41-.44-1.37-.76-.96-.32-2.8-.72-2.91-.64-4.25-1.83-1.34-1.19-1.34-3.29,0-2.75,1.77-4.2,1.77-1.45,5.02-1.45,2.81,0,4.59,1.36,1.79,1.37,2.38,3.41L68.74,38.19Z", "M86.6,45.18h-8.9q.39,2.7,2.9,2.7.96,0,1.69-.45t1.09-1.34l3.05,1.55q-.83,1.57-2.36,2.46-1.53.88-3.47.88-1.89,0-3.38-.75-1.49-.75-2.35-2.3-.86-1.55-.86-3.84,0-2.28.85-3.83.85-1.55,2.3-2.3,1.45-.75,3.22-.75,2.88,0,4.55,1.87,1.67,1.87,1.67,5.38V45.18ZM78.66,40.75q-.69.64-.91,1.94h5.11q-.05-1.13-.68-1.86-.65-.72-1.8-.72Q79.35,40.11,78.66,40.75Z", "M91.46,50.22q-1.49-.76-2.35-2.31t-.86-3.82.86-3.81,2.35-2.31,3.39-.76,3.38.76,2.35,2.31.86,3.81-.86,3.82-2.35,2.31-3.38.76T91.46,50.22ZM97.05,46.85q.77-.93.77-2.76,0-1.82-.77-2.75-.78-.94-2.2-.94-1.43,0-2.21.94-.77.93-.77,2.75,0,1.83.77,2.76.78.94,2.21.93Q96.27,47.78,97.05,46.85Z", "M112.14,37.38h3.59v13.41h-3.59v-1.58q-.64.81-1.63,1.29t-2.21.48-2.3-.51-1.66-1.46-.61-2.18v-9.45h3.56v7.99q0,1.09.56,1.69.55.6,1.56.6.94,0,1.69-.58.75-.57,1.04-1.48V37.38Z", "M118.88,50.79v-18.38h3.59v18.38H118.88Z", "M132.27,50.79v-18.38h6.69q3.17,0,4.89,1.1t1.73,3.82q0,1.48-.82,2.46-.81.98-2.04,1.2,1.58.25,2.59,1.47,1,1.22,1.01,3.11,0,2.63-1.79,3.92-1.78,1.3-4.83,1.3H132.27ZM138.96,39.72q1.43,0,2.15-.47.73-.47.73-1.5,0-1.09-.73-1.57-.72-.48-2.15-.47h-3v4.01H138.96ZM139.7,47.46q1.42,0,2.15-.52.72-.53.72-1.79,0-1.2-.72-1.71-.73-.5-2.15-.5h-3.74v4.52H139.7Z", "M151.2,50.22q-1.49-.76-2.35-2.31t-.86-3.82.86-3.81,2.35-2.31,3.38-.76,3.38.76,2.35,2.31.87,3.81-.87,3.82-2.35,2.31-3.38.76T151.2,50.22ZM156.78,46.85q.78-.93.78-2.76,0-1.82-.78-2.75-.77-.94-2.2-.94-1.43,0-2.2.94-.78.93-.78,2.75,0,1.83.78,2.76.78.94,2.2.93Q156.01,47.78,156.78,46.85Z", "M166.06,50.22q-1.49-.76-2.35-2.31t-.86-3.82.86-3.81,2.35-2.31,3.38-.76,3.39.76,2.34,2.31.87,3.81-.87,3.82-2.34,2.31-3.39.76T166.06,50.22ZM171.64,46.85q.78-.93.78-2.76,0-1.82-.78-2.75-.77-.94-2.2-.94-1.43,0-2.2.94-.78.93-.78,2.75,0,1.83.78,2.76.78.94,2.2.93Q170.87,47.78,171.64,46.85Z", "M190.7,50.79h-4.09l-3.22-5.79-1.35,1.46v4.33h-3.59v-18.38h3.59v9.57l4.26-4.6h4.13l-4.65,5.02L190.7,50.79Z", "M209.3,38.19q-.4-1.28-1.29-1.97t-2.28-.69-2.2.49-.82,1.48q0,.66.35,1.03.36.37,1.24.67.89.29,2.76.69,2.95.64,4.39,1.85,1.44,1.22,1.44,3.56,0,2.8-1.84,4.24-1.85,1.44-5.29,1.44-3.01,0-4.85-1.31-1.85-1.32-2.68-3.9l3.52-1.28q.56,1.65,1.61,2.4,1.04.75,2.64.75,3.2,0,3.2-2.07,0-.69-.41-1.13-.4-.44-1.36-.76-.96-.32-2.81-.72-2.9-.64-4.24-1.83-1.34-1.19-1.34-3.29,0-2.75,1.77-4.2,1.77-1.45,5.02-1.45,2.8,0,4.59,1.36,1.78,1.37,2.37,3.41L209.3,38.19Z", "M224.06,49.21q-.64.81-1.67,1.29t-2.37.48q-1.69,0-2.7-.96-1.01-.96-1.01-2.6v-7.04h-2.24v-3h2.24v-3.1h3.59v3.1h3.08v3h-3.08v5.9q0,.74.26,1.12.26.39.82.38.77,0,1.51-.88L224.06,49.21Z", "M226.08,44.45q.98-.97,2.43-1.14l4.63-.57v-1.15q0-.82-.49-1.17t-1.48-.36-1.57.52-.79,1.45l-3.4-.84q.42-1.84,1.98-2.93,1.57-1.08,3.88-1.08,2.51,0,3.92,1.15,1.42,1.14,1.42,3.26v9.2h-3.27v-1.23q-.5.66-1.6,1.04-1.11.38-2.41.38-1.78,0-3.01-.96-1.23-.96-1.23-2.75Q225.09,45.42,226.08,44.45ZM229.05,47.91q.42.29,1.31.29,1.06,0,1.87-.43.81-.43.91-1.22v-1.35l-3.08.44q-.74.1-1.08.4-.35.29-.34.91Q228.64,47.61,229.05,47.91Z", "M248.29,49.21q-.64.81-1.67,1.29t-2.36.48q-1.7,0-2.71-.96-1.01-.96-1.01-2.6v-7.04h-2.23v-3h2.23v-3.1h3.6v3.1h3.07v3h-3.07v5.9q0,.74.25,1.12.26.39.83.38.76,0,1.5-.88L248.29,49.21Z", "M250.09,35.43q-.54-.49-.54-1.45t.54-1.45,1.55-.49,1.57.49.55,1.45-.55,1.45-1.57.5T250.09,35.43ZM249.84,50.79v-13.41h3.6v13.41H249.84Z", "M259.11,50.22q-1.49-.76-2.35-2.31t-.86-3.82.86-3.81,2.35-2.31,3.38-.76,3.38.76,2.35,2.31.86,3.81-.86,3.82-2.35,2.31-3.38.76T259.11,50.22ZM264.69,46.85q.78-.93.78-2.76,0-1.82-.78-2.75-.77-.94-2.2-.94-1.43,0-2.2.94-.78.93-.78,2.75,0,1.83.78,2.76.77.94,2.2.93Q263.92,47.78,264.69,46.85Z", "M281.23,37.69q1.04.5,1.66,1.43t.61,2.17v9.5h-3.57v-8.05q0-1.06-.54-1.66-.54-.6-1.57-.6-.91,0-1.61.49-.7.49-1.12,1.28v8.54h-3.6v-13.41h3.38v1.79q.68-.91,1.72-1.45,1.03-.54,2.34-.54Q280.18,37.18,281.23,37.69Z"]};
const PI = Math.PI;
const L = {W: 283.5, H: 51.63, cx: 21.51, cy: 25.815};
const B = {W: 43.02, H: 17.21, R: 8.6};
const C0 = 3.7, LW = 1.25;
const SPINE = ['R', 'R', 'L']; // bottom, middle, top

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const prog = (t, a, b) => b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a));
const E = {
  inOut: u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2,
  in: u => u * u * u,
  out: u => 1 - (1 - u) ** 3,
  linear: u => u,
  quart: u => u < .5 ? 8 * u ** 4 : 1 - (-2 * u + 2) ** 4 / 2,
  expo: u => u >= 1 ? 1 : 1 - 2 ** (-10 * u),
  quint: u => 1 - (1 - u) ** 5,
  sine: u => -(Math.cos(PI * u) - 1) / 2,
};

// ---------- book shapes (local units, all contours clockwise) ----------
function shape(spine, open) {
  const p = new Path2D(), {W, H, R: r} = B, c = C0;
  if (spine === 'R') {
    p.moveTo(0, 0); p.lineTo(W - r, 0); p.arc(W - r, H / 2, r, -PI / 2, PI / 2); p.lineTo(0, H);
    if (open) { p.lineTo(0, H - c); p.lineTo(W - r, H - c); p.arc(W - r, H / 2, r - c, PI / 2, -PI / 2, true); p.lineTo(0, c); }
    p.closePath();
    if (open) for (const k of [1, 2]) p.rect(1.7, c + (H - 2 * c) * k / 3 - LW / 2, W - r - 2.9, LW);
  } else {
    p.moveTo(r, 0); p.lineTo(W, 0);
    if (open) { p.lineTo(W, c); p.lineTo(r, c); p.arc(r, H / 2, r - c, -PI / 2, -3 * PI / 2, true); p.lineTo(W, H - c); }
    p.lineTo(W, H); p.lineTo(r, H); p.arc(r, H / 2, r, PI / 2, 3 * PI / 2); p.closePath();
    if (open) for (const k of [1, 2]) p.rect(r + 1.2, c + (H - 2 * c) * k / 3 - LW / 2, W - r - 2.9, LW);
  }
  return p;
}
const SHP = {R: shape('R', 1), L: shape('L', 1), Rs: shape('R', 0), Ls: shape('L', 0)};
const KO = new Path2D(), EN = new Path2D();
TXT.ko.forEach(d => KO.addPath(new Path2D(d)));
TXT.en.forEach(d => EN.addPath(new Path2D(d)));

// ---------- settings ----------
const DEF = {
  speed: 1, blur: .5, hold: 1.8,
  fallDur: .62, stagger: .34, height: 110, gravity: 2, rot1: -14, rot2: 11, rot3: -8, tilt: .3,
  side: 0, dir: 'alt', xEase: .35,
  squash: .22, bounce: 1.5, slide: 0, damp: 9,
  fillDelay: .3, fillDur: .42, fillEase: 'inOut', pop: .03,
  moveDelay: .2, moveDur: .95, startSize: 31, endSize: 60,
  textDelay: .42, textDur: .95, textDist: 36, lineGap: .1, textEase: 'expo',
  format: '16x9', fps: '30', bg: 'white', bgColor: '#ffffff', inkColor: '#231815',
};
const PRESETS = [
  ['기본', {}],
  ['부드럽게', {fallDur: .85, stagger: .42, gravity: 1.6, rot1: -8, rot2: 6, rot3: -5, tilt: .2, squash: .12, bounce: .8, damp: 8, fillDur: .6, moveDur: 1.2, textDur: 1.2, textEase: 'quint'}],
  ['경쾌하게', {fallDur: .5, stagger: .26, gravity: 2.4, rot1: -24, rot2: 20, rot3: -16, tilt: .45, squash: .3, bounce: 3.5, damp: 7.5, fillDur: .3, fillEase: 'in', pop: .05, moveDur: .8}],
  ['크게 회전', {fallDur: .72, height: 140, rot1: -60, rot2: 45, rot3: -35, tilt: .35}],
  ['회전 없이', {rot1: 0, rot2: 0, rot3: 0, tilt: 0}],
  ['옆에서 날아오기', {side: 70, dir: 'alt', xEase: .35, rot1: -24, rot2: 24, rot3: -24, slide: 4, bounce: 2.5}],
];
const s = (k, l, min, max, st, u = '', hint = '') => ({k, l, min, max, st, u, hint});
const o = (k, l, opts, hint = '') => ({k, l, opts, hint});
const col = (k, l, hint = '') => ({k, l, color: true, hint});
const GROUPS = [
  ['전체', [s('speed', '전체 속도', .4, 2.5, .05, '×', '2면 두 배 빠르게, 0.5면 절반 속도'), s('blur', '모션 블러', 0, 1, .05), s('hold', '끝 정지 시간', 0, 5, .1, '초')]],
  ['낙하', [
    s('fallDur', '낙하 시간', .25, 1.6, .01, '초'), s('stagger', '책 사이 간격', .08, 1, .01, '초'),
    s('height', '낙하 높이', 40, 220, 1), s('gravity', '중력감', 1, 3.5, .05, '', '높을수록 처음엔 느리고 끝에 빨라짐')]],
  ['책 회전', [
    s('rot1', '책 1 (아래) 시작 각도', -90, 90, 1, '°', '음수는 왼쪽으로, 양수는 오른쪽으로 기울어요'), s('rot2', '책 2 (가운데) 시작 각도', -90, 90, 1, '°'), s('rot3', '책 3 (위) 시작 각도', -90, 90, 1, '°'),
    s('tilt', '착지 직전 기울기', 0, .8, .01, '', '0이면 평평하게 내려앉고, 높을수록 모서리부터 닿은 뒤 탁 눕혀져요')]],
  ['옆에서 들어오기 (선택)', [
    s('side', '가로 이동 거리', 0, 160, 1, '', '0이면 위에서 수직으로 떨어져요'),
    o('dir', '들어오는 방향', [['alt', '좌우 번갈아'], ['right', '오른쪽 위에서'], ['left', '왼쪽 위에서']]),
    s('xEase', '가로 감속', 0, 1, .05, '', '0은 포물선, 1은 옆에서 날아와 마지막에 떨어짐')]],
  ['착지', [s('squash', '눌림', 0, .5, .01), s('bounce', '튕김 높이', 0, 12, .1), s('slide', '미끄러짐', 0, 20, .1), s('damp', '멈추는 속도', 4, 20, .5, '', '높을수록 빨리 가라앉음')]],
  ['검은색 채움', [s('fillDelay', '착지 후 대기', 0, 1.5, .01, '초'), s('fillDur', '채움 시간', .08, 1.5, .01, '초'),
    o('fillEase', '채움 이징', [['inOut', '가속 → 감속'], ['in', '점점 빠르게 (쏵)'], ['out', '점점 느리게'], ['linear', '일정하게']]), s('pop', '완성 펄스', 0, .12, .005)]],
  ['로고 이동', [s('moveDelay', '채움 후 대기', 0, 1.5, .01, '초'), s('moveDur', '이동 시간', .2, 2, .01, '초'), s('startSize', '시작 크기', 12, 60, 1, '%', '화면 높이 대비 심볼 높이'), s('endSize', '최종 로고 폭', 25, 90, 1, '%', '화면 폭 대비')]],
  ['텍스트', [s('textDelay', '이동 시작 후 등장', 0, 1.5, .01, '초'), s('textDur', '슬라이드 시간', .2, 2, .01, '초'), s('textDist', '슬라이드 거리', 0, 90, 1), s('lineGap', '두 줄 시차', 0, .6, .01, '초'),
    o('textEase', '텍스트 이징', [['expo', '강한 감속'], ['quint', '부드러운 감속'], ['quart', '가속 → 감속']])]],
  ['출력', [o('format', '화면 크기', [['16x9', '16:9 · 1920×1080'], ['1x1', '1:1 · 1080×1080'], ['9x16', '9:16 · 1080×1920'], ['4k', '16:9 · 3840×2160']]),
    o('fps', '프레임', [['30', '30fps'], ['60', '60fps']]), o('bg', '배경', [['white', '흰 배경 · 검은 로고'], ['black', '검은 배경 · 흰 로고'], ['custom', '색 직접 지정']]),
    col('bgColor', '배경색', '포트폴리오 페이지의 배경색 코드를 그대로 넣으세요 (예: #f4f1ec)'), col('inkColor', '로고 색')]],
];
const DIMS = {'16x9': [1920, 1080], '1x1': [1080, 1080], '9x16': [1080, 1920], '4k': [3840, 2160]};
const KEY = 'sbs-motion-v2', OLDKEY = 'sbs-motion-v1';
let S = {...DEF};
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

// ---------- choreography (design seconds) ----------
function schedule(S) {
  const lead = .25, land = [0, 1, 2].map(i => lead + S.fallDur + i * S.stagger);
  const fillS = land[2] + S.fillDelay, fillE = fillS + S.fillDur;
  const moveS = fillE + S.moveDelay, moveE = moveS + S.moveDur;
  const koS = moveS + S.textDelay, koE = koS + S.textDur, enS = koS + S.lineGap, enE = enS + S.textDur;
  const end = Math.max(moveE, enE, fillE + .4);
  return {lead, land, fillS, fillE, popS: fillE - .04, popE: fillE + .34, moveS, moveE, koS, koE, enS, enE, end, total: end / S.speed + S.hold};
}
const dirOf = (S, i) => S.dir === 'left' ? -1 : S.dir === 'right' ? 1 : (i % 2 ? -1 : 1);

function books(S, Z, t) {
  const k = S.damp, w = k * 2.3, st = S.squash * .3;
  const d = [0, 1, 2].map(i => {
    const tl = Z.land[i];
    let v = t < tl ? st * prog(t, tl - S.fallDur, tl) ** 3 : Math.exp(-k * (t - tl)) * (st * Math.cos(w * (t - tl)) - S.squash * Math.sin(w * (t - tl)));
    for (let j = i + 1; j < 3; j++) {
      const u = t - Z.land[j];
      if (u >= 0) v -= S.squash * .4 * .75 ** (j - i - 1) * Math.exp(-k * u) * Math.sin(w * u);
    }
    return v;
  });
  const out = [], R0 = [S.rot1, S.rot2, S.rot3];
  let top = L.H;
  for (let i = 0; i < 3; i++) {
    const tl = Z.land[i], t0 = tl - S.fallDur, sg = dirOf(S, i), sy = 1 + d[i], sx = 1 - .55 * d[i];
    const r0 = R0[i], ri = r0 * S.tilt;
    let b = null, low = top, r = 0, x = B.W / 2;
    if (t >= t0 && t < tl) {
      const p = prog(t, t0, tl);
      const xp = lerp(p, 1 - (1 - p) ** 2.5, S.xEase);
      x = B.W / 2 + sg * (S.side * (1 - xp) + S.slide);
      low = lerp(top - S.height, top, p ** S.gravity);
      r = lerp(r0, ri, p);
      b = {};
    } else if (t >= tl) {
      const u = t - tl, h1 = .2, h2 = .11, x1 = u / h1, x2 = (u - h1) / h2;
      const hop = x1 < 1 ? S.bounce * 4 * x1 * (1 - x1) : x2 < 1 ? S.bounce * .3 * 4 * x2 * (1 - x2) : 0;
      x = B.W / 2 + sg * S.slide * Math.exp(-7 * u);
      low = top - hop;
      r = ri * Math.exp(-13 * u) * Math.cos(24 * u);
      b = {};
    }
    if (b) {
      // place the book so that its lowest point (flat corner or round spine) touches `low`
      const a = r * PI / 180, sn = Math.sin(a), cs = Math.cos(a), sp = SPINE[i] === 'R' ? 1 : -1;
      const fx = -sp * B.W / 2 * sx, cx0 = sp * (B.W / 2 - B.R) * sx, yb = B.H / 2, yt = B.H / 2 - B.H * sy;
      const lowest = Math.max(fx * sn + yb * cs, fx * sn + yt * cs, cx0 * sn + (yb + yt) / 2 * cs + B.R * sy);
      Object.assign(b, {x, y: low - lowest, r, sx, sy});
    }
    out.push(b);
    top = b && t >= tl ? b.y + B.H / 2 - B.H * sy : top - B.H;
  }
  return out;
}

function camera(S, Z, t, W, H) {
  const u = E.quart(prog(t, Z.moveS, Z.moveE));
  const s1 = S.startSize / 100 * H / L.H, s2 = S.endSize / 100 * W / L.W;
  const sc = Math.exp(lerp(Math.log(s1), Math.log(s2), u));
  const cx = lerp(W / 2, W / 2 - L.W * s2 / 2 + L.cx * s2, u);
  const pu = prog(t, Z.popS, Z.popE), pop = 1 + S.pop * Math.sin(PI * pu) ** 2;
  return new DOMMatrix().translateSelf(cx, H / 2).scaleSelf(sc * pop, sc * pop).translateSelf(-L.cx, -L.cy);
}

function draw(ctx, S, Z, t, W, H, clear) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (clear) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = S.bg === 'black' ? '#000' : S.bg === 'custom' ? S.bgColor : '#fff'; ctx.fillRect(0, 0, W, H); }
  const ink = S.bg === 'black' ? ['#fff', '#fff'] : S.bg === 'custom' ? [S.inkColor, S.inkColor] : ['#231815', '#040000'];
  const cam = camera(S, Z, t, W, H);
  const f = E[S.fillEase](prog(t, Z.fillS, Z.fillE));
  const open = new Path2D(), solid = new Path2D();
  books(S, Z, t).forEach((b, i) => {
    if (!b) return;
    const m = new DOMMatrix().translateSelf(b.x, b.y).rotateSelf(b.r).translateSelf(0, B.H / 2).scaleSelf(b.sx, b.sy).translateSelf(-B.W / 2, -B.H);
    if (f < 1) open.addPath(SHP[SPINE[i]], m);
    if (f > 0) solid.addPath(SHP[SPINE[i] + 's'], m);
  });
  ctx.fillStyle = ink[0];
  if (f <= 0 || f >= 1) { ctx.setTransform(cam); ctx.fill(f >= 1 ? solid : open); }
  else {
    const yd = Math.round(cam.transformPoint(new DOMPoint(0, lerp(-1.5, L.H + 1.5, f))).y);
    for (const [y0, y1, p] of [[0, yd, solid], [yd, H, open]]) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip();
      ctx.setTransform(cam); ctx.fill(p); ctx.restore();
    }
  }
  for (const [p, a, b] of [[KO, Z.koS, Z.koE], [EN, Z.enS, Z.enE]]) {
    const u = prog(t, a, b);
    if (u <= 0) continue;
    ctx.save(); ctx.setTransform(cam);
    ctx.beginPath(); ctx.rect(B.W + .6, -80, 600, 220); ctx.clip();
    ctx.translate(-S.textDist * (1 - E[S.textEase](u)), 0);
    ctx.globalAlpha = E.quint(prog(t, a, a + Math.min(.45, b - a)));
    ctx.fillStyle = ink[1]; ctx.fill(p); ctx.restore();
  }
}

// one output frame, with motion blur as an average of n sub-frames (n of 3 or 5 keeps 8-bit sums exact)
function frame(ctx, scr, S, Z, tR, W, H, n, fps, clear) {
  const td = tR * S.speed;
  if (!(S.blur > 0 && n > 1 && td > Z.lead - .1 && td < Z.end + .05)) { draw(ctx, S, Z, td, W, H, clear); return; }
  const sx = scr.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 / n;
  for (let k = 0; k < n; k++) {
    draw(sx, S, Z, (tR + ((k + .5) / n - .5) * S.blur / fps) * S.speed, W, H, clear);
    ctx.drawImage(scr, 0, 0);
  }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
}


const CTLS_ = GROUPS.flatMap(g => g[1]);
function cleanS(v) {
  const n = {...DEF};
  if (v && typeof v === 'object') for (const c of CTLS_) if (c.k in v) n[c.k] = c.color
    ? (/^#[0-9a-f]{6}$/i.test(String(v[c.k])) ? String(v[c.k]).toLowerCase() : DEF[c.k])
    : c.opts ? (c.opts.some(x => x[0] === String(v[c.k])) ? String(v[c.k]) : DEF[c.k])
    : (v[c.k] !== '' && isFinite(+v[c.k]) ? clamp(+v[c.k], c.min, c.max) : DEF[c.k]);
  return n;
}
const mkAux = (W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const ready = Promise.resolve();
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
class Player extends HTMLElement {
  static get observedAttributes() { return ['settings', 'color', 'label']; }
  connectedCallback() {
    if (!this._cv) {
      this._cv = document.createElement('canvas');
      this._cv.style.cssText = 'display:block;width:100%;height:auto';
      this._cv.setAttribute('role', 'img');
      this.append(this._cv);
      if (!this.style.display) this.style.display = 'block';
      this._t = 0; this._run = false; this._vis = false;
      this._ro = new ResizeObserver(() => this._size());
      this._io = new IntersectionObserver(es => {
        for (const e of es) { this._vis = e.isIntersecting; if (e.isIntersecting && this._mode() === 'view' && !this._played) this.play(); }
      }, {threshold: .4});
    }
    this._cfg(); this._ro.observe(this); this._io.observe(this);
    ready.then(() => { this._ok = true; this._size(); if (this._mode() === 'load' && !this._played) this.play(); });
  }
  disconnectedCallback() { this._ro.disconnect(); this._io.disconnect(); cancelAnimationFrame(this._raf); this._run = false; }
  attributeChangedCallback() { if (this._cv) { this._cfg(); this._size(); } }
  _mode() { return (this.getAttribute('play') || 'view').toLowerCase(); }
  _cfg() {
    let v = {};
    try { v = JSON.parse(this.getAttribute('settings') || '{}'); } catch (e) { console.warn('seoul-book-station-motion: settings is not valid JSON'); }
    const S = cleanS(v), col = this.getAttribute('color');
    if (col && CSS.supports('color', col)) { S.bg = 'custom'; S.inkColor = col; }
    this.S = S; this.Z = schedule(S);
    const [W, H] = DIMS[S.format] || DIMS['16x9'];
    this._ar = W / H; this._cv.style.aspectRatio = W + ' / ' + H;
    this._cv.setAttribute('aria-label', this.getAttribute('label') || '서울 북스테이션 로고');
  }
  _size() {
    const w = this.clientWidth || this._cv.clientWidth;
    if (!w) return;
    const pw = Math.max(2, Math.min(3840, Math.round(w * (this._run ? 1 : Math.min(2, devicePixelRatio || 1))))), ph = Math.max(2, Math.round(pw / this._ar));
    if (this._cv.width !== pw || this._cv.height !== ph || !this._aux) { this._cv.width = pw; this._cv.height = ph; this._aux = mkAux(pw, ph); }
    this._draw();
  }
  _end() { return this.Z.end / this.S.speed + .05; }
  _draw() {
    if (!this._ok || !this._aux) return;
    const t = (reduce.matches || this._done) && !this._run ? this._end() : this._t;
    frame(this._cv.getContext('2d'), this._aux, this.S, this.Z, t, this._cv.width, this._cv.height, this._run ? 3 : 5, +this.S.fps, true);
  }
  /** Play from the start. */
  play() {
    this._played = true;
    if (!this._ok) { ready.then(() => this.play()); return; }
    if (reduce.matches) { this._done = true; this._draw(); return; }
    cancelAnimationFrame(this._raf);
    this._t = 0; this._run = true; this._done = false; this._size();
    let last = null;
    const step = now => {
      if (this.hasAttribute('loop') && !this._vis) { last = null; this._raf = requestAnimationFrame(step); return; }
      if (last != null) this._t += Math.min(.1, (now - last) / 1000);
      last = now;
      const end = this._end();
      if (this._t >= end) {
        if (!this.hasAttribute('loop')) { this._run = false; this._done = true; this._size(); this._draw(); this.dispatchEvent(new Event('ended')); return; }
        if (this._t >= end + this.S.hold) this._t = 0;
      }
      this._draw();
      this._raf = requestAnimationFrame(step);
    };
    this._raf = requestAnimationFrame(step);
  }
  restart() { this.play(); }
}
customElements.define('seoul-book-station-motion', Player);
})();

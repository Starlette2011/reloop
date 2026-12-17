/* Reloop shared UI: theme, watercolor island hero, sort/audit/food panels, Loopy the assistant, Sort Sprint game.
   Each page defines window.ReloopPage = {classify(place,text,file,status) -> answer, photo:boolean} before loading this file. */
(() => {
'use strict';
const P = window.ReloopPage || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
/* ================= watercolor icons ================= */
/* Every little picture in the app is painted here, so it looks the same on every device.
   An icon is a list of brush strokes on a 64x64 sheet: [path, color] is a wash, [path, color, width] is a line. */
const ell = (x, y, rx, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const box = (x, y, w, h, r = 3) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}Z`;
const spin = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / n * Math.PI * 2, i)), at = n => +n.toFixed(1);
const petals = (n, cx, cy, d, r, c) => spin(n, a => [ell(at(cx + Math.sin(a) * d), at(cy - Math.cos(a) * d), r), c]);
const HEART = 'M32 54C14 41 7 31 9 21C11 11 25 8 32 20C39 8 53 11 55 21C57 31 50 41 32 54Z';
const DROP = 'M32 5C38 17 54 27 54 41C54 53 44 60 32 60C20 60 10 53 10 41C10 27 26 17 32 5Z';
const STAR = 'M32 6L39.5 23L58 25L44 37.5L48.5 56L32 46L15.5 56L20 37.5L6 25L24.5 23Z';
const face = (...more) => [[DROP, '#8fbfa6'], [ell(21, 32, 3.5, 6), '#d8ebdf'], [ell(17, 47, 3.5, 2), '#f0a3a8'], [ell(47, 47, 3.5, 2), '#f0a3a8'], ...more];
const eyes = [[ell(24, 40, 3, 3.8), '#26332f'], [ell(40, 40, 3, 3.8), '#26332f']];
const speaker = [['M8 25h10L33 12v40L18 39H8Z', '#6f9a86'], ['M18 25L33 12v40L18 39Z', '#8fbfa6']];
const ART = {
  /* things to sort */
  bottle: [[box(26, 4, 12, 8, 2), '#4f79a8'], ['M27 12h10v5c1 5 8 6 8 13v25q0 5-5 5H24q-5 0-5-5V30c0-7 7-8 8-13Z', '#a3cbe0'], [box(19, 33, 26, 13, 1), '#5d8fbd'], ['M24 24c-2 2-2 4-2 7M24 50v5', '#f3fafc', 2.4]],
  jar: [[box(17, 6, 30, 9, 3), '#c9a15a'], ['M19 15h26c0 4 5 5 5 11v27q0 6-6 6H20q-6 0-6-6V26c0-6 5-7 5-11Z', '#b9d8d3'], [box(20, 31, 24, 16, 3), '#f6ecd6'], ['M25 37h14M27 41.500h10', '#7c9a6a', 1.8], ['M19 25v5', '#fff', 2.6]],
  wine: [[box(27, 3, 10, 7, 2), '#b8843f'], ['M28 10h8v13c0 5 8 6 8 14v18q0 5-5 5H25q-5 0-5-5V37c0-8 8-9 8-14Z', '#5f8f5c'], [box(20, 39, 24, 13, 1), '#f3e6c6'], ['M26 45.500h12', '#a8573f', 2.4], ['M25 33c1-2 3-4 4-5', '#d6e8c4', 2.2]],
  can: [['M14 13v39c0 4 8 7 18 7s18-3 18-7V13Z', '#c6ccce'], ['M14 22v23c4 5 32 5 36 0V22c-4 4-32 4-36 0Z', '#c5604c'], [ell(32, 13, 18, 6), '#e6e9e9'], [ell(32, 13, 12, 3.4), '#a9b0b2'], [ell(32, 35.500, 6.5, 6), '#f3d9a8'], ['M32 30c1-3 3-4 5-4', '#628a4f', 2]],
  box: [['M6 22L32 32V60L6 49Z', '#c89a64'], ['M58 22L32 32V60L58 49Z', '#b58450'], ['M6 22L32 12L58 22L32 32Z', '#e0bd8b'], ['M6 22L14 11L38 3L32 12Z', '#d5aa74'], ['M58 22L50 12L32 12Z', '#cf9f69'], ['M42 45l8-3.400v7L42 52Z', '#8d623a']],
  news: [['M10 12L46 6L50 52L14 58Z', '#efe9db'], ['M46 14l10 2l-3 34q-1 4-5 3Z', '#d8d2c4'], ['M16 19L41 15', '#4b5257', 4], ['M17 28l11-1.700M18 34l11-1.700M18.500 40l11-1.700M20 49l24-3.700', '#8d918f', 1.8], ['M32 25.500l11-1.700l1.300 13l-11 1.700Z', '#8fb0c9']],
  banana: [['M45 8c5 22-6 42-36 45c-4 0-5-5-1-6C26 43 36 30 38 10Z', '#eccb5f'], ['M41 12c2 18-8 32-28 38', '#c79a36', 1.8], ['M38 10l1-7l6-1l1 7Z', '#8b6546'], ['M41 24c8 3 13 11 13 22c0 4-4 5-5 1c-2-8-6-12-12-14Z', '#f2da85'], ['M5 49l4 4', '#6b5332', 3]],
  apple: [['M32 20c-9-7-23-2-23 12c0 15 11 28 18 27c3 0 3-1 5-1s2 1 5 1c7 1 18-12 18-27c0-14-14-19-23-12Z', '#cb5f50'], ['M32 20c0-6 1-11 5-15', '#7a5638', 3], ['M36 13c4-8 12-9 18-7c-3 7-11 10-18 7Z', '#82a957'], [ell(18, 31, 3.2, 6), '#f0b5a0']],
  egg: [['M32 12c10 0 18 15 18 27H14c0-12 8-27 18-27Z', '#f3e7d2'], ['M10 38l7 6l6-6l6 6l6-6l6 6l7-6c1 13-8 21-19 21S9 51 10 38Z', '#eed9bb'], [ell(25, 25, 3, 5), '#fffaf0'], ['M40 22l3 5M36 50l5-3', '#c9a77c', 1.8]],
  carrot: [['M40 18c8 4 8 12 2 17C32 44 20 54 8 58C10 46 19 33 27 23c4-6 8-8 13-5Z', '#df8a45'], ['M33 26l6 5M25 36l6 5M18 45l4 4', '#b8622c', 2], ['M40 20c-3-7 0-14 5-16c3 5 1 12-5 16Z', '#82a957'], ['M41 21c5-9 12-12 18-10c-1 7-9 12-18 10Z', '#6a9450'], ['M42 23c6-2 13 0 16 5c-5 4-12 2-16-5Z', '#a2c26d']],
  bread: [['M12 30c-8-6-5-19 8-20h24c13 1 16 14 8 20v22q0 5-5 5H17q-5 0-5-5Z', '#c48a4d'], ['M18 29c-7-4-4-13 4-14h20c8 1 11 10 4 14v20q0 3-3 3H21q-3 0-3-3Z', '#f0d7a6'], ['M26 26l3 2M37 35l3-1M27 42l3 1M38 22l2 1', '#cfa869', 2.4]],
  leaves: [['M8 48C4 26 20 12 42 12C44 34 30 50 8 48Z', '#cf8438'], ['M4 54C14 40 24 30 35 20M18 39l-2-10M18 39l12 0', '#8a4f24', 1.9], ['M30 56c2-15 14-23 29-18c-2 14-15 23-29 18Z', '#b5553a'], ['M27 59c9-8 17-14 27-18', '#7d3626', 1.7]],
  cup: [['M15 19h34l-4 36q-1 4-5 4H24q-4 0-5-4Z', '#f1e6d2'], ['M16.500 29h31l-2 17h-27Z', '#b98552'], [box(12, 12, 40, 8, 3), '#6d5242'], [box(17, 6, 30, 7, 3), '#8a6a55'], ['M27 37c0-4 5-5 5-1c0-4 5-3 5 1c0 3-5 6-5 6s-5-3-5-6Z', '#f4e3c4']],
  grounds: [['M8 40c4-12 12-17 24-17s20 5 24 17l-8 17q-1 2-4 2H20q-3 0-4-2Z', '#e9dac0'], ['M11 38c6-13 14-15 21-15s16 3 21 15c-8 6-34 6-42 0Z', '#6b4a38'], ['M21 33l1 1M31 30l1 1M41 34l1 1M27 37l1 1M36 38l1 1', '#b48c6c', 3], ['M17 46l4 11M32 48v10M47 46l-4 11', '#c4ab83', 1.7], ['M26 17c-4-5 4-7 0-12M38 17c-4-5 4-7 0-12', '#a9adab', 2]],
  pizza: [['M5 17C22 5 42 5 59 17L56 24C40 14 24 14 8 24Z', '#c98746'], ['M9 23C24 14 40 14 55 23L32 60Z', '#edc868'], [ell(25, 26, 5), '#c05643'], [ell(40, 28, 4.6), '#c05643'], [ell(32, 41, 4.6), '#c05643'], ['M33 21l3 1M30 33l-3 2M38 36l-1 2', '#6a9450', 2.4]],
  takeout: [['M8 34h48l-5 21q-1 3-4 3H17q-3 0-4-3Z', '#ece7dc'], ['M8 34L14 13q1-3 4-3h28q3 0 4 3l6 21Z', '#dcd6c9'], [box(6, 31, 52, 6, 3), '#f7f3ea'], ['M18 16l-3 11M18 43l2 9M32 43v9M46 43l-2 9', '#b9b3a5', 1.8], [box(27, 33, 10, 7, 2), '#b9b3a5']],
  candy: [['M18 27L4 17c5 8 5 22 0 30l14-10ZM46 27l14-10c-5 8-5 22 0 30L46 37Z', '#e59bab'], [ell(32, 32, 16, 14), '#d97388'], ['M25 20c5 7 5 17 0 24M36 18c5 8 5 20 0 28', '#f8dde2', 3.4]],
  battery: [[box(26, 4, 12, 7, 2), '#a7aba6'], [box(17, 10, 30, 49, 5), '#566068'], ['M17 15q0-5 5-5h20q5 0 5 5v11H17Z', '#d6a24a'], ['M35 29L25 44h7l-3 11l11-15h-7Z', '#f2dc8c']],
  phone: [[box(16, 3, 32, 58, 6), '#5a656e'], [box(20, 10, 24, 41, 2), '#a9cbdc'], ['M20 41l8-9l6 6l5-5l5 6v12H20Z', '#82a776'], [ell(37, 20, 4), '#f3d98a'], [ell(32, 56, 2.2), '#cdd3d4']],
  bag: [['M14 24c0-15 2-20 6-20s5 5 5 13h14c0-8 1-13 5-13s6 5 6 20l4 31q0 5-5 5H15q-5 0-5-5Z', '#e8b9bf'], ['M25 17c0 6 14 6 14 0', '#b9727f', 2], ['M18 30c2 8 0 16-1 24M46 30c-2 8 0 16 1 24', '#c98a95', 1.7], [ell(32, 41, 8, 7), '#f8e6e3'], ['M28 41q4 5 8 0', '#b9727f', 2]],
  plug: [['M23 5v13M41 5v13', '#9aa09d', 5], ['M15 17h34v10c0 10-7 16-17 16S15 37 15 27Z', '#5f6f78'], ['M15 17h34v6H15Z', '#7f929b'], ['M32 43c0 10-16 4-16 12c0 6 12 5 20 4c8-1 14 0 20 2', '#46525a', 4]],
  mail: [[box(5, 13, 54, 39, 4), '#f1e5cc'], ['M7 50L26 32M57 50L38 32', '#c9b28a', 1.9], ['M6 15L32 38L58 15q-1-2-4-2H10q-3 0-4 2Z', '#e3cfa5'], [ell(32, 34, 6), '#c05643'], ['M29 34l2.200 2l3.800-4', '#f6dfc9', 1.8]],
  cereal: [['M46 9l9 5v41l-9 5Z', '#b9772f'], [box(11, 8, 36, 52, 2), '#e2a94e'], [ell(29, 22, 12, 7), '#f7ecd2'], ['M16 39h26c0 10-5 14-13 14s-13-4-13-14Z', '#6f98bd'], [ell(22, 38, 3.4), '#c98746'], [ell(29, 36, 3.4), '#d99a55'], [ell(36, 38, 3.4), '#c98746'], ['M22 22h14', '#c05643', 3]],
  paper: [['M13 5h27l12 12v42H13Z', '#f4efe2'], ['M40 5v12h12Z', '#cfc8b6'], ['M20 25h24M20 33h24M20 41h24M20 49h15', '#7e9fba', 2.2], ['M20 16h12', '#c05643', 2.4]],
  orange: [[ell(29, 35, 22), '#e39443'], ['M29 18c10 0 17 8 17 17s-7 17-17 17S12 44 12 35s7-17 17-17Z', '#f5c877'], ['M29 19v32M13 35h32M18 24l22 22M40 24L18 46', '#e39443', 2], ['M49 16c10 8 12 26 2 40c-2 3-6 1-4-3c5-12 4-24-3-33Z', '#d37c30'], ['M34 14c3-8 10-11 17-9c-2 7-9 11-17 9Z', '#82a957']],
  grass: [['M30 60C28 42 20 28 6 22c2 16 8 30 18 38Z', '#82a957'], ['M28 60C24 40 26 20 34 4c7 17 7 38 2 56Z', '#628a4f'], ['M35 60C36 42 44 28 59 20c0 17-7 32-18 40Z', '#a2c26d'], ['M6 60c16-5 36-5 52 0Z', '#9a7652'], ['M33 18v34', '#3f6238', 1.7]],
  straw: [['M34 22L40 3l11-1', '#d0644f', 4.4], ['M14 22h36l-5 35q-.5 4-4.500 4h-17q-4 0-4.500-4Z', '#cfe2e6'], ['M16 31h32l-3.600 26q-.400 4-4.400 4H24q-4 0-4.400-4Z', '#c9784f'], [box(10, 17, 44, 7, 3), '#f2f3ee'], [ell(27, 39, 4), '#e2a47c'], [ell(37, 45, 3.4), '#e2a47c'], ['M20 35l2 17', '#f5d9c2', 2]],
  toothbrush: [['M8 58c-4-3-3-6 0-9L40 17l8 8L17 57c-3 3-6 4-9 1Z', '#6fa3b5'], ['M40 17l8-8q3-3 6 0l2 2q3 3 0 6l-8 8Z', '#8fc0cc'], ['M36 13L45 4M33 17l-1-1M39 10l-8-7M43 6l-7-5', '#f2efe6', 4], ['M33 6l7 7M37 2.500l7 7', '#d8a7b0', 3], ['M14 50L28 36', '#d8edf0', 2.2]],
  chips: [['M12 8l4 3l4-3l4 3l4-3l4 3l4-3l4 3l4-3l4 3l4-3l-2 24l2 24l-4-3l-4 3l-4-3l-4 3l-4-3l-4 3l-4-3l-4 3l-4-3l-4 3l2-24Z', '#cf6a4d'], ['M14 21h36v22H14Z', '#f0cf78'], [ell(27, 32, 8, 6.5), '#e2ab4b'], [ell(38, 33, 7, 5.5), '#eebf62'], ['M24 32q3 2 6 0', '#a8762b', 1.7]],
  bulb: [['M32 4c12 0 20 9 20 20c0 9-8 13-9 22H21c-1-9-9-13-9-22C12 13 20 4 32 4Z', '#f3d878'], ['M26 45l-3-16l5 4l4-4l4 4l5-4l-3 16', '#b8843f', 2], [box(21, 46, 22, 6, 2), '#a7aba6'], [box(23, 52, 18, 5, 2), '#8b918e'], ['M28 59h8', '#5a6165', 3.4], ['M20 18c1-3 4-6 7-7', '#fffbe6', 2.8]],
  paint: [['M32 6C15 6 4 18 4 32s11 26 26 26c6 0 6-5 4-9c-2-5 1-8 6-8h9c7 0 11-5 11-12C60 16 48 6 32 6Z', '#dcb98a'], [ell(18, 27, 5), '#c05643'], [ell(29, 17, 5), '#e6b850'], [ell(43, 18, 5), '#6f98bd'], [ell(50, 30, 4.6), '#82a957'], [ell(18, 41, 4.6), '#a893cf']],
  pill: [['M8 41L27 22L42 37L23 56C19 60 12 60 8 56S4 45 8 41Z', '#f3ead8'], ['M27 22L41 8c4-4 11-4 15 0s4 11 0 15L42 37Z', '#cb5f50'], ['M36 22l9-9', '#f2b9a8', 2.8], ['M13 45l8-8', '#fff', 2.4]],
  /* the four bins */
  recycle: spin(3, a => { const r = (x, y) => { const c = Math.cos(a), s = Math.sin(a); x -= 32; y -= 35; return `${at(32 + x * c - y * s)} ${at(35 + x * s + y * c)}`; };
    return [`M${r(18, 24)}L${r(26, 10)}Q${r(29, 5)} ${r(34, 7)}L${r(37, 9)}L${r(43, 19)}L${r(48, 16)}L${r(44, 31)}L${r(30, 27)}L${r(35, 24)}L${r(31, 17)}L${r(25, 28)}Z`, ['#6f9a5c', '#8fb56c', '#5d8a6a'][Math.round(a / 2.1)]]; }),
  sprout: [['M32 59C31 46 31 38 33 27', '#5c8a48', 4], ['M33 30C32 13 44 6 60 9C59 26 48 34 33 30Z', '#8fbb62'], ['M32 37C30 22 18 17 4 21C7 35 19 42 32 37Z', '#6a9c50'], ['M36 28c6-7 12-11 18-14M29 35c-6-5-12-8-18-10', '#46713b', 1.7], ['M14 60c6-7 30-7 36 0Z', '#94704f']],
  trash: [['M13 21h38l-4 35q-.500 4-5 4H22q-4.500 0-5-4Z', '#99a19c'], ['M24 29l1.500 23M32 29v23M40 29l-1.500 23', '#66706c', 2.6], [box(8, 13, 48, 9, 4), '#7d8782'], ['M24 12c0-8 16-8 16 0', '#66706c', 3.6]],
  pin: [['M32 60C18 43 11 34 11 24C11 12 20 4 32 4s21 8 21 20c0 10-7 19-21 36Z', '#d0734f'], [ell(32, 24, 8.5), '#f8ecd8'], ['M18 20c1-4 4-7 8-9', '#f2bfa4', 2.8]],
  /* little signs */
  heart: [[HEART, '#d0606a'], ['M17 24c0-4 3-6 6-6', '#f5c3c3', 3.2]],
  heartless: [[HEART, '#e4e0d8'], [HEART, '#a7a39b', 2]],
  sound: [...speaker, ['M40 24c4 4 4 12 0 16', '#5a7fa8', 3.6], ['M47 17c8 8 8 22 0 30', '#86a8d0', 3.6]],
  soundlow: [...speaker, ['M40 24c4 4 4 12 0 16', '#86a8d0', 3.6]],
  mute: [...speaker, ['M42 25l14 14M56 25L42 39', '#c05643', 4.2]],
  flame: [['M34 3c3 12 19 19 19 37c0 13-9 21-21 21S11 53 11 41c0-9 5-14 8-20c3 3 4 6 5 9c7-8 10-16 10-27Z', '#d9703f'], ['M33 28c2 8 10 11 10 20c0 7-5 11-11 11s-11-4-11-10c0-5 3-8 5-11c2 2 3 3 3 5c3-4 4-9 4-15Z', '#f2c65f']],
  tree: [['M28 60c2-8 2-16 1-24h7c-1 8-1 16 2 24Z', '#84634a'], [ell(19, 30, 13, 11), '#628a4f'], [ell(45, 30, 13, 11), '#7ba257'], [ell(32, 17, 16, 13), '#93b866'], [ell(32, 32, 14, 10), '#719a52'], ['M26 14c2-3 5-4 8-4M14 27c1-2 3-4 5-4', '#cfe0a0', 2.4]],
  star: [[STAR, '#e8bb55'], ['M32 14v30M32 33L47 27M32 33L17 27', '#f6dc95', 1.8]],
  globe: [[ell(32, 32, 27), '#85b2cd'], ['M14 16c7-5 17-6 20 0c2 6-8 5-9 11c-1 5-7 2-9 8c-1 4-6 2-10 1C4 28 8 20 14 16Z', '#82a957'], ['M36 30c7-5 17-3 21 2c1 11-6 20-15 24c-5-2-3-9-7-13c-3-4-3-10 1-13Z', '#6a9450'], ['M44 10c4 2 7 5 9 9c-4 2-9-1-9-9Z', '#a2c26d']],
  turtle: [[ell(53, 34, 8, 6.5), '#a2c26d'], [ell(17, 49, 5.5, 6.5), '#93b55f'], [ell(39, 49, 5.5, 6.5), '#93b55f'], ['M8 44L2 48l6 1Z', '#93b55f'], ['M6 45C6 27 15 16 28 16s22 11 22 29Z', '#7a9a52'], ['M20 24h16l5 10l-5 9H20l-5-9Z', '#b9a35c'], ['M20 24l-5-4M36 24l5-4M41 34h8M15 34H8', '#55703a', 1.8], [ell(55, 32, 1.4), '#26332f']],
  bolt: [['M37 3L11 36h17L24 61L53 25H35Z', '#e9ba4c'], ['M34 13L20 32', '#f9e6a8', 2.6]],
  daisy: [...petals(9, 32, 32, 18, 8.5, '#f6f0e4'), [ell(32, 32, 9.5), '#e0aa45'], ['M28 31l1 1M34 29l1 1M33 36l1 1', '#a9742a', 2.4]],
  blossom: [...petals(5, 32, 33, 15, 12, '#f0b7c5'), ...spin(5, a => [`M32 33L${at(32 + Math.sin(a) * 13)} ${at(33 - Math.cos(a) * 13)}`, '#d0788f', 1.8]), [ell(32, 33, 5), '#e8bb55']],
  sun: [...spin(10, a => [`M${at(32 + Math.sin(a) * 20)} ${at(32 - Math.cos(a) * 20)}L${at(32 + Math.sin(a) * 28)} ${at(32 - Math.cos(a) * 28)}`, '#e5a544', 4.4]), [ell(32, 32, 15), '#f1c75c'], ['M23 29c1-4 4-6 7-7', '#fbeab4', 2.8]],
  snow: [...spin(6, a => { const p = (d, o) => `${at(32 + Math.sin(a + o) * d)} ${at(32 - Math.cos(a + o) * d)}`; return [`M32 32L${p(27, 0)}M${p(16, 0)}L${p(23, .4)}M${p(16, 0)}L${p(23, -.4)}`, '#7fb0cf', 3.6]; }), [ell(32, 32, 5), '#b4d5e4']],
  moon: [['M42 6C24 5 10 17 10 33s13 27 29 26c7 0 13-4 16-9c-18 3-29-6-29-20c0-11 6-19 16-24Z', '#ecd07a'], [ell(19, 36, 2.6), '#cfa94c'], [ell(26, 48, 2), '#cfa94c'], ['M48 15l1.500 4l4 1.500l-4 1.500l-1.500 4l-1.500-4l-4-1.500l4-1.500Z', '#9fb4d6']],
  sparkle: [['M27 10C29 26 33 31 49 34C33 37 29 42 27 58C25 42 21 37 5 34C21 31 25 26 27 10Z', '#e8bb55'], ['M49 4c1 7 3 9 10 10c-7 1-9 3-10 10c-1-7-3-9-10-10c7-1 9-3 10-10Z', '#eaa9b4'], ['M51 43c.800 5 2 6 7 7c-5 1-6.200 2-7 7c-.800-5-2-6-7-7c5-1 6.200-2 7-7Z', '#8fb0d4']],
  scarf: [['M9 14c12 9 34 9 46 0l3 12c-14 11-38 11-52 0Z', '#cb6b50'], ['M36 30l12-3l4 29l-13 3Z', '#b8573f'], ['M16 19l-2 10M28 21v11M42 19l3 11M40 41l11-2.500M41 50l11-2.500', '#f3d3ad', 3], ['M40 59l-.500 4M45 58l.500 4M50 57l1 4', '#b8573f', 2.4]],
  shades: [['M4 24h24c2 14-3 22-12 22S2 38 4 24ZM36 24h24c2 14-3 22-12 22S34 38 36 24Z', '#4c5a66'], ['M3 24h58', '#34404a', 4.4], ['M10 31l6-3M42 31l6-3', '#b9d0dd', 3]],
  bow: [['M30 30C20 10 4 12 5 32s15 22 25 6ZM34 30c10-20 26-18 25 2s-15 22-25 6Z', '#eaa0b1'], ['M28 38l-9 19l10-5l5 6l1-19ZM36 38l9 18l-9-4', '#dd8a9e'], ['M12 27c4 1 9 4 13 6M52 27c-4 1-9 4-13 6', '#b8627a', 1.8], [ell(32, 34, 6, 7), '#d27d93']],
  party: [['M10 58L28 14l20 32Z', '#85aed6'], ['M21 32l17-2M15 46l27-9', '#f1cf72', 5], [ell(28, 12, 6.5), '#eea3b0'], ['M47 16l5-6M52 27l8-1M44 8l0-5', '#d0734f', 3], [ell(56, 14, 2.4), '#82a957'], [ell(57, 38, 2.4), '#a893cf'], [ell(40, 14, 2), '#e8bb55']],
  lock: [['M20 29V20c0-16 24-16 24 0v9', '#8d9692', 5.4], [box(12, 28, 40, 31, 6), '#cfa557'], [ell(32, 41, 4.4), '#6b5332'], ['M32 43v8', '#6b5332', 3.8], ['M18 34v10', '#f0d79c', 2.6]],
  wave: [['M15 37L9 24c-2-5 4-7 6-3l6 10L16 13c-1-5 5-7 7-2l6 17L28 9c0-5 6-5 7 0l2 19l4-14c1-5 7-4 6 1l-3 20l4-4c4-4 9 0 6 4L43 53c-9 11-25 7-28-16Z', '#eac08c'], ['M26 42c4-4 9-5 14-4', '#b9834f', 1.9], ['M4 34c0 5 1 9 4 13M56 10c2 3 3 7 3 11', '#86a8d0', 2.8]],
  camera: [['M21 15l4-7h14l4 7Z', '#7c8b88'], [box(5, 15, 54, 39, 7), '#8fa5a0'], [box(5, 24, 54, 8, 1), '#c98a5a'], [ell(32, 35, 14), '#eef0ea'], [ell(32, 35, 9.5), '#5d7f9c'], [ell(29, 32, 2.8), '#e1eef4'], [ell(51, 20, 2.4), '#f1cf72']],
  calendar: [[box(8, 11, 48, 48, 5), '#f5efe1'], ['M8 25v-9q0-5 5-5h38q5 0 5 5v9Z', '#cb6b50'], ['M20 5v12M44 5v12', '#6d7672', 4.4], [ell(19, 35, 3.2), '#b5cc8a'], [ell(32, 35, 3.2), '#b5cc8a'], [ell(45, 35, 3.2), '#b5cc8a'], [ell(19, 48, 3.2), '#b5cc8a'], ['M28 48l4 4l8-9', '#628a4f', 3.4]],
  gamepad: [['M19 19h26c12 0 18 16 15 30c-1 7-9 7-13 1l-3-5H20l-3 5c-4 6-12 6-13-1C1 35 7 19 19 19Z', '#93a8cc'], ['M20 27v12M14 33h12', '#f6f1e6', 4.6], [ell(43, 29, 3.2), '#d0606a'], [ell(50, 36, 3.2), '#e8bb55'], ['M32 19c0-7 7-5 7-12', '#66788f', 2.8]],
  think: face(...eyes, ['M26 51c4-2 8-2 11 0', '#26332f', 2.4], ['M19 32c3-2 6-2 9-1M36 29c3-2 6-2 9 0', '#3d5f52', 2.2], [ell(54, 12, 3), '#b4d5e4'], [ell(59, 5, 2), '#b4d5e4']),
  inspect: face(...eyes, [ell(40, 40, 9), '#c79a45', 2.8], ['M48 45c2 5 2 8 1 13', '#c79a45', 2], ['M27 51q5 3 9 0', '#26332f', 2.4], ['M19 32c3-2 6-2 9-1', '#3d5f52', 2.2]),
  smile: face(['M20 40q4-5 8 0M36 40q4-5 8 0', '#26332f', 2.8], ['M25 47q7 8 14 0', '#26332f', 2.6]),
  hat: [[ell(32, 44, 29, 10), '#e6c98d'], ['M15 42C14 22 20 13 32 13s18 9 17 29c-8 5-26 5-34 0Z', '#efd9a6'], ['M15 33c8 5 26 5 34 0v9c-8 5-26 5-34 0Z', '#d27d93'], [ell(46, 37, 5), '#f6ecd6'], [ell(46, 37, 2), '#dba345']],
  bird: [['M14 40L2 50l15-1Z', '#6f98bd'], ['M10 41C12 24 24 16 36 18c3-9 18-9 19 2c1 20-8 33-24 33C21 53 13 49 10 41Z', '#8db4d2'], ['M32 52c12-1 20-9 22-22c-8-2-18 6-22 22Z', '#f0c9a0'], ['M17 38c5-10 15-12 22-8c-1 9-11 15-22 8Z', '#5d87ae'], ['M55 18l8 3l-8 3Z', '#dba345'], [ell(47, 19, 1.8), '#26332f'], ['M28 53v7M36 52v8', '#8b6546', 2.2]],
  book: [['M32 16C24 9 14 8 4 11v39c10-3 20-2 28 5Z', '#f3ead6'], ['M32 16c8-7 18-8 28-5v39c-10-3-20-2-28 5Z', '#e7dabf'], ['M3 13v42c11-3 20-2 29 4c9-6 18-7 29-4V13', '#6a9450', 3.4], ['M11 21c5-1 10 0 14 2M11 30c5-1 10 0 14 2M11 39c5-1 10 0 14 2M53 39c-5-1-10 0-14 2', '#a59a82', 1.9], ['M46 19c-7 3-7 10-1 12c5-3 6-9 1-12Z', '#82a957']],
  drop: [[DROP, '#85b2d3'], [ell(22, 40, 4, 8), '#dcebf4'], ['M46 43c-1 5-4 8-8 10', '#5d87ae', 2.2]],
  search: [['M38 39L56 57', '#8b6546', 7.4], [ell(26, 26, 19), '#c5dde4'], [ell(26, 26, 19), '#c79a45', 4.4], ['M15 24c1-5 4-8 9-9', '#fff', 3]],
  baguette: [['M6 58C0 52 4 44 12 35L38 9c8-7 16-8 20-4s2 12-5 20L27 51C19 59 11 63 6 58Z', '#cf9550'], ['M14 40c4 0 7 3 8 8M24 30c4 0 8 4 9 9M34 20c4 0 8 4 9 9M43 11c4 1 8 4 9 8', '#f5dfb0', 3.6]],
  check: [['M9 34L25 50L55 15', '#719a52', 8]],
  close: [['M15 15L49 49M49 15L15 49', '#b06a58', 7.4]]
};
const shade = c => '#' + [1, 3, 5].map((k, i) => Math.round(parseInt(c.length < 7 ? c[(k + 1) / 2] + c[(k + 1) / 2] : c.slice(k, k + 2), 16) * .58 + [43, 42, 58][i] * .42).toString(16).padStart(2, '0')).join('');
/* wobbly edges, blooms where the water pooled, a little paper grain, and a soft bleed around the paint */
const wash = (i, a, b) => `<filter id="wiw${i}" x="-14%" y="-14%" width="128%" height="128%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="${a}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="4" seed="${b}" result="m"/>
 <feColorMatrix in="m" values="0 0 0 0 1 0 0 0 0 .99 0 0 0 0 .95 2.6 0 0 0 -1.14" result="l"/><feComposite in="l" in2="d" operator="in" result="light"/>
 <feColorMatrix in="d" values=".7 0 0 0 0 0 .69 0 0 0 0 0 .74 0 0 0 0 0 1 0" result="deep"/><feColorMatrix in="m" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.6 0 0 -1.12" result="k"/><feComposite in="deep" in2="k" operator="in" result="dark"/>
 <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4" result="g"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -.9 1.42" result="ga"/><feComposite in="d" in2="ga" operator="in" result="p"/>
 <feGaussianBlur in="d" stdDeviation="1.5" result="b"/><feComponentTransfer in="b" result="bleed"><feFuncA type="linear" slope=".4"/></feComponentTransfer>
 <feMerge><feMergeNode in="bleed"/><feMergeNode in="p"/><feMergeNode in="light"/><feMergeNode in="dark"/></feMerge></filter>`;
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${wash(0, 8, 21) + wash(1, 3, 5) + wash(2, 15, 33)}${
  Object.entries(ART).map(([k, strokes], n) => `<symbol id="wi-${k}" viewBox="0 0 64 64" overflow="visible"><g filter="url(#wiw${n % 3})" stroke-linecap="round" stroke-linejoin="round">${strokes.map(([d, c, w]) =>
    w ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>` : `<path d="${d}" fill="${c}" fill-opacity=".93" stroke="${shade(c)}" stroke-opacity=".5" stroke-width="1.3"/>`).join('')}</g></symbol>`).join('')}</svg>`);
const ic = (k, label = '') => `<svg class="wi" viewBox="0 0 64 64" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><use href="#wi-${k}"/></svg>`;

const COL = { recycle: '--recycle', compost: '--compost', trash: '--trash', dropoff: '--dropoff' };
const LBL = { recycle: 'Recycling cart', compost: 'Compost cart', trash: 'Trash', dropoff: 'Special drop-off' };
const KID = { recycle: 'the Recycling bin', compost: 'the Compost bin', trash: 'the Trash', dropoff: 'a special drop-off' };
const place = () => localStorage.getItem('reloop-place') || '';
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ================= theme ================= */
const root = document.documentElement;
const initial = store.get('reloop-theme', null) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');
root.dataset.theme = initial;
function setTheme(t, from) {
  if (t === root.dataset.theme) return;
  const apply = () => { root.dataset.theme = t; store.set('reloop-theme', t); $$('.theme').forEach(b => b.setAttribute('aria-label', t === 'night' ? 'Switch to day mode' : 'Switch to night mode')); };
  if (!document.startViewTransition || reduced) return apply();
  const r = (from || $('.theme')).getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
    { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' }));
}
$$('.theme').forEach(b => { b.onclick = () => setTheme(root.dataset.theme === 'night' ? 'day' : 'night', b); b.setAttribute('aria-label', initial === 'night' ? 'Switch to day mode' : 'Switch to night mode'); });
const top = $('.top');
addEventListener('scroll', () => top && top.classList.toggle('scrolled', scrollY > 10), { passive: true });

/* ================= sound, confetti, speech ================= */
let actx = null, soundOn = store.get('reloop-sound', true);
function tone(notes, type = 'triangle', len = .12) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * len;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .015);
      g.gain.exponentialRampToValueAtTime(.0001, t + len * 1.6); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + len * 1.8);
    });
  } catch {}
}
const sfx = { ok: () => tone([660, 880]), bad: () => tone([260, 200], 'sine', .14), win: () => tone([523, 659, 784, 1047], 'triangle', .13), pop: () => tone([990], 'sine', .07) };
function confetti(n = 130) {
  if (reduced) return;
  let c = $('#confetti'); if (!c) { c = document.createElement('canvas'); c.id = 'confetti'; document.body.append(c); }
  const x = c.getContext('2d'); c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio; x.scale(devicePixelRatio, devicePixelRatio);
  const cs = getComputedStyle(root), cols = ['--recycle', '--compost', '--dropoff', '--f4', '--f3'].map(v => cs.getPropertyValue(v).trim());
  const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .55, vx: (Math.random() - .5) * 13, vy: -Math.random() * 15 - 5, r: 4 + Math.random() * 6, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6 }));
  let f = 0; (function step() {
    x.clearRect(0, 0, innerWidth, innerHeight); f++;
    ps.forEach(p => { p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += .1; x.globalAlpha = Math.max(0, 1 - f / 140) * .85; x.fillStyle = p.c;
      x.beginPath(); x.ellipse(p.x, p.y, p.r, p.r * .6, p.a, 0, 7); x.fill(); });
    if (f < 140) requestAnimationFrame(step); else x.clearRect(0, 0, innerWidth, innerHeight);
  })();
}
function speak(t) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/[^\p{L}\p{N}\s.,!?'’-]/gu, '')); u.rate = .98; u.pitch = 1.25; speechSynthesis.speak(u);
}

/* ================= answer cards (shared by hero, Sort tab, audit) ================= */
const scopeNote = d => ({ default: 'Not sure, so this is the safe default.', global: 'General guidance. Local rules may differ.',
  researched: 'AI-researched from ' + d.source + '. Confirm with your local authority.',
  local: (d.verified ? 'Verified: ' : 'Unverified: ') + d.source + (d.checked ? ', checked ' + d.checked : '') }[d.scope] || '');
const card = d => { const u = d.url || d.source_url;
  return `<div class="res" style="--c:var(${COL[d.action] || '--trash'})"><b><span class="dot"></span>${d.item}: ${LBL[d.action]}</b><div>${d.tip}</div><small>${scopeNote(d)}${u ? ` · <a href="${u}" target="_blank" rel="noopener">source</a>` : ''}${d.ai ? ` · photo match ${Math.round(d.ai * 100)}%, on-device AI, can't see grease or contamination` : ''}</small></div>`; };
function show(out, d, pre = '') {
  out.innerHTML = pre + card(d) + (d.ask ? `<div class="row" role="group" aria-label="${d.ask.q}"><span>${d.ask.q}</span><button class="go" data-a="y">Yes</button><button class="ghost" data-a="n">No</button></div>` : '');
  out.querySelectorAll('[data-a]').forEach(b => b.onclick = () => show(out, b.dataset.a === 'n' ? { ...d, action: d.ask.no[0], tip: d.ask.no[1], ask: null, ai: 0 } : { ...d, ask: null }, pre));
}
const classify = (t, f, st) => (bump('checks'), P.classify) ? P.classify(place(), t, f, st) : Promise.resolve({ item: 'Unclear item', action: 'trash', tip: 'Not sure. When in doubt, keep it out of recycling.', scope: 'default' });

/* city fields stay in sync everywhere */
function syncCity(v) { localStorage.setItem('reloop-place', v); $$('.city').forEach(o => { if (o.value !== v) o.value = v; }); }
$$('.city').forEach(s => { s.value = place(); s.addEventListener('change', () => syncCity(s.value)); });

/* tabs */
function openTab(id) {
  $$('.tabs [role=tab]').forEach(x => x.setAttribute('aria-selected', x.dataset.t === id));
  $$('.panel').forEach(s => s.classList.toggle('on', s.id === id));
}
$$('.tabs [role=tab]').forEach(b => b.onclick = () => openTab(b.dataset.t));
$$('a[data-tab]').forEach(a => a.addEventListener('click', () => openTab(a.dataset.tab)));

/* hero quick ask */
const heroForm = $('#hero-ask');
if (heroForm) {
  heroForm.onsubmit = async e => { e.preventDefault(); const out = $('#hero-out'), t = $('#hero-text').value.trim();
    if (!t) { $('#hero-text').focus(); return; } out.innerHTML = '<div class="stat">Checking…</div>'; show(out, await classify(t)); };
  $$('#hero-ask .chip').forEach(c => c.onclick = () => { $('#hero-text').value = c.dataset.q; heroForm.requestSubmit(); });
}

/* Sort an item */
const sGo = $('#s-go');
if (sGo) sGo.onclick = async () => { const f = $('#s-file').files[0], out = $('#s-out'), st = m => out.innerHTML = `<div class="stat">${m}</div>`;
  st(f ? 'Working…' : 'Checking…'); const d = await classify($('#s-text').value, f, st);
  show(out, d, f ? `<img class="thumb" alt="Your photo" src="${URL.createObjectURL(f)}">` : ''); };
$('#s-text')?.addEventListener('keydown', e => { if (e.key === 'Enter') sGo.click(); });

/* Audit a bin */
const aGo = $('#a-go');
if (aGo) aGo.onclick = async () => {
  const city = place(), files = [...($('#a-files')?.files || [])], items = $('#a-text').value.split(',').filter(x => x.trim()), out = $('#a-out');
  if (!files.length && !items.length) { out.innerHTML = '<div class="stat">Add photos or list some items first.</div>'; return; }
  const rs = [], total = files.length + items.length;
  for (const [i, f] of files.entries()) rs.push(await classify('', f, m => out.innerHTML = `<div class="stat">Item ${i + 1} of ${total}: ${m}</div>`));
  for (const [i, t] of items.entries()) { out.innerHTML = `<div class="stat">Item ${files.length + i + 1} of ${total}…</div>`; rs.push(await classify(t.trim())); }
  const bad = rs.filter(r => r.action !== 'recycle').length, pct = Math.round(100 * bad / rs.length),
    topm = Object.entries(rs.filter(r => r.action !== 'recycle' && r.scope !== 'default').reduce((m, r) => (m[r.item] = (m[r.item] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]).slice(0, 3);
  out.innerHTML = `<div class="big">${pct}%</div>contaminated: ${bad} of ${rs.length} items do not belong in recycling<div class="bar"><i style="width:0"></i></div>
   <p>Top mistakes: ${topm.map(([k, n]) => `${k} (${n})`).join(', ') || 'none'}</p>
   <table><tr><th>Item</th><th>Belongs in</th></tr>${rs.map(r => `<tr><td>${r.item}</td><td>${LBL[r.action]}${r.scope === 'default' ? ' (unsure)' : ''}</td></tr>`).join('')}</table>
   <div class="row"><button class="go" id="a-csv">Download CSV</button></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => { const i = $('#a-out .bar i'); if (i) i.style.width = pct + '%'; }));
  $('#a-csv').onclick = () => { const q = s => { s = String(s); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; },
    csv = ['date,place,item,belongs_in,answer_source', ...rs.map(r => [new Date().toISOString().slice(0, 10), city, r.item, LBL[r.action], r.scope].map(q).join(','))].join('\n'), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'reloop-audit.csv'; a.click(); };
};

/* Route surplus food (sample data) */
const BANKS = [{ n: 'Eastside Community Pantry', mi: 1.4, takes: ['produce', 'bakery', 'prepared'] }, { n: 'Valley Food Share', mi: 3.1, takes: ['produce', 'dairy', 'bakery'] }, { n: 'Hope Kitchen', mi: 5.2, takes: ['prepared', 'dairy'] }];
const fGo = $('#f-go');
if (fGo) fGo.onclick = () => { const cat = $('#f-cat').value, lbs = +$('#f-lbs').value || 0, m = BANKS.filter(b => b.takes.includes(cat)).sort((a, b) => a.mi - b.mi)[0];
  if (!m) { $('#f-out').innerHTML = 'No food bank accepts this category.'; return; }
  const log = [...store.get('reloop-food', []), { lbs, cat, bank: m.n }]; store.set('reloop-food', log); const tot = log.reduce((s, x) => s + x.lbs, 0);
  $('#f-out').innerHTML = `<div class="res" style="--c:var(--compost)"><b><span class="dot"></span>${m.n}</b><div>${m.mi} miles away. Accepts ${cat}. Send ${lbs} lb.</div><small>Total diverted so far: ${tot} lb (sample food bank data)</small></div>`; };

/* ================= game item data (general guidance, kid wording) ================= */
const ITEMS = [
  ['bottle', 'Plastic bottle', 'recycle', 'Empty it first, then into recycling.'],
  ['jar', 'Glass jar', 'recycle', 'Give it a quick rinse, then recycle it.'],
  ['wine', 'Glass bottle', 'recycle', 'Empty glass bottles can be recycled.'],
  ['can', 'Metal can', 'recycle', 'Empty cans can be recycled again and again.'],
  ['box', 'Cardboard box', 'recycle', 'Flatten it and keep it dry.'],
  ['news', 'Newspaper', 'recycle', 'Clean, dry paper goes in recycling.'],
  ['banana', 'Banana peel', 'compost', 'Food scraps feed the compost, if your town collects it.'],
  ['apple', 'Apple core', 'compost', 'Fruit leftovers turn into soil in compost.'],
  ['egg', 'Eggshells', 'compost', 'Eggshells are great for compost.'],
  ['carrot', 'Carrot peels', 'compost', 'Veggie scraps go in compost.'],
  ['bread', 'Bread crust', 'compost', 'Old bread can be composted.'],
  ['leaves', 'Dry leaves', 'compost', 'Leaves and yard bits make good compost.'],
  ['cup', 'Coffee cup', 'trash', 'Most paper cups have a plastic lining, so they go in trash.'],
  ['pizza', 'Greasy pizza box', 'trash', 'Grease ruins recycling. Clean parts of the box may be recyclable.'],
  ['takeout', 'Foam takeout box', 'trash', 'Foam is rarely accepted in recycling.'],
  ['candy', 'Candy wrapper', 'trash', 'Wrappers are usually not recyclable.'],
  ['battery', 'Battery', 'dropoff', 'Never put batteries in home bins. They can start fires! Take them to a drop-off.'],
  ['phone', 'Old phone', 'dropoff', 'Electronics go to an e-waste drop-off.'],
  ['bag', 'Plastic bag', 'dropoff', 'Bags tangle recycling machines. Many stores take them back.'],
  ['plug', 'Old charger', 'dropoff', 'Cables and chargers go to e-waste drop-off.'],
  ['mail', 'Junk mail', 'recycle', 'Paper mail and envelopes can be recycled.'],
  ['cereal', 'Cereal box', 'recycle', 'Take out the plastic bag inside, then flatten the box.'],
  ['paper', 'Office paper', 'recycle', 'Clean, dry paper goes in recycling.'],
  ['orange', 'Orange peel', 'compost', 'Fruit peels are perfect compost food.'],
  ['grounds', 'Coffee grounds', 'compost', 'Used grounds are great for compost.'],
  ['grass', 'Grass clippings', 'compost', 'Yard trimmings go in compost if your area collects them.'],
  ['straw', 'Plastic straw', 'trash', 'Straws are too small for recycling machines.'],
  ['toothbrush', 'Old toothbrush', 'trash', 'Toothbrushes mix plastics, so they go in trash.'],
  ['chips', 'Chip bag', 'trash', 'Shiny snack bags are not recyclable.'],
  ['bulb', 'Light bulb', 'dropoff', 'Some bulbs have chemicals inside. Take them to a drop-off.'],
  ['paint', 'Leftover paint', 'dropoff', 'Paint is hazardous waste. Use a drop-off.'],
  ['pill', 'Old medicine', 'dropoff', 'Take medicines to a pharmacy take-back or drop-off.']
];
const ITEM_BY_ICON = Object.fromEntries(ITEMS.slice(0, 20).map(i => [i[0], i]));

/* ================= watercolor island ================= */
/* A hand-painted forest island in the style of the reference: flat mossy slab, fallen logs, ferns,
   spruces and round broadleaf trees, misty mountains behind, a few birds. Every shape is painted in
   layered glazes (shadow, mid, light) through a watercolor filter with edge darkening and granulation. */
const Island = (() => {
  const stage = $('#stage'); if (!stage) return { addTrees() {}, toast() {} };
  const W = 1200, H = 600;
  const mk = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.append(e); return e; };
  const svg = cls => mk('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMax meet', class: 'layer ' + cls, 'aria-hidden': 'true' });
  const f = n => n.toFixed(1);
  const defs = `<defs>
   <filter id="wc" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="3" seed="3" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feMorphology in="d" operator="erode" radius="2.2" result="er"/>
    <feComposite in="d" in2="er" operator="out" result="edge"/>
    <feGaussianBlur in="edge" stdDeviation=".9" result="eb"/>
    <feComposite in="eb" in2="d" operator="in" result="edgeIn"/>
    <feColorMatrix in="edgeIn" type="matrix" values=".72 0 0 0 0 0 .72 0 0 0 0 0 .72 0 0 0 0 0 .32 0" result="edgeD"/>
    <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="8" result="g"/>
    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -.26 1.06" result="ga"/>
    <feComposite in="d" in2="ga" operator="in" result="tex"/>
    <feMerge><feMergeNode in="tex"/><feMergeNode in="edgeD"/></feMerge></filter>
   <filter id="wcs" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="2" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G"/></filter>
   <filter id="wet" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="6" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.6"/></filter>
   <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
   <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mount)"/><stop offset=".75" style="stop-color:var(--mount);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--mount);stop-opacity:0"/></linearGradient>
   <linearGradient id="mf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mist);stop-opacity:0"/><stop offset=".55" style="stop-color:var(--mist);stop-opacity:.95"/><stop offset="1" style="stop-color:var(--mist);stop-opacity:0"/></linearGradient>
   <linearGradient id="fadeG" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="0" y2="545"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
   <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#fadeG)"/></mask>
  </defs>`;
  const R = rng(11);
  const TOP = 432; // ground line

  /* ---------- sky: moon and stars at night, birds by day ---------- */
  const sky = svg('sky'); sky.innerHTML = defs;
  let s = `<g class="moon"><circle cx="1050" cy="95" r="80" fill="#f1ead0" opacity=".1" filter="url(#soft)"/><circle cx="1050" cy="95" r="28" fill="#efe8cc" filter="url(#wc)"/>
    <circle cx="1041" cy="88" r="6" fill="#d8cfab" opacity=".55" filter="url(#wcs)"/><circle cx="1060" cy="106" r="4" fill="#d8cfab" opacity=".5"/></g><g class="stars">`;
  for (let i = 0; i < 80; i++) s += `<circle cx="${(R() * W) | 0}" cy="${(R() * 330) | 0}" r="${f(R() * 1.4 + .4)}" fill="#fbf6e2" class="${R() > .6 ? 'twinkle' : ''}" style="animation-delay:${f(R() * 3)}s"/>`;
  s += `</g><g class="birds">`;
  const bird = (x, y, k, d = 0) => `<path class="bird" style="animation-delay:${d}s" d="M${x} ${y} q${4 * k} ${-3.2 * k} ${8 * k} ${.6 * k} q${4 * k} ${-3.8 * k} ${8 * k} ${-.6 * k}" fill="none" stroke="var(--bird)" stroke-width="${f(1.1 + k * .5)}" stroke-linecap="round"/>`;
  [[150, 250, 1.7], [190, 275, 1.3], [205, 300, 1.1], [290, 330, 1], [930, 205, 1.2], [985, 225, 1.5], [1010, 198, 1], [1062, 300, 1.2], [1130, 262, 1], [975, 140, 1], [1110, 170, .9]].forEach(([x, y, k], i) => s += bird(x, y, k, i * .11));
  s += `<g class="flock">${[0, 1, 2].map(i => bird(i * 26, 180 + (i % 2) * 10, 1.4, i * .2)).join('')}</g></g>`;
  sky.insertAdjacentHTML('beforeend', s);

  /* ---------- misty mountains with ghost pines ---------- */
  const mts = svg('mnts');
  let m = '<g filter="url(#wet)">';
  const peak = (x, ty, w, o) => `<path d="M${x - w} ${TOP} C${x - w * .55} ${ty + 60} ${x - w * .18} ${ty + 8} ${x} ${ty} C${x + w * .2} ${ty + 10} ${x + w * .5} ${ty + 70} ${x + w} ${TOP}Z" fill="url(#mg)" opacity="${o}"/>`;
  m += peak(520, 318, 90, .55) + peak(600, 300, 110, .5) + peak(690, 312, 95, .55) + peak(470, 350, 70, .45) + peak(745, 345, 75, .45) + peak(640, 340, 70, .6);
  m += '</g><g filter="url(#wcs)">';
  for (let row = 0; row < 3; row++) for (let x = 420 + row * 8; x < 800; x += 9 + R() * 9) {
    const h = 16 + R() * 22 + row * 6, y = 396 + row * 12 + R() * 6, w = h * .2;
    m += `<path d="M${f(x)} ${f(y - h)} L${f(x + w)} ${f(y)} L${f(x - w)} ${f(y)}Z" class="mt" opacity="${f(.18 + row * .12 + R() * .1)}"/>`; }
  m += `</g><rect x="330" y="360" width="560" height="100" fill="url(#mf)"/>`;
  mts.innerHTML = m;

  /* ---------- island ---------- */
  const isl = svg('isl');
  const ground = mk('g', { mask: 'url(#fade)' }, isl), back = mk('g', {}, isl), trees = mk('g', {}, isl), front = mk('g', {}, isl);
  const layer = (parent, opacity = 1, filter = 'wc') => mk('g', { filter: `url(#${filter})`, opacity }, parent);

  // slab: thin, rocky underside, fading out below like a vignette
  const slab = layer(ground);
  let top = `M120 ${TOP + 6}`, under = '';
  for (let x = 150; x <= 1080; x += 30) top += ` L${x} ${f(TOP - 2 + R() * 6)}`;
  for (let x = 1080; x >= 120; x -= 22) { const c = 1 - Math.abs(x - 600) / 480; under += ` L${x} ${f(TOP + 22 + c * 52 + R() * 16)}`; }
  mk('path', { class: 'e1', d: top + under + 'Z' }, slab);
  const slab2 = layer(ground, .8);
  for (let i = 0; i < 26; i++) { const x = 150 + R() * 900, c = 1 - Math.abs(x - 600) / 480, y = TOP + 12 + R() * (12 + c * 36);
    mk('ellipse', { class: ['e2', 'e3', 'e2'][i % 3], cx: f(x), cy: f(y), rx: f(14 + R() * 30), ry: f(4 + R() * 7), opacity: f(.4 + R() * .4) }, slab2); }
  const roots = layer(ground, .7, 'wcs');
  for (let i = 0; i < 22; i++) { const x = 170 + R() * 860, c = 1 - Math.abs(x - 600) / 480, y = TOP + 26 + c * 44, l = 14 + R() * 36;
    mk('path', { d: `M${f(x)} ${f(y)} q${f((R() - .5) * 10)} ${f(l * .5)} ${f((R() - .5) * 14)} ${f(l)}`, fill: 'none', stroke: 'var(--trunk)', 'stroke-width': f(1 + R() * 1.6), 'stroke-linecap': 'round' }, roots); }
  // moss carpet on top
  const moss = layer(ground);
  let mp = `M114 ${TOP + 8}`;
  for (let x = 130; x <= 1086; x += 14) mp += ` L${x} ${f(TOP - 8 - R() * 9)}`;
  for (let x = 1086; x >= 114; x -= 18) mp += ` L${x} ${f(TOP + 8 + R() * 10)}`;
  mk('path', { class: 'ms', d: mp + 'Z' }, moss);
  const mossL = layer(ground, .75);
  for (let i = 0; i < 40; i++) mk('ellipse', { class: R() > .5 ? 'f4' : 'f3', cx: f(130 + R() * 940), cy: f(TOP - 6 + R() * 8), rx: f(10 + R() * 24), ry: f(3 + R() * 4), opacity: f(.5 + R() * .4) }, mossL);

  /* --- painting helpers --- */
  const treeG = (x, y, h, parent = trees) => mk('g', { class: 'tree', 'data-h': h }, parent);
  function trunk(g, x, y, h, lean = 0, w = 4) {
    const L = layer(g, 1, 'wcs'), tx = x + lean;
    mk('path', { class: 'tk', d: `M${f(x - w)} ${y} C${f(x - w * .8)} ${f(y - h * .35)} ${f(tx - w * .5)} ${f(y - h * .6)} ${f(tx - .8)} ${f(y - h)} L${f(tx + .8)} ${f(y - h)} C${f(tx + w * .5)} ${f(y - h * .6)} ${f(x + w * .8)} ${f(y - h * .35)} ${f(x + w)} ${y}Z` }, L);
    mk('path', { class: 'bk', d: `M${f(x + w * .2)} ${y - 2} C${f(x + w * .3)} ${f(y - h * .3)} ${f(tx + w * .2)} ${f(y - h * .55)} ${f(tx + .3)} ${f(y - h * .85)}`, fill: 'none', stroke: 'var(--bark2)', 'stroke-width': f(w * .5), opacity: .6 }, L);
    return L;
  }
  function branch(L, x, y, dx, dy, w) { mk('path', { d: `M${f(x)} ${f(y)} q${f(dx * .45)} ${f(dy * .2)} ${f(dx)} ${f(dy)}`, fill: 'none', stroke: 'var(--trunk)', 'stroke-width': f(w), 'stroke-linecap': 'round' }, L); }
  /* foliage dome: clumps sorted into shadow / mid / light glazes, lit from the upper left */
  function crown(g, cx, cy, rx, ry, n, r, seed, pointy = 0, bias = 0) {
    const rr = rng(seed), lay = [layer(g, .96), layer(g, .9), layer(g, .84), layer(g, .72)], cls = ['f1', 'f2', 'f3', 'f4'];
    n = Math.round(n * 1.5); r *= .78;
    for (let i = 0; i < n; i++) {
      let a = rr() * Math.PI * 2, d = Math.sqrt(rr()), px = cx + Math.cos(a) * rx * d, py = cy + Math.sin(a) * ry * d;
      if (pointy) py -= (1 - Math.abs(px - cx) / rx) * pointy * (py < cy ? 1 : 0);
      const light = ((cx - px) / rx * .6 + (cy - py) / ry * .9 + rr() * .8 - .15 - bias), k = light < -.2 ? 0 : light < .5 ? 1 : light < 1.05 ? 2 : 3;
      const cr = r * (.55 + rr() * .6);
      // lumpy clump: a few overlapping ellipses
      for (let j = 0; j < 3; j++) mk('ellipse', { class: cls[k], opacity: f(.6 + rr() * .38), cx: f(px + (rr() - .5) * cr), cy: f(py + (rr() - .5) * cr * .6), rx: f(cr * (.6 + rr() * .5)), ry: f(cr * (.45 + rr() * .4)), transform: `rotate(${f((rr() - .5) * 50)} ${f(px)} ${f(py)})` }, lay[k]);
      if (k === 3 && rr() > .7) mk('ellipse', { class: 'f5', cx: f(px - cr * .2), cy: f(py - cr * .25), rx: f(cr * .35), ry: f(cr * .22), opacity: .7 }, lay[3]);
    }
    // unifying glazes: a cool shadow wash low-right, a warm light wash high-left
    const gl = layer(g, 1, 'wet');
    mk('ellipse', { class: 'f1', cx: f(cx + rx * .25), cy: f(cy + ry * .35), rx: f(rx * .55), ry: f(ry * .4), opacity: .16 }, gl);
    mk('ellipse', { class: 'f4', cx: f(cx - rx * .3), cy: f(cy - ry * .4), rx: f(rx * .4), ry: f(ry * .28), opacity: .12 }, gl);
  }
  function broadleaf(x, y, h, seed, parent) {
    const g = treeG(x, y, h, parent), rr = rng(seed), lean = (rr() - .5) * h * .08, L = trunk(g, x, y, h * .62, lean, Math.max(2.5, h * .022));
    branch(L, x + lean * .6, y - h * .45, -h * .16, -h * .14, h * .012); branch(L, x + lean * .7, y - h * .5, h * .17, -h * .12, h * .011); branch(L, x + lean * .4, y - h * .35, h * .1, -h * .2, h * .01);
    crown(g, x + lean, y - h * .72, h * .3, h * .24, Math.round(16 + h / 12), h * .085, seed + 1);
    return g;
  }
  function cypress(x, y, h, seed, parent) {
    const g = treeG(x, y, h, parent); trunk(g, x, y, h * .3, 0, Math.max(2.5, h * .018));
    crown(g, x, y - h * .54, h * .19, h * .44, Math.round(24 + h / 9), h * .06, seed, h * .12, .35);
    return g;
  }
  function spruce(x, y, h, seed, parent) {
    const g = treeG(x, y, h, parent), rr = rng(seed);
    trunk(g, x, y, h * .95, 0, Math.max(1.8, h * .012));
    const dark = layer(g, .95), mid = layer(g, .8), lite = layer(g, .45);
    const tiers = Math.round(h / 15);
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1), yy = y - h + h * .05 + t * h * .8, w = h * (.035 + t * .2) * (.85 + rr() * .3), th = h / tiers * 1.9, droop = th * .35;
      const side = dir => { let p = `M${f(x)} ${f(yy - th * .55)} C${f(x + dir * w * .3)} ${f(yy - th * .3)} ${f(x + dir * w * .75)} ${f(yy)} ${f(x + dir * w)} ${f(yy + droop)}`;
        for (let k = 1; k <= 5; k++) { const px = x + dir * w * (1 - k / 5.4), py = yy + droop - k * droop / 6 + th * .12; p += ` L${f(px + dir * w * .07)} ${f(py + th * .18)} L${f(px)} ${f(py)}`; }
        return p + ` L${f(x)} ${f(yy + th * .1)}Z`; };
      mk('path', { class: 'pn', d: side(-1) + side(1) }, dark);
      mk('path', { class: 'pn2', d: side(-1), transform: `translate(${f(w * .05)} ${f(-th * .1)}) scale(1 .85)`, 'transform-origin': `${f(x)} ${f(yy)}` }, mid);
      if (rr() > .7) mk('path', { class: 'f3', d: `M${f(x - w * .7)} ${f(yy + droop * .5)} q${f(w * .3)} ${f(-th * .25)} ${f(w * .6)} ${f(-th * .32)}`, fill: 'none', stroke: 'var(--f3)', 'stroke-width': f(Math.max(1.5, th * .14)), 'stroke-linecap': 'round' }, lite);
    }
    return g;
  }
  function bare(x, y, h, seed, parent) {
    const g = treeG(x, y, h, parent), rr = rng(seed), L = trunk(g, x, y, h * .55, -3, 3), tips = layer(g, .85);
    for (let i = 0; i < 9; i++) { const a = -Math.PI * (.12 + .76 * i / 8), l = h * (.3 + rr() * .2), bx = x - 2, by = y - h * .52, ex = bx + Math.cos(a) * l, ey = by + Math.sin(a) * l * .55;
      branch(L, bx, by, ex - bx, ey - by, 1.6); branch(L, ex, ey, (rr() - .5) * 16, -8 - rr() * 8, .9);
      mk('ellipse', { class: rr() > .5 ? 'f1' : 'f2', cx: f(ex), cy: f(ey - 4), rx: f(5 + rr() * 6), ry: f(3 + rr() * 3) }, tips); }
    return g;
  }
  function fern(parent, x, y, s, seed) {
    const rr = rng(seed), L = layer(parent, .9, 'wcs');
    for (let i = 0; i < 7; i++) { const a = -Math.PI * (.08 + .84 * i / 6), l = (26 + rr() * 16) * s, ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l * .8, col = rr() > .5 ? 'var(--f3)' : 'var(--f2)';
      mk('path', { d: `M${x} ${y} Q${f(x + Math.cos(a) * l * .5)} ${f(y + Math.sin(a) * l * .9 - 6 * s)} ${f(ex)} ${f(ey)}`, fill: 'none', stroke: col, 'stroke-width': 1.4 }, L);
      for (let k = 1; k < 7; k++) { const t = k / 7, px = x + (ex - x) * t, py = y + (ey - y) * t - Math.sin(t * Math.PI) * 5 * s, ll = (1 - t) * 7 * s + 2;
        mk('path', { d: `M${f(px)} ${f(py)} l${f(-ll * .6)} ${f(-ll)} M${f(px)} ${f(py)} l${f(ll * .6)} ${f(-ll)}`, stroke: col, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, L); } }
  }
  function shrub(parent, x, y, w, seed) { crown(mk('g', {}, parent), x, y - w * .25, w * .5, w * .28, 6, w * .2, seed); }
  function grass(parent, x, y, n, seed) { const rr = rng(seed), L = layer(parent, .85, 'wcs');
    for (let i = 0; i < n; i++) mk('path', { d: `M${f(x + i * 3 - n * 1.5)} ${y} q${f((rr() - .5) * 8)} -6 ${f((rr() - .5) * 14)} ${f(-8 - rr() * 12)}`, fill: 'none', stroke: rr() > .5 ? 'var(--f3)' : 'var(--f4)', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, L); }
  function log(parent, x1, x2, y, r, seed) {
    const rr = rng(seed), L = layer(parent), len = x2 - x1;
    mk('ellipse', { cx: (x1 + x2) / 2, cy: y + r + 2, rx: len * .52, ry: 4, fill: '#000', opacity: .12, filter: 'url(#soft)' }, parent);
    mk('path', { class: 'bk', d: `M${x1} ${y - r} C${x1 + len * .3} ${y - r - 3} ${x1 + len * .7} ${y - r + 2} ${x2} ${y - r * .8} Q${x2 + r * .5} ${y} ${x2} ${y + r * .8} C${x1 + len * .7} ${y + r} ${x1 + len * .3} ${y + r + 2} ${x1} ${y + r}Z` }, L);
    const tex = layer(parent, .6, 'wcs');
    for (let i = 0; i < len / 26; i++) { const sx = x1 + 12 + rr() * (len - 24); mk('path', { d: `M${f(sx)} ${f(y - r * .6)} q${f(len * .04)} ${f(r * .3)} ${f(len * .08)} ${f(r * .1)}`, fill: 'none', stroke: 'var(--trunk)', 'stroke-width': 1.3 }, tex); }
    mk('path', { d: `M${x1} ${y + r * .3} C${x1 + len * .4} ${y + r * .5} ${x1 + len * .7} ${y + r * .45} ${x2} ${y + r * .2}`, fill: 'none', stroke: 'var(--trunk)', 'stroke-width': r * .5, opacity: .55 }, tex);
    const end = layer(parent); mk('ellipse', { class: 'e3', cx: x1, cy: y, rx: r * .45, ry: r }, end); mk('ellipse', { class: 'e2', cx: x1, cy: y, rx: r * .22, ry: r * .5, opacity: .7 }, end);
    const mo = layer(parent, .9);
    for (let i = 0; i < len / 9; i++) { const mx = x1 + rr() * len; mk('ellipse', { class: ['ms', 'f3', 'f4', 'f2'][i % 4], opacity: f(.6 + rr() * .4), cx: f(mx), cy: f(y - r + 1 + rr() * 5), rx: f(8 + rr() * 18), ry: f(3 + rr() * 6) }, mo); }
  }

  // back row (smaller, paler, partly in the mist)
  spruce(330, TOP - 4, 205, 3, back); spruce(560, TOP - 6, 120, 4, back); spruce(700, TOP - 6, 165, 5, back); spruce(1052, TOP - 2, 170, 6, back); spruce(160, TOP, 120, 7, back);
  [[470, 92], [640, 70], [800, 90]].forEach(([x, w], i) => shrub(back, x, TOP - 4, w, 50 + i));
  back.setAttribute('opacity', .92);
  // main trees
  bare(205, TOP, 150, 8); spruce(240, TOP + 2, 165, 9); spruce(285, TOP + 2, 255, 10); broadleaf(385, TOP + 2, 255, 11); broadleaf(470, TOP, 125, 12);
  broadleaf(760, TOP, 190, 13); spruce(860, TOP + 2, 260, 14); broadleaf(920, TOP + 2, 225, 15); cypress(990, TOP + 2, 335, 16); spruce(1030, TOP + 4, 150, 17);
  // undergrowth and logs in front
  [[180, 80], [330, 95], [560, 70], [700, 80], [835, 90], [1065, 70], [440, 60]].forEach(([x, w], i) => shrub(front, x, TOP + 6, w, 70 + i));
  log(front, 150, 455, TOP + 16, 17, 21); log(front, 625, 945, TOP + 20, 15, 22);
  [[140, 1.1], [255, 1], [505, .9], [585, 1.2], [690, .9], [790, 1.1], [985, 1.3], [1075, 1]].forEach(([x, s], i) => fern(front, x, TOP + 14, s, 90 + i));
  for (let x = 130; x < 1080; x += 36 + R() * 30) grass(front, x, TOP + 10 + R() * 8, 5 + (R() * 4 | 0), x | 0);
  const ffs = mk('g', {}, isl);
  for (let i = 0; i < 16; i++) mk('circle', { class: 'ff', cx: f(160 + R() * 900), cy: f(250 + R() * 160), r: f(1.8 + R() * 1.4), style: `animation-delay:${f(R() * 4)}s;animation-duration:${f(3 + R() * 3)}s` }, ffs);

  /* saplings earned in the game */
  const SLOTS = [[600, 'b'], [520, 's'], [660, 's'], [430, 'b'], [810, 's'], [545, 'b'], [700, 'b'], [360, 's'], [955, 's'], [740, 's'], [200, 'b'], [1080, 's']];
  const planted = mk('g', {}, isl);
  let grown = 0;
  function addTrees(total, animate) {
    total = Math.min(SLOTS.length, total);
    for (; grown < total; grown++) { const [x, t] = SLOTS[grown], h = 70 + (grown * 17) % 45;
      const g = (t === 'b' ? broadleaf : spruce)(x, TOP + 4, h, 200 + grown, planted); if (animate) g.classList.add('new'); }
  }
  addTrees(store.get('reloop-trees', 0), false);

  /* litter, painted, to tidy up */
  const flowers = mk('g', {}, isl), litter = mk('g', {}, isl);
  const PAINT = {
    bottle: `<path d="M-5 -26h10v5l4 5v20a3 3 0 0 1-3 3h-12a3 3 0 0 1-3-3v-20l4-5z" fill="#a9cde0" opacity=".85"/><rect x="-4" y="-30" width="8" height="5" rx="1" fill="#4f79a8"/><rect x="-8" y="-12" width="16" height="7" fill="#fff" opacity=".7"/>`,
    can: `<rect x="-8" y="-20" width="16" height="22" rx="3" fill="#c9cfd2"/><rect x="-8" y="-15" width="16" height="11" fill="#c0604f" opacity=".9"/><ellipse cx="0" cy="-20" rx="8" ry="2.4" fill="#e4e7e8"/>`,
    banana: `<path d="M-14 -4 C-6 4 8 2 14 -10 C10 -2 0 -2 -8 -8 Z" fill="#e9c75a"/><path d="M-8 -8 C-10 -14 -6 -16 -2 -14 C-3 -10 -4 -8 -8 -8Z" fill="#d9b24a"/><path d="M14 -10 l3 -2" stroke="#6b5332" stroke-width="2" stroke-linecap="round"/>`,
    battery: `<rect x="-5" y="-24" width="10" height="24" rx="2" fill="#3d4642"/><rect x="-5" y="-24" width="10" height="7" rx="2" fill="#c79a45"/><rect x="-2" y="-27" width="4" height="3" fill="#a7a9a3"/>`,
    pizza: `<path d="M-12 0 L12 0 L0 -22 Z" fill="#d79a52"/><path d="M-9 -3 L9 -3 L0 -19Z" fill="#e8c26b"/><circle cx="-1" cy="-8" r="2.2" fill="#b9523f"/><circle cx="3" cy="-4" r="1.8" fill="#b9523f"/>`
  };
  [['banana', 540], ['can', 655], ['battery', 740], ['bottle', 595], ['pizza', 815]].forEach(([e, x], i) => {
    const y = TOP - 2, t = mk('g', { class: 'litter', role: 'button', tabindex: 0, 'aria-label': 'Pick up ' + ITEM_BY_ICON[e][1], style: `animation-delay:${i * .4}s` }, litter);
    const inner = mk('g', { transform: `translate(${x} ${y})`, filter: 'url(#wcs)' }, t); inner.innerHTML = PAINT[e];
    mk('ellipse', { cx: x, cy: y - 10, rx: 22, ry: 22, fill: 'transparent' }, t); // bigger tap target
    t.addEventListener('click', ev => { ev.stopPropagation(); pick(t, e, x, y); });
    t.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(t, e, x, y); } });
  });
  let cleaned = 0;
  function flower(x, y, big) {
    const cols = ['#e8b1bd', '#f1e3bd', '#c6b6e2', '#f6f1ea', '#eaa98f'], c = cols[Math.random() * cols.length | 0], s = big ? 1.3 : 1, g = mk('g', { class: 'flower', filter: 'url(#wcs)' }, flowers);
    mk('path', { d: `M${f(x)} ${f(y)} q2 ${f(-7 * s)} 0 ${f(-13 * s)}`, stroke: 'var(--f2)', 'stroke-width': 1.8, fill: 'none' }, g);
    mk('ellipse', { cx: f(x + 3), cy: f(y - 6 * s), rx: 3 * s, ry: 1.5 * s, fill: 'var(--f3)', transform: `rotate(-30 ${f(x + 3)} ${f(y - 6 * s)})` }, g);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, px = x + Math.cos(a) * 3.4 * s, py = y - 14 * s + Math.sin(a) * 3.4 * s;
      mk('ellipse', { cx: f(px), cy: f(py), rx: f(3.2 * s), ry: f(2.3 * s), transform: `rotate(${f(a * 57.3)} ${f(px)} ${f(py)})`, fill: c, opacity: .9 }, g); }
    mk('circle', { cx: f(x), cy: f(y - 14 * s), r: f(1.8 * s), fill: '#d9a443' }, g);
    if (flowers.childNodes.length > 60) flowers.firstChild.remove();
  }
  function pick(t, e, x, y) {
    if (t.classList.contains('gone')) return;
    const it = ITEM_BY_ICON[e]; t.classList.add('gone'); sfx.ok();
    toast(`${it[1]} → ${LBL[it[2]]}. ${it[3]}`, 4200);
    setTimeout(() => flower(x, y + 6, true), 500);
    if (++cleaned === 5) setTimeout(() => { toast('The island is clean. Try Sort Sprint below to grow more trees.', 4500); sfx.win(); confetti(); }, 1200);
  }

  /* plant a flower on the moss */
  isl.addEventListener('click', ev => {
    if (ev.target.closest('.tree,.litter')) return;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(isl.getScreenCTM().inverse());
    if (p.y > TOP - 40 && p.y < TOP + 30 && p.x > 130 && p.x < 1075) { flower(p.x, Math.max(TOP - 2, Math.min(TOP + 12, p.y + 6))); sfx.pop(); bump('flowers'); }
  });
  /* shake a tree for falling leaves */
  isl.addEventListener('click', ev => {
    const tr = ev.target.closest('.tree'); if (!tr) return;
    tr.classList.remove('shake'); void tr.getBBox(); tr.classList.add('shake'); sfx.pop();
    const sr = stage.getBoundingClientRect(), br = tr.getBoundingClientRect(), cs = getComputedStyle(root);
    for (let i = 0; i < 9; i++) { const l = document.createElement('i'); l.className = 'leafp';
      l.style.background = cs.getPropertyValue(['--f3', '--f4', '--f2', '--dropoff'][i % 4]);
      const sx = br.left - sr.left + br.width * (.2 + Math.random() * .6), sy = br.top - sr.top + br.height * (.15 + Math.random() * .3);
      l.style.left = sx + 'px'; l.style.top = sy + 'px'; stage.append(l);
      const dx = (Math.random() - .5) * 120, dy = 120 + Math.random() * 120;
      l.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${dx * .5}px,${dy * .5}px) rotate(${180 + Math.random() * 180}deg)` }, { transform: `translate(${dx}px,${dy}px) rotate(${360 + Math.random() * 200}deg)`, opacity: 0 }],
        { duration: 1800 + Math.random() * 900, easing: 'ease-in' }).onfinish = () => l.remove(); }
  });

  stage.append(sky, mts, isl);
  const tst = document.createElement('div'); tst.className = 'toast'; tst.setAttribute('role', 'status'); stage.append(tst);
  let tt; function toast(msg, ms = 3000) { tst.innerHTML = msg; tst.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tst.classList.remove('on'), ms); }

  /* gentle parallax */
  if (!reduced) {
    const hero = $('.hero') || stage;
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
      sky.style.transform = `translate(${dx * -8}px,${dy * -5}px)`; mts.style.transform = `translate(${dx * -14}px,${dy * -4}px)`; isl.style.transform = `translate(${dx * 16}px,${dy * 8}px)`;
    });
    hero.addEventListener('pointerleave', () => [sky, mts, isl].forEach(l => l.style.transform = ''));
  }
  return { addTrees, toast };
})();

/* ================= Sort Sprint game ================= */
const Game = (() => {
  const box = $('#game'); if (!box) return { open() {} };
  const field = $('.field', box), ov = $('.overlay', box), hud = k => $(`[data-h=${k}]`, box);
  const BINS = ['recycle', 'compost', 'trash', 'dropoff'], SYM = { recycle: 'recycle', compost: 'sprout', trash: 'trash', dropoff: 'pin' }, NAME = { recycle: 'Recycle', compost: 'Compost', trash: 'Trash', dropoff: 'Drop-off' };
  const binsEl = $('.bins', box);
  binsEl.innerHTML = BINS.map((b, i) => `<button class="bin" data-b="${b}" style="--c:var(${COL[b]})" aria-label="${NAME[b]} bin (key ${i + 1})">
   <svg viewBox="0 0 100 100" aria-hidden="true"><g filter="url(#wcbin)">
    <g class="lid"><rect x="12" y="24" width="76" height="11" rx="5" style="fill:var(--c)"/><rect x="40" y="17" width="20" height="9" rx="4" fill="none" style="stroke:var(--c)" stroke-width="4"/></g>
    <path d="M16 38 H84 L78 90 Q77 96 71 96 H29 Q23 96 22 90 Z" style="fill:var(--c)" opacity=".92"/>
    <path d="M30 44 L33 88 M50 44 V88 M70 44 L67 88" stroke="#fff" stroke-opacity=".18" stroke-width="5" stroke-linecap="round"/></g>
    <circle cx="39" cy="57" r="6" fill="#fff"/><circle cx="61" cy="57" r="6" fill="#fff"/><circle cx="40" cy="58" r="3" fill="#1b2421"/><circle cx="62" cy="58" r="3" fill="#1b2421"/>
    <path d="M43 67 Q50 73 57 67" stroke="#1b2421" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="84" r="10.5" fill="#fbf8f0" opacity=".92"/><use href="#wi-${SYM[b]}" x="42" y="76" width="16" height="16"/></svg>
   <span>${NAME[b]}</span><span class="k">key ${i + 1}</span></button>`).join('') +
   `<svg width="0" height="0" style="position:absolute"><filter id="wcbin"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
  const binBtns = $$('.bin', binsEl);

  let S = null, raf = 0, cur = null, el = null, y = 0, xPct = 50, drag = null, last = 0, timer = 0, paused = false;
  const BADGES = [['first', ic('sprout') + ' First sort'], ['combo5', ic('flame') + ' 5 in a row'], ['battery', ic('battery') + ' Battery hero'], ['compost', ic('apple') + ' Compost champ'], ['tree', ic('tree') + ' Island gardener'], ['perfect', ic('star') + ' Perfect round']];
  const got = new Set(store.get('reloop-badges', []));
  const award = k => { if (!got.has(k)) { got.add(k); store.set('reloop-badges', [...got]); return true; } return false; };
  const badgeRow = () => `<div class="badges">${BADGES.map(([k, t]) => `<span class="${got.has(k) ? 'got' : ''}">${t}</span>`).join('')}</div>`;
  $('[data-snd]', box).onclick = e => { soundOn = !soundOn; store.set('reloop-sound', soundOn); e.currentTarget.innerHTML = soundOn ? ic('sound') + ' Sound' : ic('mute') + ' Muted'; };
  $('[data-snd]', box).innerHTML = soundOn ? ic('sound') + ' Sound' : ic('mute') + ' Muted';
  $('[data-quit]', box).onclick = () => S && end(true);

  function menu() {
    ov.hidden = false;
    ov.innerHTML = `<div><div style="font-size:3rem">${ic('globe')}${ic('recycle')}${ic('sprout')}</div><h3>Sort Sprint</h3><p>Catch the falling things and drop them in the right bin. Drag them, tap a bin, or press keys 1–4. Every 5 right answers grows a tree on the island!</p>
     <div class="modes"><button class="mode" data-m="calm"><span class="em">${ic('turtle')}</span><b>Calm garden</b><span>No timer, no lives. Great for little sorters. 12 items.</span></button>
     <button class="mode" data-m="sprint"><span class="em">${ic('bolt')}</span><b>Sprint</b><span>60 seconds, 3 hearts, it gets faster. Best: ${store.get('reloop-best-sprint', 0)}</span></button></div>${badgeRow()}</div>`;
    $$('.mode', ov).forEach(b => b.onclick = () => start(b.dataset.m));
  }
  function start(mode) {
    actx && actx.resume && actx.resume();
    S = { mode, score: 0, streak: 0, maxStreak: 0, lives: 3, time: 60, left: mode === 'calm' ? 12 : Infinity, right: 0, wrong: 0, compost: 0, deck: [], newBadges: [] };
    ov.hidden = true; cancelAnimationFrame(raf); clearInterval(timer); paused = false;
    if (mode === 'sprint') timer = setInterval(() => { if (paused) return; S.time--; draw(); if (S.time <= 0) end(); }, 1000);
    draw(); next(); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function draw() {
    if (!S) return;
    hud('score').textContent = S.score; hud('combo').textContent = 'x' + (1 + Math.floor(S.streak / 3));
    hud('time').textContent = S.mode === 'sprint' ? S.time + 's' : S.left + ' left';
    hud('lives').innerHTML = S.mode === 'sprint' ? ic('heart').repeat(S.lives) + ic('heartless').repeat(3 - S.lives) : ic('daisy').repeat(3);
    hud('lives').setAttribute('aria-label', S.mode === 'sprint' ? S.lives + ' of 3 hearts left' : 'Calm mode, no hearts');
    hud('best').textContent = store.get('reloop-best-' + S.mode, 0);
  }
  function next() {
    if (!S.deck.length) S.deck = ITEMS.map(x => x).sort(() => Math.random() - .5);
    cur = S.deck.pop(); cur.tries = 0;
    el?.remove(); el = document.createElement('div'); el.className = 'faller'; el.tabIndex = -1;
    el.innerHTML = `<span class="e">${ic(cur[0])}</span><span class="l">${cur[1]}</span>`; field.append(el);
    xPct = 18 + Math.random() * 64; y = -70; el.style.left = xPct + '%'; el.style.top = y + 'px';
    el.addEventListener('pointerdown', down);
  }
  const speed = () => S.mode === 'calm' ? 34 : Math.min(230, 70 + S.right * 6);
  function loop(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (S && el && !drag && !paused && !el.classList.contains('ok')) {
      const floor = field.clientHeight - binsEl.offsetHeight - 70;
      y += speed() * dt;
      if (y >= floor) { y = floor; if (S.mode === 'sprint' && !el.dataset.missed) { el.dataset.missed = 1; miss(); } }
      el.style.top = y + 'px';
    }
    raf = requestAnimationFrame(loop);
  }
  function binAt(x, yy) { return binBtns.find(b => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right && yy >= r.top - 30 && yy <= r.bottom; }); }
  function down(e) {
    if (!S || el.classList.contains('ok')) return; e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('drag');
    const fr = field.getBoundingClientRect(); drag = { fr };
    el.onpointermove = ev => { const x = ev.clientX - fr.left, yy = ev.clientY - fr.top - 30; el.style.left = x + 'px'; el.style.top = yy + 'px'; xPct = x / fr.width * 100; y = yy;
      binBtns.forEach(b => b.classList.toggle('hot', b === binAt(ev.clientX, ev.clientY))); };
    el.onpointerup = ev => { el.onpointermove = el.onpointerup = null; el.classList.remove('drag'); drag = null; binBtns.forEach(b => b.classList.remove('hot'));
      const b = binAt(ev.clientX, ev.clientY); if (b) choose(b.dataset.b); };
  }
  function floatText(txt, b) { const r = b.getBoundingClientRect(), fr = field.getBoundingClientRect(), p = document.createElement('div'); p.className = 'plus'; p.textContent = txt;
    p.style.left = (r.left - fr.left + r.width / 2 - 14) + 'px'; p.style.top = (r.top - fr.top - 10) + 'px'; field.append(p); setTimeout(() => p.remove(), 900); }
  function bubble(html, c) { $('.bubble', box)?.remove(); const d = document.createElement('div'); d.className = 'bubble'; d.style.setProperty('--c', `var(${c})`); d.innerHTML = html; field.append(d); clearTimeout(d.t);
    setTimeout(() => d.remove(), 3800); }
  function choose(bin) {
    if (!S || !el || el.classList.contains('ok')) return;
    const b = binBtns.find(x => x.dataset.b === bin), right = cur[2];
    // glide to the bin
    const fr = field.getBoundingClientRect(), br = b.getBoundingClientRect();
    if (bin === right) {
      const mult = 1 + Math.floor(S.streak / 3), pts = (cur.tries ? 5 : 10) * mult;
      S.score += pts; S.streak++; S.right++; bump('sorted'); S.maxStreak = Math.max(S.maxStreak, S.streak); if (right === 'compost') S.compost++;
      if (award('first')) S.newBadges.push(ic('sprout') + ' First sort');
      if (S.streak >= 5 && award('combo5')) S.newBadges.push(ic('flame') + ' 5 in a row');
      if (cur[0] === 'battery' && award('battery')) S.newBadges.push(ic('battery') + ' Battery hero');
      if (S.compost >= 5 && award('compost')) S.newBadges.push(ic('apple') + ' Compost champ');
      el.style.left = (br.left - fr.left + br.width / 2) + 'px'; el.style.top = (br.top - fr.top - 40) + 'px'; el.style.transition = 'left .2s,top .2s';
      el.classList.add('ok'); b.classList.remove('yum'); void b.offsetWidth; b.classList.add('yum'); sfx.ok(); floatText('+' + pts, b);
      if (S.right % 5 === 0) bubble(`${ic('tree')} A new tree will grow on your island!`, '--compost');
      if (S.mode === 'calm') S.left--;
      draw(); setTimeout(() => { if (!S) return; if (S.mode === 'calm' && S.left <= 0) return end(); next(); }, 420);
    } else {
      S.streak = 0; S.wrong++; cur.tries++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad'); sfx.bad();
      bubble(`Oops! ${ic(cur[0])} <b>${cur[1]}</b> goes in <b>${KID[right]}</b>. ${cur[3]}`, COL[right]);
      const good = binBtns.find(x => x.dataset.b === right); good.classList.add('hot'); setTimeout(() => good.classList.remove('hot'), 1600);
      if (S.mode === 'sprint') { S.lives--; draw(); if (S.lives <= 0) return setTimeout(() => end(), 600); setTimeout(() => S && next(), 900); }
      else draw();
    }
  }
  function miss() { S.lives--; S.streak = 0; sfx.bad(); bubble(`${ic(cur[0])} <b>${cur[1]}</b> belongs in <b>${KID[cur[2]]}</b>. ${cur[3]}`, COL[cur[2]]); draw();
    if (S.lives <= 0) return setTimeout(() => end(), 600); setTimeout(() => S && next(), 900); }
  function end(quit) {
    clearInterval(timer); cancelAnimationFrame(raf); el?.remove(); el = null;
    const s = S; S = null; if (!s) return; if (quit && !s.right) return menu();
    const bestK = 'reloop-best-' + s.mode, best = store.get(bestK, 0), isBest = s.score > best; if (isBest) store.set(bestK, s.score);
    const stars = s.mode === 'calm' ? (s.wrong <= 1 ? 3 : s.wrong <= 4 ? 2 : 1) : (s.score >= 220 ? 3 : s.score >= 110 ? 2 : s.score >= 30 ? 1 : 0);
    if (s.mode === 'calm' && s.wrong === 0 && award('perfect')) s.newBadges.push(ic('star') + ' Perfect round');
    const newTrees = Math.floor(s.right / 5), before = store.get('reloop-trees', 0), total = Math.min(12, before + newTrees);
    if (newTrees) { store.set('reloop-trees', total); Island.addTrees(total, true); if (award('tree')) s.newBadges.push(ic('tree') + ' Island gardener'); }
    document.dispatchEvent(new Event('reloop:update'));
    ov.hidden = false;
    ov.innerHTML = `<div><h3>${stars >= 3 ? 'Superstar sorter!' : stars === 2 ? 'Great sorting!' : stars === 1 ? 'Nice start!' : 'Keep practicing!'}</h3>
     <div class="stars3">${[1, 2, 3].map(i => `<i class="${i <= stars ? 'on' : ''}">${ic('star')}</i>`).join('')}</div>
     <p><b>${s.score}</b> points · ${s.right} sorted right · best streak ${s.maxStreak}${isBest ? ' · <b>new best!</b>' : ''}<br>
     ${newTrees ? `${ic('tree')} ${total - before > 0 ? `+${total - before} tree${total - before > 1 ? 's' : ''} grew` : 'Your island is full of trees'} on the island.` : 'Sort 5 right to grow a tree on the island.'}</p>
     ${s.newBadges.length ? `<p>New badge${s.newBadges.length > 1 ? 's' : ''}: ${s.newBadges.join(', ')}</p>` : ''}${badgeRow()}
     <div class="modes"><button class="go" data-again>Play again</button><button class="ghost" data-menu>Change mode</button>${newTrees ? '<a class="ghost" href="#top" style="text-decoration:none">See your island ' + ic('tree') + '</a>' : ''}</div></div>`;
    $('[data-again]', ov).onclick = () => start(s.mode); $('[data-menu]', ov).onclick = menu;
    if (stars >= 2) { sfx.win(); confetti(); }
  }
  binBtns.forEach(b => b.onclick = () => choose(b.dataset.b));
  addEventListener('keydown', e => { if (!S || /input|textarea|select/i.test(document.activeElement?.tagName)) return; const i = '1234'.indexOf(e.key); if (i >= 0) { e.preventDefault(); choose(BINS[i]); } });
  document.addEventListener('visibilitychange', () => { paused = document.hidden; last = performance.now(); });
  menu();
  return { open(mode) { $('#play').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); if (mode) setTimeout(() => start(mode), 500); } };
})();

/* ================= stats shared by the garden page ================= */
function bump(k, n = 1) { const st = store.get('reloop-stats', {}); st[k] = (st[k] || 0) + n; store.set('reloop-stats', st); document.dispatchEvent(new Event('reloop:update')); }
const today = (d = new Date()) => d.toLocaleDateString('en-CA');

/* autocomplete for item fields */
(() => {
  const dl = document.createElement('datalist'); dl.id = 'item-list';
  dl.innerHTML = [...new Set(ITEMS.map(i => i[1].toLowerCase()).concat(['pizza box', 'coffee cup', 'plastic bag', 'battery', 'banana peel', 'food scraps', 'styrofoam', 'newspaper', 'cardboard', 'glass jar', 'aluminum can', 'water bottle', 'phone', 'laptop', 'charger']))].sort().map(n => `<option value="${n}">`).join('');
  document.body.append(dl);
  ['#hero-text', '#s-text'].forEach(s => $(s)?.setAttribute('list', 'item-list'));
})();

/* ================= seasons ================= */
const SEASONS = { spring: ['Spring', 'blossom'], summer: ['Summer', 'sun'], autumn: ['Autumn', 'leaves'], winter: ['Winter', 'snow'] };
const realSeason = () => ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][new Date().getMonth()];
function setSeason(s) { root.dataset.season = s; store.set('reloop-season', s); $$('.seasons button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); Particles.reset(); Ambient.refresh(); }
root.dataset.season = store.get('reloop-season', null) || realSeason();

/* falling petals, leaves, snow, or summer motes over the island */
const Particles = (() => {
  const stage = $('#stage'); if (!stage || reduced) return { reset() {} };
  const c = document.createElement('canvas'); c.className = 'particles'; stage.append(c);
  const x = c.getContext('2d'); let ps = [], on = true, raf = 0, w = 0, h = 0;
  const size = () => { const r = stage.getBoundingClientRect(); w = r.width; h = r.height; c.width = w * devicePixelRatio; c.height = h * devicePixelRatio; x.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); };
  const spawn = (init) => { const s = root.dataset.season;
    const cols = { spring: ['#f2bccb', '#f7d6de', '#fbe9ee', '#e9a7b8'], summer: ['#f4e7a6', '#fff6cf'], autumn: ['#c9772f', '#d99a3a', '#a8502c', '#e3b452'], winter: ['#ffffff', '#e6eef2', '#d5e2ea'] }[s];
    return { x: Math.random() * w, y: init ? Math.random() * h : -12, r: s === 'winter' ? 1.5 + Math.random() * 2.5 : s === 'summer' ? 1.2 + Math.random() * 1.6 : 4 + Math.random() * 4,
      vy: s === 'winter' ? 18 + Math.random() * 22 : s === 'summer' ? -4 - Math.random() * 6 : 22 + Math.random() * 20, vx: (Math.random() - .3) * 12, a: Math.random() * 6, va: (Math.random() - .5) * 2.4,
      sw: Math.random() * 6, c: cols[Math.random() * cols.length | 0], o: .55 + Math.random() * .4 }; };
  function reset() { size(); const n = { spring: 26, summer: 18, autumn: 24, winter: 70 }[root.dataset.season] || 20; ps = Array.from({ length: n }, () => spawn(true)); }
  let last = performance.now();
  function step(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t; x.clearRect(0, 0, w, h); const s = root.dataset.season;
    for (const p of ps) {
      p.sw += dt; p.x += (p.vx + Math.sin(p.sw * 1.3) * 14) * dt; p.y += p.vy * dt; p.a += p.va * dt;
      if (s === 'summer') { p.o = .35 + Math.sin(p.sw * 2) * .3; if (p.y < -10) Object.assign(p, spawn(false), { y: h * (.4 + Math.random() * .5) }); }
      else if (p.y > h + 10 || p.x > w + 20) Object.assign(p, spawn(false));
      x.globalAlpha = Math.max(0, p.o); x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.beginPath();
      if (s === 'autumn') { x.moveTo(0, -p.r); x.quadraticCurveTo(p.r * .9, 0, 0, p.r); x.quadraticCurveTo(-p.r * .9, 0, 0, -p.r); }
      else if (s === 'spring') x.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7);
      else { x.arc(0, 0, p.r, 0, 7); if (s === 'winter') { x.shadowColor = 'rgba(120,150,170,.45)'; x.shadowBlur = 3; } }
      x.fill(); x.restore();
    }
    raf = on ? requestAnimationFrame(step) : 0;
  }
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }).observe(stage);
  addEventListener('resize', size); reset();
  return { reset };
})();

/* ================= ambient nature sounds (synthesized, off by default) ================= */
const Ambient = (() => {
  let ctx, master, wind, timer = 0, on = false;
  function start() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination); master.gain.linearRampToValueAtTime(.9, ctx.currentTime + 1.5);
    const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = buf.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = (b + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = b * 3.5; }
    wind = ctx.createBufferSource(); wind.buffer = buf; wind.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'lowpass'; bp.frequency.value = 500; const g = ctx.createGain(); g.gain.value = .05;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .08; lg.gain.value = .035; lfo.connect(lg).connect(g.gain); lfo.start();
    wind.connect(bp).connect(g).connect(master); wind.start(); schedule();
  }
  function chirp() {
    const t = ctx.currentTime, night = root.dataset.theme === 'night', s = root.dataset.season;
    if (s === 'winter') return;
    if (night) { for (let i = 0; i < 3; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 4400; g.gain.setValueAtTime(0, t + i * .07); g.gain.linearRampToValueAtTime(.012, t + i * .07 + .01); g.gain.linearRampToValueAtTime(0, t + i * .07 + .045); o.connect(g).connect(master); o.start(t + i * .07); o.stop(t + i * .07 + .06); } return; }
    const n = 2 + (Math.random() * 3 | 0), base = 2600 + Math.random() * 1400;
    for (let i = 0; i < n; i++) { const o = ctx.createOscillator(), g = ctx.createGain(), st = t + i * .13; o.type = 'sine';
      o.frequency.setValueAtTime(base, st); o.frequency.exponentialRampToValueAtTime(base * (1.25 + Math.random() * .3), st + .07); o.frequency.exponentialRampToValueAtTime(base * .9, st + .1);
      g.gain.setValueAtTime(0, st); g.gain.linearRampToValueAtTime(.02, st + .015); g.gain.exponentialRampToValueAtTime(.0001, st + .11); o.connect(g).connect(master); o.start(st); o.stop(st + .12); }
  }
  function schedule() { clearTimeout(timer); if (!on) return; chirp(); timer = setTimeout(schedule, (root.dataset.theme === 'night' ? 700 : 2200) + Math.random() * 3500); }
  function stop() { clearTimeout(timer); if (!ctx || !master) return; const m = master, wv = wind; m.gain.linearRampToValueAtTime(0, ctx.currentTime + .6); setTimeout(() => { try { wv.stop(); m.disconnect(); } catch {} }, 700); }
  function toggle(force) { on = force ?? !on; on ? start() : stop(); $$('[data-amb]').forEach(b => { b.setAttribute('aria-pressed', on); b.innerHTML = on ? ic('sound') + ' Nature sounds' : ic('soundlow') + ' Nature sounds'; }); return on; }
  return { toggle, refresh() { if (on) schedule(); }, get on() { return on; } };
})();

/* stage controls: seasons + sound */
(() => {
  const stage = $('#stage'); if (!stage) return;
  const ctl = document.createElement('div'); ctl.className = 'stagectl';
  ctl.innerHTML = `<div class="seasons" role="group" aria-label="Season">${Object.entries(SEASONS).map(([k, [n, e]]) => `<button type="button" data-s="${k}" aria-pressed="${root.dataset.season === k}" title="${n}"><span aria-hidden="true">${ic(e)}</span><span class="sn">${n}</span></button>`).join('')}</div>
    <button type="button" class="amb" data-amb aria-pressed="false">${ic('soundlow')} Nature sounds</button>`;
  stage.append(ctl);
  $$('.seasons button', ctl).forEach(b => b.onclick = () => { setSeason(b.dataset.s); Island.toast(`${ic(SEASONS[b.dataset.s][1])} ${SEASONS[b.dataset.s][0]} on the island`, 1800); });
  $('[data-amb]', ctl).onclick = () => Ambient.toggle();
})();

/* ================= A–Z guide ================= */
(() => {
  const box = $('#guide-ui'); if (!box) return;
  let filt = 'all', q = '';
  box.innerHTML = `<div class="guidebar"><input type="search" placeholder="Search 30+ everyday things…" aria-label="Search the guide"><div class="chips" role="group" aria-label="Filter by bin">
    ${[['all', 'All'], ...Object.entries({ recycle: 'Recycle', compost: 'Compost', trash: 'Trash', dropoff: 'Drop-off' })].map(([k, n]) => `<button class="chip${k === 'all' ? ' on' : ''}" data-f="${k}" ${k !== 'all' ? `style="--c:var(${COL[k]})"` : ''}>${k !== 'all' ? '<i class="sw"></i>' : ''}${n}</button>`).join('')}</div></div>
    <div class="cards" aria-live="polite"></div><p class="gnote">General guidance. Tap “Check my city” to ask Loopy for your local rule.</p>`;
  const grid = $('.cards', box);
  function render() {
    const list = ITEMS.filter(i => (filt === 'all' || i[2] === filt) && (!q || i[1].toLowerCase().includes(q))).sort((a, b) => a[1].localeCompare(b[1]));
    grid.innerHTML = list.map(i => `<article class="icard" style="--c:var(${COL[i[2]]})"><div class="ie" aria-hidden="true">${ic(i[0])}</div><div><h4>${i[1]}</h4><span class="tag">${LBL[i[2]]}</span><p>${i[3]}</p>
      <button class="link" data-ask="${i[1]}">Check my city →</button></div></article>`).join('') || '<p class="stat">Nothing here yet. Try the Sort tool for anything else.</p>';
    $$('[data-ask]', grid).forEach(b => b.onclick = () => window.Loopy?.ask(b.dataset.ask));
  }
  $('input', box).oninput = e => { q = e.target.value.trim().toLowerCase(); render(); };
  $$('[data-f]', box).forEach(b => b.onclick = () => { filt = b.dataset.f; $$('[data-f]', box).forEach(x => x.classList.toggle('on', x === b)); render(); });
  render();
})();

/* ================= daily challenge ================= */
const Daily = (() => {
  const box = $('#daily'); if (!box) return {};
  const d = today(), r = rng(+d.replace(/-/g, '')), pool = [...ITEMS], picks = [];
  for (let i = 0; i < 3; i++) picks.push(pool.splice(r() * pool.length | 0, 1)[0]);
  const st = () => store.get('reloop-daily', { last: '', streak: 0, hist: {} });
  let i = 0, score = 0;
  function week() { const h = st().hist; return `<div class="week">${Array.from({ length: 7 }, (_, k) => { const dt = new Date(); dt.setDate(dt.getDate() - 6 + k); const key = today(dt), v = h[key];
    return `<span class="${v === undefined ? '' : v === 3 ? 'full' : 'part'}" title="${key}"><b>${'SMTWTFS'[dt.getDay()]}</b></span>`; }).join('')}</div>`; }
  function done() {
    const s = st(); box.innerHTML = `<div class="dhead"><span class="hand">Today's three</span>${week()}</div><div class="ddone"><div class="big">${s.hist[d]}/3</div><p>${s.hist[d] === 3 ? 'Perfect! ' : ''}Streak: <b>${s.streak} day${s.streak === 1 ? '' : 's'}</b> ${ic('flame')}<br>New items tomorrow. Keep your streak going!</p></div>`;
  }
  function ask() {
    const it = picks[i];
    box.innerHTML = `<div class="dhead"><span class="hand">Today's three</span><span class="dots">${picks.map((_, k) => `<i class="${k < i ? 'y' : k === i ? 'c' : ''}"></i>`).join('')}</span>${week()}</div>
     <div class="dq"><div class="ie" aria-hidden="true">${ic(it[0])}</div><p>Where should the <b>${it[1].toLowerCase()}</b> go?</p>
     <div class="dbins">${Object.keys(COL).map(k => `<button class="dbin" data-k="${k}" style="--c:var(${COL[k]})">${LBL[k]}</button>`).join('')}</div><div class="dfb" aria-live="polite"></div></div>`;
    $$('.dbin', box).forEach(b => b.onclick = () => {
      const ok = b.dataset.k === it[2]; if (ok) { score++; sfx.ok(); } else sfx.bad();
      $$('.dbin', box).forEach(x => { x.disabled = true; x.classList.toggle('right', x.dataset.k === it[2]); x.classList.toggle('wrong', x === b && !ok); });
      $('.dfb', box).innerHTML = `${ok ? 'Yes!' : 'Not quite.'} ${it[3]} <button class="go sm">${i < 2 ? 'Next' : 'Finish'}</button>`;
      $('.dfb .go', box).onclick = () => { if (++i < 3) return ask(); finish(); };
    });
  }
  function finish() {
    const s = st(), y = new Date(); y.setDate(y.getDate() - 1);
    s.streak = s.last === today(y) ? s.streak + 1 : s.last === d ? s.streak : 1; s.last = d; s.hist[d] = score; store.set('reloop-daily', s);
    if (score === 3) { confetti(80); sfx.win(); } document.dispatchEvent(new Event('reloop:update')); done();
  }
  st().hist[d] !== undefined ? done() : ask();
  return { focus() { box.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); } };
})();

/* ================= your garden: impact stats + Loopy wardrobe ================= */
const OUTFITS = [['none', 'Just me', 'sprout', null, 'Always available'], ['crown', 'Flower crown', 'daisy', 'tree', 'Grow a tree in Sort Sprint'], ['scarf', 'Cozy scarf', 'scarf', 'compost', 'Earn Compost champ'],
  ['shades', 'Cool shades', 'shades', 'combo5', 'Get 5 in a row'], ['bow', 'Pink bow', 'bow', 'battery', 'Earn Battery hero'], ['party', 'Party hat', 'party', 'perfect', 'Play a perfect Calm round']];
root.dataset.outfit = store.get('reloop-outfit', 'none');
(() => {
  const box = $('#garden-ui'); if (!box) return;
  function render() {
    const s = store.get('reloop-stats', {}), trees = store.get('reloop-trees', 0), badges = store.get('reloop-badges', []), daily = store.get('reloop-daily', { streak: 0 }), food = store.get('reloop-food', []).reduce((a, x) => a + x.lbs, 0);
    const toNext = 5 - ((s.sorted || 0) % 5), pct = ((s.sorted || 0) % 5) / 5;
    const stat = (n, l, sub = '') => `<div class="gstat"><b>${n}</b><span>${l}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
    const cur = root.dataset.outfit;
    box.innerHTML = `<div class="gwrap"><div class="gring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--line)" stroke-width="10"/>
      <circle cx="60" cy="60" r="50" fill="none" stroke="var(--compost)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${f2(pct * 314)} 314" transform="rotate(-90 60 60)"/></svg>
      <div><b>${trees}<small>/12</small></b><span>trees grown</span></div><p class="hand">${trees >= 12 ? 'Your island is a full forest!' : `${toNext} more right sort${toNext === 1 ? '' : 's'} to the next tree`}</p></div>
     <div class="gstats">${stat(s.sorted || 0, 'items sorted in games')}${stat(s.checks || 0, 'questions answered')}${stat(daily.streak || 0, 'day streak', daily.last === today() ? 'done today ' + ic('check') : 'play today’s three')}
      ${stat(s.flowers || 0, 'flowers planted')}${stat(badges.length + '/6', 'badges earned')}${stat(food + ' lb', 'food rescued', 'sample data')}</div></div>
     <h3 class="wh">Dress up Loopy</h3><div class="wardrobe">${OUTFITS.map(([k, n, e, need, how]) => { const open = !need || badges.includes(need);
      return `<button class="outfit${cur === k ? ' on' : ''}" data-o="${k}" ${open ? '' : 'disabled'} aria-pressed="${cur === k}"><span class="oe">${ic(open ? e : 'lock')}</span><b>${n}</b><small>${open ? (cur === k ? 'Wearing' : 'Tap to wear') : how}</small></button>`; }).join('')}</div>
     <div class="row"><button class="ghost sm" data-reset>Reset my garden</button></div>`;
    $$('.outfit', box).forEach(b => b.onclick = () => { root.dataset.outfit = b.dataset.o; store.set('reloop-outfit', b.dataset.o); sfx.pop(); render(); });
    $('[data-reset]', box).onclick = () => { if (!confirmReset()) return; ['reloop-stats', 'reloop-trees', 'reloop-badges', 'reloop-daily', 'reloop-best-calm', 'reloop-best-sprint', 'reloop-outfit'].forEach(k => localStorage.removeItem(k)); location.reload(); };
  }
  let armed = 0; function confirmReset() { const b = $('[data-reset]', box); if (Date.now() - armed < 4000) return true; armed = Date.now(); b.textContent = 'Tap again to erase scores, trees and badges'; return false; }
  const f2 = n => n.toFixed(1);
  render(); document.addEventListener('reloop:update', render);
})();

/* ================= Loopy, the watercolor assistant ================= */
const loopySVG = (id = '') => `<svg viewBox="0 -6 100 116" aria-hidden="true"><defs>
 <radialGradient id="lg${id}" cx=".38" cy=".4" r=".75"><stop offset="0" stop-color="#cfe6d6"/><stop offset=".55" stop-color="#8fbfa6"/><stop offset="1" stop-color="#5e9285"/></radialGradient>
 <filter id="lw${id}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="1" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -.25 1.05" result="ga"/><feComposite in="d" in2="ga" operator="in"/></filter></defs>
 <ellipse cx="50" cy="105" rx="24" ry="3.5" fill="#1d3a30" opacity=".16"/>
 <g class="bodyg">
  <g class="sprout-wrap"><g class="sprout"><path d="M50 22 C50 14 51 9 52 4" stroke="#4e8f4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
   <path d="M52 8 C58 1 68 2 70 6 C64 11 57 11 52 8Z" fill="#8cc265" filter="url(#lw${id})"/><path d="M51 11 C45 5 37 6 35 10 C40 14 47 14 51 11Z" fill="#6fae55" filter="url(#lw${id})"/></g></g>
  <path d="M50 16 C63 34 86 50 86 72 C86 92 70 103 50 103 C30 103 14 92 14 72 C14 50 37 34 50 16Z" fill="url(#lg${id})" filter="url(#lw${id})"/>
  <path d="M50 16 C63 34 86 50 86 72 C86 92 70 103 50 103 C30 103 14 92 14 72 C14 50 37 34 50 16Z" fill="none" stroke="#2f7c70" stroke-opacity=".35" stroke-width="2.5" filter="url(#lw${id})"/>
  <ellipse cx="34" cy="58" rx="7" ry="11" fill="#fff" opacity=".38" transform="rotate(-25 34 58)" filter="url(#lw${id})"/>
  <g class="cap"><path d="M28 44 C34 26 56 18 72 30 C80 36 84 44 80 50 C66 42 44 40 28 44Z" fill="#4a64b8" filter="url(#lw${id})"/>
   <path d="M27 45 C44 39 66 41 81 50" stroke="#e9e3ff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="74" cy="27" r="5" fill="#f6e7a0"/></g>
  <g class="pupils"><g class="blink"><ellipse cx="39" cy="70" rx="5.2" ry="6.6" fill="#1b2a28"/><ellipse cx="61" cy="70" rx="5.2" ry="6.6" fill="#1b2a28"/>
   <circle cx="41" cy="67.5" r="2" fill="#fff"/><circle cx="63" cy="67.5" r="2" fill="#fff"/><circle cx="37.5" cy="72.5" r=".9" fill="#fff"/><circle cx="59.5" cy="72.5" r=".9" fill="#fff"/></g></g>
  <g class="acc acc-scarf"><path d="M18 86 C34 94 66 94 82 86 L84 93 C66 101 34 101 16 93Z" fill="#c9684e" filter="url(#lw${id})"/><path d="M66 93 L72 108 L62 106 L60 95Z" fill="#b3553f" filter="url(#lw${id})"/><path d="M28 90 l2 6 M40 92 l1 6 M54 92 l-1 6" stroke="#f3d8b8" stroke-width="2" opacity=".6"/></g>
  <g class="acc acc-shades head2"><path d="M28 64 h20 a3 3 0 0 1 3 3 c0 6 -4 9 -12 9 c-7 0 -11 -4 -11 -10z M52 67 a3 3 0 0 1 3 -3 h17 v2 c0 6 -4 10 -11 10 c-6 0 -9 -3 -9 -9z" fill="#26302d"/><path d="M48 67 h4" stroke="#26302d" stroke-width="2.5"/><path d="M33 67 l5 0" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/></g>
  <g class="acc acc-crown headwear">${['#e8a7b6', '#f3d27a', '#c6b3e3', '#f6efe6', '#e8a7b6', '#9cc27a', '#f3d27a'].map((c, i) => { const a = Math.PI * (1.08 + i * .14), x = 50 + Math.cos(a) * 26, y = 44 + Math.sin(a) * 14; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="${c}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="#d39a3e"/>`; }).join('')}</g>
  <g class="acc acc-bow headwear"><path d="M64 34 C70 24 82 28 76 36 C82 40 74 48 66 40Z M64 34 C56 26 50 34 58 38Z" fill="#ec9fb3" filter="url(#lw${id})"/><circle cx="64" cy="37" r="3.4" fill="#d97f97"/></g>
  <g class="acc acc-party headwear"><path d="M40 30 L54 -2 L64 28Z" fill="#8fb6e0" filter="url(#lw${id})"/><path d="M44 21 L59 18 M47 12 L57 10" stroke="#f3d27a" stroke-width="3" stroke-linecap="round"/><circle cx="54" cy="-1" r="4.5" fill="#f2a9b8"/></g>
  <ellipse cx="30" cy="80" rx="5.5" ry="3.2" fill="#f49aa3" opacity=".55"/><ellipse cx="70" cy="80" rx="5.5" ry="3.2" fill="#f49aa3" opacity=".55"/>
  <path d="M45 80 Q50 85.5 55 80" stroke="#1b2a28" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 </g></svg>`;

(() => {
  const btn = document.createElement('button'); btn.className = 'loopy-btn'; btn.setAttribute('aria-label', 'Chat with Loopy, the sorting helper'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = loopySVG('a') + '<span class="say">Hi! Ask me where things go ' + ic('wave') + '</span>';
  const chat = document.createElement('section'); chat.className = 'chat'; chat.hidden = true; chat.setAttribute('aria-label', 'Loopy chat');
  chat.innerHTML = `<header>${loopySVG('b')}<div><b>Loopy</b><small>Your sorting buddy · answers from Reloop's rules</small></div><button class="iconbtn x" aria-label="Close chat">${ic('close')}</button></header>
   <div class="msgs" aria-live="polite"></div><div class="chips"></div>
   <form>${P.photo ? '<label class="attach" title="Send a photo">' + ic('camera') + '<input type="file" accept="image/*" class="sr"></label>' : ''}<input type="text" placeholder="Ask: where does a battery go?" aria-label="Message Loopy" autocomplete="off"><button class="go">Send</button></form>`;
  document.body.append(chat, btn);
  const msgs = $('.msgs', chat), chips = $('.chips', chat), form = $('form', chat), inp = $('input[type=text]', chat);
  let opened = false;
  const say = $('.say', btn); setTimeout(() => { if (!opened) { say.classList.add('on'); setTimeout(() => say.classList.remove('on'), 5000); } }, 2500);

  function add(html, who = 'bot', plain) {
    const d = document.createElement('div'); d.className = 'm ' + who;
    if (who === 'me') d.textContent = html; else { d.innerHTML = html; if ('speechSynthesis' in window) { const s = document.createElement('button'); s.className = 'spk'; s.innerHTML = ic('sound'); s.setAttribute('aria-label', 'Read aloud'); s.onclick = () => speak(plain || d.textContent); d.append(' ', s); } }
    msgs.append(d); msgs.scrollTop = msgs.scrollHeight; return d;
  }
  function typing() { const d = add('<span class="typing"><span></span><span></span><span></span></span>'); d.querySelector('.spk')?.remove(); return d; }
  function setChips(list) { chips.innerHTML = list.map(c => `<button class="chip">${c}</button>`).join(''); $$('.chip', chips).forEach(c => c.onclick = () => handle(c.textContent)); }
  const chipsDefault = () => [ic('pizza') + ' Pizza box?', ic('battery') + ' Batteries?', ic('calendar') + ' Daily challenge', ic('gamepad') + ' Play a game', root.dataset.theme === 'night' ? ic('sun') + ' Day mode' : ic('moon') + ' Night mode', ic('snow') + ' Make it winter', ic('sparkle') + ' Fun fact'];
  const FACTS = ['Aluminum cans can be recycled over and over without wearing out. ' + ic('recycle'), 'One greasy pizza box can make the clean paper around it harder to recycle. That is why I ask if it is greasy! ' + ic('pizza'),
    'Food scraps in compost turn into rich soil that helps new plants grow. ' + ic('sprout'), 'Batteries in a garbage truck can spark fires. Always take them to a drop-off. ' + ic('battery'),
    'Plastic bags can wrap around the spinning machines at recycling centers and jam them. ' + ic('bag'), 'Glass can be melted down and made into new jars and bottles. ' + ic('jar')];

  function open() {
    opened = true; chat.hidden = false; btn.setAttribute('aria-expanded', 'true'); say.classList.remove('on');
    if (!msgs.childElementCount) {
      const hour = new Date().getHours(), hi = root.dataset.theme === 'night' ? "Yawn… oh hi! I'm Loopy, wearing my night cap. " + ic('moon') : hour < 12 ? "Good morning! I'm Loopy. " + ic('sprout') : "Hi there! I'm Loopy. " + ic('sprout');
      add(`${hi} Tell me something you want to throw away, and I'll tell you which bin it goes in.${place() ? ` I'm using rules for <b>${place().replace(/[<>&"']/g, '')}</b>.` : ' Tell me your city for local rules, like "I live in Seattle".'}`, 'bot');
      setChips(chipsDefault());
    }
    setTimeout(() => inp.focus(), 200);
  }
  function close() { chat.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  btn.onclick = () => chat.hidden ? open() : close();
  $('.x', chat).onclick = close;
  addEventListener('keydown', e => { if (e.key === 'Escape' && !chat.hidden) close(); });
  $$('a[data-loopy]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(); }));

  // eyes follow the cursor
  if (!reduced) addEventListener('pointermove', e => {
    $$('.loopy-btn .pupils, .chat header .pupils').forEach(p => { const r = p.ownerSVGElement.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .64), d = Math.hypot(dx, dy) || 1;
      p.setAttribute('transform', `translate(${(dx / d * Math.min(2.6, d / 40)).toFixed(2)} ${(dy / d * Math.min(2.2, d / 40)).toFixed(2)})`); });
  }, { passive: true });

  const answerHTML = d => {
    const icon = ic({ recycle: 'recycle', compost: 'sprout', trash: 'trash', dropoff: 'pin' }[d.action]);
    if (d.scope === 'default') return [`Hmm, I'm not sure about that one. ${ic('think')} When in doubt, keep it <b>out</b> of recycling and check with your local authority.<br><span class="bintag" style="--c:var(--trash)">${ic('trash')} Safe choice: Trash</span>`, "I'm not sure about that one. When in doubt, keep it out of recycling."];
    return [`${d.item} goes in <b>${KID[d.action]}</b>! ${d.tip}<br><span class="bintag" style="--c:var(${COL[d.action]})">${icon} ${LBL[d.action]}</span><br><small style="opacity:.75">${scopeNote(d)}</small>`, `${d.item} goes in ${KID[d.action]}. ${d.tip}`];
  };
  function answer(d) {
    const [h, p] = answerHTML(d); add(h, 'bot', p);
    if (d.ask) { add(d.ask.q + ' ' + ic('inspect'), 'bot'); chips.innerHTML = '<button class="chip">Yes</button><button class="chip">No</button>';
      const [y, n] = $$('.chip', chips); y.onclick = () => { add('Yes', 'me'); answer({ ...d, ask: null }); }; n.onclick = () => { add('No', 'me'); answer({ ...d, action: d.ask.no[0], tip: d.ask.no[1], ask: null }); }; }
    else setChips([ic('gamepad') + ' Play a game', ic('sparkle') + ' Fun fact', ic('can') + ' Cans?', ic('banana') + ' Banana peel?']);
  }

  async function handle(raw) {
    const t = raw.replace(/^[^\p{L}\p{N}]+/u, '').trim(); if (!t) return; add(t, 'me'); inp.value = '';
    const q = t.toLowerCase(), w = typing(), wait = ms => new Promise(r => setTimeout(r, ms)); await wait(450);
    const reply = (h, ch) => { w.remove(); add(h); if (ch) setChips(ch); };
    let m;
    if (/^(hi|hello|hey|yo|hiya)\b/.test(q)) return reply("Hello! " + ic('wave') + " What are you holding? Tell me and I'll find its bin.", chipsDefault());
    if (/\b(night|dark)( mode)?\b|lights off|bed ?time/.test(q) && q.split(' ').length < 6) { setTheme('night', btn); return reply('Goodnight mode on! ' + ic('moon') + ' Look at the stars and fireflies over the island.', [ic('sun') + ' Day mode', ic('gamepad') + ' Play a game']); }
    if (/\b(day|light)( mode)?\b|lights on|wake up|sunrise|^sun$/.test(q) && q.split(' ').length < 6) { setTheme('day', btn); return reply('Good morning, sunshine! ' + ic('sun'), [ic('moon') + ' Night mode', ic('gamepad') + ' Play a game']); }
    if (/\b(game|play|sprint)\b/.test(q)) { reply("Let's play Sort Sprint! " + ic('gamepad') + " Pick <b>Calm garden</b> if you're just starting, or <b>Sprint</b> for a challenge. Every 5 right answers grows a tree on the island!"); Game.open(); return; }
    if ((m = q.match(/\b(spring|summer|autumn|fall|winter|snow)\b/)) && q.split(' ').length < 7) { const k = { fall: 'autumn', snow: 'winter' }[m[1]] || m[1]; setSeason(k); $('#top').scrollIntoView({ behavior: 'smooth' });
      return reply(`${ic(SEASONS[k][1])} It's ${SEASONS[k][0].toLowerCase()} on the island now. Look at the trees!`, [ic('blossom') + ' Spring', ic('leaves') + ' Autumn', ic('snow') + ' Winter']); }
    if (/daily|challenge|quiz|today'?s three/.test(q)) { Daily.focus?.(); return reply("Today's three is waiting for you! " + ic('calendar') + " Answer three quick questions to keep your streak going."); }
    if (/garden|my stats|impact|score|dress|outfit|wear|clothes|hat/.test(q)) { $('#garden')?.scrollIntoView({ behavior: 'smooth' }); return reply('Here is your garden! ' + ic('tree') + ' You can see your stats and dress me up with outfits you unlock from badges. ' + ic('hat')); }
    if (/\b(sound|sounds|music|birds|nature)\b/.test(q)) { const o = Ambient.toggle(); return reply(o ? 'Shhh… listen to the island. ' + ic('bird') + ' (Tap again to turn it off.)' : 'Nature sounds off. ' + ic('soundlow')); }
    if (/guide|list|a-z|everything/.test(q)) { $('#guide')?.scrollIntoView({ behavior: 'smooth' }); return reply('Here is the A–Z guide with lots of everyday things. ' + ic('book')); }
    if (/fact|did you know|fun|teach me/.test(q)) return reply(ic('sparkle') + ' ' + FACTS[Math.random() * FACTS.length | 0], [ic('sparkle') + ' Another fact', ic('gamepad') + ' Play a game']);
    if (/who are you|what are you|your name/.test(q)) return reply("I'm Loopy, a watercolor raindrop with a leaf on my head. " + ic('drop') + ic('sprout') + " I look things up in Reloop's recycling rules. I'm not perfect, so when I'm unsure I'll say so.");
    if (/what can you do|^help/.test(q)) return reply('I can tell you which bin something goes in, check a photo' + (P.photo ? ' (tap ' + ic('camera') + ')' : '') + ', start the game or today\'s challenge, change the season or day and night, play nature sounds, show your garden, or share a fun fact. ' + ic('smile'), chipsDefault());
    if ((m = q.match(/(?:i live in|i'm in|i am in|my city is|set (?:my )?city to)\s+(.{2,60})/))) {
      const c = t.slice(t.length - m[1].length).replace(/[.!?]+$/, ''); syncCity(c); return reply(`Got it! I'll use rules for <b>${c.replace(/[<>&"']/g, '')}</b> when I have them, and general guidance otherwise. ${ic('pin')}`, [ic('pizza') + ' Pizza box?', ic('bag') + ' Plastic bag?']); }
    if (/contamina|audit/.test(q) && !/\b(bottle|can|box|bag)\b/.test(q)) { openTab('audit'); $('#tools')?.scrollIntoView({ behavior: 'smooth' });
      return reply('Contamination means things in the recycling bin that don\'t belong there, like greasy food or plastic bags. They can spoil a whole load! I opened the <b>Audit a bin</b> tool for you. ' + ic('search')); }
    if (/food bank|pantry|surplus|leftover food|donate/.test(q)) { openTab('food'); $('#tools')?.scrollIntoView({ behavior: 'smooth' });
      return reply('Good food should feed people, not bins! ' + ic('baguette') + ' I opened <b>Route surplus food</b> so you can find a food bank (sample data for now).'); }
    // otherwise treat it as an item question
    const item = q.replace(/\b(where|what|which|how|do|does|did|should|i|you|we|put|throw|throwing|toss|tossing|away|out|recycle|recycled|dispose|of|go|goes|in|into|the|a|an|my|bin|this|it|is|about|with|please)\b/g, ' ').replace(/[?!.]/g, ' ').replace(/\s+/g, ' ').trim() || q;
    let d; try { d = await classify(item); } catch { d = { item, action: 'trash', tip: '', scope: 'default' }; }
    w.remove(); answer(d);
  }
  form.onsubmit = e => { e.preventDefault(); handle(inp.value); };
  const fileIn = $('input[type=file]', chat);
  if (fileIn) fileIn.onchange = async () => {
    const f = fileIn.files[0]; if (!f) return; const me = add('', 'me'); const im = document.createElement('img'); im.alt = 'Your photo'; im.src = URL.createObjectURL(f); me.append(im);
    const w = typing(); const d = await classify('', f, s => { w.innerHTML = `<small>${s}</small>`; }); w.remove(); fileIn.value = '';
    if (d.scope === 'default') { add("I couldn't tell what that is from the photo. " + ic('think') + " Can you type its name? When in doubt, keep it out of recycling."); setChips([ic('pizza') + ' Pizza box?', ic('bottle') + ' Plastic bottle?']); }
    else answer(d);
  };
  window.Loopy = { open, ask: t => { open(); handle(t); } };
})();
})();

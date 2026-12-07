/* Hand-drawn SVG icon library (viewBox 0 0 64 64) + photo thumbnails, and iconFor(text) to pick a picture for any answer. */
(function (root) {
const D = "#26332e", M = "#5d6b72", L = "#c9d3d8", W = "#f4f7f8", B = "#3d7be0", S = "#8fd3ff", Y = "#f2b33d", R = "#e5534b", G = "#3fb871", P = "#b06ad9", O = "#f08a3c";
const scr = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#gs)"/><path d="M${x + 2} ${y + h - 3}L${x + w * .55} ${y + 2}" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`;
const pins = (x, y, w, h, n) => { let o = ""; for (let i = 0; i < n; i++) { const t = (i + .5) / n; o += `<rect x="${x + t * w - 1.2}" y="${y - 6}" width="2.4" height="6" fill="${Y}"/><rect x="${x + t * w - 1.2}" y="${y + h}" width="2.4" height="6" fill="${Y}"/><rect x="${x - 6}" y="${y + t * h - 1.2}" width="6" height="2.4" fill="${Y}"/><rect x="${x + w}" y="${y + t * h - 1.2}" width="6" height="2.4" fill="${Y}"/>`; } return o; };
const chip = (txt, col) => `<rect x="14" y="14" width="36" height="36" rx="4" fill="${D}"/>${pins(14, 14, 36, 36, 5)}<rect x="19" y="19" width="26" height="26" rx="2" fill="${col}"/><text x="32" y="37" text-anchor="middle" font-family="Chakra Petch,Arial" font-weight="700" font-size="${txt.length > 2 ? 11 : 14}" fill="#fff">${txt}</text>`;
const boardSz = s => { const w = 18 + s * 12, x = 32 - w / 2; return `<rect x="${x}" y="${x}" width="${w}" height="${w}" rx="2" fill="#1f7a55"/><rect x="${x + w * .2}" y="${x + w * .15}" width="${w * .28}" height="${w * .28}" fill="${L}"/><path d="M${x + w * .62} ${x + w * .12}v${w * .4}M${x + w * .72} ${x + w * .12}v${w * .4}" stroke="${D}" stroke-width="2"/><rect x="${x + w * .15}" y="${x + w * .7}" width="${w * .6}" height="3" fill="${D}"/>`; };
const unit = (lab, n) => { const s = 12; return `<rect x="${32 - s}" y="${40 - s * 1.4}" width="${s * 2}" height="${s * 1.4}" rx="2" fill="${[S, B, G, Y, O, R][n]}" stroke="${D}" stroke-width="1.5"/><text x="32" y="58" text-anchor="middle" font-family="Chakra Petch,Arial" font-weight="700" font-size="11" fill="${D}">${lab}</text>`; };
const I = {
  smartphone: `<rect x="19" y="5" width="26" height="54" rx="6" fill="${D}"/>${scr(22, 11, 20, 40)}<circle cx="32" cy="55" r="2" fill="${M}"/>`,
  tablet: `<rect x="6" y="10" width="52" height="44" rx="6" fill="${D}"/>${scr(11, 15, 42, 34)}<circle cx="55" cy="32" r="1.6" fill="${M}"/>`,
  laptop: `<rect x="11" y="10" width="42" height="30" rx="3" fill="${D}"/>${scr(14, 13, 36, 24)}<path d="M3 43h58l-4 9H7z" fill="${L}"/><rect x="26" y="44" width="12" height="3" rx="1" fill="${M}"/>`,
  desktop: `<rect x="3" y="10" width="38" height="27" rx="2" fill="${D}"/>${scr(6, 13, 32, 21)}<rect x="19" y="37" width="6" height="7" fill="${M}"/><rect x="11" y="44" width="22" height="4" rx="2" fill="${M}"/><rect x="45" y="8" width="16" height="44" rx="2" fill="${M}"/><rect x="48" y="13" width="10" height="3" fill="${D}"/><circle cx="53" cy="44" r="2" fill="${G}"/><rect x="5" y="52" width="34" height="6" rx="2" fill="${L}"/>`,
  server: [6, 22, 38].map(y => `<rect x="10" y="${y}" width="44" height="14" rx="2" fill="${D}"/><circle cx="16" cy="${y + 7}" r="2" fill="${G}"/><circle cx="22" cy="${y + 7}" r="2" fill="${Y}"/><path d="M30 ${y + 5}h18M30 ${y + 9}h18" stroke="${M}" stroke-width="2"/>`).join(""),
  microwave: `<rect x="4" y="14" width="56" height="36" rx="4" fill="${L}"/><rect x="8" y="18" width="34" height="28" rx="2" fill="${D}"/><rect x="11" y="21" width="28" height="22" rx="2" fill="#4b5a52"/><rect x="46" y="19" width="10" height="6" fill="${D}"/><text x="51" y="24" text-anchor="middle" font-size="5" fill="${G}" font-family="Arial">12:00</text>${[0, 1, 2].map(i => `<circle cx="51" cy="${31 + i * 6}" r="2" fill="${M}"/>`).join("")}<rect x="40" y="2" width="16" height="14" rx="2" fill="${D}"/>${pins(43, 5, 10, 8, 2)}`,
  keyboard: `<rect x="3" y="20" width="58" height="26" rx="4" fill="${M}"/>${[0, 1, 2].map(r => Array.from({ length: 10 }, (_, c) => `<rect x="${7 + c * 5.2}" y="${24 + r * 6}" width="4" height="4" rx="1" fill="${W}"/>`).join("")).join("")}<rect x="17" y="41" width="30" height="3" rx="1" fill="${W}"/>`,
  mouse: `<path d="M32 6c12 0 18 10 18 24v8c0 12-8 20-18 20s-18-8-18-20v-8c0-14 6-24 18-24z" fill="${L}" stroke="${M}" stroke-width="2"/><path d="M32 6v20M14 26h36" stroke="${M}" stroke-width="2"/><rect x="29" y="12" width="6" height="10" rx="3" fill="${D}"/>`,
  microphone: `<rect x="22" y="4" width="20" height="32" rx="10" fill="${D}"/>${[10, 16, 22, 28].map(y => `<path d="M24 ${y}h16" stroke="${M}" stroke-width="1.5"/>`).join("")}<path d="M16 26c0 12 7 18 16 18s16-6 16-18" fill="none" stroke="${M}" stroke-width="3"/><path d="M32 44v10" stroke="${M}" stroke-width="3"/><rect x="20" y="54" width="24" height="5" rx="2" fill="${M}"/>`,
  webcam: `<circle cx="32" cy="26" r="18" fill="${D}"/><circle cx="32" cy="26" r="10" fill="${M}"/><circle cx="32" cy="26" r="6" fill="${B}"/><circle cx="29" cy="23" r="2" fill="#fff"/><circle cx="45" cy="14" r="2" fill="${R}"/><path d="M26 44h12l4 12H22z" fill="${M}"/>`,
  scanner: `<path d="M6 22l50-8 2 6-50 8z" fill="${M}"/><rect x="5" y="28" width="54" height="20" rx="3" fill="${L}"/><rect x="9" y="31" width="46" height="5" fill="${G}" opacity=".8"/><circle cx="52" cy="43" r="2" fill="${G}"/>`,
  touchpad: `<rect x="8" y="10" width="48" height="40" rx="6" fill="${L}" stroke="${M}" stroke-width="2"/><path d="M8 40h48M32 40v10" stroke="${M}" stroke-width="2"/><circle cx="30" cy="24" r="5" fill="${B}" opacity=".5"/><path d="M30 24l10 8" stroke="${B}" stroke-width="2" stroke-dasharray="2 2"/>`,
  monitor: `<rect x="4" y="7" width="56" height="38" rx="3" fill="${D}"/>${scr(8, 11, 48, 30)}<rect x="28" y="45" width="8" height="8" fill="${M}"/><rect x="18" y="53" width="28" height="5" rx="2" fill="${M}"/>`,
  speakers: [8, 36].map(x => `<rect x="${x}" y="10" width="20" height="44" rx="3" fill="${D}"/><circle cx="${x + 10}" cy="20" r="5" fill="${M}"/><circle cx="${x + 10}" cy="39" r="8" fill="${M}"/><circle cx="${x + 10}" cy="39" r="3" fill="${D}"/>`).join(""),
  printer: `<rect x="16" y="6" width="32" height="16" fill="${W}" stroke="${M}"/><rect x="6" y="20" width="52" height="24" rx="4" fill="${M}"/><circle cx="50" cy="28" r="2" fill="${G}"/><rect x="14" y="40" width="36" height="18" fill="${W}" stroke="${M}"/><path d="M19 46h26M19 51h18" stroke="${L}" stroke-width="2"/>`,
  headphones: `<path d="M12 38v-6a20 20 0 0 1 40 0v6" fill="none" stroke="${D}" stroke-width="5"/><rect x="6" y="34" width="14" height="22" rx="6" fill="${B}"/><rect x="44" y="34" width="14" height="22" rx="6" fill="${B}"/>`,
  headset: `<path d="M12 36v-6a20 20 0 0 1 40 0v6" fill="none" stroke="${D}" stroke-width="5"/><rect x="6" y="32" width="14" height="20" rx="6" fill="${P}"/><rect x="44" y="32" width="14" height="20" rx="6" fill="${P}"/><path d="M13 50c0 8 8 10 16 10" fill="none" stroke="${D}" stroke-width="3"/><circle cx="31" cy="60" r="3" fill="${D}"/>`,
  projector: `<path d="M30 30L62 10v40z" fill="${Y}" opacity=".35"/><rect x="4" y="22" width="34" height="20" rx="4" fill="${L}" stroke="${M}" stroke-width="2"/><circle cx="30" cy="32" r="7" fill="${D}"/><circle cx="30" cy="32" r="3" fill="${S}"/><rect x="8" y="42" width="5" height="5" fill="${M}"/><rect x="29" y="42" width="5" height="5" fill="${M}"/>`,
  printscan: `<path d="M8 14l46-6 2 5-46 6z" fill="${M}"/><rect x="6" y="18" width="52" height="26" rx="4" fill="${L}"/><rect x="12" y="38" width="40" height="18" fill="${W}" stroke="${M}"/><circle cx="50" cy="26" r="2" fill="${G}"/>`,
  cpu: chip("CPU", "#4a5560"), gpuchip: chip("GPU", G), npu: chip("NPU", P), tpu: chip("TPU", B), micro: chip("µP", "#4a5560"),
  gpu: `<rect x="2" y="16" width="56" height="28" rx="3" fill="${D}"/><circle cx="17" cy="30" r="10" fill="${M}"/><circle cx="41" cy="30" r="10" fill="${M}"/>${[17, 41].map(c => `<path d="M${c} 22v16M${c - 8} 30h16" stroke="${D}" stroke-width="2"/><circle cx="${c}" cy="30" r="3" fill="${D}"/>`).join("")}<rect x="58" y="12" width="4" height="40" fill="${L}"/><rect x="8" y="44" width="30" height="5" fill="${Y}"/>`,
  ram: `<rect x="3" y="20" width="58" height="20" rx="2" fill="#1f7a55"/>${[0, 1, 2, 3].map(i => `<rect x="${8 + i * 13}" y="24" width="10" height="10" fill="${D}"/>`).join("")}<rect x="5" y="40" width="54" height="5" fill="${Y}"/><rect x="30" y="40" width="3" height="5" fill="#fff"/>`,
  ssd: `<rect x="10" y="10" width="44" height="44" rx="4" fill="${L}" stroke="${M}" stroke-width="2"/><rect x="16" y="18" width="32" height="14" rx="2" fill="${B}"/><text x="32" y="29" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Arial">SSD</text><path d="M18 44h28" stroke="${M}" stroke-width="2"/>`,
  hdd: `<rect x="10" y="6" width="44" height="52" rx="4" fill="${L}" stroke="${M}" stroke-width="2"/><circle cx="32" cy="27" r="16" fill="#9aa6ad"/><circle cx="32" cy="27" r="4" fill="${M}"/><path d="M46 46L34 30" stroke="${D}" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="47" r="3" fill="${D}"/>`,
  nvme: `<rect x="4" y="24" width="56" height="16" rx="2" fill="${D}"/>${[0, 1, 2].map(i => `<rect x="${10 + i * 14}" y="27" width="11" height="10" fill="${M}"/>`).join("")}<rect x="54" y="26" width="4" height="12" fill="${Y}"/><circle cx="7" cy="32" r="2" fill="${L}"/>`,
  sock: `<rect x="10" y="10" width="44" height="44" rx="4" fill="${L}"/><rect x="16" y="16" width="32" height="32" rx="2" fill="#3a3c40"/>${Array.from({ length: 36 }, (_, i) => `<circle cx="${20 + (i % 6) * 4.8}" cy="${20 + Math.floor(i / 6) * 4.8}" r="1.1" fill="${Y}"/>`).join("")}<path d="M10 14l-4 -4h6z" fill="${Y}"/>`,
  ramslot: [14, 26, 38, 50].map(x => `<rect x="${x - 3}" y="6" width="6" height="52" rx="1" fill="#1b1b1f"/><rect x="${x - 4}" y="2" width="8" height="5" rx="1" fill="${L}"/><rect x="${x - 4}" y="57" width="8" height="5" rx="1" fill="${L}"/>`).join(""),
  pcieslot: `<rect x="2" y="26" width="52" height="12" rx="2" fill="#1b1b1f"/><rect x="5" y="30" width="46" height="4" fill="#3a3a44"/><rect x="52" y="22" width="10" height="20" rx="2" fill="${L}"/><rect x="2" y="46" width="18" height="8" rx="2" fill="#1b1b1f"/>`,
  m2slot: `<rect x="4" y="24" width="10" height="16" rx="2" fill="#1b1b1f"/><rect x="14" y="28" width="38" height="8" fill="#1f7a55" stroke="#2f9b70" stroke-dasharray="3 3"/><circle cx="56" cy="32" r="5" fill="${L}"/><circle cx="56" cy="32" r="2" fill="${M}"/>`,
  sataport: [[8, 16], [36, 16], [8, 38], [36, 38]].map(([x, y]) => `<rect x="${x}" y="${y}" width="22" height="12" rx="1" fill="#2b2b33"/><path d="M${x + 3} ${y + 3}h14v3h-11v3h-3z" fill="#c9c9cf"/>`).join(""),
  board: boardSz(3), atx: boardSz(3), matx: boardSz(3), itx: boardSz(3),
  psu: `<rect x="6" y="12" width="52" height="40" rx="3" fill="${M}"/><circle cx="24" cy="32" r="13" fill="${D}"/>${[5, 9].map(r => `<circle cx="24" cy="32" r="${r}" fill="none" stroke="${M}" stroke-width="1.5"/>`).join("")}<rect x="44" y="20" width="8" height="10" rx="1" fill="${D}"/><path d="M44 38h8M44 42h8M44 46h8" stroke="${D}" stroke-width="2"/>`,
  vacuum: `<path d="M22 50V22a10 10 0 0 1 20 0v28z" fill="${S}" opacity=".5" stroke="${M}" stroke-width="2"/><path d="M27 44V26M37 44V26M27 30h10" stroke="${O}" stroke-width="2.5"/><circle cx="32" cy="34" r="6" fill="${Y}" opacity=".5"/><rect x="20" y="50" width="24" height="6" rx="1" fill="${D}"/>${[24, 30, 36, 40].map(x => `<path d="M${x} 56v6" stroke="${M}" stroke-width="2"/>`).join("")}`,
  transistor: `<path d="M20 34a12 12 0 0 1 24 0v6H20z" fill="${D}"/><path d="M24 40v18M32 40v18M40 40v18" stroke="${M}" stroke-width="3"/>`,
  icchip: `<rect x="12" y="18" width="40" height="28" rx="2" fill="${D}"/><circle cx="17" cy="23" r="2" fill="${M}"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${15 + i * 6.4}" y="12" width="3" height="6" fill="${L}"/><rect x="${15 + i * 6.4}" y="46" width="3" height="6" fill="${L}"/>`).join("")}`,
  usbcplug: `<path d="M2 32h22" stroke="${D}" stroke-width="6"/><rect x="22" y="22" width="24" height="20" rx="4" fill="${D}"/><rect x="46" y="26" width="14" height="12" rx="6" fill="${L}" stroke="${M}" stroke-width="2"/>`,
  usbaplug: `<path d="M2 32h18" stroke="${D}" stroke-width="6"/><rect x="18" y="20" width="22" height="24" rx="3" fill="${D}"/><rect x="40" y="18" width="22" height="28" fill="${L}" stroke="${M}" stroke-width="2"/><rect x="44" y="23" width="14" height="6" fill="${M}"/>`,
  ethplug: `<path d="M2 32h18" stroke="${B}" stroke-width="6"/><rect x="20" y="22" width="34" height="20" rx="2" fill="${S}" opacity=".7" stroke="${M}" stroke-width="2"/><path d="M28 22l14-8" stroke="${M}" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${40 + i * 2.2}" y="26" width="1.4" height="12" fill="${Y}"/>`).join("")}`,
  dpplug: `<path d="M2 32h18" stroke="${D}" stroke-width="6"/><rect x="18" y="20" width="22" height="24" rx="3" fill="${D}"/><path d="M40 20h22v18l-6 6H40z" fill="${L}" stroke="${M}" stroke-width="2"/>`,
  roundplug: `<path d="M2 32h22" stroke="${D}" stroke-width="6"/><circle cx="40" cy="32" r="14" fill="${D}"/><circle cx="40" cy="32" r="7" fill="${L}"/>`,
  wifi: [10, 18, 26].map(r => `<path d="M${32 - r} ${48 - r * .5}a${r} ${r} 0 0 1 ${r * 2} 0" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round" transform="translate(0 ${-r * .3})"/>`).join("") + `<circle cx="32" cy="50" r="4" fill="${B}"/>`,
  folder: `<path d="M4 16h20l5 6h31v32H4z" fill="${Y}"/><path d="M4 24h56v30H4z" fill="#f7c55c"/>`,
  photo: `<rect x="6" y="12" width="52" height="40" rx="4" fill="${W}" stroke="${M}" stroke-width="2"/><path d="M10 48l14-16 10 10 8-8 12 14z" fill="${G}"/><circle cx="44" cy="22" r="5" fill="${Y}"/>`,
  music: `<path d="M24 46V14l26-6v32" fill="none" stroke="${P}" stroke-width="4"/><circle cx="18" cy="46" r="7" fill="${P}"/><circle cx="44" cy="40" r="7" fill="${P}"/>`,
  film: `<rect x="6" y="12" width="52" height="40" rx="3" fill="${D}"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${10 + i * 8}" y="15" width="4" height="4" fill="${W}"/><rect x="${10 + i * 8}" y="45" width="4" height="4" fill="${W}"/>`).join("")}<path d="M27 24v16l13-8z" fill="${R}"/>`,
  doc: `<path d="M14 4h26l10 10v46H14z" fill="${W}" stroke="${M}" stroke-width="2"/><path d="M40 4v10h10" fill="none" stroke="${M}" stroke-width="2"/>${[22, 29, 36, 43].map(y => `<path d="M20 ${y}h24" stroke="${L}" stroke-width="3"/>`).join("")}`,
  typing: `<path d="M14 4h36v56H14z" fill="${W}" stroke="${M}" stroke-width="2"/>${[14, 21, 28].map(y => `<path d="M20 ${y}h24" stroke="${L}" stroke-width="3"/>`).join("")}<path d="M20 35h12" stroke="${L}" stroke-width="3"/><rect x="34" y="31" width="2.5" height="9" fill="${B}"/>`,
  gamepad: `<path d="M14 22h36c8 0 12 8 12 18 0 8-6 12-10 8l-8-8H20l-8 8c-4 4-10 0-10-8 0-10 4-18 12-18z" fill="${D}"/><path d="M14 32h10M19 27v10" stroke="${W}" stroke-width="3"/><circle cx="44" cy="30" r="3" fill="${R}"/><circle cx="50" cy="35" r="3" fill="${G}"/>`,
  browser: `<rect x="4" y="10" width="56" height="44" rx="4" fill="${W}" stroke="${M}" stroke-width="2"/><path d="M4 20h56" stroke="${M}" stroke-width="2"/>${[0, 1, 2].map(i => `<rect x="${8 + i * 14}" y="12" width="12" height="7" rx="2" fill="${[B, Y, G][i]}"/>`).join("")}<rect x="10" y="26" width="44" height="6" rx="2" fill="${L}"/><rect x="10" y="36" width="30" height="12" rx="2" fill="${L}"/>`,
  apps: [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${8 + c * 17}" y="${8 + r * 17}" width="13" height="13" rx="3" fill="${[B, Y, G, R, P, O, S, B, G][r * 3 + c]}"/>`).join("")).join(""),
  play: `<rect x="4" y="12" width="56" height="40" rx="8" fill="${R}"/><path d="M27 23v18l15-9z" fill="#fff"/>`,
  mail: `<rect x="6" y="14" width="52" height="36" rx="3" fill="${W}" stroke="${M}" stroke-width="2"/><path d="M6 16l26 20 26-20" fill="none" stroke="${M}" stroke-width="2"/>`,
  table: `<rect x="6" y="10" width="52" height="44" rx="2" fill="${W}" stroke="${M}" stroke-width="2"/><path d="M6 21h52M6 32h52M6 43h52M22 10v44M40 10v44" stroke="${M}" stroke-width="1.5"/><rect x="6" y="10" width="52" height="11" fill="${G}" opacity=".5"/>`,
  cube: `<path d="M32 6l22 12v26L32 58 10 44V18z" fill="${B}"/><path d="M32 30l22-12M32 30L10 18M32 30v28" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M32 6l22 12-22 12-22-12z" fill="${S}"/>`,
  trash: `<rect x="14" y="16" width="36" height="42" rx="3" fill="${M}"/><rect x="10" y="10" width="44" height="6" rx="2" fill="${D}"/><rect x="26" y="5" width="12" height="5" fill="${D}"/>${[22, 32, 42].map(x => `<path d="M${x} 22v30" stroke="${L}" stroke-width="3"/>`).join("")}`,
  cart: `<path d="M4 10h10l8 32h30l6-22H18" fill="none" stroke="${D}" stroke-width="4" stroke-linejoin="round"/><circle cx="26" cy="52" r="5" fill="${D}"/><circle cx="48" cy="52" r="5" fill="${D}"/>`,
  fan: `<circle cx="32" cy="32" r="26" fill="${D}"/>${[0, 72, 144, 216, 288].map(a => `<path d="M32 32c-4-10 0-18 8-20 2 8-2 16-8 20z" fill="${S}" transform="rotate(${a} 32 32)"/>`).join("")}<circle cx="32" cy="32" r="5" fill="${M}"/>`,
  bolt: `<path d="M36 4L12 36h16l-4 24 26-34H34z" fill="${Y}" stroke="${O}" stroke-width="2"/>`,
  check: `<circle cx="32" cy="32" r="26" fill="${G}"/><path d="M20 33l8 8 16-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: `<circle cx="32" cy="32" r="26" fill="${R}"/><path d="M22 22l20 20M42 22L22 42" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  equal: `<circle cx="32" cy="32" r="26" fill="${M}"/><path d="M20 26h24M20 38h24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  question: `<circle cx="32" cy="32" r="26" fill="${M}"/><text x="32" y="43" text-anchor="middle" font-size="32" font-weight="700" fill="#fff" font-family="Arial">?</text>`,
  hand: `<path d="M22 58V26a4 4 0 0 1 8 0v-6a4 4 0 0 1 8 0v4a4 4 0 0 1 8 0v4a4 4 0 0 1 8 0v18c0 8-6 14-14 14z" fill="#f2c39b" stroke="#b07d55" stroke-width="2"/><path d="M8 18h8M10 10l6 4M10 26l6-2" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,
  dirt: `<rect x="6" y="24" width="52" height="16" rx="2" fill="${D}"/>${[12, 26, 40, 50].map((x, i) => `<circle cx="${x}" cy="${20 + i % 2 * 26}" r="${3 + i % 3}" fill="#8a6a45"/>`).join("")}`,
  screw: `<path d="M32 8v44" stroke="${M}" stroke-width="10"/>${[16, 24, 32, 40, 48].map(y => `<path d="M26 ${y}l12 -4" stroke="${D}" stroke-width="2"/>`).join("")}<rect x="20" y="4" width="24" height="8" rx="3" fill="${L}" stroke="${M}" stroke-width="2"/><path d="M27 8h10" stroke="${D}" stroke-width="2"/>`,
  standoff: `<path d="M24 14h16l4 7v14l-4 7H24l-4-7V21z" fill="${Y}" stroke="#a87412" stroke-width="2"/><circle cx="32" cy="28" r="5" fill="#a87412"/><path d="M32 42v16" stroke="#a87412" stroke-width="6"/>`,
  power24: `<rect x="18" y="6" width="28" height="40" rx="3" fill="${W}" stroke="${M}" stroke-width="2"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${23 + (i % 2) * 10}" y="${10 + Math.floor(i / 2) * 6}" width="8" height="4" fill="${D}"/>`).join("")}${[24, 30, 36, 42].map(x => `<path d="M${x} 46v14" stroke="${[Y, R, D, Y][(x / 6) % 4 | 0]}" stroke-width="3"/>`).join("")}`,
  gaugefull: `<path d="M8 44a24 24 0 0 1 48 0" fill="none" stroke="${L}" stroke-width="8"/><path d="M8 44a24 24 0 0 1 44-12" fill="none" stroke="${R}" stroke-width="8"/><path d="M32 44l16-14" stroke="${D}" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="44" r="5" fill="${D}"/>`,
  rocket: `<path d="M32 4c10 8 14 20 12 34H20C18 24 22 12 32 4z" fill="${L}" stroke="${M}" stroke-width="2"/><circle cx="32" cy="22" r="5" fill="${B}"/><path d="M20 38l-8 10h10M44 38l8 10H42" fill="${R}"/><path d="M26 42l6 16 6-16z" fill="${O}"/>`,
  snail: `<circle cx="30" cy="34" r="16" fill="#c98a4b"/><path d="M30 34m-8 0a8 8 0 1 0 8-8" fill="none" stroke="#8a5a2b" stroke-width="3"/><path d="M8 50h44c4 0 6-4 4-8l-4-8" fill="#9ccf6e"/><path d="M50 34l4-12M54 34l6-10" stroke="${M}" stroke-width="2"/>`,
  sticker: `<rect x="8" y="10" width="48" height="44" rx="4" fill="${L}"/><path d="M30 20l14-2 2 16-8 6z" fill="${Y}"/><path d="M38 40l8-6" stroke="#a87412" stroke-width="2"/>`,
  boardplace: `${boardSz(2)}<path d="M50 6v14m-5-5l5 5 5-5" stroke="${B}" stroke-width="3" fill="none"/>`,
  shield: `<rect x="10" y="10" width="44" height="44" rx="2" fill="${L}" stroke="${M}" stroke-width="2"/>${[0, 1, 2].map(i => `<rect x="16" y="${16 + i * 12}" width="14" height="8" fill="${D}"/>`).join("")}<circle cx="44" cy="22" r="4" fill="${G}"/>`,
  bit: `<rect x="26" y="26" width="12" height="12" rx="2" fill="${S}" stroke="${D}" stroke-width="1.5"/><text x="32" y="58" text-anchor="middle" font-family="Chakra Petch,Arial" font-weight="700" font-size="11" fill="${D}">0/1</text>`,
  byte: Array.from({ length: 8 }, (_, i) => `<rect x="${8 + i * 6.2}" y="28" width="5" height="10" rx="1" fill="${B}"/>`).join("") + `<text x="32" y="58" text-anchor="middle" font-family="Chakra Petch,Arial" font-weight="700" font-size="11" fill="${D}">8 bits</text>`,
  kb: unit("KB", 1), mb: unit("MB", 2), gb: unit("GB", 3), tb: unit("TB", 5),
  lapA: `<rect x="11" y="10" width="42" height="30" rx="3" fill="${D}"/>${scr(14, 13, 36, 24)}<path d="M3 43h58l-4 9H7z" fill="${L}"/><text x="32" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="${D}" font-family="Chakra Petch,Arial">A</text>`,
  lapB: `<rect x="11" y="10" width="42" height="30" rx="3" fill="${D}"/>${scr(14, 13, 36, 24)}<path d="M3 43h58l-4 9H7z" fill="${L}"/><text x="32" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="${D}" font-family="Chakra Petch,Arial">B</text>`,
  brain: `<path d="M22 12c-8 0-12 6-12 12-4 2-6 6-4 12 0 6 6 10 12 10 2 4 8 6 14 4V12c-2-2-6-2-10 0z" fill="#f29bb8"/><path d="M42 12c8 0 12 6 12 12 4 2 6 6 4 12 0 6-6 10-12 10-2 4-8 6-14 4V12c2-2 6-2 10 0z" fill="#f7b3c9"/><path d="M32 12v40M18 26c4 0 6 3 6 6M46 26c-4 0-6 3-6 6" stroke="#c4607f" stroke-width="2" fill="none"/>`,
  palette: `<path d="M32 6C16 6 6 18 6 32s12 26 26 26c4 0 6-3 4-7-2-5 1-8 6-8h6c6 0 10-4 10-10C58 18 46 6 32 6z" fill="${Y}"/>${[[20, 24, R], [30, 16, B], [42, 20, G], [18, 38, P]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join("")}`
};
const PHOTO = { R1: "ram_ddr4_kit", R2: "ram_ddr4_kit", R3: "ram_ddr4_stick", R4: "ram_ddr5_kit", R5: "ram_ddr5_kit", R6: "ram_ddr5_kit",
  S1: "hdd", S2: "hdd", S3: "sata_ssd", S4: "sata_ssd", S5: "nvme_ssd", S6: "nvme_ssd", S7: "nvme_ssd", G1: "gpu_2fan", G2: "gpu_3fan", G3: "gpu_3fan",
  C1: "cable_hdmi", C2: "cable_displayport", C3: "cable_usbc_c", C4: "cable_usbc_a", C5: "cable_ethernet", C6: "cable_sata" };
// first match wins; [regex, icon key or "photo:file"]
const RULES = [
  [/^S3 SATA SSD \+ C6/, "photo:sata_ssd"],
  [/^([RSGC][1-7])\b/, m => "photo:" + PHOTO[m[1]]],
  [/^HDMI cable$/, "photo:cable_hdmi"], [/^DisplayPort cable$/, "photo:cable_displayport"], [/^Ethernet cable$/, "photo:cable_ethernet"], [/^SATA data cable$/, "photo:cable_sata"],
  [/^Hard disk drive|^HDD|\(HDD\)$/, "hdd"], [/^SATA SSD/, "ssd"], [/^NVMe SSD/, "nvme"], [/^RAM stick$/, "ram"],
  [/small, oval plug/, "usbcplug"], [/wide, flat rectangle plug/, "usbaplug"], [/clear plastic plug/, "ethplug"], [/one corner cut off/, "dpplug"], [/round plug/, "roundplug"],
  [/^Smartphone/, "smartphone"], [/^Tablet/, "tablet"], [/^Laptop$/, "laptop"], [/^Desktop/, "desktop"], [/^Server/, "server"], [/^Embedded/, "microwave"],
  [/^Keyboard|keyboard is/, "keyboard"], [/^Mouse|mouse is/, "mouse"], [/^Microphone/, "microphone"], [/^Webcam/, "webcam"], [/^Scanner/, "scanner"], [/^Touchpad/, "touchpad"],
  [/^Monitor|monitor is too big/, "monitor"], [/^Speakers/, "speakers"], [/^Printer/, "printer"], [/^Headphones/, "headphones"], [/^Projector/, "projector"],
  [/^Both input and output/, "printscan"], [/^Only input/, "keyboard"], [/^Only output/, "monitor"], [/^Neither/, "cross"],
  [/^CPU$/, "cpu"], [/^GPU$/, "gpuchip"], [/^NPU$/, "npu"], [/^TPU$/, "tpu"], [/^RAM$/, "ram"], [/^Storage \(SSD/, "ssd"], [/^Motherboard$/, "board"],
  [/^Power supply/, "psu"], [/^Graphics card \(GPU\)/, "gpu"],
  [/^Vacuum tubes/, "vacuum"], [/^Transistors/, "transistor"], [/^Integrated circuits/, "icchip"], [/^Microprocessors/, "micro"],
  [/^ATX$|^Only ATX/, "atx"], [/^Micro-ATX/, "matx"], [/^Mini-ITX|^Only Mini-ITX/, "itx"], [/^All three|^All of them|They all fit/, "check"], [/^None of them/, "cross"],
  [/^CPU socket/, "sock"], [/^RAM slots/, "ramslot"], [/^PCIe x16/, "pcieslot"], [/^M\.2 slot/, "m2slot"], [/^SATA ports/, "sataport"], [/^24-pin/, "power24"], [/^Back panel/, "shield"],
  [/^Screw the standoffs/, "standoff"], [/^Place the motherboard/, "boardplace"], [/^Screw the motherboard/, "screw"], [/^Plug in the 24-pin/, "power24"],
  [/keep the motherboard from touching/, "standoff"], [/make the computer faster|faster/, "bolt"], [/internet/, "wifi"], [/cool/, "fan"],
  [/connects all the parts/, "board"], [/keeps all your files|[Ss]torage for your saved|stores more files/, "folder"], [/pictures on the screen|size of the monitor/, "monitor"], [/speed of the fans/, "fan"],
  [/game you are playing|gamer/i, "gamepad"], [/browser tabs/, "browser"], [/song playing/, "music"], [/essay you are typing/, "typing"], [/^Photos you saved/, "photo"],
  [/^Apps installed/, "apps"], [/finished essay|writing essays/, "doc"], [/^Movies you downloaded|video editor|4K movies/, "film"],
  [/^Bit$/, "bit"], [/^Byte$/, "byte"], [/Kilobyte/, "kb"], [/Megabyte/, "mb"], [/Gigabyte/, "gb"], [/Terabyte/, "tb"],
  [/only in RAM/, "ram"], [/SSD was full/, "ssd"], [/graphics card broke/, "gpu"], [/keyboard was unplugged/, "keyboard"],
  [/notch is in a different place/, "ram"], [/slot is dirty/, "dirt"], [/Push harder/, "hand"], [/too small/, "ram"],
  [/^Laptop A/, "lapA"], [/^Laptop B/, "lapB"], [/^They are the same|same speed|all the same/, "equal"],
  [/fits in the RAM slot/, "ram"], [/fits in the M\.2 slot/, "nvme"], [/^Yes, it fits/, "check"], [/^No, it does not fit/, "cross"],
  [/drive is almost full/, "gaugefull"], [/apps start by themselves/, "apps"], [/old, slow HDD/, "hdd"], [/sticker/, "sticker"],
  [/Delete or move/, "trash"], [/Buy a new laptop/, "laptop"], [/Buy more RAM/, "ram"], [/Buy a graphics card/, "gpu"],
  [/main brain/, "brain"], [/thousands of small math|thousands of small calc/, "gpuchip"], [/AI chip in phones/, "smartphone"], [/Google's AI chip/, "server"],
  [/^Integrated graphics/, "cpu"], [/^Dedicated graphics/, "gpu"], [/^A power supply/, "psu"], [/^An NVMe SSD/, "nvme"],
  [/^Memory on the graphics card/, "gpu"], [/^No\. Laptops/, "laptop"], [/USB port/, "usbaplug"],
  [/3D animator|3D models|3D games/, "cube"], [/only writes emails/, "mail"], [/watches videos/, "play"], [/spreadsheets/, "table"],
  [/^Buy G1 and plug/, "gpu"], [/^Buy G1 and keep/, "board"], [/^Buy R6/, "photo:ram_ddr5_kit"], [/^Buy S7/, "photo:nvme_ssd"],
  [/^Input/, "keyboard"], [/^Output/, "monitor"], [/^Needs a strong/, "gpu"], [/^Integrated graphics is enough/, "cpu"], [/^RAM \(used/, "ram"], [/^Storage \(saved/, "ssd"],
  [/^SATA port \+/, "sataport"]
];
function iconFor(text) {
  for (const [re, k] of RULES) { const m = String(text).match(re); if (m) return typeof k === "function" ? k(m) : k; }
  return null;
}
function iconHTML(key, cls) {
  if (!key) return "";
  if (key.startsWith("photo:")) return `<img class="${cls || "ic"} ph" src="img/${key.slice(6)}.jpg" alt="">`;
  if (!I[key]) return "";
  return `<svg class="${cls || "ic"}" viewBox="0 0 64 64" aria-hidden="true">${I[key]}</svg>`;
}
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fe0ff"/><stop offset="1" stop-color="#3d7be0"/></linearGradient></defs></svg>`;
/* avatars: simple faces from a name */
const SKIN = ["#f5d0b0", "#e8b48f", "#c98e62", "#a86d45", "#7a4a2c"], HAIR = ["#2b1d14", "#5a3a1e", "#c78b3c", "#1c1c1c", "#8a3a1e", "#e0c068"], SHIRT = [B, R, G, P, O, "#2aa5a0", Y];
function avatar(name) {
  let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const adult = /^(Mr|Ms|Mrs|Coach)\b/.test(name), sk = SKIN[h % 5], hr = HAIR[(h >> 3) % 6], sh = SHIRT[(h >> 6) % 7], style = (h >> 9) % 3;
  const hair = style === 0 ? `<path d="M14 28c0-12 8-18 18-18s18 6 18 18c-4-6-10-8-18-8s-14 2-18 8z" fill="${hr}"/>`
    : style === 1 ? `<path d="M12 34c-2-16 8-24 20-24s22 8 20 24c-2-2-2-12-6-14-6 2-20 2-28 0-4 2-4 12-6 14z" fill="${hr}"/><path d="M12 34c0 10 2 18 4 22h-6c-2-8-2-16 2-22zM52 34c0 10-2 18-4 22h6c2-8 2-16-2-22z" fill="${hr}"/>`
    : `<circle cx="32" cy="18" r="14" fill="${hr}"/>`;
  return `<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#dfeee7"/><path d="M10 64c2-12 10-18 22-18s20 6 22 18z" fill="${sh}"/>${style === 2 ? hair : ""}<circle cx="32" cy="30" r="15" fill="${sk}"/>${style !== 2 ? hair : ""}<circle cx="26" cy="31" r="2" fill="${D}"/><circle cx="38" cy="31" r="2" fill="${D}"/><path d="M27 37q5 4 10 0" stroke="${D}" stroke-width="2" fill="none" stroke-linecap="round"/>${adult && h % 2 ? `<circle cx="26" cy="31" r="5" fill="none" stroke="${D}" stroke-width="1.6"/><circle cx="38" cy="31" r="5" fill="none" stroke="${D}" stroke-width="1.6"/><path d="M31 31h2" stroke="${D}" stroke-width="1.6"/>` : ""}</svg>`;
}
const api = { I, iconFor, iconHTML, DEFS, avatar };
if (typeof module !== "undefined") module.exports = api; else root.Icons = api;
})(this);

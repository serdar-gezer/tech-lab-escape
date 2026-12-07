/* Animated scenes: the opening story (door slams and the lock breaks), room banners, door-opening, burst, confetti. */
(function (root) {
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function doorHalves(x, y, w, h, cls) {
  const half = w / 2, panel = (px, side) => `<g class="${cls} ${side}"><rect x="${px}" y="${y}" width="${half}" height="${h}" fill="url(#steel)" stroke="#1a2226" stroke-width="2"/>
    <rect x="${px + half * .18}" y="${y + h * .12}" width="${half * .64}" height="${h * .3}" rx="4" fill="#9fd8f0" opacity=".55" stroke="#1a2226" stroke-width="2"/>
    <path d="M${px + half * .22} ${y + h * .38}l${half * .3} ${-h * .22}" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>
    ${[0.55, 0.7, 0.85].map(t => `<path d="M${px + 8} ${y + h * t}h${half - 16}" stroke="#56636b" stroke-width="3"/>`).join("")}
    <rect x="${side === "l" ? px + half - 10 : px + 4}" y="${y + h * .45}" width="6" height="${h * .12}" rx="3" fill="#2a3338"/></g>`;
  return panel(x, "l") + panel(x + half, "r");
}
const DEFS = `<defs><linearGradient id="steel" x1="0" x2="1"><stop offset="0" stop-color="#8d99a0"/><stop offset=".5" stop-color="#c3ccd1"/><stop offset="1" stop-color="#7e8a91"/></linearGradient>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16473a"/><stop offset="1" stop-color="#0b2b22"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#ff5b4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff5b4a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sun"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffd76a"/><stop offset="1" stop-color="#ffb43d" stop-opacity="0"/></radialGradient></defs>`;

function storySVG() {
  const desks = [60, 600].map(x => `<g><rect x="${x}" y="330" width="150" height="14" fill="#2a1f17"/><rect x="${x + 10}" y="344" width="10" height="60" fill="#1d1510"/><rect x="${x + 130}" y="344" width="10" height="60" fill="#1d1510"/>
    <rect x="${x + 30}" y="262" width="90" height="60" rx="4" fill="#111a17"/><rect x="${x + 36}" y="268" width="78" height="48" fill="#1f6d8f" class="crt"/><rect x="${x + 68}" y="322" width="14" height="10" fill="#111a17"/></g>`).join("");
  const sparks = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, dx = Math.cos(a) * 40, dy = Math.sin(a) * 40; return `<path class="spark" style="--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;animation-delay:${(2.2 + i * .04).toFixed(2)}s" d="M560 200l${(dx / 8).toFixed(1)} ${(dy / 8).toFixed(1)}" stroke="${i % 2 ? "#ffd84a" : "#fff"}" stroke-width="3" stroke-linecap="round"/>`; }).join("");
  return `<svg class="scene" viewBox="0 0 800 450" role="img" aria-label="The computer lab door slams shut and the lock breaks">${DEFS}
  <rect width="800" height="450" fill="url(#wall)"/>
  <rect y="400" width="800" height="50" fill="#0a1d17"/><path d="M0 400h800" stroke="#1f5a48" stroke-width="3"/>
  ${[120, 400, 680].map((x, i) => `<rect class="lamp" style="animation-delay:${2.3 + i * .15}s" x="${x - 50}" y="0" width="100" height="10" fill="#e8fff4"/><path class="beam" style="animation-delay:${2.3 + i * .15}s" d="M${x - 50} 10h100l60 390H${x - 110}z" fill="#e8fff4" fill-opacity=".07"/>`).join("")}
  <rect x="290" y="70" width="220" height="34" rx="4" fill="#0c1512"/><text x="400" y="94" text-anchor="middle" font-family="Chakra Petch,Arial" font-weight="700" font-size="20" fill="#9fe8c4">COMPUTER LAB</text>
  <rect x="280" y="110" width="240" height="290" fill="#0a1310"/>
  <rect x="290" y="118" width="220" height="282" fill="#123c30"/><circle cx="400" cy="200" r="70" fill="#ffd76a" opacity=".18" class="outside"/>
  <clipPath id="dway"><rect x="290" y="118" width="220" height="282"/></clipPath><g clip-path="url(#dway)">${doorHalves(290, 118, 220, 282, "dh")}</g>
  <rect x="270" y="104" width="260" height="10" fill="#3d4a50"/><rect x="270" y="104" width="10" height="296" fill="#3d4a50"/><rect x="520" y="104" width="10" height="296" fill="#3d4a50"/>
  <g class="pad"><rect x="540" y="170" width="44" height="74" rx="6" fill="#20292d" stroke="#58656c" stroke-width="2"/>
    <rect x="546" y="178" width="32" height="16" rx="2" fill="#081210"/><text class="k-open" x="562" y="190" text-anchor="middle" font-size="9" font-weight="700" fill="#3fe08a" font-family="Arial">OPEN</text><text class="k-lock" x="562" y="190" text-anchor="middle" font-size="8" font-weight="700" fill="#ff5b4a" font-family="Arial">LOCKED</text>
    ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${548 + c * 10}" y="${200 + r * 12}" width="7" height="8" rx="1" fill="#58656c"/>`).join("")).join("")}</g>
  ${sparks}<circle class="smoke" cx="562" cy="168" r="10" fill="#aab4b8"/>
  <g class="alarm"><circle cx="400" cy="56" r="40" fill="url(#glow)"/><rect x="388" y="46" width="24" height="16" rx="8" fill="#ff5b4a"/></g>
  ${desks}
  <g class="kid"><circle cx="400" cy="330" r="22" fill="#1b1410"/><path d="M360 420c4-40 18-62 40-62s36 22 40 62z" fill="#1b1410"/><path d="M380 322q20-26 40 0" fill="#1b1410"/></g>
  <text class="bang" x="400" y="250" text-anchor="middle" font-family="Chakra Petch,Arial" font-weight="700" font-size="64" fill="#ffd84a" stroke="#7a3d00" stroke-width="3">SLAM!</text>
  </svg>`;
}
const STORY = ["3:15 PM. Everyone has left the computer lab... except you.", "SLAM! The door shuts. The smart lock sparks and breaks!",
  "The door is LOCKED. The only way out is through five rooms of hardware puzzles.", "Solve every room to escape. Good luck, technician!"];
function showStory(ov, done) {
  ov.innerHTML = `<div class="story-wrap">${storySVG()}<div class="caps">${STORY.map((t, i) => `<p class="cap" style="animation-delay:${[0.4, 2.0, 3.8, 5.6][i]}s">${esc(t)}</p>`).join("")}</div>
    <div class="foot" style="justify-content:center"><button class="btn ghost" id="stSkip">Skip</button><button class="btn go-late" id="stGo">Start the escape</button></div></div>`;
  ov.classList.remove("hidden"); ov.classList.add("dark");
  const end = () => { ov.classList.add("hidden"); ov.classList.remove("dark"); ov.innerHTML = ""; done(); };
  ov.querySelector("#stSkip").onclick = end; ov.querySelector("#stGo").onclick = end;
}

const BANNER = [["cable_usbc_a", "cable_hdmi", "cable_ethernet", "keyboard", "microphone", "webcam", "monitor", "cable_displayport"],
  ["motherboard", "cpu", "dimm", "pcie", "atx24", "sataport", "m2", "psu"],
  ["ram_ddr4_kit", "ram_ddr5_kit", "ram_ddr4_stick", "dimm", "ram", "ram_ddr4_kit", "ram_ddr5_kit", "ram_ddr4_stick"],
  ["hdd", "sata_ssd", "nvme_ssd", "cable_sata", "hdd", "sata_ssd", "nvme_ssd", "m2"],
  ["gpu_2fan", "gpu_3fan", "cpu", "monitor", "gpu_3fan", "pcie", "gpu_2fan", "monitor"]];
function banner(r, name, color, big) {
  const Ic = root.Icons, keys = BANNER[r - 1];
  const items = keys.filter(k => Ic.has(k)).map((k, i) => `<span class="fl" style="left:${38 + i * 7.4}%;top:${[14, 50, 22, 58, 10, 46, 26, 56][i]}%;animation-delay:${(i * .35).toFixed(2)}s">${Ic.iconHTML(k, "bic")}</span>`).join("");
  return `<div class="banner ${big ? "big" : ""}" style="--c:${color}">${items}<div class="bt"><span>ROOM ${r}</span><b>${esc(name)}</b></div></div>`;
}
function doorScene(color, final) {
  return `<svg class="doorsc ${final ? "final" : ""}" viewBox="0 0 320 190" role="img" aria-label="The door opens">${DEFS}
  <rect width="320" height="190" fill="#0d3327"/>
  <rect x="90" y="20" width="140" height="170" fill="${final ? "#8fd3ff" : color}"/>
  ${final ? `<circle cx="160" cy="80" r="60" fill="url(#sun)"/><path d="M90 160q70-30 140 0v30H90z" fill="#5cc26b"/>` : `<circle cx="160" cy="100" r="70" fill="#fff" opacity=".35" class="pulse"/>`}
  <g class="rays">${Array.from({ length: 9 }, (_, i) => `<path d="M160 100L${100 + i * 15} 190" stroke="#fff" stroke-opacity=".25" stroke-width="6"/>`).join("")}</g>
  <clipPath id="dway2"><rect x="90" y="20" width="140" height="170"/></clipPath><g clip-path="url(#dway2)">${doorHalves(90, 20, 140, 170, "od")}</g>
  <rect x="82" y="12" width="156" height="8" fill="#3d4a50"/><rect x="82" y="12" width="8" height="178" fill="#3d4a50"/><rect x="230" y="12" width="8" height="178" fill="#3d4a50"/>
  <g class="pad"><rect x="246" y="80" width="26" height="40" rx="4" fill="#20292d"/><rect x="250" y="86" width="18" height="9" fill="#081210"/><text x="259" y="93" text-anchor="middle" font-size="6" font-weight="700" fill="#3fe08a" font-family="Arial">OPEN</text></g>
  </svg>`;
}
function burst(el) {
  const r = el.getBoundingClientRect(), cols = ["#2fd171", "#f2b33d", "#3d7be0", "#ff6b5b", "#c58bff"];
  for (let i = 0; i < 18; i++) {
    const d = document.createElement("i"), a = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 90;
    d.className = "bit"; d.style.left = r.left + r.width / 2 + "px"; d.style.top = r.top + r.height / 2 + "px";
    d.style.setProperty("--dx", Math.cos(a) * dist + "px"); d.style.setProperty("--dy", Math.sin(a) * dist - 40 + "px"); d.style.background = cols[i % 5];
    document.body.appendChild(d); setTimeout(() => d.remove(), 1000);
  }
}
function confetti() {
  const cols = ["#2fd171", "#f2b33d", "#3d7be0", "#ff6b5b", "#c58bff", "#fff"];
  for (let i = 0; i < 80; i++) {
    const d = document.createElement("i"); d.className = "conf";
    d.style.left = Math.random() * 100 + "vw"; d.style.background = cols[i % 6]; d.style.animationDelay = Math.random() * 1.2 + "s";
    d.style.setProperty("--x", (Math.random() * 160 - 80) + "px"); d.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    document.body.appendChild(d); setTimeout(() => d.remove(), 4200);
  }
}
const ROBOT = `<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#dfeee7"/><path d="M32 6v8" stroke="#5d6b72" stroke-width="3"/><circle cx="32" cy="6" r="3.5" fill="#ff6b5b" class="blink"/><rect x="14" y="14" width="36" height="28" rx="8" fill="#c9d3d8" stroke="#5d6b72" stroke-width="2"/><rect x="19" y="20" width="26" height="14" rx="5" fill="#26332e"/><circle cx="26" cy="27" r="3" fill="#2fd171"/><circle cx="38" cy="27" r="3" fill="#2fd171"/><path d="M14 64c0-10 8-18 18-18s18 8 18 18z" fill="#3d7be0"/></svg>`;
const api = { showStory, banner, doorScene, burst, confetti, ROBOT };
root.Scenes = api;
})(this);

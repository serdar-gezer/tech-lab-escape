{
const { ROOMS, CATALOG, NAMES } = Puzzles;
const Ic = Icons;
document.body.insertAdjacentHTML("afterbegin", Ic.DEFS);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const N = Codes.ROOM_SIZE;

/* ---------- seeded random ---------- */
function makeR(seed) {
  let s = seed % 2147483647 || 7;
  const next = () => (s = s * 16807 % 2147483647) / 2147483647;
  const R = {
    next, int: (a, b) => a + Math.floor(next() * (b - a + 1)), pick: a => a[Math.floor(next() * a.length)],
    shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  };
  return R;
}
function buildRoom(student, r) {
  const R = makeR(Codes.fnv("room|" + student + "|" + r));
  const room = ROOMS[r - 1];
  const bonus = R.shuffle(room.bonus).slice(0, Codes.BONUS);
  return [...room.main, ...bonus].map(g => {
    const p = g(R);
    // shuffle display order once, deterministically
    if (p.opts && p.kind === "mc") { p.order = R.shuffle(p.opts.map((_, i) => i)); }
    if (p.kind === "multi") p.order = p.opts.map((_, i) => i);
    if (p.kind === "order") p.pool = R.shuffle(p.items.map((_, i) => i));
    if (p.kind === "match") p.rights = R.shuffle(p.pairs.map((_, i) => i));
    return p;
  });
}

/* ---------- state ---------- */
let S = null; // {student, rooms:{r:{i, main, bonus, tries:{}, phase, done, code}}}
const blank = () => ({ i: 0, main: 0, bonus: 0, tries: {}, phase: "play", done: false, code: null, missed: [] });
function save() { try { localStorage.setItem("tle:" + S.student, JSON.stringify(S)); localStorage.setItem("tle:last", S.student); } catch (e) {} }
function load(student) {
  let d = null;
  try { d = JSON.parse(localStorage.getItem("tle:" + student) || "null"); } catch (e) {}
  return d && d.student === student ? d : { student, rooms: {} };
}
const roomState = r => (S.rooms[r] = S.rooms[r] || blank());
const isOpen = r => r === 1 || (S.rooms[r - 1] && S.rooms[r - 1].done);
window.claude?.hot?.snapshot?.(() => S || {});

/* ---------- pictures ---------- */
function boardSVG() {
  const holes = (x, y, cols, rows, dx, dy, r) => { let o = ""; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) o += `<circle cx="${x + i * dx}" cy="${y + j * dy}" r="${r}"/>`; return o; };
  const ramSlot = x => `<rect x="${x}" y="36" width="11" height="170" rx="2" fill="#1b1b1f"/><rect x="${x + 3}" y="40" width="5" height="162" fill="#3a3a44"/><rect x="${x - 1}" y="30" width="13" height="10" rx="2" fill="#e8e8e8"/><rect x="${x - 1}" y="202" width="13" height="10" rx="2" fill="#e8e8e8"/>`;
  const sataPort = (x, y) => `<path d="M${x} ${y}h26v14h-26z" fill="#2b2b33"/><path d="M${x + 4} ${y + 4}h16v3h-12v3h-4z" fill="#c9c9cf"/>`;
  return `<svg viewBox="0 0 420 430" role="img" aria-label="A motherboard seen from above">
  <defs><pattern id="tr" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 14h10l6-6h12M14 28v-8l6-6" stroke="#1d7a58" stroke-width="1.4" fill="none"/></pattern></defs>
  <rect x="4" y="4" width="412" height="422" rx="10" fill="#14573f" stroke="#0a3326" stroke-width="3"/>
  <rect x="4" y="4" width="412" height="422" rx="10" fill="url(#tr)" opacity=".7"/>
  ${holes(18, 18, 2, 2, 384, 394, 5).replace(/<circle/g, '<circle fill="#c9a24a"')}
  <g data-part="io" data-name="the back panel ports"><rect x="12" y="34" width="44" height="190" rx="4" fill="#8d959c"/><rect x="18" y="44" width="32" height="26" rx="3" fill="#3d4349"/><rect x="18" y="80" width="32" height="40" rx="3" fill="#3d4349"/><rect x="18" y="130" width="32" height="30" rx="3" fill="#3d4349"/><circle cx="26" cy="186" r="6" fill="#7bc142"/><circle cx="42" cy="186" r="6" fill="#e57ba7"/><circle cx="34" cy="206" r="6" fill="#4a90d9"/></g>
  <g data-part="cpu" data-name="the CPU socket"><rect x="128" y="46" width="110" height="110" rx="6" fill="#c7c9cc"/><rect x="138" y="56" width="90" height="90" rx="3" fill="#3a3c40"/><g fill="#c9a24a">${holes(146, 64, 10, 10, 8.4, 8.4, 1.5)}</g><path d="M128 52l-8 -8h12z" fill="#c9a24a"/></g>
  <g data-part="ram" data-name="the RAM slots">${[262, 280, 298, 316].map(ramSlot).join("")}</g>
  <g data-part="power24" data-name="the 24-pin power connector"><rect x="356" y="48" width="30" height="132" rx="3" fill="#f2f2f2"/><g fill="#1b1b1f">${holes(366, 56, 2, 12, 10, 10.4, 3.2)}</g></g>
  <g data-part="m2" data-name="the M.2 slot"><rect x="112" y="214" width="12" height="20" rx="2" fill="#1b1b1f"/><rect x="124" y="219" width="150" height="10" rx="2" fill="#2d6b52" stroke="#3d8f6e"/><circle cx="282" cy="224" r="6" fill="#c9c9cf"/><circle cx="282" cy="224" r="2.5" fill="#555"/></g>
  <g data-part="pcie" data-name="the PCIe x16 slot (for a graphics card)"><rect x="70" y="262" width="250" height="16" rx="3" fill="#1b1b1f"/><rect x="74" y="266" width="242" height="8" fill="#3a3a44"/><rect x="314" y="258" width="16" height="24" rx="3" fill="#e8e8e8"/></g>
  <g data-part="pcie1" data-name="a small PCIe x1 slot"><rect x="70" y="314" width="56" height="14" rx="3" fill="#1b1b1f"/><rect x="74" y="318" width="48" height="6" fill="#3a3a44"/></g>
  <g data-part="chipset" data-name="the chipset (under a metal heatsink)"><rect x="232" y="318" width="74" height="62" rx="6" fill="#59626b"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${238 + i * 11}" y="324" width="6" height="50" rx="2" fill="#7c8791"/>`).join("")}</g>
  <g data-part="sata" data-name="the SATA ports">${sataPort(348, 300)}${sataPort(380, 300)}${sataPort(348, 324)}${sataPort(380, 324)}</g>
  <g data-part="fan" data-name="a fan header (for a case fan)"><rect x="150" y="16" width="26" height="10" rx="2" fill="#f2f2f2"/></g>
  </svg>`;
}
function backSVG() {
  const usbA = (x, y, blue) => `<rect x="${x}" y="${y}" width="34" height="14" rx="2" fill="#d9dde0" stroke="#7d868d"/><rect x="${x + 4}" y="${y + 3}" width="26" height="5" fill="${blue ? "#2f6fdb" : "#202326"}"/>`;
  const dp = (x, y) => `<path d="M${x} ${y}h30v12l-5 5h-25z" fill="#d9dde0" stroke="#7d868d"/><rect x="${x + 4}" y="${y + 4}" width="21" height="6" fill="#202326"/>`;
  const hdmi = (x, y) => `<path d="M${x} ${y}h34v9l-5 6h-24l-5 -6z" fill="#d9dde0" stroke="#7d868d"/><rect x="${x + 5}" y="${y + 4}" width="24" height="5" fill="#202326"/>`;
  return `<svg viewBox="0 0 420 400" role="img" aria-label="The back of a desktop computer">
  <rect x="10" y="6" width="400" height="388" rx="12" fill="#2a2f34" stroke="#15181b" stroke-width="3"/>
  <g data-part="psu" data-name="the power supply (the power cable goes here)"><rect x="24" y="18" width="372" height="74" rx="6" fill="#3b4147"/><circle cx="330" cy="55" r="30" fill="#24282c"/>${[10, 18, 26].map(r => `<circle cx="330" cy="55" r="${r}" fill="none" stroke="#596068" stroke-width="2"/>`).join("")}<rect x="50" y="38" width="44" height="34" rx="4" fill="#15181b"/><rect x="60" y="46" width="6" height="16" fill="#8d959c"/><rect x="72" y="46" width="6" height="16" fill="#8d959c"/><rect x="66" y="40" width="6" height="8" fill="#8d959c"/></g>
  <rect x="34" y="106" width="150" height="206" rx="4" fill="#5c646b"/>
  <g data-part="usbc" data-name="the USB-C port"><rect x="48" y="120" width="30" height="11" rx="5.5" fill="#202326" stroke="#9aa3aa"/></g>
  <g data-part="mbhdmi" data-name="the HDMI port on the motherboard"><g>${hdmi(100, 118)}</g></g>
  <g data-part="usb2" data-name="black USB 2.0 ports (slower)">${usbA(46, 146, 0)}${usbA(100, 146, 0)}</g>
  <g data-part="usb3" data-name="blue USB 3.0 ports (faster)">${usbA(46, 172, 1)}${usbA(100, 172, 1)}</g>
  <g data-part="eth" data-name="the Ethernet port"><rect x="48" y="200" width="32" height="28" rx="2" fill="#d9dde0" stroke="#7d868d"/><path d="M53 205h22v14h-6v5h-10v-5h-6z" fill="#202326"/></g>
  <g data-part="audio" data-name="the audio jacks">${[["#7bc142", 60], ["#e57ba7", 96], ["#4a90d9", 132]].map(([c, x]) => `<circle cx="${x}" cy="270" r="11" fill="${c}"/><circle cx="${x}" cy="270" r="4" fill="#15181b"/>`).join("")}</g>
  <g data-part="fan" data-name="the case fan">${`<circle cx="300" cy="200" r="70" fill="#202326"/>` + [20, 36, 52, 66].map(r => `<circle cx="300" cy="200" r="${r}" fill="none" stroke="#4a5158" stroke-width="3"/>`).join("") + `<path d="M230 200h140M300 130v140" stroke="#4a5158" stroke-width="3"/>`}</g>
  <g data-part="gpu" data-name="the graphics card ports"><rect x="34" y="326" width="350" height="40" rx="4" fill="#9aa3aa"/><rect x="40" y="332" width="12" height="28" rx="3" fill="#6b747b"/>${dp(70, 337)}${dp(116, 337)}${dp(162, 337)}${hdmi(210, 338)}<path d="M258 334h118v24h-118z" fill="#7d868d"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${264 + i * 11}" y="338" width="6" height="16" rx="2" fill="#5c646b"/>`).join("")}</g>
  </svg>`;
}

/* ---------- map ---------- */
const ICONS = [
  `<path d="M4 17h14" stroke="currentColor" stroke-width="4"/><rect x="18" y="9" width="16" height="16" rx="2" fill="currentColor"/><rect x="34" y="12" width="8" height="10" fill="currentColor" opacity=".6"/><path d="M42 14h4M42 20h4" stroke="currentColor" stroke-width="2"/>`,
  `<rect x="6" y="3" width="42" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="14" y="9" width="12" height="12" fill="currentColor"/><path d="M32 8v16M36 8v16M40 8v16" stroke="currentColor" stroke-width="2"/>`,
  `<rect x="3" y="9" width="48" height="14" rx="2" fill="currentColor"/><path d="M8 23v6M14 23v6M20 23v6M30 23v6M36 23v6M42 23v6" stroke="currentColor" stroke-width="2"/><rect x="9" y="12" width="8" height="8" fill="#16241f"/><rect x="23" y="12" width="8" height="8" fill="#16241f"/><rect x="37" y="12" width="8" height="8" fill="#16241f"/>`,
  `<rect x="8" y="3" width="38" height="28" rx="4" fill="currentColor"/><circle cx="24" cy="17" r="9" fill="#16241f"/><circle cx="24" cy="17" r="3" fill="currentColor"/><path d="M30 25l10-10" stroke="#16241f" stroke-width="3"/>`,
  `<rect x="2" y="7" width="46" height="20" rx="3" fill="currentColor"/><circle cx="16" cy="17" r="7" fill="#16241f"/><circle cx="34" cy="17" r="7" fill="#16241f"/><path d="M48 9h4v16h-4" stroke="currentColor" stroke-width="2" fill="none"/>`];

function mapHTML(preview) {
  const chips = ROOMS.map((rm, k) => {
    const r = k + 1, st = preview ? null : S.rooms[r];
    const open = preview ? r === 1 : isOpen(r), done = st && st.done;
    const cls = done ? "done" : open ? "open" : "locked";
    let status = "Locked";
    if (done) status = `<span class="code">${esc(st.code)}</span><br>${st.main}/${N} first try${st.bonus ? ` + ${st.bonus} bonus` : ""}`;
    else if (open) status = st && st.i ? `In progress: puzzle ${Math.min(st.i + 1, N)} of ${N}` : "Open: start here";
    else status = `Needs Room ${r - 1} exit code`;
    return `<button class="chip ${cls}" style="--c:${rm.color}" data-room="${r}" ${preview ? 'tabindex="-1"' : ""}>
      <svg class="ico" viewBox="0 0 54 34" style="color:${rm.color}" aria-hidden="true">${ICONS[k]}</svg><span class="num">ROOM ${r}</span><b>${esc(rm.name)}</b><small>${esc(rm.topic)}</small><span class="st">${status}</span></button>`;
  }).join("");
  return `<svg class="traces" id="traces"></svg><div class="chips">${chips}</div>`;
}
function drawTraces(map) {
  const svg = map.querySelector("#traces"), chips = [...map.querySelectorAll(".chip")];
  if (!svg || !chips.length) return;
  const box = map.getBoundingClientRect();
  let d = "", lit = "";
  const openN = chips.filter(c => !c.classList.contains("locked")).length;
  for (let i = 0; i < chips.length - 1; i++) {
    const a = chips[i].getBoundingClientRect(), b = chips[i + 1].getBoundingClientRect();
    const ax = a.left + a.width / 2 - box.left, ay = a.top + a.height / 2 - box.top, bx = b.left + b.width / 2 - box.left, by = b.top + b.height / 2 - box.top;
    const seg = Math.abs(ay - by) < 4 ? `M${ax} ${ay}H${bx}` : `M${ax} ${ay}V${(ay + by) / 2}H${bx}V${by}`;
    d += seg; if (i < openN - 1) lit += seg;
  }
  svg.innerHTML = `<path d="${d}" stroke="#c9a24a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><path d="${d}" stroke="#ffe7a8" stroke-width="1.5" fill="none" stroke-dasharray="2 10" opacity=".5"/>${lit ? `<path class="current" d="${lit}" stroke="#7dffb0" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="14 22"/>` : ""}`;
}
const tro = new ResizeObserver(() => document.querySelectorAll(".map").forEach(drawTraces));

function showMap() {
  $("#loginView").classList.add("hidden"); $("#roomView").classList.add("hidden");
  const v = $("#mapView"); v.classList.remove("hidden");
  const total = ROOMS.reduce((a, _, k) => a + (S.rooms[k + 1]?.done ? 1 : 0), 0);
  v.innerHTML = `<div class="top"><h2>${total === 5 ? "You escaped!" : "The lab map"}</h2><span class="sp"></span>
    <span class="tag">Student: <b>${esc(S.student)}</b></span><span class="tag">${total} of 5 rooms</span>
    <button class="btn ghost" id="storyBtn">Watch the story</button><button class="btn ghost" id="catBtn">Parts catalog</button><button class="btn ghost" id="outBtn">Log out</button></div>
    <p>${total === 5 ? "All five doors are open. Make sure all 5 exit codes are in CodeHS." : "Click an open room. When you finish a room, write its exit code in CodeHS."}</p>
    <div class="map" id="theMap">${mapHTML(false)}</div>
    <div class="rules"><div><b>One room a day</b>Monday Room 1, Tuesday Room 2, and so on. Friday is Room 5.</div>
    <div><b>Green lights = points</b>Every puzzle right on the first try lights a green light. Read carefully before you press Check.</div>
    <div><b>Exit codes go in CodeHS</b>At the end of each room you get an exit code. Type it in CodeHS. It also opens the next room.</div></div>
    <details><summary>Photo credits</summary><p>Photos from Wikimedia Commons, resized. ${CREDITS.map(c => `${esc(c[0])}: ${esc(c[1])}, ${esc(c[2])}`).join(" · ")}</p></details>`;
  const m = $("#theMap"); tro.observe(m); requestAnimationFrame(() => drawTraces(m));
  m.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    const r = +b.dataset.room;
    if (isOpen(r)) openRoom(r); else askDoor(r);
  });
  $("#catBtn").onclick = showCatalog;
  $("#storyBtn").onclick = () => Scenes.showStory($("#ov"), () => {});
  if (total === 5 && !S.cheered) { S.cheered = true; save(); Scenes.confetti(); }
  $("#outBtn").onclick = () => { try { localStorage.removeItem("tle:last"); } catch (e) {} S = null; v.classList.add("hidden"); $("#loginView").classList.remove("hidden"); $("#code").value = ""; };
}
function askDoor(r) {
  const ov = $("#ov");
  ov.innerHTML = `<div class="card"><h2>Room ${r} is locked</h2><p>Type your <b>Room ${r - 1} exit code</b> to open it. (You got it when you finished Room ${r - 1}.)</p>
    <form id="doorForm" class="numrow"><label for="doorCode" class="hidden">Exit code</label><input class="field" id="doorCode" placeholder="${Codes.WORDS[r - 2]}-XXXX" maxlength="14" spellcheck="false">
    <button class="btn" type="submit">Open</button><button class="btn ghost" type="button" id="doorX">Cancel</button></form><div class="err" id="doorErr" style="color:#c0392b"></div></div>`;
  ov.classList.remove("hidden"); $("#doorCode").focus();
  $("#doorX").onclick = () => ov.classList.add("hidden");
  $("#doorForm").onsubmit = e => {
    e.preventDefault();
    const res = Codes.checkExit(S.student, $("#doorCode").value);
    if (res && res.room === r - 1) {
      const code = Codes.exitCode(S.student, res.room, res.main, res.bonus);
      S.rooms[r - 1] = Object.assign(blank(), { i: N + Codes.BONUS, main: res.main, bonus: res.bonus, done: true, code, phase: "done" });
      save(); ov.classList.add("hidden"); showMap();
    } else { $("#doorErr").textContent = "That code does not open this door. Check the spelling, and make sure it is YOUR code for Room " + (r - 1) + "."; }
  };
}
function showCatalog() {
  const groups = [["Memory (RAM)", "R", { R1: "ram_ddr4_kit", R2: "ram_ddr4_kit", R3: "ram_ddr4_stick", R4: "ram_ddr5_kit", R5: "ram_ddr5_kit", R6: "ram_ddr5_kit" }],
    ["Storage", "S", { S1: "hdd", S2: "hdd", S3: "sata_ssd", S4: "sata_ssd", S5: "nvme_ssd", S6: "nvme_ssd", S7: "nvme_ssd" }],
    ["Graphics cards (need a free PCIe x16 slot)", "G", { G1: "gpu_2fan", G2: "gpu_3fan", G3: "gpu_3fan" }],
    ["Cables", "C", { C1: "cable_hdmi", C2: "cable_displayport", C3: "cable_usbc_c", C4: "cable_usbc_a", C5: "cable_ethernet", C6: "cable_sata" }]];
  const ov = $("#ov");
  ov.innerHTML = `<div class="card"><div class="top"><h2>Upgrade Parts Catalog</h2><span class="sp"></span><button class="btn dark" id="catX">Close</button></div>
    <p>An NVMe SSD needs a free M.2 slot. A HDD or SATA SSD needs a free SATA port and a SATA data cable (C6). A RAM stick only fits a motherboard of the same type (DDR4 or DDR5).</p>
    ${groups.map(([t, , imgs]) => `<div class="cath">${esc(t)}</div><div class="scroll"><table class="cat">${Object.keys(imgs).map(k => {
      const [name, price] = [CATALOG[k].replace(/^\w+: /, "").replace(/, \$\d+$/, ""), CATALOG[k].match(/\$\d+$/)[0]];
      return `<tr><td>${k}</td><td><img src="img/${imgs[k]}.jpg" alt=""></td><td>${esc(name)}</td><td>${price}</td></tr>`;
    }).join("")}</table></div>`).join("")}</div>`;
  ov.classList.remove("hidden");
  $("#catX").onclick = () => ov.classList.add("hidden");
}

/* ---------- room ---------- */
let P = null, cur = 0, R0 = 0, ans = null, lock = 0;
function openRoom(r) {
  R0 = r; P = buildRoom(S.student, r);
  const st = roomState(r); save();
  $("#mapView").classList.add("hidden");
  const v = $("#roomView"); v.classList.remove("hidden");
  if (st.done) return showDone();
  if (st.i >= P.length) return finishRoom();
  if (st.phase === "bonusAsk" || (st.i === N && st.phase === "play")) return showBonusAsk();
  if (st.i === 0 && !st.started) return showIntro();
  showPuzzle(st.i);
}
function header(sub) {
  const rm = ROOMS[R0 - 1], st = roomState(R0);
  const leds = Array.from({ length: N }, (_, i) => `<span class="led ${i < st.i ? (st.missed.includes(i) ? "miss" : "on") : ""}"></span>`).join("");
  return `<div class="top"><button class="btn ghost" id="toMap">Map</button><h2 style="margin:0">Room ${R0}: ${esc(rm.name)}</h2><span class="sp"></span>
    <div class="leds" title="Green = right on the first try">${leds}</div><button class="btn ghost" id="catBtn2">Catalog</button></div>${sub || ""}`;
}
function wireHeader() { $("#toMap").onclick = showMap; $("#catBtn2").onclick = showCatalog; }
function showIntro() {
  const rm = ROOMS[R0 - 1];
  $("#roomView").innerHTML = header() + `${Scenes.banner(R0, rm.name, rm.color, true)}<div class="card" style="--rc:${rm.color}"><div class="talk">${Scenes.ROBOT}<div class="story bubble">${esc(rm.intro)}</div></div>
    <ul><li>Read the whole puzzle before you answer.</li><li>A <b>green light</b> = right on the first try. That is your score, so take your time.</li>
    <li>If you are wrong, read the yellow hint and try again.</li><li>The <b>Catalog</b> button (top right) shows every part, code and price.</li></ul>
    <div class="foot"><button class="btn" id="go">Start Room ${R0}</button></div></div>`;
  wireHeader();
  $("#go").onclick = () => { roomState(R0).started = true; save(); showPuzzle(0); };
}
function showPuzzle(i) {
  cur = i; const p = P[i], st = roomState(R0), rm = ROOMS[R0 - 1];
  const isBonus = i >= N;
  const label = isBonus ? `Bonus puzzle ${i - N + 1} of ${Codes.BONUS}` : `Puzzle ${i + 1} of ${N}`;
  ans = p.kind === "sort" || p.kind === "match" ? {} : p.kind === "multi" ? new Set() : p.kind === "order" ? [] : null;
  const ico = t => (p.noPics || p.img) ? "" : Ic.iconHTML(Ic.iconFor(t));
  let body = "";
  if (p.kind === "mc" && p.imgOpts) body = `<div class="opts imgopts">${p.order.map(k => `<button class="opt" data-k="${k}"><img src="img/${p.opts[k]}.jpg" alt="Photo ${k + 1}"></button>`).join("")}</div>`;
  else if (p.kind === "mc") body = `<div class="opts ${(p.noPics || p.img) ? "" : "tiles"}">${p.order.map(k => `<button class="opt tile" data-k="${k}">${ico(p.opts[k])}<span>${esc(p.opts[k])}</span></button>`).join("")}</div>`;
  else if (p.kind === "multi") body = `<div class="opts">${p.order.map(k => `<label class="opt chk"><input type="checkbox" data-k="${k}">${ico(p.opts[k][0])}<span>${esc(p.opts[k][0])}</span></label>`).join("")}</div>`;
  else if (p.kind === "num") body = `${p.steps ? `<ol class="steps">${p.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}<div class="numrow">${p.pre ? `<span>$</span>` : ""}<label for="numIn" class="hidden">Answer</label><input id="numIn" inputmode="decimal" autocomplete="off" placeholder="?">${p.unit && !p.pre ? `<span>${esc(p.unit)}</span>` : ""}</div>`;
  else if (p.kind === "sort") body = `<div class="legend">${p.buckets.map(b => `<b>${esc(b.split(" (")[0])}</b>${b.includes("(") ? " (" + esc(b.split(" (")[1]) : ""}`).join(" · ")}</div>
    ${p.items.map((it, k) => `<div class="row" data-k="${k}"><span class="it">${ico(it[0])}<span>${esc(it[0])}</span></span><span class="seg">${p.buckets.map((b, j) => `<button data-k="${k}" data-j="${j}">${esc(b.split(" (")[0])}</button>`).join("")}</span></div>`).join("")}`;
  else if (p.kind === "match") body = p.pairs.map((pr, k) => `<div class="row mrow" data-k="${k}"><b class="it">${ico(pr[0])}<span>${esc(pr[0])}</span></b><span><label for="m${k}" class="hidden">Job of ${esc(pr[0])}</label><select id="m${k}" data-k="${k}"><option value="">Choose the job...</option>${p.rights.map(j => `<option value="${j}">${esc(p.pairs[j][1])}</option>`).join("")}</select></span></div>`).join("");
  else if (p.kind === "order") body = `<div class="legend">Tap the items in the right order. Tap a numbered item to take it back.</div><div class="picked" id="picked"></div><div class="pool" id="pool"></div>`;
  else if (p.kind === "spot") body = `<div class="pic">${p.pic === "board" ? boardSVG() : backSVG()}</div><div class="legend" id="spotSaid">Click on the picture.</div>`;
  $("#roomView").innerHTML = header() + `<div class="card" style="--rc:${rm.color}" id="pc">
    <div class="legend"><b>${label}</b>${isBonus ? " (extra points, optional)" : ""}</div>
    <div class="talk">${speaker(p.story)}<div class="story bubble">${esc(p.story)}</div></div>${p.img ? `<div class="media"><img src="img/${p.img}.jpg" alt="Photo for this puzzle"></div>` : ""}
    <div class="q">${esc(p.q)}</div>${body}<div id="fb"></div>
    <div class="foot"><button class="btn" id="check">Check</button>${isBonus ? `<button class="btn ghost" id="skip">Skip bonus</button>` : ""}<span class="note" id="wait" style="color:var(--mute)"></span></div></div>`;
  wireHeader(); wirePuzzle(p);
  if (p.img || p.imgOpts) { const cb = $("#catBtn2"); cb.disabled = true; cb.title = "The catalog is closed for this puzzle. Use what you know!"; cb.textContent = "Catalog closed"; }
  if ($("#skip")) $("#skip").onclick = finishRoom;
  if (st.tries[i]) showHint(p, true);
}
function speaker(story) {
  let best = null, at = 1e9;
  for (const nm of NAMES) { const k = story.indexOf(nm); if (k >= 0 && (k < at || (k === at && nm.length > best.length))) { best = nm; at = k; } }
  return best ? Ic.avatar(best) : Scenes.ROBOT;
}
function wirePuzzle(p) {
  const pc = $("#pc");
  if (p.kind === "mc") pc.querySelectorAll(".opt").forEach(b => b.onclick = () => { if (b.classList.contains("wrong")) return; pc.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); ans = +b.dataset.k; });
  if (p.kind === "multi") pc.querySelectorAll("input").forEach(c => c.onchange = () => { c.checked ? ans.add(+c.dataset.k) : ans.delete(+c.dataset.k); c.closest(".opt").classList.toggle("sel", c.checked); });
  if (p.kind === "sort") pc.querySelectorAll(".seg button").forEach(b => b.onclick = () => { const k = +b.dataset.k; ans[k] = +b.dataset.j; b.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("sel", x === b)); b.closest(".row").classList.remove("bad"); });
  if (p.kind === "match") pc.querySelectorAll("select").forEach(s => s.onchange = () => { ans[+s.dataset.k] = s.value === "" ? undefined : +s.value; s.closest(".row").classList.remove("bad"); });
  if (p.kind === "order") {
    const draw = () => {
      $("#picked").innerHTML = ans.map(k => `<button data-k="${k}">${(p.noPics || p.img) ? "" : Ic.iconHTML(Ic.iconFor(p.items[k]), "ic sm")}<span>${esc(p.items[k])}</span></button>`).join("") || `<span class="note" style="color:var(--mute)">Your order shows here.</span>`;
      $("#pool").innerHTML = p.pool.filter(k => !ans.includes(k)).map(k => `<button data-k="${k}">${(p.noPics || p.img) ? "" : Ic.iconHTML(Ic.iconFor(p.items[k]), "ic sm")}<span>${esc(p.items[k])}</span></button>`).join("");
      $("#picked").querySelectorAll("button").forEach(b => b.onclick = () => { ans = ans.filter(x => x !== +b.dataset.k); draw(); });
      $("#pool").querySelectorAll("button").forEach(b => b.onclick = () => { ans.push(+b.dataset.k); draw(); });
    };
    draw();
  }
  if (p.kind === "spot") pc.querySelectorAll("[data-part]").forEach(g => g.onclick = () => {
    pc.querySelectorAll("[data-part]").forEach(x => x.classList.remove("hit", "miss"));
    ans = g.dataset.part; g.classList.add("hit");
    $("#spotSaid").innerHTML = `You picked: <b>${esc(g.dataset.name)}</b>. Press Check.`;
  });
  if (p.kind === "num") $("#numIn").addEventListener("keydown", e => { if (e.key === "Enter") check(); });
  $("#check").onclick = check;
}
function grade(p) {
  const pc = $("#pc");
  switch (p.kind) {
    case "mc": if (ans === null) return "pick"; return ans === p.ans;
    case "multi": if (!ans.size) return "pick"; return p.opts.every((o, k) => o[1] === ans.has(k));
    case "num": {
      const raw = $("#numIn").value.replace(/[$,\s]/g, ""); if (raw === "") return "pick";
      const v = Number(raw); if (!isFinite(v)) return "num"; return Math.abs(v - p.ans) < 1e-6;
    }
    case "sort": {
      if (Object.keys(ans).length < p.items.length) return "all";
      let ok = true; p.items.forEach((it, k) => { const bad = ans[k] !== it[1]; pc.querySelector(`.row[data-k="${k}"]`).classList.toggle("bad", bad); if (bad) ok = false; }); return ok;
    }
    case "match": {
      if (p.pairs.some((_, k) => ans[k] === undefined)) return "all";
      let ok = true; p.pairs.forEach((_, k) => { const bad = ans[k] !== k; pc.querySelector(`.row[data-k="${k}"]`).classList.toggle("bad", bad); if (bad) ok = false; }); return ok;
    }
    case "order": if (ans.length < p.items.length) return "all"; return ans.every((k, i) => k === i);
    case "spot": if (!ans) return "pick"; return p.target.includes(ans);
  }
}
function check() {
  if (Date.now() < lock) return;
  const p = P[cur], st = roomState(R0), g = grade(p), fb = $("#fb");
  if (g === "pick") { fb.innerHTML = `<div class="fb hint">Choose an answer first.</div>`; return; }
  if (g === "all") { fb.innerHTML = `<div class="fb hint">Answer every part first.</div>`; return; }
  if (g === "num") { fb.innerHTML = `<div class="fb hint">Type only a number, like 12 or 2.5.</div>`; return; }
  if (g === true) {
    const first = !st.tries[cur];
    if (cur < N) { if (first) st.main++; else if (!st.missed.includes(cur)) st.missed.push(cur); }
    else if (first) st.bonus++;
    st.i = cur + 1; save();
    if (p.kind === "mc") $("#pc").querySelector(`.opt[data-k="${ans}"]`)?.classList.add("right");
    fb.innerHTML = `<div class="fb ok"><b>${first ? "Correct on the first try! Green light." : "Correct!"}</b> ${esc(p.why)}</div>`;
    const btn = $("#check"); btn.textContent = cur + 1 === N ? "Open the door" : cur + 1 >= P.length ? "Get my exit code" : "Next puzzle"; btn.onclick = next;
    $("#skip")?.remove(); $("#pc").querySelectorAll("button.opt, .seg button, select, input, .pool button, .picked button").forEach(x => x.disabled = true);
    $("#pc").querySelectorAll("[data-part]").forEach(x => x.onclick = null);
    btn.focus(); Scenes.burst(btn); $("#pc").classList.add("win");
    $("#roomView").querySelector(".leds").outerHTML = header().match(/<div class="leds"[\s\S]*?<\/div>/)[0];
    const leds = $("#roomView").querySelectorAll(".led"); if (cur < N && leds[cur]) leds[cur].classList.add("pop");
    return;
  }
  st.tries[cur] = (st.tries[cur] || 0) + 1; save();
  if (p.kind === "mc") $("#pc").querySelector(`.opt[data-k="${ans}"]`)?.classList.add("wrong"), ans = null;
  if (p.kind === "spot") { const g2 = $("#pc").querySelector(`[data-part="${ans}"]`); g2?.classList.remove("hit"); g2?.classList.add("miss"); }
  $("#pc").classList.remove("shake"); void $("#pc").offsetWidth; $("#pc").classList.add("shake");
  showHint(p, false);
}
function showHint(p, again) {
  const st = roomState(R0), t = st.tries[cur] || 0;
  let extra = "";
  if (p.kind === "order") extra = ` You have ${ans.filter((k, i) => k === i).length} of ${p.items.length} in the right place.`;
  if (p.kind === "spot" && ans) extra = ` That was ${$("#pc").querySelector(`[data-part="${ans}"]`)?.dataset.name || "not it"}.`;
  $("#fb").innerHTML = `<div class="fb ${again ? "hint" : "no"}"><b>${again ? "Try again." : "Not yet."}</b>${esc(extra)}</div><div class="fb hint"><b>Hint:</b> ${esc(p.hint)}${t >= 3 ? `<br><b>Extra help:</b> ${esc(p.why)}` : ""}</div>`;
  if (!again) {
    const secs = Math.min(3 + t * 2, 9); lock = Date.now() + secs * 1000;
    const btn = $("#check"), w = $("#wait"); btn.disabled = true;
    const tick = () => { const left = Math.ceil((lock - Date.now()) / 1000); if (left > 0) { w.textContent = `Read the hint... ${left}`; setTimeout(tick, 250); } else { w.textContent = ""; btn.disabled = false; } };
    tick();
  }
}
function next() {
  const st = roomState(R0);
  if (cur + 1 === N) { st.phase = "bonusAsk"; save(); return showBonusAsk(); }
  if (cur + 1 >= P.length) return finishRoom();
  showPuzzle(cur + 1);
}
function lockSVG(open) {
  return `<svg class="lockring ${open ? "open" : ""}" viewBox="0 0 120 120"><path class="shackle" d="M38 58V40a22 22 0 0 1 44 0v18" fill="none" stroke="#9aa3aa" stroke-width="10" stroke-linecap="round"/><rect x="24" y="56" width="72" height="54" rx="10" fill="#f2b33d"/><rect x="24" y="56" width="72" height="12" rx="6" fill="#ffd36e"/><circle cx="60" cy="80" r="7" fill="#5a3d00"/><rect x="57" y="82" width="6" height="16" rx="3" fill="#5a3d00"/></svg>`;
}
function showBonusAsk() {
  const st = roomState(R0);
  $("#roomView").innerHTML = header() + `<div class="card door">${Scenes.doorScene(ROOMS[R0 - 1].color, false)}<h2>The door is open!</h2>
    <p>You got <b>${st.main} of ${N}</b> right on the first try.</p>
    <p>There is a <b>bonus lock</b> with ${Codes.BONUS} harder puzzles. Each one right on the first try gives extra points. You can skip it.</p>
    <div class="foot" style="justify-content:center"><button class="btn" id="bon">Try the bonus</button><button class="btn ghost" id="nob" style="color:var(--ink);border-color:#9fb9ae">Skip, show my exit code</button></div></div>`;
  wireHeader();
  $("#bon").onclick = () => { st.phase = "bonus"; save(); showPuzzle(N); };
  $("#nob").onclick = finishRoom;
}
function finishRoom() {
  const st = roomState(R0);
  if (!st.done) { st.done = true; st.phase = "done"; st.code = Codes.exitCode(S.student, R0, st.main, st.bonus); save(); }
  showDone();
}
function showDone() {
  const st = roomState(R0), last = R0 === 5;
  $("#roomView").innerHTML = header() + `<div class="card door">${Scenes.doorScene(ROOMS[R0 - 1].color, last)}<h2>${last ? "You escaped the Tech Lab!" : `Room ${R0} complete!`}</h2>
    <p>First try: <b>${st.main} of ${N}</b>${st.bonus ? ` · Bonus: <b>${st.bonus}</b>` : ""}</p>
    <p>Your exit code:</p><div class="bigcode">${esc(st.code)}</div>
    <p><b>Now:</b> type this code in CodeHS, in the question for Room ${R0}.${last ? "" : ` Tomorrow it opens Room ${R0 + 1}.`}</p>
    <div class="foot" style="justify-content:center"><button class="btn dark" id="cp">Copy code</button><button class="btn" id="bk">Back to the map</button></div><div class="note" id="cpd" style="color:var(--mute)"></div></div>`;
  wireHeader(); if (last) Scenes.confetti();
  $("#bk").onclick = showMap;
  $("#cp").onclick = () => navigator.clipboard?.writeText(st.code).then(() => $("#cpd").textContent = "Copied!", () => $("#cpd").textContent = "Copy did not work. Write the code by hand.");
}

/* ---------- login ---------- */
const CREDITS = [["RAM photos", "ElooKoN, Bretwa, ITEagle Europe (S. Broekhoven)", "CC BY-SA 4.0"], ["HDD", "Dmitry Makeev", "CC BY-SA 4.0"],
  ["SATA SSD, USB-C cables", "Dinkun Chen", "CC BY-SA 4.0"], ["NVMe SSD", "D-Kuru", "CC BY-SA 4.0"], ["Graphics cards", "FreeMediaKid! (CC BY-SA 4.0), TheStriker", "CC BY 4.0"],
  ["HDMI cable", "Kannan Shanmugam", "CC BY-SA 4.0"], ["DisplayPort cable", "Belkin", "CC BY-SA 3.0"], ["Ethernet cable", "Raysonho", "CC0"], ["SATA cables", "Gpkp", "CC BY-SA 4.0"]];
function start(code) {
  S = load(code); save();
  if (!S.seen) { $("#loginView").classList.add("hidden"); Scenes.showStory($("#ov"), () => { S.seen = true; save(); showMap(); }); }
  else showMap();
}
$("#previewMap").innerHTML = mapHTML(true); tro.observe($("#previewMap"));
$("#loginForm").onsubmit = e => {
  e.preventDefault();
  const c = Codes.validStudent($("#code").value);
  if (!c) { $("#loginErr").textContent = "That code is not on the class list. Check it and try again (example: OTTER-52)."; return; }
  start(c);
};
const boot = d => {
  if (d && d.student && Codes.validStudent(d.student)) { S = d; save(); showMap(); return; }
  let last = null; try { last = localStorage.getItem("tle:last"); } catch (e) {}
  if (last && Codes.validStudent(last)) start(last);
};
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}

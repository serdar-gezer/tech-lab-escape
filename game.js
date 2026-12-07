{
const { ROOMS, CATALOG, NAMES } = Puzzles;
const Ic = Icons;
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
function prep(p, R) {
  // shuffle display order once, deterministically
  if (p.opts && p.kind === "mc") p.order = R.shuffle(p.opts.map((_, i) => i));
  if (p.kind === "multi") p.order = p.opts.map((_, i) => i);
  if (p.kind === "order") p.pool = R.shuffle(p.items.map((_, i) => i));
  if (p.kind === "match") p.rights = R.shuffle(p.pairs.map((_, i) => i));
  return p;
}
/* Room = main puzzles (cases add several steps), then the final lock, then the bonus puzzles. */
function buildRoom(student, r) {
  const R = makeR(Codes.fnv("room|" + student + "|" + r));
  const room = ROOMS[r - 1], out = [];
  room.main.forEach((g, gi) => {
    const res = g(R), arr = Array.isArray(res) ? res : [res];
    arr.forEach((p, si) => { p.src = [gi, Array.isArray(res) ? si : -1]; if (Array.isArray(res)) { p.caseStep = si + 1; p.caseLen = arr.length; } out.push(prep(p, R)); });
  });
  out.push(Puzzles.makeLock(r, R));
  const bonus = R.shuffle(room.bonus).slice(0, Codes.BONUS);
  bonus.forEach(g => out.push(prep(g(R), R)));
  return out;
}
/* A missed puzzle comes back once at the end with new numbers. */
function reviewPuzzle(student, r, i) {
  const [gi, si] = P[i].src, R = makeR(Codes.fnv("rev|" + student + "|" + r + "|" + i));
  const res = ROOMS[r - 1].main[gi](R), p = si < 0 ? res : res[si];
  if (si >= 0) { p.caseStep = si + 1; p.caseLen = res.length; }
  return prep(p, R);
}
const LOCK = () => N - 1;
const clueAt = () => { const m = N - 1; return [1, 2, 3, 4].map(k => Math.round(m * k / 4)); }; // clue k is found after this many main puzzles
const cluesFound = st => st.phase === "play" ? clueAt().filter(x => st.i >= x).length : 4;

/* ---------- state ---------- */
let S = null; // {student, rooms:{r:{i, main, bonus, tries:{}, phase, done, code}}}
const blank = () => ({ i: 0, main: 0, bonus: 0, tries: {}, phase: "play", done: false, code: null, missed: [], review: [], ri: 0 });
function save() { try { localStorage.setItem("tle:" + S.student, JSON.stringify(S)); localStorage.setItem("tle:last", S.student); } catch (e) {} }
function load(student) {
  let d = null;
  try { d = JSON.parse(localStorage.getItem("tle:" + student) || "null"); } catch (e) {}
  return d && d.student === student && d.v === 2 ? d : { student, rooms: {}, v: 2, seen: !!(d && d.seen) };
}
const roomState = r => (S.rooms[r] = S.rooms[r] || blank());
const isOpen = r => r === 1 || (S.rooms[r - 1] && S.rooms[r - 1].done);
window.claude?.hot?.snapshot?.(() => S || {});

/* ---------- pictures ---------- */
/* Real photos with invisible click areas (coordinates are in image pixels). */
const SPOT = {
  board: { src: "img/p/board_spot.jpg", w: 890, h: 1110, label: "A real motherboard seen from above", parts: [
    ["cpu", "the CPU socket", [[395, 235, 200, 260]]], ["ram", "the RAM slots", [[655, 90, 150, 515]]],
    ["power24", "the 24-pin power connector", [[830, 325, 52, 190]]], ["m2", "the M.2 slot", [[285, 548, 305, 92]]],
    ["pcie", "a PCIe x16 slot (for a graphics card)", [[188, 665, 315, 40], [188, 873, 315, 46], [188, 1015, 315, 40]]],
    ["pcie1", "a small PCIe x1 slot", [[188, 605, 95, 34], [188, 810, 95, 34], [188, 950, 95, 34]]],
    ["sata", "the SATA ports", [[835, 665, 55, 245]]], ["io", "the cover over the back panel ports", [[0, 0, 240, 600]]],
    ["cpu8", "the 8-pin CPU power connector", [[195, 62, 62, 42]]], ["battery", "the small battery (it keeps the clock running)", [[305, 735, 85, 75]]]] },
  back: { src: "img/p/back_spot.jpg", w: 900, h: 1240, label: "The back of a real desktop computer", parts: [
    ["ps2", "the old PS/2 ports (for very old keyboards and mice)", [[95, 57, 130, 53]]], ["mbhdmi", "the HDMI port on the motherboard", [[92, 126, 40, 69]]],
    ["dvi", "the DVI port on the motherboard (an old video port)", [[95, 214, 46, 164]]], ["usb2", "black USB 2.0 ports (slower)", [[95, 393, 76, 65]]],
    ["eth", "the Ethernet port", [[175, 393, 57, 65]]], ["usb3", "blue USB 3.0 ports (faster)", [[95, 473, 76, 141]]],
    ["audio", "the audio jacks", [[103, 625, 153, 53]]], ["gpu", "the graphics card ports", [[107, 713, 465, 53]]],
    ["fan", "the case fan", [[358, 0, 500, 496]]], ["slots", "empty slot covers (no card here)", [[95, 869, 469, 351]]]] }
};
function spotPhoto(kind) {
  const s = SPOT[kind];
  return `<svg class="photo" viewBox="0 0 ${s.w} ${s.h}" role="img" aria-label="${s.label}"><image href="${s.src}" x="0" y="0" width="${s.w}" height="${s.h}"/>
  ${s.parts.map(([id, name, rs]) => `<g data-part="${id}" data-name="${name}">${rs.map(([x, y, w, h]) => `<rect class="hs" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join("")}</g>`).join("")}</svg>`;
}

/* ---------- map ---------- */
const CHIP_PHOTO = ["cable_usbc_a", "motherboard", "ram_ddr4_kit", "gpu_3fan"];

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
      ${Ic.iconHTML(Ic.has(CHIP_PHOTO[k]) ? CHIP_PHOTO[k] : "gpu_2fan", "ico")}<span class="num">ROOM ${r}</span><b>${esc(rm.name)}</b><small>${esc(rm.topic)}</small><span class="st">${status}</span></button>`;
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
  v.innerHTML = `<div class="top"><h2>${total === ROOMS.length ? "You escaped!" : "The lab map"}</h2><span class="sp"></span>
    <span class="tag">Student: <b>${esc(S.student)}</b></span><span class="tag">${total} of ${ROOMS.length} rooms</span>
    <button class="btn ghost" id="storyBtn">Watch the story</button><button class="btn ghost" id="catBtn">Parts catalog</button><button class="btn ghost" id="outBtn">Log out</button></div>
    <p>${total === ROOMS.length ? `All ${ROOMS.length} doors are open. Make sure all ${ROOMS.length} exit codes are in CodeHS.` : "Click an open room. When you finish a room, write its exit code in CodeHS."}</p>
    <div class="map" id="theMap">${mapHTML(false)}</div>
    <div class="rules"><div><b>One room a day</b>Monday Room 1, Tuesday Room 2, Wednesday Room 3, Thursday Room 4. Friday is catch-up day: finish any room you have not finished.</div>
    <div><b>Green lights = points</b>Every puzzle right on the first try lights a green light. Read carefully before you press Check.</div>
    <div><b>Exit codes go in CodeHS</b>At the end of each room you get an exit code. Type it in CodeHS. It also opens the next room.</div></div>
    <details><summary>Photo credits</summary><p>Photos from Wikimedia Commons and Flickr (found with Openverse), resized. ${CREDITS.map(c => `${esc(c[0])}: ${esc(c[1])}, ${esc(c[2])}`).join(" · ")} · ${(Photos.credits || []).map(c => `<a href="${esc(c[4])}">${esc(c[1])}</a>: ${esc(c[2])}, ${esc(c[3])}`).join(" · ")}</p></details>`;
  const m = $("#theMap"); tro.observe(m); requestAnimationFrame(() => drawTraces(m));
  m.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    const r = +b.dataset.room;
    if (isOpen(r)) openRoom(r); else askDoor(r);
  });
  $("#catBtn").onclick = showCatalog;
  $("#storyBtn").onclick = () => Scenes.showStory($("#ov"), () => {});
  if (total === ROOMS.length && !S.cheered) { S.cheered = true; save(); Scenes.confetti(); }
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
let P = null, cur = 0, R0 = 0, ans = null, lock = 0, CP = null, MODE = "main";
function openRoom(r) {
  R0 = r; P = buildRoom(S.student, r);
  const st = roomState(r); save();
  $("#mapView").classList.add("hidden");
  const v = $("#roomView"); v.classList.remove("hidden");
  if (st.done) return showDone();
  if (st.phase === "review") return showReview();
  if (st.phase === "lock") return showPuzzle(LOCK());
  if (st.phase === "bonusAsk") return showBonusAsk();
  if (st.phase === "bonus") return st.i >= P.length ? finishRoom() : showPuzzle(st.i);
  if (st.i === 0 && !st.started) return showIntro();
  if (st.i >= LOCK()) return startReview();
  showPuzzle(st.i);
}
function header(sub) {
  const rm = ROOMS[R0 - 1], st = roomState(R0);
  const leds = Array.from({ length: N }, (_, i) => `<span class="led ${i === LOCK() ? "lk" : ""} ${(i < st.i || (i === LOCK() && st.lockDone)) ? (st.missed.includes(i) ? "miss" : "on") : ""}"></span>`).join("");
  return `<div class="top"><button class="btn ghost" id="toMap">Map</button><h2 style="margin:0">Room ${R0}: ${esc(rm.name)}</h2><span class="sp"></span>
    <button class="btn ghost" id="clueBtn">Clue cards ${cluesFound(st)}/4</button><button class="btn ghost" id="catBtn2">Catalog</button></div>
    <div class="ledrow"><span>Score lights:</span><div class="leds" title="Green = right on the first try. The last light is the door lock.">${leds}</div></div>${sub || ""}`;
}
function clueCard(c, k, open) {
  return `<div class="clue"><b class="cl">Clue ${"ABCD"[k]}</b>${open ? `${c.img ? `<img src="img/${c.img}.jpg" alt="Photo for clue ${"ABCD"[k]}">` : ""}<span>${esc(c.q)}</span>` : `<span class="note">Not found yet. Keep solving puzzles!</span>`}</div>`;
}
function showClues() {
  const st = roomState(R0), f = cluesFound(st), L = P[LOCK()], ov = $("#ov");
  ov.innerHTML = `<div class="card"><div class="top"><h2>Clue cards</h2><span class="sp"></span><button class="btn dark" id="clX">Close</button></div>
    <p>Each clue card gives one digit of the door code. You can solve them now or at the door.</p><div class="clues">${L.clues.map((c, k) => clueCard(c, k, k < f)).join("")}</div></div>`;
  ov.classList.remove("hidden"); $("#clX").onclick = () => ov.classList.add("hidden");
}
function wireHeader() { $("#toMap").onclick = showMap; $("#catBtn2").onclick = showCatalog; $("#clueBtn").onclick = showClues; }
function showIntro() {
  const rm = ROOMS[R0 - 1];
  $("#roomView").innerHTML = header() + `${Scenes.banner(R0, rm.name, rm.color, true)}<div class="card" style="--rc:${rm.color}"><div class="talk">${Scenes.ROBOT}<div class="story bubble">${esc(rm.intro)}</div></div>
    <ul><li>Read the whole puzzle before you answer.</li><li>A <b>green light</b> = right on the first try. That is your score, so take your time.</li>
    <li>If you are wrong, read the yellow hint and try again. Puzzles you miss <b>come back at the end</b> with new numbers.</li>
    <li>Some puzzles are <b>case files</b>: one story with 3 steps.</li>
    <li>Find <b>4 clue cards</b> on the way. At the end, they open the 4-digit door lock.</li>
    <li>The <b>Catalog</b> button (top right) shows every part, code and price.</li></ul>
    <div class="foot"><button class="btn" id="go">Start Room ${R0}</button></div></div>`;
  wireHeader();
  $("#go").onclick = () => { roomState(R0).started = true; save(); showPuzzle(0); };
}
function showPuzzle(i, rp) {
  const st = roomState(R0), rm = ROOMS[R0 - 1];
  MODE = rp ? "review" : i === LOCK() ? "lock" : i > LOCK() ? "bonus" : "main";
  cur = i; const p = rp || P[i]; CP = p;
  const label = MODE === "review" ? `Second chance ${st.ri + 1} of ${st.review.length}: a puzzle you missed, with new numbers (no points, but you must solve it)`
    : MODE === "lock" ? "The door lock" : MODE === "bonus" ? `Bonus puzzle ${i - N + 1} of ${Codes.BONUS}` : `Puzzle ${i + 1} of ${N - 1}`;
  ans = p.kind === "sort" || p.kind === "match" ? {} : p.kind === "multi" ? new Set() : p.kind === "order" ? [] : null;
  const texts = p.kind === "mc" ? (p.imgOpts ? [] : p.opts) : p.kind === "multi" ? p.opts.map(o => o[0]) : p.kind === "sort" ? p.items.map(x => x[0]) : p.kind === "order" ? p.items : p.kind === "match" ? p.pairs.map(x => x[0]) : [];
  p.pics = !p.noPics && !p.img && texts.length > 0 && texts.every(t => Ic.iconFor(t));
  const ico = t => p.pics ? Ic.iconHTML(Ic.iconFor(t)) : "";
  let body = "";
  if (p.kind === "mc" && p.imgOpts) body = `<div class="opts imgopts">${p.order.map(k => `<button class="opt" data-k="${k}"><img src="img/${Ic.FILE[p.opts[k]]}.jpg" alt="Photo ${k + 1}"></button>`).join("")}</div>`;
  else if (p.kind === "mc") body = `<div class="opts ${p.pics ? "tiles" : ""}">${p.order.map(k => `<button class="opt tile" data-k="${k}">${ico(p.opts[k])}<span>${esc(p.opts[k])}</span></button>`).join("")}</div>`;
  else if (p.kind === "multi") body = `<div class="opts">${p.order.map(k => `<label class="opt chk"><input type="checkbox" data-k="${k}">${ico(p.opts[k][0])}<span>${esc(p.opts[k][0])}</span></label>`).join("")}</div>`;
  else if (p.kind === "num") body = `${p.steps ? `<ol class="steps">${p.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}<div class="numrow">${p.pre ? `<span>$</span>` : ""}<label for="numIn" class="hidden">Answer</label><input id="numIn" inputmode="decimal" autocomplete="off" placeholder="?">${p.unit && !p.pre ? `<span>${esc(p.unit)}</span>` : ""}</div>`;
  else if (p.kind === "sort") body = `<div class="legend">${p.buckets.map(b => `<b>${esc(b.split(" (")[0])}</b>${b.includes("(") ? " (" + esc(b.split(" (")[1]) : ""}`).join(" · ")}</div>
    ${p.items.map((it, k) => `<div class="row" data-k="${k}"><span class="it">${ico(it[0])}<span>${esc(it[0])}</span></span><span class="seg">${p.buckets.map((b, j) => `<button data-k="${k}" data-j="${j}">${esc(b.split(" (")[0])}</button>`).join("")}</span></div>`).join("")}`;
  else if (p.kind === "match") body = p.pairs.map((pr, k) => `<div class="row mrow" data-k="${k}"><b class="it">${ico(pr[0])}<span>${esc(pr[0])}</span></b><span><label for="m${k}" class="hidden">Job of ${esc(pr[0])}</label><select id="m${k}" data-k="${k}"><option value="">Choose the job...</option>${p.rights.map(j => `<option value="${j}">${esc(p.pairs[j][1])}</option>`).join("")}</select></span></div>`).join("");
  else if (p.kind === "order") body = `<div class="legend">Tap the items in the right order. Tap a numbered item to take it back.</div><div class="picked" id="picked"></div><div class="pool" id="pool"></div>`;
  else if (p.kind === "spot") body = `<div class="pic">${spotPhoto(p.pic)}</div><div class="legend" id="spotSaid">Click on the picture.</div>`;
  else if (p.kind === "lock") body = `<div class="clues">${p.clues.map((c, k) => clueCard(c, k, true)).join("")}</div>
    <div class="lockrow">${p.clues.map((c, k) => `<label><b>${"ABCD"[k]}</b><input class="dig" data-k="${k}" maxlength="1" inputmode="numeric" autocomplete="off" aria-label="Digit ${"ABCD"[k]}"></label>`).join("")}</div>`;
  const caseTag = p.caseName ? `<div class="casetag">Case file: <b>${esc(p.caseName)}</b> · step ${p.caseStep} of ${p.caseLen}</div>` : "";
  $("#roomView").innerHTML = header() + `<div class="card ${MODE === "review" ? "rev" : ""}" style="--rc:${rm.color}" id="pc">
    <div class="legend"><b>${label}</b>${MODE === "bonus" ? " (extra points, optional)" : ""}</div>${caseTag}
    <div class="talk">${p.kind === "lock" ? Scenes.ROBOT : speaker(p.story)}<div class="story bubble">${esc(p.story)}</div></div>${p.img ? `<div class="media"><img src="img/${p.img}.jpg" alt="Photo for this puzzle"></div>` : ""}
    <div class="q">${esc(p.q)}</div>${body}<div id="fb"></div>
    <div class="foot"><button class="btn" id="check">${p.kind === "lock" ? "Open the door" : "Check"}</button>${MODE === "bonus" ? `<button class="btn ghost" id="skip">Skip bonus</button>` : ""}<span class="note" id="wait" style="color:var(--mute)"></span></div></div>`;
  wireHeader(); wirePuzzle(p);
  if (p.img || p.imgOpts) { const cb = $("#catBtn2"); cb.disabled = true; cb.title = "The catalog is closed for this puzzle. Use what you know!"; cb.textContent = "Catalog closed"; }
  if ($("#skip")) $("#skip").onclick = finishRoom;
  if (st.tries[tryKey()]) showHint(p, true);
}
const tryKey = () => MODE === "review" ? "r" + roomState(R0).ri : cur;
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
      $("#picked").innerHTML = ans.map(k => `<button data-k="${k}">${p.pics ? Ic.iconHTML(Ic.iconFor(p.items[k]), "ic sm") : ""}<span>${esc(p.items[k])}</span></button>`).join("") || `<span class="note" style="color:var(--mute)">Your order shows here.</span>`;
      $("#pool").innerHTML = p.pool.filter(k => !ans.includes(k)).map(k => `<button data-k="${k}">${p.pics ? Ic.iconHTML(Ic.iconFor(p.items[k]), "ic sm") : ""}<span>${esc(p.items[k])}</span></button>`).join("");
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
  if (p.kind === "lock") {
    const ds = [...pc.querySelectorAll(".dig")];
    ds.forEach((d, k) => d.addEventListener("input", () => { d.value = d.value.replace(/\D/g, "").slice(-1); d.classList.remove("bad"); if (d.value && ds[k + 1]) ds[k + 1].focus(); }));
    ds[ds.length - 1].addEventListener("keydown", e => { if (e.key === "Enter") check(); });
  }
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
    case "lock": {
      const ds = [...pc.querySelectorAll(".dig")]; if (ds.some(d => d.value === "")) return "all";
      ans = ds.map(d => +d.value); let ok = true;
      ds.forEach((d, k) => { const bad = ans[k] !== p.ans[k]; d.classList.toggle("bad", bad); if (bad) ok = false; }); return ok;
    }
  }
}
function check() {
  if (Date.now() < lock) return;
  const p = CP, st = roomState(R0), g = grade(p), fb = $("#fb"), key = tryKey();
  if (g === "pick") { fb.innerHTML = `<div class="fb hint">Choose an answer first.</div>`; return; }
  if (g === "all") { fb.innerHTML = `<div class="fb hint">${p.kind === "lock" ? "Type all 4 digits first." : "Answer every part first."}</div>`; return; }
  if (g === "num") { fb.innerHTML = `<div class="fb hint">Type only a number, like 12 or 2.5.</div>`; return; }
  if (g === true) {
    const first = !st.tries[key];
    let clueMsg = "";
    if (MODE === "main" || MODE === "lock") { if (first) st.main++; else if (!st.missed.includes(cur)) st.missed.push(cur); }
    if (MODE === "bonus" && first) st.bonus++;
    if (MODE === "main") { const before = cluesFound(st); st.i = cur + 1; const after = cluesFound(st); if (after > before) clueMsg = `<div class="fb clue-new"><b>You found clue card ${"ABCD"[after - 1]}!</b> ${esc(P[LOCK()].clues[after - 1].q)}<br><small>It is saved under the "Clue cards" button. You need it for the door lock.</small></div>`; }
    if (MODE === "review") st.ri++;
    if (MODE === "lock") { st.lockDone = true; st.phase = "bonusAsk"; }
    if (MODE === "bonus") st.i = cur + 1;
    save();
    if (p.kind === "mc") $("#pc").querySelector(`.opt[data-k="${ans}"]`)?.classList.add("right");
    fb.innerHTML = `<div class="fb ok"><b>${MODE === "review" ? "Correct! You fixed it." : first ? "Correct on the first try! Green light." : "Correct!"}</b> ${esc(p.why)}</div>${clueMsg}`;
    const btn = $("#check");
    btn.textContent = MODE === "lock" ? "Go through the door" : MODE === "bonus" ? (cur + 1 >= P.length ? "Get my exit code" : "Next bonus puzzle")
      : MODE === "main" && cur + 1 === LOCK() ? "Go to the door" : "Next puzzle";
    btn.onclick = next;
    $("#skip")?.remove(); $("#pc").querySelectorAll("button.opt, .seg button, select, input, .pool button, .picked button").forEach(x => x.disabled = true);
    $("#pc").querySelectorAll("[data-part]").forEach(x => x.onclick = null);
    btn.focus(); Scenes.burst(btn); $("#pc").classList.add("win");
    $("#roomView").querySelector(".leds").outerHTML = header().match(/<div class="leds"[\s\S]*?<\/div>/)[0];
    $("#clueBtn").textContent = `Clue cards ${cluesFound(st)}/4`;
    const leds = $("#roomView").querySelectorAll(".led"); if ((MODE === "main" || MODE === "lock") && leds[cur]) leds[cur].classList.add("pop");
    return;
  }
  st.tries[key] = (st.tries[key] || 0) + 1; save();
  if (p.kind === "mc") $("#pc").querySelector(`.opt[data-k="${ans}"]`)?.classList.add("wrong"), ans = null;
  if (p.kind === "spot") { const g2 = $("#pc").querySelector(`[data-part="${ans}"]`); g2?.classList.remove("hit"); g2?.classList.add("miss"); }
  $("#pc").classList.remove("shake"); void $("#pc").offsetWidth; $("#pc").classList.add("shake");
  showHint(p, false);
}
function showHint(p, again) {
  const st = roomState(R0), t = st.tries[tryKey()] || 0;
  let extra = "";
  if (p.kind === "order" && !again) extra = ` You have ${ans.filter((k, i) => k === i).length} of ${p.items.length} in the right place.`;
  if (p.kind === "spot" && ans) extra = ` That was ${$("#pc").querySelector(`[data-part="${ans}"]`)?.dataset.name || "not it"}.`;
  if (p.kind === "lock" && Array.isArray(ans)) { const bad = ans.map((d, k) => d !== p.ans[k] ? "ABCD"[k] : "").filter(Boolean); extra = ` Check clue ${bad.join(" and ")} again.`; }
  $("#fb").innerHTML = `<div class="fb ${again ? "hint" : "no"}"><b>${again ? "Try again." : "Not yet."}</b>${esc(extra)}</div><div class="fb hint"><b>Hint:</b> ${esc(p.hint)}${t >= 3 && p.kind !== "lock" ? `<br><b>Extra help:</b> ${esc(p.why)}` : ""}</div>`;
  if (!again) {
    const secs = Math.min(3 + t * 2, 9); lock = Date.now() + secs * 1000;
    const btn = $("#check"), w = $("#wait"); btn.disabled = true;
    const tick = () => { const left = Math.ceil((lock - Date.now()) / 1000); if (left > 0) { w.textContent = `Read the hint... ${left}`; setTimeout(tick, 250); } else { w.textContent = ""; btn.disabled = false; } };
    tick();
  }
}
function startReview() {
  const st = roomState(R0);
  if (st.phase === "play") { st.phase = "review"; st.review = st.missed.filter(i => i < LOCK()); st.ri = 0; save(); }
  showReview();
}
function showReview() {
  const st = roomState(R0);
  if (st.ri >= st.review.length) { st.phase = "lock"; save(); return showLockIntro(); }
  if (st.ri === 0 && !st.revSeen) {
    st.revSeen = true; save();
    $("#roomView").innerHTML = header() + `<div class="card" style="--rc:${ROOMS[R0 - 1].color}"><div class="talk">${Scenes.ROBOT}<div class="story bubble">Almost at the door! First, the ${st.review.length} puzzle${st.review.length > 1 ? "s" : ""} you missed come${st.review.length > 1 ? "" : "s"} back with new numbers. Solve ${st.review.length > 1 ? "them" : "it"} to practice. Your score does not change.</div></div>
      <div class="foot"><button class="btn" id="go">Start the second chance</button></div></div>`;
    wireHeader(); $("#go").onclick = () => showPuzzle(-1, reviewPuzzle(S.student, R0, st.review[st.ri]));
    return;
  }
  showPuzzle(-1, reviewPuzzle(S.student, R0, st.review[st.ri]));
}
function showLockIntro() {
  $("#roomView").innerHTML = header() + `<div class="card door">${lockSVG(false)}<h2>You reached the door!</h2>
    <p>The door has a 4-digit lock. You found all 4 clue cards. Each clue card gives one digit.</p>
    <div class="foot" style="justify-content:center"><button class="btn" id="go">Go to the lock</button></div></div>`;
  wireHeader(); $("#go").onclick = () => showPuzzle(LOCK());
}
function next() {
  const st = roomState(R0);
  if (MODE === "main") return cur + 1 >= LOCK() ? startReview() : showPuzzle(cur + 1);
  if (MODE === "review") return showReview();
  if (MODE === "lock") return showBonusAsk();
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
  $("#bon").onclick = () => { st.phase = "bonus"; st.i = N; save(); showPuzzle(N); };
  $("#nob").onclick = finishRoom;
}
function finishRoom() {
  const st = roomState(R0);
  if (!st.done) { st.done = true; st.phase = "done"; st.code = Codes.exitCode(S.student, R0, st.main, st.bonus); save(); }
  showDone();
}
function showDone() {
  const st = roomState(R0), last = R0 === ROOMS.length;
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

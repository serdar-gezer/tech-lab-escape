/* Student codes and exit codes. Shared by the game (site) and the teacher tools (node / checker). */
(function (root) {
  const ALPH = "ACDEFHJKMNPRTUVWXY3479";
  const WORDS = ["CABLE", "BOARD", "MEMORY", "PIXEL"];
  const ROOM_SIZE = 24, BONUS = 2; // 23 main puzzles + the door lock
  function fnv(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d) >>> 0; h ^= h >>> 12;
    return h >>> 0;
  }
  function normStudent(c) {
    c = String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const m = c.match(/^([A-Z]+)([0-9]{2})$/);
    return m ? m[1] + "-" + m[2] : null;
  }
  function validStudent(c) {
    const n = normStudent(c);
    return !!n && fnv("sv|" + n) % 11 === 0 ? n : null;
  }
  function suffix(student, room, s) {
    let h = fnv("ex|" + student + "|" + room + "|" + s), out = "";
    for (let i = 0; i < 4; i++) { out += ALPH[h % ALPH.length]; h = Math.floor(h / ALPH.length); }
    return out;
  }
  // score packed as main*3+bonus (main 0..ROOM_SIZE, bonus 0..2)
  function exitCode(student, room, main, bonus) {
    return WORDS[room - 1] + "-" + suffix(student, room, main * 3 + bonus);
  }
  function checkExit(student, code) {
    const c = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    for (let r = 1; r <= WORDS.length; r++) {
      const w = WORDS[r - 1];
      if (!c.startsWith(w)) continue;
      const suf = c.slice(w.length);
      for (let m = 0; m <= ROOM_SIZE; m++) for (let b = 0; b <= BONUS; b++)
        if (suffix(student, r, m * 3 + b) === suf) return { room: r, main: m, bonus: b };
    }
    return null;
  }
  const api = { fnv, normStudent, validStudent, exitCode, checkExit, WORDS, ROOM_SIZE, BONUS };
  if (typeof module !== "undefined") module.exports = api; else root.Codes = api;
})(this);

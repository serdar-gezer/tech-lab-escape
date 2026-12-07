/* Real photos for answers. iconFor(text) picks a photo for a physical object; abstract answers get no picture.
   Photos live in img/ (catalog photos) and img/p/ (extra photos listed in photos.js). Avatars stay simple faces. */
(function (root) {
// photo key -> file (without .jpg). Only keys listed here are ever shown.
const FILE = {
  ram: "ram_ddr4_stick", ssd: "sata_ssd", hdd: "hdd", nvme: "nvme_ssd", gpu: "gpu_2fan",
  cable_hdmi: "cable_hdmi", cable_displayport: "cable_displayport", cable_ethernet: "cable_ethernet", cable_sata: "cable_sata", cable_usbc_c: "cable_usbc_c", cable_usbc_a: "cable_usbc_a",
  ram_ddr4_kit: "ram_ddr4_kit", ram_ddr4_stick: "ram_ddr4_stick", ram_ddr5_kit: "ram_ddr5_kit", sata_ssd: "sata_ssd", nvme_ssd: "nvme_ssd", gpu_2fan: "gpu_2fan", gpu_3fan: "gpu_3fan"
};
const EXTRA = (typeof module !== "undefined" ? require("./photos.js") : root.Photos || { keys: [] }).keys;
EXTRA.forEach(k => FILE[k] = "p/" + k);
const PHOTO = { R1: "ram_ddr4_kit", R2: "ram_ddr4_kit", R3: "ram_ddr4_stick", R4: "ram_ddr5_kit", R5: "ram_ddr5_kit", R6: "ram_ddr5_kit",
  S1: "hdd", S2: "hdd", S3: "sata_ssd", S4: "sata_ssd", S5: "nvme_ssd", S6: "nvme_ssd", S7: "nvme_ssd", G1: "gpu_2fan", G2: "gpu_3fan", G3: "gpu_3fan",
  C1: "cable_hdmi", C2: "cable_displayport", C3: "cable_usbc_c", C4: "cable_usbc_a", C5: "cable_ethernet", C6: "cable_sata" };
// first match wins. Only physical things get a photo.
const RULES = [
  [/^S3 SATA SSD \+ C6/, "sata_ssd"], [/^([RSGC][1-7])\b/, m => PHOTO[m[1]]], [/^Buy R6/, "ram_ddr5_kit"], [/^Buy S7/, "nvme_ssd"],
  [/^Hard disk drive|^HDD|\(HDD\)$/, "hdd"], [/^SATA SSD/, "ssd"], [/^NVMe SSD/, "nvme"], [/^RAM stick$/, "ram"],
  [/^Smartphone/, "smartphone"], [/^Tablet/, "tablet"], [/^Laptop$/, "laptop"], [/^Desktop/, "desktop"], [/^Server/, "server"], [/^Embedded/, "microwave"],
  [/^Keyboard$/, "keyboard"], [/^Mouse$/, "mouse"], [/^Microphone/, "microphone"], [/^Webcam/, "webcam"], [/^Scanner/, "scanner"], [/^Touchpad/, "touchpad"],
  [/^Monitor$/, "monitor"], [/^Speakers/, "speakers"], [/^Printer/, "printer"], [/^Headphones/, "headphones"], [/^Projector/, "projector"],
  [/^CPU$/, "cpu"], [/^RAM$/, "ram"], [/^Storage \(SSD/, "ssd"], [/^Motherboard$/, "motherboard"], [/^Power supply/, "psu"], [/^Graphics card \(GPU\)/, "gpu"],
  [/^Vacuum tubes/, "vacuum"], [/^Transistors/, "transistor"], [/^Integrated circuits/, "icchip"], [/^Microprocessors/, "micro"],
  [/^ATX$|^Only ATX/, "atx"], [/^Micro-ATX/, "matx"], [/^Mini-ITX|^Only Mini-ITX/, "itx"],
  [/^CPU socket/, "sock"], [/^RAM slots/, "dimm"], [/^PCIe x16/, "pcie"], [/^M\.2 slot/, "m2"], [/^SATA ports/, "sataport"], [/^24-pin/, "atx24"], [/^Back panel/, "backio"],
  [/^Screw the standoffs/, "standoff"], [/^Place the motherboard/, "motherboard"], [/^Plug in the 24-pin/, "atx24"],
  [/^SATA port \+/, "sataport"]
];
function iconFor(text) {
  for (const [re, k] of RULES) { const m = String(text).match(re); if (m) { const key = typeof k === "function" ? k(m) : k; return FILE[key] ? key : null; } }
  return null;
}
function iconHTML(key, cls) {
  if (!key || !FILE[key]) return "";
  return `<img class="${cls || "ic"} ph" src="img/${FILE[key]}.jpg" alt="" loading="lazy">`;
}
const has = key => !!FILE[key];
/* avatars: simple faces from a name */
const D = "#26332e", B = "#3d7be0", R = "#e5534b", G = "#3fb871", P = "#b06ad9", O = "#f08a3c", Y = "#f2b33d";
const SKIN = ["#f5d0b0", "#e8b48f", "#c98e62", "#a86d45", "#7a4a2c"], HAIR = ["#2b1d14", "#5a3a1e", "#c78b3c", "#1c1c1c", "#8a3a1e", "#e0c068"], SHIRT = [B, R, G, P, O, "#2aa5a0", Y];
function avatar(name) {
  let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const adult = /^(Mr|Ms|Mrs|Coach)\b/.test(name), sk = SKIN[h % 5], hr = HAIR[(h >> 3) % 6], sh = SHIRT[(h >> 6) % 7], style = (h >> 9) % 3;
  const hair = style === 0 ? `<path d="M14 28c0-12 8-18 18-18s18 6 18 18c-4-6-10-8-18-8s-14 2-18 8z" fill="${hr}"/>`
    : style === 1 ? `<path d="M12 34c-2-16 8-24 20-24s22 8 20 24c-2-2-2-12-6-14-6 2-20 2-28 0-4 2-4 12-6 14z" fill="${hr}"/><path d="M12 34c0 10 2 18 4 22h-6c-2-8-2-16 2-22zM52 34c0 10-2 18-4 22h6c2-8 2-16-2-22z" fill="${hr}"/>`
    : `<circle cx="32" cy="18" r="14" fill="${hr}"/>`;
  return `<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#dfeee7"/><path d="M10 64c2-12 10-18 22-18s20 6 22 18z" fill="${sh}"/>${style === 2 ? hair : ""}<circle cx="32" cy="30" r="15" fill="${sk}"/>${style !== 2 ? hair : ""}<circle cx="26" cy="31" r="2" fill="${D}"/><circle cx="38" cy="31" r="2" fill="${D}"/><path d="M27 37q5 4 10 0" stroke="${D}" stroke-width="2" fill="none" stroke-linecap="round"/>${adult && h % 2 ? `<circle cx="26" cy="31" r="5" fill="none" stroke="${D}" stroke-width="1.6"/><circle cx="38" cy="31" r="5" fill="none" stroke="${D}" stroke-width="1.6"/><path d="M31 31h2" stroke="${D}" stroke-width="1.6"/>` : ""}</svg>`;
}
const api = { iconFor, iconHTML, has, avatar, FILE };
if (typeof module !== "undefined") module.exports = api; else root.Icons = api;
})(this);

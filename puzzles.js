/* Puzzle generators. Each generator gets R (seeded random helpers) and returns one puzzle.
   Kinds: mc (one answer), multi (all that apply), num (type a number), sort (put items in buckets),
   order (tap in the right order), match (pick the job for each part), spot (click on a picture), lock (final 4-digit code).
   A case generator returns an ARRAY of puzzles (steps of one story).
   All data units use "about 1,000": 1 GB = 1,000 MB, 1 TB = 1,000 GB. */
(function (root) {
const KIDS = ["Ana", "Jamal", "Mia", "Leo", "Sofia", "Omar", "Emma", "Noah", "Ava", "Liam", "Zoe", "Ethan",
  "Maya", "Lucas", "Chloe", "Dev", "Nora", "Isaac", "Lily", "Mateo", "Aria", "Caleb", "Jada", "Owen"];
const ADULTS = ["Mr. Brooks", "Ms. Rivera", "Coach Davis", "Mrs. Kim", "Mr. Patel", "Ms. Lee", "Mr. Green", "Mrs. Ortiz"];
const n = x => x.toLocaleString("en-US");

const CAT = {
  R1: "R1: DDR4 RAM kit, 16 GB (2 x 8 GB), $45", R2: "R2: DDR4 RAM kit, 32 GB (2 x 16 GB), $80",
  R3: "R3: DDR4 RAM stick, 8 GB (1 stick), $25", R4: "R4: DDR5 RAM kit, 16 GB (2 x 8 GB), $60",
  R5: "R5: DDR5 RAM kit, 32 GB (2 x 16 GB), $110", R6: "R6: DDR5 RAM kit, 64 GB (2 x 32 GB), $210",
  S1: "S1: Hard disk drive (HDD), 2 TB, $60", S2: "S2: Hard disk drive (HDD), 4 TB, $95",
  S3: "S3: SATA SSD, 1 TB, $70", S4: "S4: SATA SSD, 2 TB, $125",
  S5: "S5: NVMe SSD (M.2), 1 TB, $85", S6: "S6: NVMe SSD (M.2), 2 TB, $150", S7: "S7: NVMe SSD (M.2), 4 TB, $290",
  G1: "G1: Graphics card, 8 GB VRAM, $300", G2: "G2: Graphics card, 12 GB VRAM, $480", G3: "G3: Graphics card, 16 GB VRAM, $750",
  C1: "C1: HDMI cable, $12", C2: "C2: DisplayPort cable, $15", C3: "C3: USB-C to USB-C cable, $10",
  C4: "C4: USB-C to USB-A cable, $9", C5: "C5: Ethernet cable, $8", C6: "C6: SATA data cable, $5"
};
const PRICE = { S1: 60, S2: 95, S3: 70, S4: 125, S5: 85, S6: 150, S7: 290, G1: 300, G2: 480, G3: 750, C1: 12, C2: 15, C6: 5 };
const cat = (...k) => k.map(x => CAT[x]);

/* ---------------------------------------------------------------- ROOM 1 */
function r1Type(R) {
  const T = [
    ["Smartphone", "It fits in a pocket. It makes phone calls and has a touchscreen."],
    ["Desktop", "It sits on a desk. It has a separate monitor, keyboard, mouse and a big box (tower)."],
    ["Laptop", "It folds open. It has a screen, a keyboard and a battery all in one."],
    ["Server", "It lives in a special room. It keeps the school's website and files for hundreds of users."],
    ["Tablet", "It has a big touchscreen but no keyboard. It is bigger than a phone."],
    ["Embedded computer", "It is a tiny computer inside a microwave. It only does one job: run the microwave."]];
  const pick = R.shuffle(T.map((t, i) => i)).slice(0, 4), a = pick[0];
  return { kind: "mc", story: `${R.pick(KIDS)} found a mystery device in the lab.`,
    q: `"${T[a][1]}" What type of computer is it?`,
    opts: pick.map(i => T[i][0]), ans: 0,
    hint: "Read every detail: where does it live, how big is it, and what job does it do?",
    why: `${T[a][0]}: ${T[a][1]}` };
}
function r1InOut(R) {
  const IN = ["Keyboard", "Mouse", "Microphone", "Webcam", "Scanner", "Touchpad"];
  const OUT = ["Monitor", "Speakers", "Printer", "Headphones", "Projector"];
  const items = R.shuffle([...R.shuffle(IN).slice(0, 3).map(x => [x, 0]), ...R.shuffle(OUT).slice(0, 3).map(x => [x, 1])]);
  return { kind: "sort", story: "A box of devices fell off the shelf. Put each one in the right bin.",
    q: "Is each device an input device or an output device?",
    buckets: ["Input (sends information INTO the computer)", "Output (shows or plays information FROM the computer)"], items,
    hint: "Ask: does it take something in from you (typing, clicking, your voice, your picture)? That is input. Does it show or play something for you? That is output.",
    why: "Input devices send information into the computer. Output devices show, print or play it for you." };
}
function r1Parts(R) {
  const P = [
    ["CPU", "I am the brain of the computer. I follow the instructions of programs.", "is the brain of the computer. It follows the instructions of programs"],
    ["RAM", "I am short-term memory. I hold the programs that are open right now.", "is short-term memory for the programs that are open right now"],
    ["Storage (SSD or HDD)", "I keep your files and apps, even when the computer is off.", "keeps your files and apps, even when the computer is off"],
    ["Motherboard", "I am the big board that connects all the parts together.", "is the big board that connects all the parts together"],
    ["Power supply (PSU)", "I turn power from the wall into power the parts can use.", "turns power from the wall into power the parts can use"],
    ["Graphics card (GPU)", "I make the pictures you see on the screen.", "makes the pictures you see on the screen"]];
  const pick = R.shuffle(P.map((t, i) => i)).slice(0, 4), a = pick[0];
  return { kind: "mc", story: `The lab robot shows a card: "${P[a][1]}"`,
    q: "Which computer part is the robot talking about?", opts: pick.map(i => P[i][0]), ans: 0,
    hint: "Think about the job of each part. Brain? Short-term memory? Keeps files? Connects everything? Power? Pictures?",
    why: `The ${P[a][0]} ${P[a][2]}.` };
}
function r1Cable(R) {
  const C = [["cable_hdmi", "HDMI cable"], ["cable_displayport", "DisplayPort cable"], ["cable_ethernet", "Ethernet cable"], ["cable_sata", "SATA data cable"]];
  const a = R.int(0, 3);
  const tips = { cable_hdmi: "An HDMI plug is wide and flat, with slanted (cut) sides at the bottom.",
    cable_displayport: "A DisplayPort plug looks like HDMI, but only ONE corner is cut off.",
    cable_ethernet: "An Ethernet plug is clear plastic with a little clip on top, like a big phone plug.",
    cable_sata: "A SATA data cable is thin and flat, often red, with a small L-shaped plug." };
  return { kind: "mc", story: "The cable drawer is a mess. A cable is stuck in the door handle.", img: C[a][0],
    q: "What cable is this?", opts: [C[a][1], ...C.filter((c, i) => i !== a).map(c => c[1])], ans: 0,
    hint: "Look closely at the shape of the plug at the end.", why: tips[C[a][0]] };
}
function r1Usb(R) {
  const v = R.int(0, 1);
  return { kind: "mc", imgOpts: true, story: `${R.pick(KIDS)} needs a ${v ? "USB-A" : "USB-C"} plug from the cable box.`,
    q: v ? "Which photo shows a USB-A plug?" : "Which photo shows a USB-C plug?",
    opts: v ? ["usba", "usbc", "rj45", "dpplug"] : ["usbc", "usba", "rj45", "dpplug"], ans: 0,
    hint: v ? "USB-A is the older, bigger USB plug: a wide, flat rectangle." : "USB-C is the newer, small USB plug. It is oval, with round ends.",
    why: "USB-A = wide, flat rectangle. USB-C = small and oval, and it fits either way up. The plug with the clip is Ethernet. The plug with one cut corner is DisplayPort." };
}
function r1UsbC(R) {
  const D = R.pick([["a new drawing tablet", "I cannot connect my new drawing tablet"], ["a new game controller", "My new game controller will not connect"],
    ["an external SSD", "I cannot connect my new external SSD"], ["a new webcam", "My new webcam will not connect"]]);
  const who = R.pick(ADULTS);
  return { kind: "mc", story: `${who}: "${D[1]} to my computer! The cable in the box has the same small oval plug on both ends, and it does not fit any port on my computer."`,
    q: `The device has a USB-C port. The computer has only USB-A ports. Which catalog cable does ${who} need?`,
    opts: cat("C4", "C3", "C1", "C5"), ans: 0,
    hint: "You need one end for the device (USB-C) and one end for the computer (USB-A).",
    why: "C4 (USB-C to USB-A): the USB-C end goes into the device, the USB-A end goes into the computer. C3 has USB-C on both ends, so it does not fit the computer." };
}
function r1Spot(R) {
  const T = R.pick([
    ["eth", `${R.pick(KIDS)}'s Wi-Fi is weak. Click the port for a wired internet (Ethernet) cable.`, "The Ethernet port is square, a bit bigger than USB, with a notch for the clip."],
    ["usb3", `${R.pick(KIDS)} wants to copy files as fast as possible. Click a fast USB 3.0 port.`, "USB 3.0 ports are USB-A ports with a BLUE inside. Black ones are slower USB 2.0."],
    ["usb2", `${R.pick(KIDS)} wants to plug in an old USB keyboard. Save the fast ports for drives: click a slower USB 2.0 port.`, "USB 2.0 ports are USB-A ports with a BLACK inside. Blue ones are faster USB 3.0."],
    ["audio", `${R.pick(KIDS)} wants to plug in headphones. Click the audio jacks.`, "Audio jacks are small round holes, often in colors (green is for headphones)."]]);
  return { kind: "spot", pic: "back", story: "You are behind the teacher's computer.", q: T[1], target: [T[0]], hint: T[2],
    why: "Every port has its own shape, so each plug only fits the right port." };
}
function r1Wifi(R) {
  const P = R.pick(["My video calls keep freezing and my voice cuts out.", "My online game keeps lagging and I lose every match.", "Big downloads take all night."]);
  const k = R.pick(KIDS);
  return { kind: "mc", story: `${k}: "${P} The Wi-Fi signal in my room is weak. The router is right outside my door, and my desktop has an Ethernet port."`,
    q: "Which catalog part will fix the problem?", opts: cat("C5", "C2", "C6", "C3"), ans: 0,
    hint: "A wire to the router does not care about a weak Wi-Fi signal. Which cable is for wired internet?",
    why: "C5 (Ethernet cable) gives a wired internet connection to the router, which is more stable than weak Wi-Fi." };
}
function r1Monitor(R) {
  const v = R.int(0, 1), k = R.pick(KIDS);
  return { kind: "mc",
    story: v ? `${k} got a new gaming monitor and wants super smooth gameplay (144 Hz). The monitor and the graphics card both have HDMI and DisplayPort.`
             : `${k} got a monitor for homework. The monitor has only an HDMI port. The computer has an HDMI port too.`,
    q: "Which catalog cable is the best choice?", opts: v ? cat("C2", "C1", "C4", "C5") : cat("C1", "C2", "C4", "C5"), ans: 0,
    hint: v ? "Read the catalog: which video cable is best for high refresh rates?" : "Both the computer and the monitor have the same kind of port. Which cable matches it?",
    why: v ? "C2 (DisplayPort) is best for high refresh rates like 144 Hz." : "C1 (HDMI) fits the HDMI port on both the computer and the monitor." };
}
function r1Gen(R) {
  return { kind: "order", story: "An old poster about computer history fell on the floor and the pieces got mixed up.",
    q: "Put the computer generations in order, from FIRST (oldest) to LAST (newest).",
    items: ["Vacuum tubes", "Transistors", "Integrated circuits (chips)", "Microprocessors"],
    hint: "The first computers used big glowing tubes. Then smaller and smaller parts came: transistors, then chips with many transistors, then a whole CPU on one chip.",
    why: "1st: vacuum tubes, 2nd: transistors, 3rd: integrated circuits, 4th: microprocessors. Each step made computers smaller and faster." };
}
function r1bCopy(R) {
  const g = R.pick([2, 3, 4, 5, 6, 8, 9, 12]), k = R.pick(KIDS);
  return { kind: "num", story: `${k} copies a ${g} GB folder to a flash drive in a blue USB 3.0 port. The port copies about 100 MB every second.`,
    q: "How many seconds will the copy take?", unit: "seconds", ans: g * 1000 / 100,
    steps: [`Change ${g} GB to MB: ${g} x 1,000 = ? MB`, "Divide the MB by 100 (MB per second)."],
    hint: "1 GB = about 1,000 MB. Then divide by the speed (100 MB each second).",
    why: `${g} GB = ${n(g * 1000)} MB. ${n(g * 1000)} / 100 = ${g * 10} seconds.` };
}
function r1bBoth(R) {
  const D = R.pick([["a touchscreen", "you touch it (input) and it shows pictures (output)"], ["a headset with a microphone", "the microphone takes in your voice (input) and the speakers play sound (output)"],
    ["a printer that can also scan", "it scans paper into the computer (input) and prints from it (output)"]]);
  return { kind: "mc", noPics: true, story: "A tricky one!", q: `Is ${D[0]} an input device, an output device, or both?`,
    opts: ["Both input and output", "Only input", "Only output", "Neither"], ans: 0,
    hint: "Does it take something IN? Does it also show or play something OUT?", why: `Both: ${D[1]}.` };
}

/* ---------------------------------------------------------------- ROOM 2 */
const BOARD = {
  cpu: ["the CPU socket", `Click the place where the CPU (the processor) goes.`, "The CPU socket is a big square with a metal lever on its side. It is near the middle of the board, not at an edge."],
  ram: ["the RAM slots", `Click the RAM slots, where memory sticks go.`, "RAM slots are long, thin slots side by side, right next to the CPU socket."],
  pcie: ["the PCIe x16 slot", `A new graphics card just arrived. Click the slot where it goes.`, "A graphics card goes in one of the LONGEST slots that run across the lower part of the board (PCIe x16)."],
  m2: ["the M.2 slot", `Click where a small, stick-shaped NVMe SSD screws in.`, "The M.2 slot is a tiny slot lying flat on the board, with a row of small screw holes after it (for short and long SSDs)."],
  sata: ["the SATA ports", `Click the ports where SATA data cables plug in (for HDDs and SATA SSDs).`, "SATA ports are small ports in a group at the very edge of the board, stacked on top of each other."],
  cpu8: ["the 8-pin CPU power connector", `The CPU needs its own extra power cable. Click the small 8-pin power connector for the CPU.`, "It is a small connector with 8 holes (2 rows of 4) near the top edge, close to the CPU. It is much smaller than the 24-pin one."],
  battery: ["the battery", `Click the small round battery that keeps the clock and the settings when the computer is unplugged.`, "It looks like a big, flat, silver coin."],
  power24: ["the 24-pin power connector", `Click where the big 24-pin cable from the power supply plugs in.`, "The 24-pin connector is a long plug with 2 rows of 12 holes, at the edge of the board. (The small one with 8 holes is for the CPU.)"]
};
function r2Spot(key) {
  return R => ({ kind: "spot", pic: "board", story: `${R.pick(KIDS)} is building a computer. Look at the motherboard.`,
    q: BOARD[key][1], target: [key], hint: BOARD[key][2], why: `That is ${BOARD[key][0]}.` });
}
function r2Match(R) {
  const P = [["CPU socket", "Holds the processor"], ["RAM slots", "Hold the memory sticks"], ["PCIe x16 slot", "Holds a graphics card"],
    ["M.2 slot", "Holds an NVMe SSD"], ["SATA ports", "Connect HDDs and SATA SSDs with a cable"],
    ["24-pin power connector", "Brings power from the power supply"], ["Back panel ports", "Where you plug in USB, HDMI and Ethernet from outside"]];
  return { kind: "match", story: "The labels fell off the motherboard parts.", q: "Choose the job of each part.",
    pairs: R.shuffle(P).slice(0, 4), hint: "Think about what plugs into each part.",
    why: "Every part of the motherboard has one job, and it connects all the other parts together." };
}
function r2Size(R) {
  const big = R.int(0, 1);
  const items = ["ATX", "Micro-ATX", "Mini-ITX"];
  return { kind: "order", story: "Three motherboard boxes are on the shelf.",
    q: big ? "Put the motherboard form factors in order from BIGGEST to SMALLEST." : "Put the motherboard form factors in order from SMALLEST to BIGGEST.",
    items: big ? items : items.slice().reverse(),
    hint: "ATX is the standard big size. Micro means smaller. Mini is the smallest.",
    why: "ATX is the biggest, Micro-ATX is medium, Mini-ITX is the smallest." };
}
function r2Case(R) {
  const v = R.int(0, 2), k = R.pick(KIDS);
  const V = [
    [`${k} bought a tiny case. The box says: "Fits Mini-ITX motherboards only."`, "Which motherboard will fit in this case?", ["Mini-ITX", "ATX", "Micro-ATX", "All of them"]],
    [`${k} has a case that says: "Fits Micro-ATX and Mini-ITX."`, "Which motherboard will NOT fit in this case?", ["ATX", "Micro-ATX", "Mini-ITX", "They all fit"]],
    [`${k} has a big case that says: "Fits ATX, Micro-ATX and Mini-ITX."`, "Which motherboards fit in this case?", ["All three of them", "Only ATX", "Only Mini-ITX", "None of them"]]];
  return { kind: "mc", story: V[v][0], q: V[v][1], opts: V[v][2], ans: 0,
    hint: "A case can hold its own size and anything smaller, but never a bigger board.",
    why: "The form factor of the motherboard must be one the case supports. Big cases take smaller boards too, small cases cannot take big boards." };
}
function r2Standoff(R) {
  return { kind: "mc", noPics: true, story: `${R.pick(KIDS)} finds small brass screws called standoffs in the case box.`,
    q: "Why do we put standoffs between the motherboard and the metal case?",
    opts: ["They keep the motherboard from touching the metal case", "They make the computer faster", "They connect the computer to the internet", "They cool down the CPU"], ans: 0,
    hint: "The bottom of the motherboard has metal connections. What happens if they touch the metal case?",
    why: "Standoffs hold the motherboard up a little, so it does not touch the metal case and cause a short circuit." };
}
function r2Install(R) {
  return { kind: "order", story: `${R.pick(ADULTS)} is putting a motherboard into a case and needs help.`,
    q: "Put the steps in the right order.",
    items: ["Screw the standoffs into the case", "Place the motherboard on the standoffs, with the ports at the back", "Screw the motherboard to the standoffs", "Plug in the 24-pin power cable"],
    hint: "You cannot screw the board down before it is in place, and you cannot place it before the standoffs are there.",
    why: "Standoffs first, then place the board, then screw it down, then plug in power." };
}
function r2Job(R) {
  return { kind: "mc", noPics: true, story: "The lab door asks a question.", q: "What is the main job of the motherboard?",
    opts: ["It connects all the parts so they can talk to each other and get power", "It keeps all your files", "It makes the pictures on the screen", "It cools the computer"], ans: 0,
    hint: "Everything plugs into the motherboard. Why?", why: "The motherboard connects the CPU, RAM, storage, graphics card and ports, and carries power and data between them." };
}
function r2bSlots(R) {
  const slots = R.pick([2, 4]), full = R.int(1, slots - 1), each = R.pick([4, 8]), k = R.pick(KIDS);
  return { kind: "num", story: `${k}'s motherboard has ${slots} RAM slots. ${full === 1 ? `1 of them has a ${each} GB stick` : `${full} of them have a ${each} GB stick each`}. ${k} adds ${slots - full} more ${each} GB stick${slots - full > 1 ? "s" : ""} in the empty slot${slots - full > 1 ? "s" : ""}.`,
    q: "How much RAM will the computer have in total?", unit: "GB", ans: slots * each,
    steps: ["How many sticks are there after adding?", `Multiply by ${each} GB.`],
    hint: "Count all the sticks at the end, then multiply by the size of one stick.", why: `${slots} sticks x ${each} GB = ${slots * each} GB.` };
}
function r2bWhere(R) {
  const items = R.shuffle([["S1 (HDD)", 1], ["S3 (SATA SSD)", 1], ["S4 (SATA SSD)", 1], ["S5 (NVMe SSD)", 0], ["S6 (NVMe SSD)", 0], ["S7 (NVMe SSD)", 0]]).slice(0, 5);
  return { kind: "sort", story: "Boxes of storage drives arrived. Where does each one plug in?", q: "Sort each catalog drive.",
    buckets: ["M.2 slot", "SATA port + SATA data cable (C6)"], items,
    hint: "NVMe SSDs are small sticks that go in the M.2 slot. HDDs and SATA SSDs use a SATA port and cable.",
    why: "NVMe = M.2 slot. HDD and SATA SSD = SATA port + C6 cable." };
}

/* ---------------------------------------------------------------- ROOM 3 */
function r3Sort(R) {
  const RAM = ["The game you are playing right now", "The 12 browser tabs open right now", "The song playing right now", "The essay you are typing right now"];
  const ST = ["Photos you saved last year", "Apps installed on the computer", "A finished essay saved as a file", "Movies you downloaded last month"];
  const items = R.shuffle([...R.shuffle(RAM).slice(0, 3).map(x => [x, 0]), ...R.shuffle(ST).slice(0, 3).map(x => [x, 1])]);
  return { kind: "sort", story: "The memory vault has two drawers.", q: "Where is each thing kept?",
    buckets: ["RAM (used right now)", "Storage (saved and kept)"], items,
    hint: "RAM is for what is happening RIGHT NOW. Storage is for files that are SAVED to keep.",
    why: "RAM holds what is open right now. Storage (SSD or HDD) keeps saved files and apps." };
}
function r3Lost(R) {
  const k = R.pick(KIDS);
  return { kind: "mc", story: `${k} typed an essay for an hour but did not save it. Then the power went out!`,
    q: "Why was the essay lost?",
    opts: ["It was only in RAM, and RAM forgets everything when the power goes off", "The SSD was full", "The graphics card broke", "The keyboard was unplugged"], ans: 0,
    hint: "Where is your work kept before you press Save?",
    why: "Before you save, your work is only in RAM. RAM needs power to remember. Saving puts it in storage, which keeps it." };
}
function r3Units(R) {
  return { kind: "order", story: "The vault lock has 6 buttons.", q: "Put the units in order from SMALLEST to BIGGEST.",
    items: ["Bit", "Byte", "Kilobyte (KB)", "Megabyte (MB)", "Gigabyte (GB)", "Terabyte (TB)"],
    hint: "A bit is the smallest (one 0 or 1). 8 bits make a byte. Then kilo, mega, giga, tera.",
    why: "Bit < Byte < KB < MB < GB < TB. From KB on, each step is about 1,000 times bigger." };
}
function r3Bits(R) {
  const b = R.int(3, 12);
  return { kind: "num", story: "The vault screen shows a tiny file.", q: `1 byte = 8 bits. How many bits are in ${b} bytes?`, unit: "bits", ans: b * 8,
    hint: "Each byte has 8 bits. Multiply.", why: `${b} x 8 = ${b * 8} bits.` };
}
function r3GbMb(R) {
  const g = R.int(2, 9);
  return { kind: "num", story: `${R.pick(KIDS)} has a ${g} GB video.`, q: `How many MB is ${g} GB?`, unit: "MB", ans: g * 1000,
    hint: "1 GB = about 1,000 MB. To go from GB to MB, multiply by 1,000.", why: `${g} x 1,000 = ${n(g * 1000)} MB.` };
}
function r3MbGb(R) {
  const m = R.int(3, 19) * 500;
  return { kind: "num", story: `A folder of class photos is ${n(m)} MB.`, q: `How many GB is ${n(m)} MB?`, unit: "GB", ans: m / 1000,
    hint: "To go from MB to GB, divide by 1,000. (You can type a decimal like 2.5)", why: `${n(m)} / 1,000 = ${m / 1000} GB.` };
}
function r3TbGb(R) {
  const t = R.int(2, 8);
  return { kind: "num", story: `The school server has a ${t} TB drive.`, q: `How many GB is ${t} TB?`, unit: "GB", ans: t * 1000,
    hint: "1 TB = about 1,000 GB. Multiply by 1,000.", why: `${t} x 1,000 = ${n(t * 1000)} GB.` };
}
function r3Photos(R) {
  const c = R.pick([1500, 2000, 2500, 3000, 4000, 5000]), s = R.pick([2, 4, 5, 6]);
  return { kind: "num", story: `${R.pick(KIDS)} wants to save ${n(c)} photos. Each photo is about ${s} MB.`, q: "How many GB do all the photos need?", unit: "GB", ans: c * s / 1000,
    steps: [`${n(c)} x ${s} = ? MB`, "Divide by 1,000 to get GB."],
    hint: "First find the total MB, then divide by 1,000.", why: `${n(c)} x ${s} = ${n(c * s)} MB. ${n(c * s)} / 1,000 = ${c * s / 1000} GB.` };
}
function r3Ddr(R) {
  const k = R.pick(ADULTS);
  return { kind: "mc", story: `${k} bought a DDR5 RAM stick, but the computer's motherboard uses DDR4. The stick will not go into the slot.`,
    q: "What is the problem?", opts: ["DDR5 does not fit a DDR4 slot: the notch is in a different place", "The slot is dirty", "Push harder and it will go in", "The RAM stick is too small"], ans: 0,
    hint: "Look at the RAM types. Are they the same?",
    why: "Each RAM type has its notch in a different place. A DDR5 stick only fits a DDR5 motherboard. Never push hard: you can break the slot." };
}
function r3Pick(R) {
  const v = R.int(0, 2), k = R.pick(KIDS);
  const V = [
    [`${k}'s computer: DDR4 motherboard, 2 RAM slots. One slot has an 8 GB stick. The other slot is EMPTY. ${k} wants 16 GB total and wants to spend as little as possible.`, cat("R3", "R1", "R4", "R6"),
      "R3: one 8 GB DDR4 stick goes in the empty slot. 8 + 8 = 16 GB, for only $25."],
    [`${k} is building a new computer: DDR5 motherboard, 2 empty RAM slots. ${k} wants 32 GB of RAM.`, cat("R5", "R2", "R4", "R6"),
      "R5: a DDR5 kit with 2 x 16 GB = 32 GB. R2 is DDR4, so it does not fit."],
    [`${k}'s computer: DDR4 motherboard, 2 RAM slots, BOTH full with 4 GB sticks (8 GB total). ${k} wants 16 GB total and wants to spend as little as possible.`, cat("R1", "R3", "R4", "R5"),
      "R1: take out the two old 4 GB sticks and put in the 2 x 8 GB DDR4 kit = 16 GB. R3 needs an empty slot, and there is none."]];
  return { kind: "mc", story: V[v][0], q: "Which catalog RAM should they buy?", opts: V[v][1], ans: 0,
    hint: "Check 3 things: the RAM type (DDR4 or DDR5), how many slots are free, and how many GB they want.", why: V[v][2] };
}
function r3bLaptop(R) {
  const a = R.pick([256, 512]), b = R.pick([1, 2]);
  return { kind: "mc", story: `A salesperson says: "Laptop A has more storage, because 16 GB and ${a} GB are bigger numbers than 8 GB and ${b} TB."`,
    q: `Laptop A: 16 GB RAM, ${a} GB SSD. Laptop B: 8 GB RAM, ${b} TB SSD. Which laptop can save more files?`,
    opts: ["Laptop B", "Laptop A", "They are the same"], ans: 0,
    hint: "Files are saved in storage, not RAM. Change TB to GB before you compare.",
    why: `${b} TB = about ${n(b * 1000)} GB, which is more than ${a} GB. The 16 GB is RAM, not storage.` };
}
function r3bFit(R) {
  const p = R.pick([2000, 3000, 4000]), ps = R.pick([4, 5]), v = R.pick([10, 15, 20]), vs = R.pick([800, 1000]);
  const need = (p * ps + v * vs) / 1000, free = R.pick([need - 6, need - 3, need + 4, need + 8]);
  return { kind: "mc", story: `The yearbook club has ${n(p)} photos (${ps} MB each) and ${v} videos (${n(vs)} MB each). The flash drive has ${free} GB free.`,
    q: "Will everything fit on the flash drive?", opts: need <= free ? ["Yes, it fits", "No, it does not fit"] : ["No, it does not fit", "Yes, it fits"], ans: 0,
    hint: "Photos MB + videos MB = total MB. Divide by 1,000 to get GB. Then compare with the free space.",
    why: `${n(p * ps)} MB + ${n(v * vs)} MB = ${n(p * ps + v * vs)} MB = ${need} GB. Free space is ${free} GB, so it ${need <= free ? "fits" : "does not fit"}.` };
}

/* ---------------------------------------------------------------- ROOM 4 */
function r4Photo(R) {
  const P = [["hdd", "Hard disk drive (HDD)"], ["sata_ssd", "SATA SSD"], ["nvme_ssd", "NVMe SSD (M.2)"]];
  const a = R.int(0, 2);
  return { kind: "mc", story: "A drive is sitting on the vault table.", img: P[a][0], q: "What kind of drive is this?",
    opts: [P[a][1], ...P.filter((x, i) => i !== a).map(x => x[1]), "RAM stick"], ans: 0,
    hint: "HDD = thick metal box. SATA SSD = thin flat box. NVMe = small, flat stick with chips on it.",
    why: "HDDs are thick boxes with spinning disks. SATA SSDs are thin boxes. NVMe SSDs are small sticks that go in the M.2 slot." };
}
function r4Speed(R) {
  const f = R.int(0, 1), it = ["NVMe SSD", "SATA SSD", "Hard disk drive (HDD)"];
  return { kind: "order", story: "Three drives are racing!", q: f ? "Put them in order from FASTEST to SLOWEST." : "Put them in order from SLOWEST to FASTEST.",
    items: f ? it : it.slice().reverse(), hint: "HDDs have moving parts, so they are slow. NVMe SSDs are the fastest.",
    why: "NVMe SSD is fastest, SATA SSD is in the middle, HDD is slowest." };
}
function r4Moving(R) {
  const v = R.int(0, 1);
  return { kind: "mc", noPics: true, story: "A locked drive shelf in the vault asks a question.",
    q: v ? "Which drive has a spinning disk and a moving arm inside?" : "Which drive is easiest to damage if a running laptop is dropped?",
    opts: ["Hard disk drive (HDD)", "SATA SSD", "NVMe SSD", "They are all the same"], ans: 0,
    hint: "SSDs have no moving parts. Which drive DOES have moving parts?",
    why: "An HDD has a spinning disk and a moving arm. Moving parts are slower and break more easily. SSDs have no moving parts." };
}
function r4Slow(R) {
  const T = ["The drive is almost full (480 GB of 500 GB used)", "28 apps start by themselves when the laptop turns on", "It has an old, slow HDD"];
  const F = ["The monitor is too big", "The mouse is wireless", "The keyboard is black", "The laptop sticker is peeling"];
  const opts = R.shuffle([...T.map(x => [x, true]), ...R.shuffle(F).slice(0, 2).map(x => [x, false])]);
  return { kind: "multi", story: `${R.pick(ADULTS)}: "My laptop takes 4 minutes to start in the morning!"`,
    q: "Select ALL the real reasons the laptop is slow.", opts,
    hint: "There are 3 real reasons. Think about the drive and the apps, not the look of the computer.",
    why: "A full drive, too many startup apps and a slow HDD all make a computer slow. The monitor, mouse and keyboard do not." };
}
function r4Free(R) {
  const tot = R.pick([128, 256, 512]), free = R.pick([1, 2, 3]), old = R.pick([30, 40, 60]), k = R.pick(KIDS);
  return { kind: "mc", story: `${k}'s laptop says "Low disk space". It has ${free} GB free out of ${tot} GB. The Downloads folder has ${old} GB of old videos that ${k} already watched.`,
    q: "What should they do FIRST?", opts: ["Delete or move the old videos (free!)", "Buy a new laptop", "Buy more RAM", "Buy a graphics card"], ans: 0,
    hint: "Sometimes the fix is free. What is filling up the drive?",
    why: `Deleting or moving the ${old} GB of old videos frees up space for free. RAM is not storage, so more RAM would not help.` };
}
function r4Ssd(R) {
  const need = R.pick([[700, "S5"], [900, "S5"], [1300, "S6"], [1600, "S6"], [1800, "S6"], [2500, "S7"], [3200, "S7"]]);
  return { kind: "mc", story: `The video class needs space for about ${n(need[0])} GB of videos. Their computer has a free M.2 slot.`,
    q: "Which is the SMALLEST (cheapest) catalog NVMe SSD that is big enough?", opts: cat("S5", "S6", "S7").concat(cat("S1")), ans: ["S5", "S6", "S7"].indexOf(need[1]),
    hint: "Change TB to GB (1 TB = 1,000 GB). Find the smallest one that is bigger than what they need.",
    why: `S5 = 1,000 GB, S6 = 2,000 GB, S7 = 4,000 GB. ${n(need[0])} GB fits in ${need[1]}. S1 is an HDD, not an NVMe SSD.` };
}
function r4NoM2(R) {
  return { kind: "mc", story: `${R.pick(ADULTS)} wants a faster drive for an old computer. The motherboard has NO M.2 slot, but it has a free SATA port.`,
    q: "Which catalog parts should they buy?", opts: ["S3 SATA SSD + C6 SATA data cable", "S5 NVMe SSD", "S7 NVMe SSD", "C5 Ethernet cable"], ans: 0,
    hint: "An NVMe SSD needs an M.2 slot. What kind of SSD uses a SATA port?",
    why: "No M.2 slot means no NVMe. A SATA SSD (S3) uses the free SATA port and needs a SATA data cable (C6)." };
}
function r4Missing(R) {
  const k = R.pick(KIDS);
  return { kind: "mc", story: `${k} put a new S3 SATA SSD in the computer. ${k} screwed it in and plugged in the power cable. But the computer cannot find the new drive!`,
    q: "Which catalog part is missing?", opts: cat("C6", "C5", "C1", "S3"), ans: 0,
    hint: "A SATA drive needs TWO cables: power, and one more to carry the data to the motherboard.",
    why: "A SATA SSD needs a power cable AND a SATA data cable (C6) to the motherboard's SATA port." };
}
function r4Price(R) {
  const d = R.pick(["S1", "S2", "S3", "S4"]);
  const nm = { S1: "2 TB hard disk drive", S2: "4 TB hard disk drive", S3: "1 TB SATA SSD", S4: "2 TB SATA SSD" }[d];
  return { kind: "num", story: `${R.pick(ADULTS)} is buying a ${nm} (${d}) and a SATA data cable (C6).`,
    q: "Use the catalog. What is the total price?", unit: "$", pre: true, ans: PRICE[d] + 5,
    hint: `Find the price of ${d} and C6 in the catalog and add them.`, why: `${d} = $${PRICE[d]}, C6 = $5. Total = $${PRICE[d] + 5}.` };
}
function r4Backup(R) {
  return { kind: "mc", story: "The school wants to keep backups of old videos. They need 4 TB. Speed is not important. Saving money is important.",
    q: "Which catalog drive is the best choice?", opts: cat("S2", "S7", "S5", "R6"), ans: 0,
    hint: "Compare the 4 TB drives. Which one is much cheaper?",
    why: "S2 (4 TB HDD) costs $95. S7 is also 4 TB but costs $290. For backups, a slow but cheap HDD is fine. R6 is RAM, not storage." };
}
function r4bCompare(R) {
  const p = R.pick([["S7", "S2"], ["S6", "S1"], ["S4", "S3"]]);
  return { kind: "num", story: "Price check!", q: `How much MORE does ${p[0]} cost than ${p[1]}?`, unit: "$", pre: true, ans: PRICE[p[0]] - PRICE[p[1]],
    hint: "Find both prices in the catalog. Subtract the smaller from the bigger.", why: `$${PRICE[p[0]]} - $${PRICE[p[1]]} = $${PRICE[p[0]] - PRICE[p[1]]}.` };
}
function r4bTime(R) {
  const g = R.pick([3, 5, 7, 10]);
  return { kind: "num", story: `A black USB 2.0 port copies about 25 MB every second. ${R.pick(KIDS)} copies a ${g} GB folder.`,
    q: "How many seconds will it take?", unit: "seconds", ans: g * 1000 / 25,
    steps: [`${g} GB x 1,000 = ? MB`, "Divide by 25."], hint: "Change GB to MB first, then divide by the speed.",
    why: `${g} GB = ${n(g * 1000)} MB. ${n(g * 1000)} / 25 = ${g * 40} seconds.` };
}

/* ---------------------------------------------------------------- ROOM 5 */
function r5Chips(R) {
  return { kind: "match", story: "Four chips are glowing on the graphics lab table.", q: "Choose the job of each chip.",
    pairs: [["CPU", "The main brain: does many kinds of jobs, one after another"], ["GPU", "Does thousands of small math jobs at the same time, great for graphics"],
      ["NPU", "A small AI chip in phones and laptops (face unlock, voice)"], ["TPU", "Google's AI chip, used in big data centers"]],
    hint: "G = graphics. N = neural (AI on your device). T = tensor (Google's AI chips). C = central (the main brain).",
    why: "CPU = main brain. GPU = graphics and many jobs at once. NPU = AI on your device. TPU = Google's AI chips in data centers." };
}
function r5Type(R) {
  const v = R.int(0, 1);
  return { kind: "mc", noPics: true, story: "The graphics lab door asks a question.",
    q: v ? "What do we call graphics that are built into the CPU?" : "What do we call a separate graphics card that has its own memory (VRAM)?",
    opts: v ? ["Integrated graphics", "Dedicated graphics", "A power supply", "An NVMe SSD"] : ["Dedicated graphics", "Integrated graphics", "A power supply", "An NVMe SSD"], ans: 0,
    hint: "Integrated = built in, part of something else. Dedicated = its own separate part.",
    why: "Integrated graphics are built into the CPU and are weaker. A dedicated graphics card is separate, with its own VRAM, and is much stronger." };
}
function r5Vram(R) {
  return { kind: "mc", noPics: true, story: "A graphics card box says: 12 GB VRAM.", q: "What is VRAM?",
    opts: ["Memory on the graphics card for pictures and textures", "Storage for your saved files", "The speed of the fans", "The size of the monitor"], ans: 0,
    hint: "V = video. RAM = memory.", why: "VRAM is video memory on the graphics card. It holds the pictures and textures the GPU is working on." };
}
function r5Spot(R) {
  const k = R.pick(KIDS);
  return { kind: "spot", pic: "back", story: `${k}: "I put a new graphics card in my computer, but my games are still slow!" The monitor cable is in the HDMI port on the motherboard.`,
    q: "Click a port where the monitor cable SHOULD go.", target: ["gpu"],
    hint: "The graphics card is the long plate LOWER down, lying sideways. The monitor must plug into the graphics card.",
    why: "When the monitor is plugged into the motherboard, the computer uses the weak integrated graphics. Plug it into the graphics card instead." };
}
function r5Laptop(R) {
  const k = R.pick(KIDS);
  return { kind: "mc", story: `${k}: "I saved $300. I want to buy the G1 graphics card and put it inside my laptop."`,
    q: "Can this work?", opts: ["No. Laptops have no PCIe x16 slot for a desktop graphics card", "Yes, it fits in the RAM slot", "Yes, it fits in the M.2 slot", "Yes, plug it into a USB port"], ans: 0,
    hint: "Read the catalog: what does G1 need?", why: "Graphics cards need a free PCIe x16 slot. Laptops do not have one, and they are too small for a desktop card." };
}
function r5Photo(R) {
  const opts = [R.pick(["gpu_2fan", "gpu_3fan"]), R.pick(["ram_ddr4_kit", "ram_ddr5_kit"]), "hdd", R.pick(["sata_ssd", "nvme_ssd"])];
  return { kind: "mc", story: "Four photos are on the wall. Only one opens the cabinet.", q: "Which photo shows a graphics card?",
    imgOpts: true, opts, ans: 0, hint: "A graphics card is a long card with big fans on it.",
    why: "A graphics card is long, with fans to keep the GPU cool, and a metal plate with video ports at one end." };
}
function r5Who(R) {
  const Y = ["A video editor making 4K movies", "A gamer playing new 3D games", "A 3D animator", "A student making 3D models"];
  const N = ["Someone who only writes emails", "A student writing essays", "Someone who watches videos online", "A teacher using spreadsheets"];
  const items = R.shuffle([...R.shuffle(Y).slice(0, 3).map(x => [x, 0]), ...R.shuffle(N).slice(0, 3).map(x => [x, 1])]);
  return { kind: "sort", story: "Six people want new computers.", q: "Who needs a dedicated graphics card?",
    buckets: ["Needs a strong graphics card", "Integrated graphics is enough"], items,
    hint: "Heavy 3D work and games need a GPU. Simple jobs do not.", why: "Games, 3D and video editing need a strong GPU. Email, essays and videos run fine on integrated graphics." };
}
function r5Budget(R) {
  const b = R.pick([[350, 0], [400, 0], [550, 1], [600, 1], [800, 2], [900, 2]]);
  return { kind: "mc", story: `${R.pick(KIDS)} has $${b[0]} and wants the graphics card with the MOST VRAM they can afford. Their computer has a free PCIe x16 slot.`,
    q: "Which catalog card should they buy?", opts: cat("G1", "G2", "G3"), ans: b[1],
    hint: "Check the prices: which cards cost less than the money they have? Of those, which has the most VRAM?",
    why: `G1 = $300 (8 GB), G2 = $480 (12 GB), G3 = $750 (16 GB). With $${b[0]}, the best is G${b[1] + 1}.` };
}
function r5Parallel(R) {
  return { kind: "mc", noPics: true, story: "A question is written on the lab wall.", q: "Why is a GPU so good for games?",
    opts: ["It can do thousands of small calculations at the same time", "It stores more files than an SSD", "It connects to the internet faster", "It makes the keyboard faster"], ans: 0,
    hint: "A game picture has millions of pixels. Each needs math. How does the GPU handle that?",
    why: "A GPU has thousands of small cores, so it can work on many pixels at the same time." };
}
function r5Build(R) {
  const g = R.pick(["G1", "G2", "G3"]), c = R.pick(["C1", "C2"]);
  return { kind: "num", story: `${R.pick(ADULTS)} is buying the ${g} graphics card and a ${c === "C1" ? "HDMI" : "DisplayPort"} cable (${c}).`,
    q: "Use the catalog. What is the total price?", unit: "$", pre: true, ans: PRICE[g] + PRICE[c],
    hint: `Find the price of ${g} and ${c} in the catalog and add them.`, why: `${g} = $${PRICE[g]}, ${c} = $${PRICE[c]}. Total = $${PRICE[g] + PRICE[c]}.` };
}
function r5bRam(R) {
  return { kind: "mc", story: "A video editor's new computer has a DDR5 motherboard with 2 empty RAM slots. They want 64 GB.",
    q: "Which catalog RAM fits?", opts: cat("R6", "R2", "R5", "R3"), ans: 0,
    hint: "It must be DDR5 AND 64 GB.", why: "R6 is DDR5, 2 x 32 GB = 64 GB." };
}
function r5bFix(R) {
  return { kind: "mc", story: "A computer has only integrated graphics and a free PCIe x16 slot. The owner has $350 and wants smoother games.",
    q: "What is the best plan?", opts: ["Buy G1 and plug the monitor into the graphics card", "Buy G1 and keep the monitor in the motherboard port", "Buy R6", "Buy S7"], ans: 0,
    hint: "Two things: which card can they afford, and where must the monitor plug in?",
    why: "G1 ($300) fits the budget. The monitor must be plugged into the graphics card, or the computer still uses integrated graphics." };
}


/* ---- Room 1: more puzzles ---- */
function r1PortFor(R) {
  const T = [["A wired keyboard with a USB-A plug", "USB-A port"], ["Headphones with a small round plug", "Audio jack"],
    ["A monitor cable with an HDMI plug", "HDMI port"], ["An internet cable from the router", "Ethernet port"]];
  const a = R.int(0, 3);
  return { kind: "mc", story: `${R.pick(KIDS)} is plugging things into the back of a computer.`, q: `${T[a][0]}: which port does it go into?`,
    opts: [T[a][1], ...T.filter((_, i) => i !== a).map(x => x[1])], ans: 0,
    hint: "Match the plug to the port: flat rectangle = USB-A, small and round = audio, wide with cut corners = HDMI, square with a clip = Ethernet.",
    why: `It goes into the ${T[a][1]}.` };
}
function r1GenWhich(R) {
  const G = [["Vacuum tubes", "1st"], ["Transistors", "2nd"], ["Integrated circuits (chips)", "3rd"], ["Microprocessors", "4th"]];
  const a = R.int(0, 3);
  return { kind: "mc", story: "A card in the computer museum lost its picture.", q: `What did computers in the ${G[a][1]} generation use?`,
    opts: [G[a][0], ...G.filter((_, i) => i !== a).map(x => x[0])], ans: 0,
    hint: "The order is: vacuum tubes, then transistors, then integrated circuits, then microprocessors.",
    why: `The ${G[a][1]} generation used ${G[a][0].toLowerCase()}.` };
}
function r1Embedded(R) {
  const Y = ["A microwave oven", "A smart TV", "A car", "A washing machine", "A digital watch"];
  const F = ["A wooden chair", "A paper book", "A metal spoon", "A pencil"];
  const opts = R.shuffle([...R.shuffle(Y).slice(0, 3).map(x => [x, true]), ...R.shuffle(F).slice(0, 2).map(x => [x, false])]);
  return { kind: "multi", story: "The robot says: \"Tiny computers hide everywhere!\"", q: "Select ALL the things that have a small computer inside.", opts,
    hint: "Does it have buttons, a screen, or settings it remembers? Then a tiny embedded computer runs it. There are 3 right answers.",
    why: "Microwaves, smart TVs, cars, washing machines and digital watches all have embedded computers. Chairs, books, spoons and pencils do not." };
}
function r1Bluetooth(R) {
  const D = R.pick(["wireless headphones", "a wireless speaker", "a wireless game controller"]);
  return { kind: "mc", story: `${R.pick(KIDS)} has ${D}. There is no cable at all.`, q: "How does it usually connect to a phone or computer?",
    opts: ["Bluetooth", "HDMI", "SATA", "Ethernet"], ans: 0,
    hint: "HDMI, SATA and Ethernet all need a cable.", why: "Bluetooth connects devices without a cable over a short distance: headphones, speakers, mice and controllers." };
}
function r1Hdmi(R) {
  return { kind: "mc", story: `${R.pick(KIDS)} wants to watch a movie from a laptop on the big TV.`,
    q: "Which ONE cable carries both the picture AND the sound to the TV?", opts: ["HDMI cable", "SATA data cable", "Ethernet cable", "Power cable"], ans: 0,
    hint: "This is the cable used for TVs and game consoles.", why: "An HDMI cable carries video and sound together." };
}
function c1Desk(R) {
  const who = R.pick(ADULTS), C = `${who}'s classroom computer`;
  const IO = R.shuffle([["Speakers", 1], ["Mouse", 0], ["Projector", 1], ["Keyboard", 0]]);
  return [
    { kind: "mc", caseName: C, story: `${who}: "My speakers make no sound! I plugged the speaker cable into the PINK jack."`,
      q: "Which jack should the speaker cable go into?", opts: ["The green jack (sound out)", "The pink jack (microphone)", "The blue jack (line in)", "The Ethernet port"], ans: 0,
      hint: "Pink is for a microphone: sound goes IN. Speakers need sound to come OUT.", why: "Green = sound out, for speakers and headphones. Pink = microphone. Blue = line in." },
    { kind: "mc", caseName: C, story: `${who}: "My new mouse has a USB-A plug, but all the blue USB 3.0 ports are full of drives."`,
      q: "Where can the mouse go?", opts: ["A black USB 2.0 port", "The HDMI port", "The audio jack", "Nowhere. A mouse needs a blue port."], ans: 0,
      hint: "A mouse sends very little data. Does it need a fast port?", why: "A mouse works fine in a slower USB 2.0 port. The fast blue USB 3.0 ports are best for drives." },
    { kind: "sort", caseName: C, story: `${who}: "Thank you! Last thing: my students ask which of my devices are input and which are output."`,
      q: "Sort the devices on the teacher's desk.", buckets: ["Input (sends information INTO the computer)", "Output (shows or plays information FROM the computer)"], items: IO,
      hint: "Input: you use it to give the computer something. Output: the computer uses it to show or play something.", why: "Mouse and keyboard are input. Speakers and projector are output." }];
}
function c1Video(R) {
  const g = R.pick([3, 4, 5, 6, 8]), k = R.pick(KIDS), C = `${k}'s class video`;
  return [
    { kind: "num", caseName: C, story: `${k} needs to copy ${g === 8 ? "an" : "a"} ${g} GB class video to a flash drive.`, q: `How many MB is ${g} GB?`, unit: "MB", ans: g * 1000,
      hint: "1 GB = about 1,000 MB. Multiply by 1,000.", why: `${g} x 1,000 = ${n(g * 1000)} MB.` },
    { kind: "num", caseName: C, story: `The video is ${n(g * 1000)} MB. The flash drive is in a blue USB 3.0 port, which copies about 100 MB every second.`,
      q: "How many seconds will the copy take?", unit: "seconds", ans: g * 10,
      hint: "Divide the MB by the speed (100 MB each second).", why: `${n(g * 1000)} / 100 = ${g * 10} seconds.` },
    { kind: "num", caseName: C, story: `Oops! Someone moved the flash drive to a black USB 2.0 port. It copies only about 25 MB every second. The video is still ${n(g * 1000)} MB.`,
      q: "How many seconds will the copy take now?", unit: "seconds", ans: g * 40,
      hint: "Divide the MB by 25.", why: `${n(g * 1000)} / 25 = ${g * 40} seconds. USB 3.0 is 4 times faster.` }];
}

/* ---- Room 2: more puzzles ---- */
function r2FormUse(R) {
  const v = R.int(0, 1), k = R.pick(KIDS);
  return { kind: "mc", story: v ? `${k} wants a tiny computer that hides behind the TV.` : `${k} wants a big gaming computer with room for many cards and drives.`,
    q: "Which motherboard form factor is the best choice?", opts: v ? ["Mini-ITX", "ATX", "Micro-ATX"] : ["ATX", "Mini-ITX", "Micro-ATX"], ans: 0,
    hint: "Mini-ITX is the smallest. ATX is the biggest and has the most slots.",
    why: v ? "Mini-ITX is the smallest form factor, so it fits in a tiny case." : "ATX is the biggest form factor, with the most slots for cards and drives." };
}
function r2X1(R) {
  const c = R.pick(["Wi-Fi card", "sound card", "USB card"]);
  return { kind: "mc", story: `${R.pick(KIDS)} bought a small ${c}. It has a SHORT gold connector.`,
    q: "Which slot is made for small cards like this?", opts: ["PCIe x1 slot", "RAM slot", "SATA port", "CPU socket"], ans: 0,
    hint: "Short card, short slot. The long PCIe slot is for the graphics card.",
    why: "Small cards like Wi-Fi, sound and USB cards go in a short PCIe x1 slot. The long PCIe x16 slot is for the graphics card." };
}
function c2Build(R) {
  const k = R.pick(KIDS), C = `${k}'s first build`;
  return [
    { kind: "mc", caseName: C, story: `${k} is building a computer. The CPU just came out of its box.`, q: "Where does the CPU go?",
      opts: ["CPU socket", "RAM slots", "PCIe x16 slot", "M.2 slot"], ans: 0, hint: "The CPU goes in the big square with a lever.", why: "The CPU goes in the CPU socket." },
    { kind: "mc", caseName: C, story: `${k} has 2 RAM sticks. The board has 4 RAM slots called A1, A2, B1 and B2. The manual says: "With 2 sticks, use slots A2 and B2."`,
      q: "Which slots should the 2 sticks go in?", opts: ["A2 and B2", "A1 and A2", "A1 and B1", "Any two slots. It does not matter."], ans: 0,
      hint: "Read the sentence from the manual again.", why: "Always follow the manual. With 2 sticks, A2 and B2 let the RAM work at full speed." },
    { kind: "mc", caseName: C, story: `The board is in the case. ${k} picks up the biggest cable from the power supply.`, q: "Where does it plug in to power the whole motherboard?",
      opts: ["24-pin power connector", "SATA ports", "Back panel ports", "M.2 slot"], ans: 0,
      hint: "The biggest power cable has 24 pins.", why: "The 24-pin cable from the power supply powers the whole motherboard." }];
}
function c2Pick(R) {
  const SPEC = [["ATX", "DDR5", 2], ["Mini-ITX", "DDR4", 1], ["Micro-ATX", "DDR4", 0]];
  const L = R.shuffle(["X", "Y", "Z"]);
  const card = "The shop has 3 motherboards. " + [0, 1, 2].map(i => i).sort((a, b) => L[a] < L[b] ? -1 : 1)
    .map(i => `Board ${L[i]}: ${SPEC[i][0]}, ${SPEC[i][1]} RAM, ${SPEC[i][2] === 0 ? "no M.2 slot" : SPEC[i][2] + " M.2 slot" + (SPEC[i][2] > 1 ? "s" : "")}.`).join(" ");
  const pair = (a, b) => { const s = [L[a], L[b]].sort(); return `Board ${s[0]} and Board ${s[1]}`; };
  const pairs = [pair(0, 1), pair(0, 2), pair(1, 2)];
  const C = "The motherboard shop", k = R.pick(ADULTS);
  return [
    { kind: "mc", caseName: C, story: `${card} ${k}'s case says: "Fits Micro-ATX and Mini-ITX."`, q: "Which boards fit in the case?",
      opts: [pair(1, 2), pair(0, 1), pair(0, 2), "All three boards"], ans: 0,
      hint: "Find the form factor of each board. ATX is too big for this case.", why: `The Mini-ITX and Micro-ATX boards fit: ${pair(1, 2)}.` },
    { kind: "mc", caseName: C, story: `${card} ${k} also has an NVMe SSD.`, q: "Which boards have a place for the NVMe SSD?",
      opts: [pair(0, 1), pair(1, 2), pair(0, 2), "None of them"], ans: 0,
      hint: "An NVMe SSD needs an M.2 slot.", why: `Only boards with an M.2 slot can hold it: ${pair(0, 1)}.` },
    { kind: "mc", caseName: C, story: `${card} Remember: the case fits only Micro-ATX and Mini-ITX, and ${k} needs a place for the NVMe SSD.`, q: "Which ONE board should they buy?",
      opts: [`Board ${L[1]}`, `Board ${L[0]}`, `Board ${L[2]}`, "None of them"], ans: 0,
      hint: "It must fit the case AND have an M.2 slot.", why: `Board ${L[1]} is Mini-ITX (fits the case) and has an M.2 slot.` }];
}

/* ---- Room 3: more puzzles ---- */
function r3KbMb(R) {
  const m = R.int(2, 9);
  return { kind: "num", story: "A tiny game file is on the vault screen.", q: `How many KB is ${m} MB?`, unit: "KB", ans: m * 1000,
    hint: "1 MB = about 1,000 KB. Multiply by 1,000.", why: `${m} x 1,000 = ${n(m * 1000)} KB.` };
}
function r3Bigger(R) {
  const g = R.int(2, 5), mb = g * 1000 + R.pick([-500, 500]);
  const a = `${n(mb)} MB`, b = `${g} GB`, big = mb > g * 1000 ? a : b, small = big === a ? b : a;
  return { kind: "mc", noPics: true, story: "Two files are racing for space.", q: `Which is bigger: ${a} or ${b}?`, opts: [big, small, "They are exactly the same"], ans: 0,
    hint: "Change GB to MB first: multiply by 1,000. Then compare.", why: `${g} GB = ${n(g * 1000)} MB. So ${big} is bigger.` };
}
function r3RamUp(R) {
  const k = R.pick(KIDS);
  return { kind: "mc", story: `${k}'s computer freezes when ${R.pick([20, 30, 40])} browser tabs and a game are open at the same time. The drive has lots of free space.`,
    q: "Which upgrade will help the most?", opts: ["More RAM", "A bigger monitor", "A new mouse", "A longer HDMI cable"], ans: 0,
    hint: "Where do open programs and tabs live while you use them?", why: "Open tabs and programs live in RAM. More RAM lets more things run at the same time." };
}
function r3Flash(R) {
  return { kind: "mc", noPics: true, story: "A flash drive and an SSD are on the table.", q: "Both store data on chips with NO moving parts. What kind of storage is that?",
    opts: ["Solid state (flash) storage", "A spinning magnetic disk", "An optical disc (CD or DVD)", "RAM"], ans: 0,
    hint: "SSD stands for Solid State Drive.", why: "Flash drives and SSDs are solid state storage: chips, no moving parts. HDDs use spinning magnetic disks." };
}
function r3Hdd(R) {
  return { kind: "mc", story: "The school needs a lot of space for old files. Speed is not important. Price is very important.",
    q: "Which kind of drive gives the MOST storage for the LEAST money?", opts: ["Hard disk drive (HDD)", "NVMe SSD", "SATA SSD", "RAM"], ans: 0,
    hint: "Compare prices in the catalog: what does 4 TB cost for each kind of drive?", why: "HDDs are slow, but they are the cheapest per TB. S2 is a 4 TB HDD for $95; the 4 TB NVMe SSD costs $290." };
}
function c3Video(R) {
  const need = R.pick([1200, 1400, 1500, 1800]), tb = need / 1000, C = "The video club";
  return [
    { kind: "num", caseName: C, story: `The video club has about ${n(need)} GB of videos.`, q: `How many TB is ${n(need)} GB?`, unit: "TB", ans: tb,
      hint: "To go from GB to TB, divide by 1,000. You can type a decimal, like 1.5", why: `${n(need)} / 1,000 = ${tb} TB.` },
    { kind: "mc", caseName: C, story: `The videos need about ${tb} TB. The club computer has a free M.2 slot and the club wants FAST loading.`,
      q: "Which is the smallest catalog NVMe SSD that is big enough?", opts: cat("S6", "S5", "S7", "S2"), ans: 0,
      hint: "Look only at NVMe SSDs. Which one is bigger than what they need, but not too big?", why: `S5 is 1 TB: too small. S6 is 2 TB: big enough. S7 (4 TB) also works but costs much more. S2 is an HDD, not an NVMe SSD.` },
    { kind: "mc", caseName: C, story: `The club also wants a BACKUP copy of the ${tb} TB of videos. Speed is not important. Saving money is.`,
      q: "Which catalog drive is the cheapest one that is big enough?", opts: cat("S1", "S3", "S2", "S5"), ans: 0,
      hint: "Find the drives that hold at least the size they need. Then pick the cheapest.", why: `S1 (2 TB HDD, $60) is big enough and cheapest. S3 and S5 are only 1 TB. S2 works but costs $95.` }];
}
function c3Doctor(R) {
  const tot = 256, used = R.pick([248, 250, 252]), add = R.pick([4, 8]), C = "The slow laptop", who = R.pick(ADULTS);
  return [
    { kind: "num", caseName: C, story: `${who}'s laptop is slow. The SSD holds ${tot} GB and ${used} GB is used.`, q: "How many GB are free?", unit: "GB", ans: tot - used,
      hint: "Subtract: total minus used.", why: `${tot} - ${used} = ${tot - used} GB free. That is almost full!` },
    { kind: "num", caseName: C, story: `The laptop also freezes when many tabs are open. It has 1 RAM stick of 4 GB and 1 EMPTY slot. ${who} adds a ${add} GB stick.`,
      q: "How much RAM will the laptop have now?", unit: "GB", ans: 4 + add, hint: "Add the old stick and the new stick.", why: `4 GB + ${add} GB = ${4 + add} GB.` },
    { kind: "sort", caseName: C, story: `${who} has a list of fixes.`, q: "Which problem does each fix help?",
      buckets: ["Full drive (storage)", "Freezing with many tabs (RAM)"],
      items: R.shuffle([["Delete old videos you already watched", 0], ["Move photos to an external drive", 0], ["Add another RAM stick", 1], ["Close the tabs you are not using", 1]]),
      hint: "Files are kept in storage. Open tabs live in RAM.", why: "Deleting and moving files frees storage. More RAM or fewer open tabs helps with freezing." }];
}

/* ---- Room 4: more puzzles ---- */
function r5Fans(R) {
  return { kind: "mc", noPics: true, story: "The graphics card in the lab computer is spinning its fans very fast.", q: "Why do graphics cards have big fans?",
    opts: ["The GPU gets very hot when it works hard", "To make the computer louder", "To blow dust into the case", "To charge the card"], ans: 0,
    hint: "Thousands of calculations at the same time make a lot of heat.", why: "A GPU makes a lot of heat when it works hard. Fans keep it cool so it does not slow down or break." };
}
function r5Power(R) {
  return { kind: "mc", story: "A big graphics card has an extra power plug on its side.", q: "Where does the extra power cable come from?",
    opts: ["The power supply (PSU)", "The monitor", "The keyboard", "The Ethernet port"], ans: 0,
    hint: "Which part turns power from the wall into power for all the parts?", why: "Strong graphics cards need extra power cables from the power supply (PSU)." };
}
function r5Npu(R) {
  return { kind: "mc", noPics: true, story: `${R.pick(KIDS)}'s phone unlocks with face recognition in a split second, even without internet.`,
    q: "Which chip in the phone is made for small AI jobs like this?", opts: ["NPU", "TPU", "GPU", "Power supply"], ans: 0,
    hint: "N = neural. It is an AI chip inside phones and laptops. The TPU lives in big data centers.", why: "An NPU is a small AI chip in phones and laptops. TPUs are Google's AI chips in data centers." };
}
function r5VramNeed(R) {
  const v = R.pick([[6, 0], [10, 1], [12, 1], [16, 2]]);
  return { kind: "mc", story: `A new game box says: "Needs at least ${v[0]} GB of VRAM."`, q: "Which is the CHEAPEST catalog card with enough VRAM?",
    opts: cat("G1", "G2", "G3"), ans: v[1],
    hint: "Find the cards with at least that much VRAM. Then pick the cheapest one.", why: `G1 = 8 GB, G2 = 12 GB, G3 = 16 GB. The cheapest with at least ${v[0]} GB is G${v[1] + 1}.` };
}
function c4Upgrade(R) {
  const B = R.pick([[400, "G1", 300], [600, "G2", 480]]), k = R.pick(KIDS), left = B[0] - B[2], C = `${k}'s gaming upgrade`;
  return [
    { kind: "mc", caseName: C, story: `${k} has $${B[0]}. The computer has only integrated graphics, a free PCIe x16 slot and a free M.2 slot.`,
      q: `Which catalog card has the MOST VRAM that ${k} can afford?`, opts: cat("G1", "G2", "G3"), ans: ["G1", "G2", "G3"].indexOf(B[1]),
      hint: "Which cards cost less than the money? Of those, which has the most VRAM?", why: `With $${B[0]}, the best card is ${B[1]} ($${B[2]}).` },
    { kind: "num", caseName: C, story: `${k} buys ${B[1]} for $${B[2]}.`, q: `How much money is left from $${B[0]}?`, unit: "$", pre: true, ans: left,
      hint: "Subtract the price from the money.", why: `$${B[0]} - $${B[2]} = $${left}.` },
    { kind: "mc", caseName: C, story: `${k} has $${left} left and wants games to load faster. The computer has a free M.2 slot.`,
      q: `Which catalog part can ${k} afford that makes games load faster?`, opts: cat("S5", "S6", "S1", "C2"), ans: 0,
      hint: "Fast loading = a fast drive. Is it in the budget? Does it fit the free slot?", why: `S5 (NVMe SSD, $85) fits the M.2 slot and the budget. S6 costs too much. S1 is a slow HDD. C2 is a cable.` }];
}
function c4Chips(R) {
  const C = "A tour of TechCity";
  return [
    { kind: "mc", noPics: true, caseName: C, story: "Stop 1: a huge data center where Google trains giant AI models.", q: "Which chip is Google's AI chip, used in data centers like this?",
      opts: ["TPU", "NPU", "CPU", "GPU"], ans: 0, hint: "T = tensor. It is Google's chip for AI in data centers.", why: "TPUs are Google's AI chips in big data centers." },
    { kind: "mc", noPics: true, caseName: C, story: "Stop 2: a movie studio. The computers draw millions of pixels for a 3D movie.", q: "Which chip does most of this drawing work?",
      opts: ["GPU", "TPU", "NPU", "The power supply"], ans: 0, hint: "G = graphics.", why: "The GPU draws the pictures. It does thousands of pixel calculations at the same time." },
    { kind: "mc", noPics: true, caseName: C, story: "Stop 3: an office. Each computer runs the operating system, a web browser and a spreadsheet.", q: "Which chip is the main brain that runs all of these?",
      opts: ["CPU", "GPU", "TPU", "NPU"], ans: 0, hint: "C = central. It is the main brain.", why: "The CPU is the main brain. It runs the operating system and the apps." }];
}

/* ---- Final lock clues (one digit each) ---- */
const CLUES = [
  [{ img: "p/clue_io", q: "Count the BLUE USB 3.0 ports on the back of the computer.", ans: 4 },
   { img: "p/clue_io", q: "Count the round, colored audio jacks.", ans: 3 },
   { img: "p/clue_io", q: "Count the BLACK USB 2.0 ports.", ans: 2 },
   { q: "How many computer generations did you put in order in this room?", ans: 4 },
   { q: "A USB-C plug fits in its port in how many different ways (normal and upside down)?", ans: 2 },
   { q: "A USB-C to USB-A cable has 2 ends. How many of them are USB-C?", ans: 1 }],
  [{ img: "p/clue_ram", q: "Count the RAM slots on this motherboard.", ans: 4 },
   { img: "p/clue_pcie", q: "Count the LONG PCIe x16 slots in this photo.", ans: 3 },
   { img: "p/clue_pcie", q: "Count the SHORT PCIe x1 slots in this photo.", ans: 3 },
   { img: "p/board_spot", q: "How many CPU sockets does this motherboard have?", ans: 1 },
   { q: "How many rows of holes does the 24-pin power connector have?", ans: 2 },
   { q: "A case says: \"Fits Micro-ATX and Mini-ITX.\" How many of the 3 form factors fit in it?", ans: 2 }],
  [{ q: "How many bits are in 1 byte?", ans: 8 }, { q: "How many GB is 5,000 MB?", ans: 5 }, { q: "How many moving parts does an SSD have?", ans: 0 },
   { q: "How many TB is 3,000 GB?", ans: 3 }, { q: "How many GB is 9,000 MB?", ans: 9 }, { q: "How many GB is 7,000 MB?", ans: 7 }],
  [{ img: "gpu_2fan", q: "Count the fans on this graphics card.", ans: 2 }, { img: "gpu_3fan", q: "Count the fans on this graphics card.", ans: 3 },
   { img: "p/clue_gpu", q: "Count ALL the video ports on this graphics card.", ans: 4 },
   { q: "G2 has 12 GB of VRAM. G1 has 8 GB. How many GB more does G2 have?", ans: 4 },
   { q: "How many G1 cards ($300 each) can you buy with $900?", ans: 3 }, { q: "How many PCIe x16 slots does one graphics card need?", ans: 1 }]];
function makeLock(r, R) {
  const clues = R.shuffle(CLUES[r - 1]).slice(0, 4);
  return { kind: "lock", story: "The exit door has a 4-digit lock. Each clue card gives one digit.", q: "Solve the 4 clue cards and type the door code.",
    clues, ans: clues.map(c => c.ans), noPics: true,
    hint: "Read each clue card again. Count carefully on the photos.",
    why: "The door code was " + clues.map(c => c.ans).join("-") + "." };
}
const ROOMS = [
  { name: "The Cable Closet", topic: "Computer basics, ports and cables", color: "#f2b33d",
    intro: "The lab door is locked. The control panel is in a closet full of cables and devices. Solve the puzzles, collect 4 clue cards, and crack the door code.",
    main: [r1Type, r1InOut, r1bBoth, r1Parts, r2Job, r1Embedded, r1Gen, r1GenWhich, c1Desk, r1Cable, r1Usb, r1PortFor, r1Spot, r1UsbC, r1Hdmi, r1Monitor, r1Wifi, r1Bluetooth, c1Video],
    bonus: [r3bLaptop, r3bFit] },
  { name: "Motherboard Maze", topic: "Motherboard parts, form factors and building", color: "#5ad1e6",
    intro: "Behind the door is a giant motherboard. Find the parts, learn their jobs, and collect the clue cards to get through the maze.",
    main: [r2Spot("cpu"), r2Spot("ram"), r2Match, r2Spot("pcie"), r2X1, r2Spot("m2"), r2Spot("sata"), c2Build, r2Spot("power24"), r2Spot("cpu8"), r2Spot("battery"),
      r2Size, r2Case, r2FormUse, c2Pick, r3Ddr, r2bSlots, r2Standoff, r2Install],
    bonus: [r2bWhere, r4NoM2] },
  { name: "The Memory Vault", topic: "RAM, storage and data units", color: "#c58bff",
    intro: "The vault is full of memory sticks and drives. Solve the data unit math and pick the right drives. Remember: 1 GB = about 1,000 MB, 1 TB = about 1,000 GB.",
    main: [r3Sort, r3Lost, r3RamUp, r3Units, r3Bits, r3KbMb, r3GbMb, r3TbGb, r3Bigger, r3Photos, c3Video, r4Photo, r3Flash, r4Speed, r4Moving, r3Hdd, r4Slow, r4Free, c3Doctor],
    bonus: [r3MbGb, r4bTime, r4Price, r4Ssd] },
  { name: "The Graphics Lab", topic: "GPU, CPU, NPU, TPU and buying parts", color: "#ff7a6b",
    intro: "The last room! The exit is controlled by the graphics lab. Solve it, crack the final lock, and you are free.",
    main: [r5Chips, r5Type, r5Vram, r5Photo, r5Fans, r5Power, r5Spot, r5Who, r5Npu, c4Chips, r5Parallel, r5Laptop, r5Budget, r5VramNeed, c4Upgrade, r3Pick, r4Missing, r4Backup, r5Build],
    bonus: [r5bRam, r5bFix, r4bCompare] }
];
const CATALOG = CAT;
const api = { ROOMS, CATALOG, NAMES: [...ADULTS, ...KIDS], makeLock };
if (typeof module !== "undefined") module.exports = api; else root.Puzzles = api;
})(this);

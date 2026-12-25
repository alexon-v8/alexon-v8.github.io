// alexon-v8.github.io — Config-driven systems portfolio & FIPS-197 AES-256 lab
const CONFIG = {
  profile: {
    status: "Building Tessyr (Rust/Tauri v2) · JIT-genUI · VerScript (C17)",
    bio: "Systems and language developer engineering C compilers, bytecode virtual machines, offline-first local AI runtimes, kernel-verified Lean 4 proofs, reversible circuits, and first-principles cryptography.",
    github: "https://github.com/alexon-v8"
  },
  metrics: [
    { value: "C17 · Rust · Lean 4", label: "Compilers, VMs & Formal Proofs" },
    { value: "Offline-First AI", label: "Tessyr & JIT-genUI Local Runtimes" },
    { value: "30.3x Toffoli", label: "Reversible 1/sqrt(x) & FIPS-197 AES" }
  ],
  projects: [
    {
      title: "Tessyr",
      category: "local-ai",
      badge: "Offline-First Cross-Platform",
      status: "Phase 1 Shipped",
      featured: true,
      description: "Zero-cloud desktop (.exe) and Android (.apk) runtime combining a sandboxed cartridge ecosystem with local on-device LLM inference.",
      highlights: [
        "Built on Tauri v2, Rust, and SQLite + FTS5 with HubSDK v1.0 cartridge sandboxing",
        "Merkle-Receipt-Sync verification and lazy-loaded local Gemma 4-E2B / Qwen3-4B models"
      ],
      tags: ["Rust", "Tauri v2", "SQLite FTS5", "HubSDK", "Gemma 4", "Qwen3"]
    },
    {
      title: "VerScript & VS-Sharp (VS#)",
      category: "compilers",
      badge: "C17 Compiler & Diagnostics",
      status: "Active Dev",
      featured: true,
      description: "Open-source programming language and C runtime paired with an AST-aware diagnostic and neural fault-analysis engine.",
      highlights: [
        "Hand-written C17 lexer, contextual-keyword parser, fault-tolerant AST recovery, and bytecode VM",
        "VS-Sharp neural diagnostic model trained across 85 epochs reaching 97.3% validation accuracy"
      ],
      tags: ["C17", "Compiler", "AST Recovery", "Bytecode VM", "VS-Sharp", "WSL CI"]
    },
    {
      title: "JIT-genUI",
      category: "local-ai",
      badge: "Generative UI Runtime",
      status: "v1.0 Architecture",
      featured: false,
      description: "Static-hostable Just-in-Time UI runtime and /dev/studio/ workbench synthesizing pages on visit from modular seed manifests.",
      highlights: [
        "Universal model loader supporting user-selectable Hugging Face or local weights",
        "IndexedDB cache layer, deterministic fallback renderer, and 4-file Beginner Mode"
      ],
      tags: ["ES6+", "Static Web", "Local Weights", "IndexedDB", "Studio IDE"]
    },
    {
      title: "cmdOS Bytecode Virtual Machine",
      category: "compilers",
      badge: "VM Kernel & Parser Suite",
      status: "v2 Architecture",
      featured: false,
      description: "Text-to-bytecode compiler and non-nested thread-suffixed execution VM implemented in vanilla Scratch.",
      highlights: [
        "Virtual filesystem (VFS), dynamic library loading, and nested JSON tree builder",
        "First-principles 95-costume case-sensitive Base64 encoder/decoder without shortcuts"
      ],
      tags: ["Bytecode VM", "VFS", "JSON Parser", "Base64 Codec", "Thread Stack"]
    },
    {
      title: "Lean 4 Formalizations & Reversible Circuits",
      category: "formal-crypto",
      badge: "Formal Methods & Hardware",
      status: "Kernel-Verified",
      featured: false,
      description: "Machine-checked complexity theory encodings in Lean 4 alongside low-gate reversible fixed-point arithmetic circuits.",
      highlights: [
        "Compiled WilliamsStage1.lean & WilliamsStage2.lean modeling circuit-analysis & Hamiltonian Path encodings",
        "Designed reversible fixed-point 1/sqrt(x) circuits achieving a 30.3x Toffoli-gate reduction"
      ],
      tags: ["Lean 4", "Formal Proofs", "Reversible Logic", "Toffoli Gates", "Circuit Analysis"]
    },
    {
      title: "AES-256, xxHash & FFT Suite",
      category: "formal-crypto",
      badge: "Cryptography & DSP",
      status: "FIPS-197 Verified",
      featured: false,
      description: "Unsimplified implementations of symmetric cryptography, fast non-cryptographic hashing, and spectral transforms.",
      highlights: [
        "Full 14-round AES-256 over GF(2^8): Rijndael S-Box, ShiftRows, MixColumns, 60-word key schedule",
        "xxHash digest engine, One-Time Pad stream cipher, and Radix-2 Cooley-Tukey FFT"
      ],
      tags: ["AES-256", "GF(2^8)", "xxHash", "Radix-2 FFT", "OTP"]
    },
    {
      title: "OS.sb Extensions (PatternOS · MicroSynth · penOS)",
      category: "extensions",
      badge: "TurboWarp & PenguinMod",
      status: "Published",
      featured: false,
      description: "Modular JavaScript and Scratch extensions expanding block runtimes with statistics, microtonal audio DSP, and procedural graphics.",
      highlights: [
        "PatternOS (MPL-2.0): statistical modeling and pattern analysis primitives",
        "MicroSynth (non-12-TET tuning, ADSR, WAV export) and penOS v1.0.0 vector/raster Pen API"
      ],
      tags: ["JavaScript", "Audio DSP", "Microtonal", "Graphics API", "MPL-2.0"]
    },
    {
      title: "Offline LAN Servers & Procedural Graphics",
      category: "extensions",
      badge: "Networking & Geometry",
      status: "Production Tools",
      featured: false,
      description: "Zero-internet local WebSocket infrastructure, persistence bridges, and mathematical 3D surface-extraction prototypes.",
      highlights: [
        "Offline LAN WebSocket cloud-variable servers in PowerShell and Node.js (ws) with admin controls",
        "Rotur WebSocket/REST storage bridges, HTML5 Canvas sims, and Naive Surface Nets SDF kernels"
      ],
      tags: ["Node.js ws", "PowerShell", "LAN WebSockets", "SDF", "HTML5 Canvas"]
    }
  ],
  snippets: [
    {
      labels: ["VERSCRIPT SOURCE (C17 FRONTEND)", "FAULT-TOLERANT AST", "BYTECODE VM DISASSEMBLY"],
      tags: ["Lexer + Parser", "VS-Sharp Verified", "Execution Frame"],
      source: "fn digest(buf: str, seed: u32) -> u64 {\n  contextual let acc = xxhash::init(seed);\n  return acc.fold(buf);\n}",
      ast: "FunctionDecl [digest -> u64]\n ├─ Params: (buf: str, seed: u32)\n └─ BlockStmt [recovery: clean]\n     ├─ ContextualLet [acc] := Call(xxhash::init)\n     └─ ReturnStmt -> MethodCall(acc.fold)",
      bytecode: "0x0000  LOAD_ARG      r1 (seed)\n0x0004  CALL_NATIVE   <xxhash::init>\n0x0008  STORE_LOCAL   r2 (acc)\n0x000C  CALL_METHOD   acc.fold(r0)\n0x0010  RET_VAL"
    },
    {
      labels: ["RUST / TAURI V2 COMMAND", "SQLITE FTS5 + MERKLE RECEIPT", "LOCAL LLM BRIDGE"],
      tags: ["src-tauri/src", "Zero-Cloud Sync", "Gemma 4-E2B"],
      source: "#[tauri::command]\nasync fn commit_receipt(db: State<'_, SqlitePool>, payload: Receipt) -> Result<String, AppErr> {\n  let hash = merkle::digest(&payload);\n  db.insert_fts5(&payload, &hash).await?;\n  Ok(hash)\n}",
      ast: "IPC Boundary [Tauri v2 -> HubSDK Sandbox]\n ├─ Capability Check: cartridge.manifest.permissions\n ├─ Storage: SQLite WAL + FTS5 virtual table\n └─ Proof: SHA-256 Merkle leaf append",
      bytecode: "IPC_OK  { receipt_root: \"0x9f4c...a81e\",\n          indexed_fts5: true,\n          local_model:  \"gemma-4-e2b-q4\" }"
    },
    {
      labels: ["LEAN 4 FORMALIZATION", "KERNEL PROOF TERM", "CHECKER OUTPUT"],
      tags: ["WilliamsStage2.lean", "Dependent Types", "Zero sorry"],
      source: "theorem ham_path_circuit_reduction\n  (G : FinGraph n) (C : Circuit (2 * n)) :\n  EncodesHamPath G C ->\n  EvalWitness C <-> HasHamiltonianPath G := by\n  constructor <;> intro h <;> exact encode_iff G C h",
      ast: "Lean 4 Kernel Typecheck\n ├─ Universe constraints : resolved\n ├─ Axiom footprint      : [propext, Quot.sound]\n └─ Unproven goals       : 0 (no sorryAx)",
      bytecode: "lake build WilliamsStage1 WilliamsStage2\n[2/2] Built WilliamsStage2 (0 errors, 0 warnings)"
    },
    {
      labels: ["CMDOS SCRIPT INPUT", "THREAD-SUFFIXED STACK & PARSER", "BYTECODE STREAM"],
      tags: ["cmdOS Compiler", "95-Costume Base64", "VM Loop"],
      source: "spawn \"T09\" {\n  vfs.mount \"/lib/json.mod\";\n  let obj = json.parse '{\"vm\":\"cmdOS\",\"threads\":4}';\n  out base64.encode(obj.vm);\n}",
      ast: "ThreadFrame [suffix: _T09]\n ├─ DynLoad(\"/lib/json.mod\")\n ├─ NestedJsonTree { vm: \"cmdOS\", threads: 4 }\n └─ CaseSensitiveBase64(95-costume LUT)",
      bytecode: "0x00A0  SPAWN_SUFFIX  \"_T09\"\n0x00A4  VFS_LOAD      \"/lib/json.mod\"\n0x00A8  JSON_BUILD    depth=1\n0x00AC  B64_ENC_CS    \"cmdOS\" -> \"Y21kT1M=\"\n0x00B0  YIELD_TICK"
    }
  ],
  labCards: [
    {
      title: "Reversible Fixed-Point 1/sqrt(x) Circuits",
      formula: "Toffoli Count: 30.3x reduction vs. baseline",
      desc: "Garbage-managed reversible arithmetic datapath optimizing ancilla reuse and Toffoli depth for fixed-point inverse square-root evaluation."
    },
    {
      title: "Lean 4 Algorithmic Circuit-Analysis Proofs",
      formula: "WilliamsStage1.lean · WilliamsStage2.lean [compiled]",
      desc: "Kernel-checked Lean 4 formalizations encoding Hamiltonian Path reductions and circuit-analysis primitives without unverified assumptions."
    },
    {
      title: "Zero-Dependency Local-First Architecture",
      formula: "Static Web + SQLite FTS5 + User-Selectable Weights",
      desc: "Offline-capable execution across Windows (WSL2), Android (Termux), and static GitHub Pages—using Merkle receipts, IndexedDB caches, and local HF weights."
    }
  ],
  stack: [
    { category: "Systems & Formal", items: ["C (C11/C17)", "C++", "Rust", "Lean 4", "VerScript"] },
    { category: "Web & Local AI", items: ["JavaScript ES6+", "Node.js", "Tauri v2", "SQLite FTS5", "Gemma 4 / Qwen3"] },
    { category: "Runtimes & VMs", items: ["Bytecode VMs", "AST Recovery", "HubSDK", "cmdOS", "TurboWarp / PenguinMod"] },
    { category: "Toolchains & Infra", items: ["Linux / WSL2", "Android Termux", "GCC / Clang", "Cargo", "LAN WebSockets"] }
  ]
};

/* =========================================================================
 * First-Principles FIPS-197 AES-256 Implementation (Zero Lookup Shortcuts)
 * ========================================================================= */
function gfMul(a, b) {
  let p = 0;
  for (let i = 0; i < 8; i++) {
    if (b & 1) p ^= a;
    const hi = a & 0x80;
    a = (a << 1) & 0xff;
    if (hi) a ^= 0x1b;
    b >>= 1;
  }
  return p;
}

function gfInv(a) {
  if (a === 0) return 0;
  let res = 1;
  let base = a;
  let exp = 254;
  while (exp > 0) {
    if (exp & 1) res = gfMul(res, base);
    base = gfMul(base, base);
    exp >>= 1;
  }
  return res;
}

function rotl8(x, shift) {
  return ((x << shift) | (x >>> (8 - shift))) & 0xff;
}

const SBOX = (() => {
  const box = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const inv = gfInv(i);
    box[i] = inv ^ rotl8(inv, 1) ^ rotl8(inv, 2) ^ rotl8(inv, 3) ^ rotl8(inv, 4) ^ 0x63;
  }
  return box;
})();

function xtime(a) {
  return (a & 0x80) ? (((a << 1) ^ 0x1b) & 0xff) : ((a << 1) & 0xff);
}

function expandKey256(keyBytes) {
  const w = Array.from(keyBytes);
  let rcon = 0x01;
  while (w.length < 240) {
    let t = w.slice(w.length - 4);
    const wordIdx = w.length / 4;
    if (wordIdx % 8 === 0) {
      t = [SBOX[t[1]] ^ rcon, SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]];
      rcon = xtime(rcon);
    } else if (wordIdx % 8 === 4) {
      t = t.map(b => SBOX[b]);
    }
    const prevBase = w.length - 32;
    for (let i = 0; i < 4; i++) {
      w.push(w[prevBase + i] ^ t[i]);
    }
  }
  const roundKeys = [];
  for (let i = 0; i < 240; i += 16) {
    roundKeys.push(w.slice(i, i + 16));
  }
  return roundKeys;
}

function aesSubBytes(state) {
  return state.map(b => SBOX[b]);
}

function aesShiftRows(state) {
  const out = new Array(16);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      out[r + 4 * c] = state[r + 4 * ((c + r) % 4)];
    }
  }
  return out;
}

function aesMixColumns(state) {
  const out = new Array(16);
  for (let c = 0; c < 4; c++) {
    const i = 4 * c;
    const a0 = state[i], a1 = state[i + 1], a2 = state[i + 2], a3 = state[i + 3];
    out[i]     = gfMul(2, a0) ^ gfMul(3, a1) ^ a2 ^ a3;
    out[i + 1] = a0 ^ gfMul(2, a1) ^ gfMul(3, a2) ^ a3;
    out[i + 2] = a0 ^ a1 ^ gfMul(2, a2) ^ gfMul(3, a3);
    out[i + 3] = gfMul(3, a0) ^ a1 ^ a2 ^ gfMul(2, a3);
  }
  return out;
}

function aesAddRoundKey(state, rkey) {
  return state.map((b, i) => b ^ rkey[i]);
}

// Official FIPS-197 Appendix C.3 (AES-256) test vector
const FIPS_PT = [
  0x00, 0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77,
  0x88, 0x99, 0xaa, 0xbb, 0xcc, 0xdd, 0xee, 0xff
];
const FIPS_KEY = Array.from({ length: 32 }, (_, i) => i);
const FIPS_EXPECTED_HEX = "8ea2b7ca516745bfeafc49904b496089";
const ROUND_KEYS = expandKey256(FIPS_KEY);

let aesState = [...FIPS_PT];
let aesRound = 0;

function bytesToHex(bytes) {
  return bytes.map(b => b.toString(16).padStart(2, "0")).join("");
}

function renderAESGrid(animate = false) {
  // Render visually in 4x4 matrix order: row r, col c -> state[r + 4*c]
  const grid = document.getElementById("aes-grid");
  if (!grid.children.length) {
    const cells = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r + 4 * c;
        cells.push(`<div id="aes-c-${idx}" class="aes-cell" title="Row ${r}, Col ${c} (byte ${idx})"></div>`);
      }
    }
    grid.innerHTML = cells.join("");
  }
  aesState.forEach((b, idx) => {
    const el = document.getElementById(`aes-c-${idx}`);
    el.textContent = `0x${b.toString(16).toUpperCase().padStart(2, "0")}`;
    if (animate) {
      el.classList.add("mutated");
      setTimeout(() => el.classList.remove("mutated"), 220);
    }
  });
}

function stepAES(op) {
  const label = document.getElementById("aes-round-label");
  const verify = document.getElementById("aes-verify");
  verify.classList.remove("verified");

  if (op === "Reset") {
    aesState = [...FIPS_PT];
    aesRound = 0;
    label.textContent = "Init · Round 0 / 14";
    verify.textContent = "Vector: FIPS-197 Appendix C.3 plaintext loaded (00112233...eeff)";
    renderAESGrid(false);
    return;
  }

  if (op === "EncryptFull") {
    let st = aesAddRoundKey([...FIPS_PT], ROUND_KEYS[0]);
    for (let r = 1; r <= 13; r++) {
      st = aesSubBytes(st);
      st = aesShiftRows(st);
      st = aesMixColumns(st);
      st = aesAddRoundKey(st, ROUND_KEYS[r]);
    }
    st = aesSubBytes(st);
    st = aesShiftRows(st);
    st = aesAddRoundKey(st, ROUND_KEYS[14]);
    aesState = st;
    aesRound = 14;
    const hex = bytesToHex(aesState);
    const ok = hex === FIPS_EXPECTED_HEX;
    label.textContent = "Round 14 / 14 (Done)";
    verify.textContent = ok
      ? `PASS · FIPS-197 C.3 match: ${hex}`
      : `FAIL · Output: ${hex}`;
    if (ok) verify.classList.add("verified");
    renderAESGrid(true);
    return;
  }

  if (op === "SubBytes") {
    aesState = aesSubBytes(aesState);
  } else if (op === "ShiftRows") {
    aesState = aesShiftRows(aesState);
  } else if (op === "MixColumns") {
    aesState = aesMixColumns(aesState);
  } else if (op === "AddRoundKey") {
    aesState = aesAddRoundKey(aesState, ROUND_KEYS[aesRound]);
    aesRound = (aesRound + 1) % 15;
  }

  label.textContent = `Round ${aesRound} / 14 (${op})`;
  verify.textContent = `State hex: ${bytesToHex(aesState)}`;
  renderAESGrid(true);
}

/* =========================================================================
 * Terminal (alexon-sh) with History & Tab Autocomplete
 * ========================================================================= */
const COMMANDS = {
  help: () => ({ cls: "t-indigo", text: "Commands: whoami, tessyr, jit-genui, verscript, lean, cmdos, extensions, crypto, stack, clear" }),
  whoami: () => ({ cls: "t-green", text: "Alekhyo Biswas (@alexon-v8) — Systems, Compilers, Bytecode VMs, Local-First AI & Formal Proofs." }),
  tessyr: () => ({ cls: "t-green", text: "Tessyr: Rust + Tauri v2 + SQLite FTS5 + HubSDK v1.0 + Merkle-Receipt-Sync + Gemma 4-E2B / Qwen3-4B." }),
  "jit-genui": () => ({ cls: "t-cyan", text: "JIT-genUI: Static-hostable Just-in-Time UI runtime + /dev/studio/ + universal HF/local weight loader." }),
  verscript: () => ({ cls: "t-green", text: "VerScript (C17): Contextual keywords, fault-tolerant AST recovery, VM runtime + VS-Sharp (97.3% accuracy)." }),
  lean: () => ({ cls: "t-indigo", text: "Lean 4: Compiled WilliamsStage1.lean & WilliamsStage2.lean + reversible 1/sqrt(x) circuits (30.3x Toffoli reduction)." }),
  cmdos: () => ({ cls: "t-amber", text: "cmdOS: Vanilla Scratch bytecode VM + VFS + nested JSON tree builder + 95-costume case-sensitive Base64." }),
  extensions: () => ({ cls: "t-indigo", text: "OS.sb: PatternOS (MPL-2.0 stats), MicroSynth (microtonal DSP + WAV export), penOS v1.0.0." }),
  crypto: () => {
    let st = aesAddRoundKey([...FIPS_PT], ROUND_KEYS[0]);
    for (let r = 1; r <= 13; r++) {
      st = aesAddRoundKey(aesMixColumns(aesShiftRows(aesSubBytes(st))), ROUND_KEYS[r]);
    }
    st = aesAddRoundKey(aesShiftRows(aesSubBytes(st)), ROUND_KEYS[14]);
    const hex = bytesToHex(st);
    return {
      cls: hex === FIPS_EXPECTED_HEX ? "t-green" : "t-rose",
      text: `FIPS-197 AES-256 self-test: ${hex === FIPS_EXPECTED_HEX ? "PASS" : "FAIL"} (${hex})`
    };
  },
  stack: () => ({ cls: "t-cyan", text: "C17 · C++ · Rust · Lean 4 · Python · JS/Node · Java · PowerShell · Tauri v2 · SQLite FTS5 · WSL2 · Termux" })
};

const cmdHistory = [];
let historyCursor = -1;

function appendTermLine(text, cls = "") {
  const out = document.getElementById("term-output");
  const d = document.createElement("div");
  d.className = `term-line ${cls}`.trim();
  d.textContent = text;
  out.appendChild(d);
  out.scrollTop = out.scrollHeight;
}

function runCommand(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return;
  cmdHistory.push(trimmed);
  historyCursor = cmdHistory.length;

  const cmd = trimmed.toLowerCase();
  appendTermLine(`alexon@v8:~$ ${trimmed}`, "t-cyan");

  if (cmd === "clear") {
    document.getElementById("term-output").innerHTML = "";
    return;
  }

  const handler = COMMANDS[cmd];
  if (handler) {
    const res = handler();
    appendTermLine(res.text, res.cls);
  } else {
    appendTermLine(`alexon-sh: '${trimmed}' not found. Type 'help' for commands.`, "t-amber");
  }
}

/* =========================================================================
 * Rendering & UI Wiring
 * ========================================================================= */
function loadSnippet(idx) {
  const s = CONFIG.snippets[idx];
  document.getElementById("stage-label-1").textContent = s.labels[0];
  document.getElementById("stage-label-2").textContent = s.labels[1];
  document.getElementById("stage-label-3").textContent = s.labels[2];
  document.getElementById("stage-tag-1").textContent = s.tags[0];
  document.getElementById("stage-tag-2").textContent = s.tags[1];
  document.getElementById("stage-tag-3").textContent = s.tags[2];
  document.getElementById("ast-source").textContent = s.source;
  document.getElementById("ast-tree").textContent = s.ast;
  document.getElementById("ast-bytecode").textContent = s.bytecode;
}

function attachSpotlight(cards) {
  cards.forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

function renderProjects(filter) {
  const grid = document.getElementById("bento-grid");
  const list = filter === "all" ? CONFIG.projects : CONFIG.projects.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => `
    <article class="bento-card ${p.featured && filter === "all" ? "featured" : ""}">
      <div>
        <div class="card-meta">
          <span class="card-badge">${p.badge}</span>
          <span class="card-status">&#9679; ${p.status}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.description}</p>
        <ul class="card-points">${p.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
      </div>
      <div class="card-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
    </article>
  `).join("");
  attachSpotlight(grid.querySelectorAll(".bento-card"));
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-btn");
  btn.textContent = theme === "light" ? "Dark" : "Light";
  try {
    localStorage.setItem("alexon-v8-theme", theme);
  } catch (_) {}
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("alexon-v8-theme");
  } catch (_) {}
  const initial = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  applyTheme(initial);
}

function init() {
  initTheme();
  document.getElementById("cfg-status").textContent = CONFIG.profile.status;
  document.getElementById("cfg-bio").textContent = CONFIG.profile.bio;
  document.getElementById("nav-github").href = CONFIG.profile.github;
  document.getElementById("hero-github").href = CONFIG.profile.github;

  document.getElementById("cfg-metrics").innerHTML = CONFIG.metrics.map(m => `
    <div class="metric-card">
      <div class="metric-val">${m.value}</div>
      <div class="metric-lbl">${m.label}</div>
    </div>
  `).join("");

  renderProjects("all");

  document.getElementById("lab-cards").innerHTML = CONFIG.labCards.map(c => `
    <div class="lab-card">
      <h4>${c.title}</h4>
      <div class="formula-box">${c.formula}</div>
      <p>${c.desc}</p>
    </div>
  `).join("");

  document.getElementById("stack-grid").innerHTML = CONFIG.stack.map(s => `
    <div class="stack-col">
      <h3>// ${s.category}</h3>
      <div class="stack-list">${s.items.map(i => `<span class="stack-pill">${i}</span>`).join("")}</div>
    </div>
  `).join("");

  loadSnippet(0);
  renderAESGrid(false);
}

document.addEventListener("DOMContentLoaded", () => {
  init();

  const input = document.getElementById("term-input");
  const allCmdNames = [...Object.keys(COMMANDS), "clear"];

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      runCommand(input.value);
      input.value = "";
    } else if (e.key === "ArrowUp") {
      if (historyCursor > 0) {
        historyCursor -= 1;
        input.value = cmdHistory[historyCursor];
        e.preventDefault();
      }
    } else if (e.key === "ArrowDown") {
      if (historyCursor < cmdHistory.length - 1) {
        historyCursor += 1;
        input.value = cmdHistory[historyCursor];
      } else {
        historyCursor = cmdHistory.length;
        input.value = "";
      }
      e.preventDefault();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const prefix = input.value.trim().toLowerCase();
      if (!prefix) return;
      const match = allCmdNames.find(c => c.startsWith(prefix));
      if (match) input.value = match;
    } else if (e.key === "Escape") {
      input.blur();
    }
  });

  // Global '/' shortcut to focus terminal
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== input && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      document.querySelectorAll(".wb-tab").forEach(t => {
        const isTerm = t.dataset.tab === "terminal";
        t.classList.toggle("active", isTerm);
        t.setAttribute("aria-selected", String(isTerm));
      });
      document.getElementById("panel-terminal").classList.add("active");
      document.getElementById("panel-inspector").classList.remove("active");
      input.focus();
    }
  });

  document.querySelectorAll(".term-chip[data-cmd]").forEach(c => {
    c.addEventListener("click", () => runCommand(c.dataset.cmd));
  });

  document.querySelectorAll("[data-aes-op]").forEach(btn => {
    btn.addEventListener("click", () => stepAES(btn.dataset.aesOp));
  });

  document.querySelectorAll(".wb-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".wb-tab").forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".wb-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
    });
  });

  document.querySelectorAll(".snippet-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".snippet-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loadSnippet(Number(btn.dataset.snippet));
    });
  });

  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
      pill.classList.add("active");
      renderProjects(pill.dataset.filter);
    });
  });

  document.getElementById("theme-btn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
  });
});

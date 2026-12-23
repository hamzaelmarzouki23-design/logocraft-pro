const ARTWORK = {
  perfume: {
    cats: ["brand"],
    svg: `
      <rect x="26" y="8" width="12" height="7" rx="2" fill="url(#artGrad)"/>
      <rect x="29" y="15" width="6" height="5" fill="#e2e8f0"/>
      <rect x="16" y="20" width="32" height="34" rx="7" fill="none" stroke="url(#artGrad)" stroke-width="3.2"/>
      <rect x="21" y="29" width="22" height="16" rx="2.5" fill="url(#artGrad)" opacity="0.85"/>
      <line x1="25" y1="37" x2="39" y2="37" stroke="#070b14" stroke-width="2" stroke-linecap="round"/>
    `
  },
  hoodie: {
    cats: ["brand"],
    svg: `
      <path d="M24 13 Q32 21 40 13 L54 21 L49 32 L43 28 V52 H21 V28 L15 32 L10 21 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="29.5" y1="21" x2="29.5" y2="35" stroke="url(#artGrad)" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="34.5" y1="21" x2="34.5" y2="35" stroke="url(#artGrad)" stroke-width="2.2" stroke-linecap="round"/>
    `
  },
  glasses: {
    cats: ["brand"],
    svg: `
      <rect x="8" y="25" width="19" height="14" rx="4" fill="none" stroke="url(#artGrad)" stroke-width="3.2"/>
      <rect x="37" y="25" width="19" height="14" rx="4" fill="none" stroke="url(#artGrad)" stroke-width="3.2"/>
      <path d="M27 30 Q32 27 37 30" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="8" y1="30" x2="5" y2="28" stroke="url(#artGrad)" stroke-width="3" stroke-linecap="round"/>
      <line x1="56" y1="30" x2="59" y2="28" stroke="url(#artGrad)" stroke-width="3" stroke-linecap="round"/>
    `
  },
  bag: {
    cats: ["brand"],
    svg: `
      <path d="M23 22 V16 A9 9 0 0 1 41 16 V22" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M15 22 H49 L52 52 H12 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="32" cy="36" r="4.5" fill="url(#artGrad)"/>
    `
  },
  diamondGem: {
    cats: ["brand", "event"],
    svg: `
      <polygon points="18,14 46,14 56,25 32,53 8,25" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="8" y1="25" x2="56" y2="25" stroke="url(#artGrad)" stroke-width="2.6"/>
      <polyline points="18,14 25,25 32,53 39,25 46,14" fill="none" stroke="url(#artGrad)" stroke-width="2" stroke-linejoin="round"/>
    `
  },
  planet: {
    cats: ["app"],
    svg: `
      <circle cx="32" cy="32" r="14" fill="url(#artGrad)"/>
      <ellipse cx="32" cy="32" rx="26" ry="8" transform="rotate(-20 32 32)" fill="none" stroke="#f8fafc" stroke-width="3"/>
    `
  },
  boltStorm: {
    cats: ["app", "game", "team"],
    svg: `
      <polygon points="37,8 16,35 30,35 26,56 48,29 34,29" fill="url(#artGrad)" stroke="url(#artGrad)" stroke-width="2" stroke-linejoin="round"/>
    `
  },
  cloud: {
    cats: ["app"],
    svg: `
      <path d="M18 46 H46 A10 10 0 0 0 48 26 A14 14 0 0 0 21 22 A11 11 0 0 0 18 46 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
    `
  },
  sun: {
    cats: ["app", "brand", "event"],
    svg: `
      <circle cx="32" cy="32" r="12" fill="url(#artGrad)"/>
      <g stroke="url(#artGrad)" stroke-width="3.2" stroke-linecap="round">
        <line x1="32" y1="7" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="57"/>
        <line x1="7" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="57" y2="32"/>
        <line x1="14" y1="14" x2="19" y2="19"/><line x1="45" y1="45" x2="50" y2="50"/>
        <line x1="50" y1="14" x2="45" y2="19"/><line x1="19" y1="45" x2="14" y2="50"/>
      </g>
    `
  },
  moon: {
    cats: ["app", "brand"],
    svg: `
      <path d="M45 42 A18 18 0 0 1 27 12 A17 17 0 1 0 49 45 A18 18 0 0 1 45 42 Z" fill="url(#artGrad)"/>
    `
  },
  rocketShip: {
    cats: ["app", "game"],
    svg: `
      <path d="M32 8 C42 17 45 29 44 41 L32 49 L20 41 C19 29 22 17 32 8 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="32" cy="27" r="5" fill="url(#artGrad)"/>
      <path d="M20 36 L11 45 L19 47 M44 36 L53 45 L45 47" fill="none" stroke="url(#artGrad)" stroke-width="3" stroke-linecap="round"/>
    `
  },
  shieldCrest: {
    cats: ["team", "event"],
    svg: `
      <path d="M32 9 L52 17 V32 C52 44 43 52 32 56 C21 52 12 44 12 32 V17 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="32,20 35.8,27.5 44,28.7 38,34.5 39.4,42.7 32,38.8 24.6,42.7 26,34.5 20,28.7 28.2,27.5" fill="url(#artGrad)"/>
    `
  },
  crownRoyal: {
    cats: ["team", "brand", "event"],
    svg: `
      <path d="M10 43 L14 19 L24 29 L32 13 L40 29 L50 19 L54 43 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="11" y="47" width="42" height="5.5" rx="2.5" fill="url(#artGrad)"/>
    `
  },
  trophyCup: {
    cats: ["event", "team"],
    svg: `
      <path d="M20 12 H44 V27 C44 35 39 41 32 41 C25 41 20 35 20 27 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M20 17 H12 C12 24 16 28 20 29 M44 17 H52 C52 24 48 28 44 29" fill="none" stroke="url(#artGrad)" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="41" x2="32" y2="50" stroke="url(#artGrad)" stroke-width="3.4"/>
      <rect x="21" y="50" width="22" height="5" rx="2.5" fill="url(#artGrad)"/>
    `
  },
  starMedal: {
    cats: ["event", "brand"],
    svg: `
      <polygon points="32,9 39.5,24 56,26.4 44,38 46.8,54.5 32,46.7 17.2,54.5 20,38 8,26.4 24.5,24" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
    `
  },
  swords: {
    cats: ["game", "team"],
    svg: `
      <g stroke="url(#artGrad)" stroke-width="3.4" stroke-linecap="round">
        <line x1="14" y1="14" x2="48" y2="48"/><line x1="50" y1="14" x2="16" y2="48"/>
        <line x1="15" y1="43" x2="21" y2="49"/><line x1="49" y1="43" x2="43" y2="49"/>
      </g>
    `
  },
  controller: {
    cats: ["game"],
    svg: `
      <rect x="9" y="21" width="46" height="24" rx="11" fill="none" stroke="url(#artGrad)" stroke-width="3.2"/>
      <line x1="21" y1="28" x2="21" y2="38" stroke="url(#artGrad)" stroke-width="3" stroke-linecap="round"/>
      <line x1="16" y1="33" x2="26" y2="33" stroke="url(#artGrad)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="41" cy="30.5" r="2.6" fill="url(#artGrad)"/><circle cx="47" cy="35.5" r="2.6" fill="url(#artGrad)"/>
    `
  },
  flameCore: {
    cats: ["game", "team", "event"],
    svg: `
      <path d="M33 8 C36 18 48 23 48 36 C48 47 40 55 32 55 C24 55 16 47 16 36 C16 29 20 23 24 19 C24 24 27 27 30 28 C29 21 31 14 33 8 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
    `
  },
  ship: {
    cats: ["game", "event"],
    svg: `
      <path d="M32 10 V39 M32 13 L47 34 H32 M32 19 L19 35 H32" fill="none" stroke="url(#artGrad)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M10 41 H54 L48 52 H16 Z" fill="none" stroke="url(#artGrad)" stroke-width="3.2" stroke-linejoin="round"/>
    `
  },
};

const iconKeys = Object.keys(ARTWORK);

const PRESETS = {
  team: { template: "shield", icon: "shieldCrest", decor: "ring", text: "ATLAS FC", sub: "EST. 2026", primary: "#22c55e", secondary: "#06b6d4", accent: "#052e16", bg: "#070b14", font: "Bebas Neue, sans-serif" },
  brand: { template: "arch", icon: "perfume", decor: "none", text: "MAISON SOL", sub: "HAUTE STUDIO", primary: "#f59e0b", secondary: "#ec4899", accent: "#111827", bg: "#070b14", font: "Cinzel, serif" },
  app: { template: "rounded", icon: "planet", decor: "orbit", text: "ORBIT AI", sub: "CLOUD LAB", primary: "#38bdf8", secondary: "#818cf8", accent: "#0f172a", bg: "#070b14", font: "Orbitron, sans-serif" },
  game: { template: "hexagon", icon: "swords", decor: "energy", text: "IRON CLAN", sub: "ESPORTS", primary: "#ef4444", secondary: "#f97316", accent: "#1c1917", bg: "#070b14", font: "Black Ops One, sans-serif" },
  event: { template: "badge", icon: "trophyCup", decor: "wreath", text: "GRAND CUP", sub: "FINALS 2026", primary: "#eab308", secondary: "#f97316", accent: "#1e1b4b", bg: "#070b14", font: "Montserrat, sans-serif" },
};

const TEMPLATES = [
  { id: "shield", label: "Shield" },
  { id: "circle", label: "Circle" },
  { id: "rounded", label: "App Icon" },
  { id: "hexagon", label: "Hexagon" },
  { id: "badge", label: "Star Badge" },
  { id: "diamond", label: "Diamond" },
  { id: "crown", label: "Crest" },
  { id: "octagon", label: "Octagon" },
  { id: "arch", label: "Arch Frame" },
  { id: "tag", label: "Luxury Tag" },
  { id: "emblem", label: "Emblem" },
  { id: "none", label: "Art Only" },
];

const DECORS = [
  { id: "none", label: "Minimal" },
  { id: "ring", label: "Dashed Ring" },
  { id: "orbit", label: "Planet Orbit" },
  { id: "stars", label: "Stars" },
  { id: "dots", label: "Nodes" },
  { id: "energy", label: "Speed Lines" },
  { id: "wreath", label: "Laurel" },
  { id: "cross", label: "Crosshair" },
  { id: "arcs", label: "Dual Arcs" },
  { id: "rays", label: "Sun Rays" },
];

const PALETTES = [
  { primary: "#f59e0b", secondary: "#ec4899", accent: "#111827", bg: "#070b14" },
  { primary: "#38bdf8", secondary: "#818cf8", accent: "#0f172a", bg: "#060b16" },
  { primary: "#22c55e", secondary: "#06b6d4", accent: "#052e16", bg: "#04110a" },
  { primary: "#ef4444", secondary: "#f97316", accent: "#1c1917", bg: "#0c0706" },
  { primary: "#eab308", secondary: "#fef08a", accent: "#1e1b4b", bg: "#090814" },
  { primary: "#e879f9", secondary: "#6366f1", accent: "#1f1035", bg: "#0b0514" },
];

const state = {
  category: "brand",
  filterMode: "cat",
  template: "arch",
  style: "solid",
  icon: "perfume",
  customIconUrl: "",
  customIconName: "",
  decor: "none",
  text: "MAISON SOL",
  sub: "HAUTE STUDIO",
  primary: "#f59e0b",
  secondary: "#ec4899",
  accent: "#111827",
  bg: "#070b14",
  transparent: false,
  useGradient: true,
  fxGlow: false,
  fxShadow: true,
  fxRibbon: false,
  iconSize: 150,
  iconY: 212,
  textSize: 42,
  letterSpace: 3,
  font: "Cinzel, serif",
  stickerMode: false,
  stickerWidth: 14,
  stickerTilt: 0,
  stickerColor: "#ffffff",
  stickerGloss: true,
  sigEnabled: false,
  sigText: "by Hamza",
  sigFont: "Great Vibes",
  sigPos: "br",
  sigSize: 26,
  sigUnderline: true,
};

const svg = document.getElementById("logo-svg");

function escapeXml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getFilteredIcons() {
  if (state.filterMode === "all") return iconKeys;
  const matched = iconKeys.filter((k) => ARTWORK[k].cats.includes(state.category));
  return matched.length ? matched : iconKeys;
}

function getShapePath() {
  switch (state.template) {
    case "circle": return `<circle cx="256" cy="212" r="136"/>`;
    case "shield": return `<path d="M256 56 L396 104 L374 252 Q358 326 256 372 Q154 326 138 252 L116 104 Z"/>`;
    case "rounded": return `<rect x="118" y="74" width="276" height="276" rx="64"/>`;
    case "hexagon": return `<polygon points="256,58 394,134 394,290 256,366 118,290 118,134"/>`;
    case "badge": return `<polygon points="256,48 304,100 372,92 390,158 438,204 400,262 414,328 348,342 304,386 256,356 208,386 164,342 98,328 112,262 74,204 122,158 140,92 208,100"/>`;
    case "diamond": return `<polygon points="256,52 412,212 256,372 100,212"/>`;
    case "crown": return `<path d="M122 122 L178 168 L256 76 L334 168 L390 122 L372 284 Q354 344 256 374 Q158 344 140 284 Z"/>`;
    case "octagon": return `<polygon points="194,66 318,66 402,150 402,274 318,358 194,358 110,274 110,150"/>`;
    case "arch": return `<path d="M126 346 L126 196 A130 130 0 0 1 386 196 L386 346 Z"/>`;
    case "tag": return `<path d="M256 54 L388 122 V346 L256 382 L124 346 V122 Z"/>`;
    case "emblem": return `<ellipse cx="256" cy="212" rx="158" ry="122"/>`;
    default: return "";
  }
}

function getShapeMarkup() {
  const path = getShapePath();
  if (!path) return "";
  const stroke = state.useGradient ? "url(#gradPrimary)" : state.primary;
  let fill = state.accent;
  let sw = 11;
  let extra = "";

  if (state.style === "outline") fill = "none";
  if (state.style === "glass") fill = "rgba(255,255,255,0.07)";
  if (state.style === "double") {
    sw = 9;
    extra = `<circle cx="256" cy="212" r="108" fill="none" stroke="${stroke}" stroke-width="3" opacity="0.65"/>`;
  }
  if (state.style === "cyber") {
    fill = "#090d16";
    extra = `<rect x="136" y="206" width="240" height="12" fill="${stroke}" opacity="0.18"/>`;
  }
  if (state.style === "sticker") {
    extra = `<g stroke="${state.stickerColor}" stroke-width="${state.stickerWidth}" stroke-linejoin="round" fill="none" opacity="0.95">${path}</g>`;
  }

  return `${extra}<g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round">${path}</g>`;
}

function getDecorMarkup() {
  const c = state.useGradient ? "url(#gradPrimary)" : state.primary;
  switch (state.decor) {
    case "ring": return `<circle cx="256" cy="212" r="176" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="14 10" opacity="0.72"/>`;
    case "orbit": return `<ellipse cx="256" cy="212" rx="194" ry="70" transform="rotate(-18 256 212)" fill="none" stroke="${c}" stroke-width="4" opacity="0.65"/>`;
    case "stars": return `<text x="94" y="424" font-size="24" text-anchor="middle" fill="${c}">★</text><text x="418" y="424" font-size="24" text-anchor="middle" fill="${c}">★</text>`;
    case "dots": return `<circle cx="78" cy="212" r="8" fill="${c}"/><circle cx="434" cy="212" r="8" fill="${c}"/><circle cx="256" cy="30" r="8" fill="${c}"/>`;
    case "energy": return `<path d="M54 212 H104 M408 212 H458 M74 156 L112 180 M438 156 L400 180" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
    case "wreath": return `<path d="M104 316 Q58 216 116 108 M408 316 Q454 216 396 108" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>`;
    case "cross": return `<path d="M256 22 V52 M256 372 V402 M56 212 H86 M426 212 H456" stroke="${c}" stroke-width="4"/>`;
    case "arcs": return `<path d="M98 118 A162 162 0 0 1 414 118" fill="none" stroke="${c}" stroke-width="4" opacity="0.55"/>`;
    case "rays": return `<path d="M256 16 V42 M138 58 L156 80 M374 58 L356 80 M76 146 L102 158 M436 146 L410 158" stroke="${c}" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>`;
    default: return "";
  }
}

function getSignatureMarkup() {
  if (!state.sigEnabled || !state.sigText.trim()) return "";
  let x = 484, y = 490, anchor = "end";
  if (state.sigPos === "bl") { x = 28; y = 490; anchor = "start"; }
  if (state.sigPos === "bc") { x = 256; y = 498; anchor = "middle"; }
  if (state.sigPos === "tr") { x = 484; y = 40; anchor = "end"; }
  const color = state.useGradient ? "url(#gradPrimary)" : state.primary;
  const line = state.sigUnderline
    ? `<path d="M${anchor === "end" ? x - 115 : anchor === "start" ? x : x - 58} ${y + 6} Q${anchor === "end" ? x - 57 : anchor === "start" ? x + 57 : x} ${y + 15} ${anchor === "end" ? x : anchor === "start" ? x + 115 : x + 58} ${y + 4}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>`
    : "";
  return `<g opacity="0.95"><text x="${x}" y="${y}" font-family="'${state.sigFont}', cursive" font-size="${state.sigSize}" fill="${color}" text-anchor="${anchor}">${escapeXml(state.sigText)}</text>${line}</g>`;
}

function renderOptions() {
  document.getElementById("templates-list").innerHTML = TEMPLATES.map(
    (t) => `<button class="opt-btn ${state.template === t.id ? "active" : ""}" data-t="${t.id}">${t.label}</button>`
  ).join("");
  document.querySelectorAll("#templates-list button").forEach((b) =>
    b.addEventListener("click", () => { state.template = b.dataset.t; renderOptions(); renderLogo(); })
  );

  const list = getFilteredIcons();
  document.getElementById("icons-list").innerHTML = list.map((key) => `
    <button class="opt-btn ${!state.customIconUrl && state.icon === key ? "active" : ""}" data-i="${key}" title="${key}">
      <svg class="icon-preview" viewBox="0 0 64 64">
        <defs><linearGradient id="p_${key}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${state.primary}"/><stop offset="100%" stop-color="${state.secondary}"/></linearGradient></defs>
        ${ARTWORK[key].svg.replaceAll("url(#artGrad)", `url(#p_${key})`)}
      </svg>
    </button>
  `).join("");
  document.querySelectorAll("#icons-list button").forEach((b) =>
    b.addEventListener("click", () => {
      state.customIconUrl = "";
      state.customIconName = "";
      document.getElementById("custom-icon-input").value = "";
      document.getElementById("custom-icon-meta").classList.add("hidden");
      state.icon = b.dataset.i;
      renderOptions();
      renderLogo();
    })
  );

  document.getElementById("decor-list").innerHTML = DECORS.map(
    (d) => `<button class="opt-btn ${state.decor === d.id ? "active" : ""}" data-d="${d.id}">${d.label}</button>`
  ).join("");
  document.querySelectorAll("#decor-list button").forEach((b) =>
    b.addEventListener("click", () => { state.decor = b.dataset.d; renderOptions(); renderLogo(); })
  );

  document.getElementById("palettes-list").innerHTML = PALETTES.map(
    (p, idx) => `<button class="palette-card" data-p="${idx}"><span style="background:${p.primary}"></span><span style="background:${p.secondary}"></span><span style="background:${p.accent}"></span></button>`
  ).join("");
  document.querySelectorAll("#palettes-list button").forEach((b) =>
    b.addEventListener("click", () => {
      Object.assign(state, PALETTES[Number(b.dataset.p)]);
      syncInputs();
      renderOptions();
      renderLogo();
    })
  );
}

function renderLogo() {
  const bgRect = state.transparent ? "" : `<rect width="512" height="512" fill="${state.bg}"/>`;
  const mainFill = state.useGradient ? "url(#gradPrimary)" : state.primary;
  const filterAttr = state.fxGlow ? 'filter="url(#neonGlow)"' : state.fxShadow ? 'filter="url(#dropShadow)"' : "";
  const ribbon = state.fxRibbon ? `<rect x="132" y="438" width="248" height="4" rx="2" fill="${mainFill}" opacity="0.9"/>` : "";

  const scale = state.iconSize / 64;
  const ix = 256 - state.iconSize / 2;
  const iy = state.iconY - state.iconSize / 2;

  const iconLayer = state.customIconUrl
    ? `<image href="${escapeXml(state.customIconUrl)}" x="${ix}" y="${iy}" width="${state.iconSize}" height="${state.iconSize}" preserveAspectRatio="xMidYMid meet"/>`
    : `<g transform="translate(${ix}, ${iy}) scale(${scale})">${ARTWORK[state.icon]?.svg || ARTWORK.diamondGem.svg}</g>`;

  const stickerStroke = state.stickerMode ? `<g transform="rotate(${state.stickerTilt} 256 256)" stroke="${state.stickerColor}" stroke-width="${state.stickerWidth}" stroke-linejoin="round" fill="none" opacity="0.95">${getShapePath()}</g>` : "";
  const gloss = state.stickerGloss && state.stickerMode ? `<path d="M140 120 Q256 80 372 120" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.22"/>` : "";

  svg.innerHTML = `
    <defs>
      <linearGradient id="gradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${state.primary}"/>
        <stop offset="100%" stop-color="${state.secondary}"/>
      </linearGradient>
      <linearGradient id="artGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${state.primary}"/>
        <stop offset="100%" stop-color="${state.secondary}"/>
      </linearGradient>
      <filter id="dropShadow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="12" stdDeviation="11" flood-color="#000000" flood-opacity="0.65"/>
      </filter>
      <filter id="neonGlow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="9" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    ${bgRect}
    <g transform="rotate(${state.stickerTilt} 256 256)" ${filterAttr}>
      ${stickerStroke}
      ${getDecorMarkup()}
      ${getShapeMarkup()}
      ${iconLayer}
      ${gloss}
    </g>
    <text x="256" y="422" font-family="${state.font}" font-size="${state.textSize}" font-weight="900" fill="${mainFill}" text-anchor="middle" letter-spacing="${state.letterSpace}">${escapeXml(state.text)}</text>
    ${ribbon}
    <text x="256" y="466" font-family="Montserrat, sans-serif" font-size="16" font-weight="700" fill="#cbd5e1" text-anchor="middle" letter-spacing="4">${escapeXml(state.sub)}</text>
    ${getSignatureMarkup()}
  `;
}

function syncInputs() {
  document.getElementById("category-switch").value = state.category;
  document.getElementById("main-text").value = state.text;
  document.getElementById("sub-text").value = state.sub;
  document.getElementById("primary-color").value = state.primary;
  document.getElementById("secondary-color").value = state.secondary;
  document.getElementById("accent-color").value = state.accent;
  document.getElementById("bg-color").value = state.bg;
  document.getElementById("font-select").value = state.font;
  document.getElementById("transparent-bg").checked = state.transparent;
  document.getElementById("use-gradient").checked = state.useGradient;
}

function applyCategory(cat) {
  state.category = cat;
  const p = PRESETS[cat] || PRESETS.brand;
  Object.assign(state, p);
  syncInputs();
  renderOptions();
  renderLogo();
}

document.querySelectorAll(".tab-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  })
);

document.querySelectorAll(".style-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".style-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.style = btn.dataset.style;
    renderLogo();
  })
);

document.querySelectorAll(".sig-style-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sig-style-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.sigFont = btn.dataset.sig;
    renderLogo();
  })
);

document.querySelectorAll(".sig-pos-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sig-pos-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.sigPos = btn.dataset.pos;
    renderLogo();
  })
);

document.querySelectorAll(".cat-card").forEach((card) =>
  card.addEventListener("click", () => {
    document.getElementById("welcome-screen").classList.add("hidden");
    document.getElementById("editor-screen").classList.remove("hidden");
    applyCategory(card.dataset.category);
  })
);

document.getElementById("category-switch").addEventListener("change", (e) => applyCategory(e.target.value));
document.getElementById("back-btn").addEventListener("click", () => {
  document.getElementById("editor-screen").classList.add("hidden");
  document.getElementById("welcome-screen").classList.remove("hidden");
});

document.getElementById("filter-cat-btn").addEventListener("click", () => {
  state.filterMode = "cat";
  document.getElementById("filter-cat-btn").classList.add("active");
  document.getElementById("filter-all-btn").classList.remove("active");
  renderOptions();
});

document.getElementById("filter-all-btn").addEventListener("click", () => {
  state.filterMode = "all";
  document.getElementById("filter-all-btn").classList.add("active");
  document.getElementById("filter-cat-btn").classList.remove("active");
  renderOptions();
});

document.getElementById("random-btn").addEventListener("click", () => {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pool = getFilteredIcons();
  state.customIconUrl = "";
  state.customIconName = "";
  document.getElementById("custom-icon-input").value = "";
  document.getElementById("custom-icon-meta").classList.add("hidden");
  state.template = pick(TEMPLATES).id;
  state.icon = pick(pool);
  state.decor = pick(DECORS).id;
  Object.assign(state, pick(PALETTES));
  syncInputs();
  renderOptions();
  renderLogo();
});

const bind = (id, key, prop = "value") => {
  document.getElementById(id).addEventListener(prop === "checked" ? "change" : "input", (e) => {
    state[key] = e.target[prop];
    const lbl = document.getElementById(`${id}-val`);
    if (lbl) lbl.textContent = e.target[prop];
    if (key === "primary" || key === "secondary") renderOptions();
    renderLogo();
  });
};

bind("main-text", "text");
bind("sub-text", "sub");
bind("primary-color", "primary");
bind("secondary-color", "secondary");
bind("accent-color", "accent");
bind("bg-color", "bg");
bind("font-select", "font");
bind("transparent-bg", "transparent", "checked");
bind("use-gradient", "useGradient", "checked");
bind("fx-glow", "fxGlow", "checked");
bind("fx-shadow", "fxShadow", "checked");
bind("fx-ribbon", "fxRibbon", "checked");
bind("icon-size", "iconSize");
bind("icon-y", "iconY");
bind("text-size", "textSize");
bind("letter-space", "letterSpace");
bind("sticker-mode", "stickerMode", "checked");
bind("sticker-width", "stickerWidth");
bind("sticker-tilt", "stickerTilt");
bind("sticker-color", "stickerColor");
bind("sticker-gloss", "stickerGloss", "checked");
bind("sig-enabled", "sigEnabled", "checked");
bind("sig-text", "sigText");
bind("sig-size", "sigSize");
bind("sig-underline", "sigUnderline", "checked");

const customIconInput = document.getElementById("custom-icon-input");
const customIconMeta = document.getElementById("custom-icon-meta");
const customIconName = document.getElementById("custom-icon-name");
const clearCustomIconBtn = document.getElementById("clear-custom-icon");

customIconInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.customIconUrl = String(reader.result || "");
    state.customIconName = file.name;
    customIconName.textContent = file.name;
    customIconMeta.classList.remove("hidden");
    renderOptions();
    renderLogo();
  };
  reader.readAsDataURL(file);
});

clearCustomIconBtn.addEventListener("click", () => {
  state.customIconUrl = "";
  state.customIconName = "";
  customIconInput.value = "";
  customIconMeta.classList.add("hidden");
  renderOptions();
  renderLogo();
});

function downloadFile(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function getFileName(ext) {
  return `${(state.text || "logo").trim().toLowerCase().replace(/\s+/g, "-")}.${ext}`;
}

document.getElementById("download-svg").addEventListener("click", () => {
  const src = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([src], { type: "image/svg+xml;charset=utf-8" }));
  downloadFile(url, getFileName("svg"));
  URL.revokeObjectURL(url);
});

function exportRaster(format) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const src = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([src], { type: "image/svg+xml;charset=utf-8" }));
  const img = new Image();
  img.onload = () => {
    if (format === "jpeg") {
      ctx.fillStyle = state.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    downloadFile(canvas.toDataURL(`image/${format}`, 0.95), getFileName(format === "jpeg" ? "jpg" : "png"));
  };
  img.src = url;
}

document.getElementById("download-png").addEventListener("click", () => exportRaster("png"));
document.getElementById("download-jpg").addEventListener("click", () => exportRaster("jpeg"));
const ICONS = {
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 8h14M5 12h14M5 16h10"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4" stroke-linecap="round"/></svg>`,
  notes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.4"/><circle cx="17" cy="16" r="2.4"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-9-9.2C1.6 7.4 4 4.8 7.2 5.1 9 5.3 10.4 6.4 12 8c1.6-1.6 3-2.7 4.8-2.9 3.2-.3 5.6 2.3 4.2 5.8C19 15.6 12 20 12 20z"/></svg>`,
  heartFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.4-9-9.2C1.6 7.4 4 4.8 7.2 5.1 9 5.3 10.4 6.4 12 8c1.6-1.6 3-2.7 4.8-2.9 3.2-.3 5.6 2.3 4.2 5.8C19 15.6 12 20 12 20z"/></svg>`,
  lang: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.2"/><path d="M3.8 12h16.4M12 3.8c2.4 2.6 3.6 5.4 3.6 8.2s-1.2 5.6-3.6 8.2M12 3.8C9.6 6.4 8.4 9.2 8.4 12s1.2 5.6 3.6 8.2"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v10m0 0l-4-4m4 4l4-4"/><path d="M6 19h12"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8 12.8l8 4.4M16 7.6l-8 4"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 7.5v9l8-4.5z"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="8" y="7" width="3" height="10" rx="1"/><rect x="13" y="7" width="3" height="10" rx="1"/></svg>`,
  chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 10l5 5 5-5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 12l4 4 8-8"/></svg>`,
  signal: `<svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="0.6"/><rect x="4.5" y="5.5" width="3" height="6.5" rx="0.6"/><rect x="9" y="3" width="3" height="9" rx="0.6"/><rect x="13.5" y="0" width="3" height="12" rx="0.6" opacity=".35"/></svg>`,
  wifi: `<svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 4.2c3.8-3.6 10.2-3.6 14 0"/><path d="M3.6 6.8c2.4-2.2 6.4-2.2 8.8 0"/><path d="M6.4 9.2c1.3-1 3-1 4.2 0"/><circle cx="8.5" cy="11" r=".8" fill="currentColor" stroke="none"/></svg>`,
  battery: `<svg width="25" height="12" viewBox="0 0 25 12"><rect x="0.6" y="1" width="21" height="10" rx="2.4" stroke="currentColor" fill="none" stroke-width="1.2"/><rect x="2.4" y="2.8" width="14" height="6.4" rx="1.2" fill="currentColor"/><rect x="22.4" y="3.8" width="2" height="4.4" rx="0.7" fill="currentColor"/></svg>`,
};

let markSeq = 0;
function MARK() {
  const id = `awrMark${++markSeq}`;
  return `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8c989"/>
        <stop offset="1" stop-color="#b8453a"/>
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="18" fill="url(#${id})"/>
    <path d="M32 12c5.5 6 6 12 0 18C26 24 26.5 18 32 12z" fill="#fffaf6"/>
    <path d="M32 11c8 7 8 14 2 21" fill="none" stroke="#fffaf6" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 40.5c6.5-4 11.5-4 18-1.2 6.5 2.8 11.5 2.8 18-1.3" fill="none" stroke="#fffaf6" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M16 43c0 6.5 7 10.5 16 10.5S48 49.5 48 43L32 39.5 16 43z" fill="#fffaf6" opacity=".95"/>
  </svg>`;
}

function wave() {
  return `<svg class="wave" viewBox="0 0 120 24" preserveAspectRatio="none" fill="none" stroke="#fffaf6" stroke-width="1.6">
    <path d="M0 12c6-8 12 8 18 0s12 8 18 0 12 8 18 0 12 8 18 0 12 8 18 0 12 8 18 0 12 8 18 0"/>
  </svg>`;
}

function cover(kind, title, sub = "AWR") {
  return `<div class="cover ${kind}">${wave()}<div class="cover-label"><span>${sub}</span><b>${title}</b></div></div>`;
}

function statusBar() {
  return `<div class="status">
    <span class="time">9:41</span>
    <div class="status-icons">${ICONS.signal}${ICONS.wifi}${ICONS.battery}</div>
  </div>`;
}

function appBar(title, { back = false } = {}) {
  return `<div class="appbar">
    <button class="icon-btn">${back ? ICONS.back : ICONS.menu}</button>
    <h1>${title}</h1>
    <div class="brand">${MARK()}</div>
  </div>`;
}

function nav(active) {
  const items = [
    ["programs", ICONS.notes, "Programs"],
    ["favorites", ICONS.heart, "Favorites"],
    ["language", ICONS.lang, "Language"],
  ];
  return `<nav class="nav">${items.map(([id, icon, label]) => `
    <div class="nav-item ${id === active ? "active" : ""}">${id === "favorites" && id === active ? ICONS.heartFill : icon}<span>${label}</span></div>
  `).join("")}</nav><div class="home-ind"></div>`;
}

function device(theme, inner) {
  return `<div class="device" data-theme="${theme}">
    <div class="screen">${statusBar()}${inner}</div>
  </div>`;
}

const PROGRAMS = [
  ["uw", "Upward Way", "AWR · English · Daily"],
  ["tl", "Truth and Life", "AWR · English · Teaching"],
  ["ap", "Amazing Prophecies", "AWR · English · Bible"],
  ["sh", "Straight from the Heart", "AWR · English · Stories"],
  ["dl", "Daylight Magazine", "AWR · English · Magazine"],
  ["na", "Nairobi / East Africa", "AWR · English · Regional"],
  ["gh", "Ghana · West Africa", "AWR · English · Regional"],
];

function programsScreen() {
  const rows = PROGRAMS.slice(1, 6).map(([k, t, s]) => `
    <div class="row">
      <div class="thumb">${cover(k, t)}</div>
      <div class="copy"><h4>AWR English · ${t}</h4><p>${s}</p></div>
      <span class="more">${ICONS.more}</span>
    </div>`).join("");
  return `
    ${appBar("Programs")}
    <div class="content">
      <div class="kicker">Adventist World Radio</div>
      <div class="search">${ICONS.search}<span>Search programs</span></div>
      <div class="hero">
        <div class="cover uw">${wave()}<div class="cover-label"></div></div>
        <div class="meta">
          <div class="kicker">Continue listening</div>
          <h2>Upward Way</h2>
          <span class="play-chip"><span class="dot">${ICONS.play}</span> Episode 126 · 18 min left</span>
        </div>
      </div>
      <div class="section-head"><h3>All programs</h3><a>See all</a></div>
      ${rows}
    </div>
    ${nav("programs")}`;
}

function episodesScreen() {
  const eps = [
    ["Adonis Antolan: Episode 126", "God’s faithfulness never fails. Jesus is coming again — a hope that steadies every season of life."],
    ["Episode 125 · A New Morning", "Finding courage in scripture when the path ahead feels uncertain."],
    ["Episode 124 · Open Hands", "A testimony of provision, prayer, and quiet miracles in ordinary days."],
    ["Episode 123 · The Promise", "Walking through Isaiah’s words with a heart set on heaven."],
  ];
  return `
    ${appBar("Episodes", { back: true })}
    <div class="content">
      <div class="program-hero">
        <div class="thumb">${cover("uw", "Upward Way", "English")}</div>
        <div>
          <span class="pill">English · Daily</span>
          <h2>AWR · Upward Way</h2>
          <p class="sub">Adventist World Radio · 128 episodes</p>
        </div>
      </div>
      <div class="section-head"><h3>Latest episodes</h3><a>Newest</a></div>
      ${eps.map(([t, d]) => `
        <div class="row">
          <div class="thumb">${cover("uw", "UW")}</div>
          <div class="copy"><h4>${t}</h4><p>${d}</p></div>
          <div class="ep-actions"><span class="more">${ICONS.more}</span><span class="fav">${ICONS.heart}</span></div>
        </div>`).join("")}
    </div>
    ${nav("programs")}`;
}

function playerScreen() {
  return `
    ${appBar("Now playing", { back: true })}
    <div class="content" style="padding-bottom:96px">
      <div class="player-art">
        <div class="cover uw">${wave()}<div class="cover-label"><span>AWR JAPAN · ENGLISH</span><b>Upward Way</b></div></div>
      </div>
      <div class="player-copy">
        <h2>Adonis Antolan: Episode 126</h2>
        <p>God’s faithfulness never fails. Jesus is coming again — rest in the promise that holds.</p>
      </div>
      <div class="seek">
        <div class="seek-bar"><i></i></div>
        <div class="times"><span>6:12</span><span>18:40</span></div>
      </div>
      <div class="controls">
        <div class="ctrl">${ICONS.download}</div>
        <div class="ctrl main">${ICONS.play}</div>
        <div class="ctrl">${ICONS.share}</div>
      </div>
      <div class="speed-wrap">
        <span class="kicker">Playback speed</span>
        <div class="speed-btn">1x ${ICONS.chev}</div>
      </div>
    </div>
    ${nav("programs")}`;
}

function favoritesScreen() {
  return `
    ${appBar("Favorites")}
    <div class="content">
      <div class="empty">
        <div class="empty-illu">${ICONS.heartFill}</div>
        <h2>No favorites yet</h2>
        <p>Tap the heart on any episode and it will live here — ready whenever you need it.</p>
        <button class="cta">Browse programs</button>
      </div>
    </div>
    ${nav("favorites")}`;
}

const LANGS = [
  ["मराठी", "Marathi", false],
  ["ଓଡ଼ିଆ", "Odia", false],
  ["తెలుగు", "Telugu", false],
  ["தமிழ்", "Tamil", false],
  ["ಕನ್ನಡ", "Kannada", false],
  ["മലയാളം", "Malayalam", true],
  ["हिन्दी", "Hindi", false],
  ["ਪੰਜਾਬੀ", "Punjabi", false],
  ["English", "English", false],
];

function languageScreen() {
  return `
    ${appBar("Language")}
    <div class="content">
      <div class="lang-head">
        <div class="kicker">Listening language</div>
        <p>Select your language</p>
      </div>
      <div class="search">${ICONS.search}<span>Search languages</span></div>
      ${LANGS.map(([n, e, on]) => `
        <div class="lang ${on ? "selected" : ""}">
          <div class="native">${n}</div>
          <div class="en">${e}</div>
          <div class="check">${on ? ICONS.check : ""}</div>
        </div>`).join("")}
    </div>
    ${nav("language")}`;
}

function drawerInner(active = "programs") {
  return `
    <div class="drawer">
      <div class="drawer-brand">${MARK()}<div><div class="kicker">Adventist World Radio</div><h2>AWR Listen</h2></div></div>
      <div class="drawer-item ${active === "programs" ? "active" : ""}">${ICONS.notes} Programs</div>
      <div class="drawer-item">${ICONS.heart} Favorite episodes</div>
      <div class="drawer-item">${ICONS.lang} Language</div>
      <div class="field-label">Audio quality</div>
      <div class="select"><span>Medium</span>${ICONS.chev}</div>
      <div class="contact">
        <h4>Contact details</h4>
        <p>Aji Immanuel</p>
        <span>8157940435</span>
      </div>
    </div>`;
}

function menuScreen(behind) {
  return `${behind}
    <div class="drawer-wrap">
      <div class="scrim"></div>
      ${drawerInner()}
    </div>`;
}

function optionsScreen() {
  return `${programsScreen()}
    <div class="sheet-wrap">
      <div class="scrim"></div>
      <div class="sheet">
        <div class="grabber"></div>
        <h3>Options</h3>
        <div class="sheet-item">Share podcast ${ICONS.share}</div>
        <div class="sheet-item">Download for offline ${ICONS.download}</div>
        <div class="sheet-item danger">Cancel</div>
      </div>
    </div>`;
}

function speedScreen() {
  const speeds = ["0.5x", "0.75x", "1x", "1.25x", "1.5x"];
  return `${playerScreen()}
    <div class="sheet-wrap">
      <div class="scrim"></div>
      <div class="sheet">
        <div class="grabber"></div>
        <h3>Playback speed</h3>
        ${speeds.map((s) => `<div class="sheet-item ${s === "1x" ? "selected" : ""}">${s}${s === "1x" ? ICONS.check : ""}</div>`).join("")}
      </div>
    </div>`;
}

function qualityScreen() {
  return `${menuScreen(programsScreen())}
    <div class="center-card">
      <h3>Audio quality</h3>
      <div class="opt">Low</div>
      <div class="opt on">Medium</div>
      <div class="opt">High</div>
    </div>`;
}

const SCREENS = [
  { id: "programs", title: "Programs", caption: "Home feed with continue-listening hero", render: programsScreen },
  { id: "episodes", title: "Program episodes", caption: "Show page with latest episodes", render: episodesScreen },
  { id: "player", title: "Now playing", caption: "Cinematic player with refined controls", render: playerScreen },
  { id: "speed", title: "Playback speed", caption: "Bottom sheet speed picker", render: speedScreen },
  { id: "favorites", title: "Favorite episodes", caption: "Warm empty state with a clear next step", render: favoritesScreen },
  { id: "language", title: "Language", caption: "Native-script picker with selected state", render: languageScreen },
  { id: "menu", title: "Side menu", caption: "Navigation, quality, and contact", render: () => menuScreen(programsScreen()) },
  { id: "options", title: "Program options", caption: "Share / download sheet", render: optionsScreen },
  { id: "quality", title: "Audio quality", caption: "Themed quality picker", render: qualityScreen },
];

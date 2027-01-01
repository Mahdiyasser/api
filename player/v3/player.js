(function (root, factory) {
  if (typeof module === 'object' && module.exports)
    module.exports = factory();
  else
    root.VPlayer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    play: svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
    pause: svg('<path d="M8 5v14M16 5v14" stroke-width="4"/>'),
    replay: svg('<path d="M4 12a8 8 0 1 0 2.5-5.8L4 8.5M4 3v5.5h5.5"/>'),
    prev: svg('<path d="M18 5v14L8 12z" fill="currentColor"/><path d="M5 5v14"/>'),
    next: svg('<path d="M6 5v14l10-7z" fill="currentColor"/><path d="M19 5v14"/>'),
    back: svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/><text x="12" y="15.5" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">{step}</text>'),
    forward: svg('<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/><text x="12" y="15.5" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">{step}</text>'),
    loading: svg('<path d="M12 3a9 9 0 1 1-9 9"/>'),
    volume: svg('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
    muted: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>'),
    captions: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>'),
    settings: svg('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
    pip: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="12" width="7" height="5" fill="currentColor"/>'),
    theater: svg('<rect x="2" y="7" width="20" height="10" rx="2"/>'),
    fullscreen: svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
    exitFullscreen: svg('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'),
    screenshot: svg('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
    download: svg('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
    airplay: svg('<path d="M5 17H3V5h18v12h-2M12 14l5 6H7z"/>'),
    playlist: svg('<path d="M4 6h16M4 12h10M4 18h10M17 12l5 3-5 3z"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>')
  };
  const LABELS = {
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
    loading: 'Loading',
    prev: 'Previous',
    next: 'Next',
    back: 'Rewind',
    forward: 'Forward',
    volume: 'Volume',
    mute: 'Mute',
    captions: 'Captions',
    settings: 'Settings',
    pip: 'Picture in picture',
    theater: 'Theater mode',
    fullscreen: 'Fullscreen',
    screenshot: 'Screenshot',
    download: 'Download',
    airplay: 'AirPlay',
    playlist: 'Playlist',
    playback: 'Playback',
    media: 'Quality & sound',
    subtitles: 'Subtitles',
    picture: 'Picture',
    speed: 'Speed',
    quality: 'Quality',
    audio: 'Audio',
    captionSize: 'Caption size',
    fit: 'Fit',
    loop: 'Loop',
    ab: 'A-B repeat',
    sleep: 'Sleep timer',
    brightness: 'Brightness',
    contrast: 'Contrast',
    saturate: 'Saturation',
    boost: 'Volume boost',
    ambient: 'Ambient glow',
    stats: 'Stats',
    off: 'Off',
    on: 'On',
    auto: 'Auto',
    live: 'Live',
    seek: 'Seek',
    skip: 'Skip',
    upNext: 'Up next in',
    cancel: 'Cancel',
    setA: 'Set start',
    setB: 'Set end',
    error: 'This video could not be played.',
    retry: 'Retry',
    blocked: 'Screenshot blocked by the video server',
    copy: 'Copy time link',
    copied: 'Link copied',
    close: 'Close'
  };
  const DEFAULTS = {
    src: '',
    type: '',
    poster: '',
    title: '',
    tracks: [],
    sources: [],
    chapters: [],
    markers: [],
    skips: [],
    sprite: null,
    playlist: [],
    autoplay: false,
    muted: false,
    volume: 1,
    loop: false,
    preload: 'metadata',
    crossOrigin: null,
    startTime: 0,
    ratio: '16 / 9',
    fit: 'contain',
    seekStep: 10,
    holdSpeed: 2,
    hideDelay: 5000,
    speeds: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
    controls: [
      'prev',
      'back',
      'play',
      'forward',
      'next',
      'volume',
      'time',
      'spacer',
      'captions',
      'settings',
      'playlist',
      'screenshot',
      'download',
      'airplay',
      'pip',
      'theater',
      'fullscreen'
    ],
    settings: [
      'speed',
      'quality',
      'audio',
      'captions',
      'captionSize',
      'fit',
      'loop',
      'ab',
      'sleep',
      'brightness',
      'contrast',
      'saturate',
      'boost',
      'ambient',
      'stats'
    ],
    theme: {
      accent: '#7c5cff',
      accent2: '#ff5ca8',
      text: '#ffffff',
      panel: 'rgba(18,16,28,.82)',
      radius: '16px',
      font: 'system-ui, -apple-system, sans-serif',
      button: 'clamp(34px, 9vw, 38px)'
    },
    shortcuts: {
      ' ': 'toggle',
      k: 'toggle',
      j: 'back',
      l: 'forward',
      ArrowLeft: 'back',
      ArrowRight: 'forward',
      ArrowUp: 'volumeUp',
      ArrowDown: 'volumeDown',
      m: 'mute',
      f: 'fullscreen',
      t: 'theater',
      i: 'pip',
      c: 'captions',
      n: 'next',
      p: 'prev',
      '>': 'faster',
      '<': 'slower',
      ',': 'frameBack',
      '.': 'frameForward'
    },
    labels: {},
    icons: {},
    buttons: [],
    plugins: [],
    contextMenu: true,
    preview: true,
    resume: true,
    miniPlayer: false,
    autoNext: 5,
    boost: false,
    ambient: false,
    watermark: null,
    watermarkSize: '10%',
    storageKey: 'vplayer',
    Hls: null,
    hlsConfig: {}
  };
  const SECTIONS = {
    playback: ['speed', 'loop', 'ab', 'sleep', 'stats'],
    media: ['quality', 'audio', 'boost'],
    subtitles: ['captions', 'captionSize'],
    picture: ['fit', 'brightness', 'contrast', 'saturate', 'ambient']
  };
  const CSS = `
.vp-host {
  position: relative;
}
.vp {
  container-type: inline-size;
  position: relative;
  width: 100%;
  aspect-ratio: var(--vp-ratio);
  background: #000;
  color: var(--vp-text);
  font: 14px/1.4 var(--vp-font);
  border-radius: var(--vp-radius);
  isolation: isolate;
  outline: 0;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
.vp:focus-visible {
  box-shadow: 0 0 0 3px var(--vp-accent);
}
.vp * {
  box-sizing: border-box;
}
.vp [hidden] {
  display: none;
}
.vp-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  touch-action: manipulation;
}
.vp-video,
.vp-poster {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.vp-poster {
  background: center/cover no-repeat;
  pointer-events: none;
}
.vp-glow {
  position: absolute;
  inset: -4%;
  width: 108%;
  height: 108%;
  z-index: -1;
  filter: blur(48px) saturate(1.8);
  opacity: .75;
  pointer-events: none;
}
.vp-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(0,0,0,.55),transparent 28%,transparent 62%,rgba(0,0,0,.78));
  pointer-events: none;
  transition: opacity .25s;
}
.vp-title {
  position: absolute;
  top: 14px;
  left: 18px;
  right: 18px;
  font-weight: 650;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity .25s;
  pointer-events: none;
}
.vp-bar {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 8px;
  direction: ltr;
  transition: opacity .25s,transform .25s;
}
.vp-row {
  display: flex;
  align-items: center;
  gap: 2px;
}
.vp-transport {
  display: contents;
}
.vp-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--vp-button);
  height: var(--vp-button);
  padding: 8px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: background .15s,transform .15s;
}
.vp-btn:disabled {
  opacity: .4;
  cursor: default;
}
.vp-btn:hover {
  background: rgba(255,255,255,.14);
}
.vp-btn:active {
  transform: scale(.9);
}
.vp-btn:focus-visible,
.vp-item:focus-visible,
.vp-pill:focus-visible {
  outline: 2px solid var(--vp-accent);
}
.vp-btn svg {
  width: 100%;
  height: 100%;
}
.vp-btn[aria-pressed=true] {
  color: var(--vp-accent);
}
.vp-spacer {
  flex: 1;
}
.vp-time {
  padding: 0 8px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.vp-volume {
  display: flex;
  align-items: center;
}
.vp-range {
  accent-color: var(--vp-accent);
  cursor: pointer;
  min-width: 0;
}
.vp-volume .vp-range {
  width: 0;
  opacity: 0;
  transition: width .2s,opacity .2s;
}
.vp-volume:hover .vp-range,
.vp-volume:focus-within .vp-range {
  width: 80px;
  opacity: 1;
}
.vp-seek {
  position: relative;
  height: 18px;
  display: flex;
  align-items: center;
  cursor: pointer;
  touch-action: none;
}
.vp-track {
  position: relative;
  width: 100%;
  height: 4px;
  border-radius: 9px;
  background: rgba(255,255,255,.24);
  transition: height .15s;
}
.vp-seek:hover .vp-track {
  height: 7px;
}
.vp-buffer,
.vp-progress,
.vp-loopzone {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: inherit;
}
.vp-buffer {
  background: rgba(255,255,255,.3);
}
.vp-progress {
  background: linear-gradient(90deg,var(--vp-accent),var(--vp-accent2));
}
.vp-progress::after {
  content: "";
  position: absolute;
  right: -7px;
  top: 50%;
  width: 14px;
  height: 14px;
  margin-top: -7px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 4px color-mix(in srgb,var(--vp-accent2) 45%,transparent);
}
.vp-loopzone {
  background: rgba(255,220,80,.55);
}
.vp-mark {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  margin-left: -1px;
  background: #000;
}
.vp-tip {
  position: absolute;
  z-index: 1;
  bottom: 24px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  white-space: nowrap;
  text-shadow: 0 1px 4px #000;
}
.vp-thumb {
  width: 160px;
  height: 90px;
  border: 2px solid #fff;
  border-radius: 10px;
  background: #000 no-repeat;
  object-fit: contain;
}
.vp-center {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  width: 72px;
  height: 72px;
  padding: 20px;
  background: var(--vp-panel);
  backdrop-filter: blur(12px);
}
.vp-btn[data-icon=loading] svg {
  animation: vp-spin .8s linear infinite;
}
@keyframes vp-spin {
  to {
    rotate: 360deg;
  }
}
.vp-cues {
  position: absolute;
  left: 6%;
  right: 6%;
  bottom: 84px;
  text-align: center;
  white-space: pre-line;
  font-size: var(--vp-caption,18px);
  pointer-events: none;
  transition: bottom .25s;
}
.vp-cues span {
  background: rgba(0,0,0,.72);
  padding: 2px 8px;
  border-radius: 6px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.vp-toast,
.vp-stats {
  position: absolute;
  padding: 8px 14px;
  border-radius: 12px;
  background: var(--vp-panel);
  pointer-events: none;
}
.vp-toast {
  top: 46px;
  left: 50%;
  translate: -50%;
  white-space: nowrap;
}
.vp-stats {
  top: 46px;
  left: 12px;
  white-space: pre;
  font: 12px/1.6 ui-monospace,monospace;
}
.vp-menu {
  position: absolute;
  right: 10px;
  bottom: 74px;
  width: min(240px, calc(100% - 20px));
  max-height: calc(100% - 90px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 6px;
  border-radius: 14px;
  background: var(--vp-panel);
  backdrop-filter: blur(18px);
  box-shadow: 0 12px 40px rgba(0,0,0,.45);
}
.vp-menu::-webkit-scrollbar {
  width: 4px;
}
.vp-menu::-webkit-scrollbar-track {
  margin: 10px 0;
  background: transparent;
}
.vp-menu::-webkit-scrollbar-thumb {
  border-radius: 9px;
  background: var(--vp-accent);
}
@supports not selector(::-webkit-scrollbar) {
  .vp-menu {
    scrollbar-width: thin;
    scrollbar-color: var(--vp-accent) transparent;
  }
}
.vp-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.vp-item:hover {
  background: rgba(255,255,255,.12);
}
.vp-item[aria-checked=true] {
  color: var(--vp-accent);
  font-weight: 650;
}
.vp-item small {
  margin-inline-start: auto;
  opacity: .65;
}
.vp-item[aria-haspopup]::after {
  content: "›";
  opacity: .65;
}
.vp-item img {
  width: 64px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 6px;
  margin-inline-end: auto;
}
.vp-item .vp-range {
  width: 110px;
}
.vp-skip {
  position: absolute;
  right: 16px;
  bottom: 84px;
}
.vp-pill {
  padding: 9px 18px;
  border: 1px solid rgba(255,255,255,.35);
  border-radius: 99px;
  background: var(--vp-panel);
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.vp-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: rgba(0,0,0,.8);
  text-align: center;
  padding: 20px;
}
.vp-watermark {
  position: absolute;
  top: 14px;
  right: 16px;
  width: var(--vp-watermark-size);
  opacity: .7;
  pointer-events: none;
}
.vp-unstarted :is(.vp-bar,.vp-title,.vp-shade,.vp-skip,.vp-cues,.vp-watermark) {
  display: none;
}
.vp-idle {
  cursor: none;
}
.vp-idle :is(.vp-bar,.vp-title,.vp-shade,.vp-center:not([data-icon=loading]),.vp-close) {
  opacity: 0;
  pointer-events: none;
}
@container (min-width: 601px) {
  .vp-idle .vp-bar {
    transform: translateY(8px);
  }
}
.vp-idle .vp-cues {
  bottom: 20px;
}
.vp-theater,
.vp:fullscreen {
  aspect-ratio: auto;
  width: 100%;
  height: 100%;
  max-height: none;
  margin: 0;
  border-radius: 0;
}
.vp-theater {
  position: fixed;
  inset: 0;
  padding: 0;
  border: 0;
  overflow: visible;
  z-index: 2147483000;
}
.vp-mini {
  position: fixed;
  right: var(--vp-mini-right,16px);
  bottom: var(--vp-mini-bottom,16px);
  width: min(360px,70vw);
  margin: 0;
  z-index: 2147483000;
  box-shadow: 0 16px 48px rgba(0,0,0,.5);
}
.vp-mini :is(.vp-title,.vp-cues,.vp-center:not([data-icon=loading])) {
  display: none;
}
.vp-close {
  position: absolute;
  top: 6px;
  right: 6px;
}
@container (max-width: 600px) {
  .vp-row {
    flex-wrap: wrap;
  }
  .vp-bar {
    top: 0;
    bottom: 0;
    padding-bottom: 8px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    pointer-events: none;
  }
  .vp:not(.vp-idle) .vp-bar > * {
    pointer-events: auto;
  }
  .vp:not(.vp-idle,.vp-unstarted) .vp-center {
    display: none;
  }
  .vp-overlay:not([hidden]) ~ .vp-bar .vp-transport [data-id=back],
  .vp-overlay:not([hidden]) ~ .vp-bar .vp-transport [data-id=forward] {
    display: none;
  }
  .vp-overlay[hidden] ~ .vp-bar .vp-transport {
    position: absolute;
    top: 50%;
    left: 50%;
    translate: -50% -50%;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .vp-overlay[hidden] ~ .vp-bar .vp-transport .vp-btn {
    width: 40px;
    height: 40px;
    background: var(--vp-panel);
  }
  .vp-overlay[hidden] ~ .vp-bar .vp-transport [data-id=play] {
    width: 56px;
    height: 56px;
    padding: 15px;
  }
  .vp-center {
    width: 56px;
    height: 56px;
    padding: 15px;
  }
  .vp-skip {
    right: 10px;
    bottom: 70px;
    padding: 2px 10px;
    font-size: 12px;
  }
  .vp-idle .vp-skip {
    bottom: 10px;
  }
  .vp-volume .vp-range,
  .vp-volume:hover .vp-range,
  .vp-volume:focus-within .vp-range,
  .vp-btn[data-id=screenshot],
  .vp-btn[data-id=download],
  .vp-btn[data-id=theater] {
    display: none;
  }
}
@container (max-width: 420px) {
  .vp-row {
    --vp-button: 32px;
  }
  .vp-skip:not([hidden]) ~ .vp-overlay[hidden] ~ .vp-bar .vp-transport :is([data-id=prev],[data-id=next]),
  .vp-volume,
  .vp-btn[data-id=captions],
  .vp-btn[data-id=pip] {
    display: none;
  }
}
@media (prefers-reduced-motion:reduce) {
  .vp * {
    transition: none;
  }
}
`;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const format = s => {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
  };
  const el = (tag, cls, parent, text) => {
    const node = document.createElement(tag);
    if (cls)
      node.className = cls;
    if (text !== undefined)
      node.textContent = text;
    if (parent)
      parent.appendChild(node);
    return node;
  };
  const store = {
    get(key) {
      try {
        return JSON.parse(localStorage.getItem(key));
      }
      catch (e) {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      }
      catch (e) {
        return;
      }
    }
  };
  class VPlayer {
    constructor(target, options = {}) {
      this.host = typeof target === 'string' ? document.querySelector(target) : target;
      if (!this.host)
        throw new Error('VPlayer: target not found');
      const o = this.opts = { ...DEFAULTS, ...options };
      o.theme = { ...DEFAULTS.theme, ...options.theme };
      o.shortcuts = { ...DEFAULTS.shortcuts, ...options.shortcuts };
      this.labels = { ...LABELS, ...o.labels };
      this.icons = { ...ICONS, ...o.icons };
      this.events = {};
      this.timers = {};
      this.abort = new AbortController();
      this.filters = { brightness: 100, contrast: 100, saturate: 100 };
      this.captionSize = 18;
      this.boostLevel = 1;
      this.ambient = o.ambient;
      this.showStats = false;
      this.ab = {};
      this.list = o.playlist.length ? o.playlist : [o];
      this.index = 0;
      this.build();
      this.bind();
      const saved = store.get(o.storageKey) || {};
      this.video.volume = clamp(saved.volume ?? o.volume, 0, 1);
      this.video.muted = o.muted || !!saved.muted;
      this.rate = saved.rate || 1;
      this.load(0, o.autoplay);
      o.plugins.forEach(plugin => plugin(this));
      queueMicrotask(() => this.emit('ready'));
    }

    build() {
      const o = this.opts;
      if (!document.getElementById('vp-style'))
        el('style', '', document.head, CSS).id = 'vp-style';
      this.host.classList.add('vp-host');
      const r = this.root = el('div', 'vp', this.host);
      r.tabIndex = 0;
      r.setAttribute('role', 'region');
      r.setAttribute('aria-label', 'Video player');
      Object.entries(o.theme).forEach(([k, v]) => r.style.setProperty(`--vp-${k}`, v));
      r.style.setProperty('--vp-ratio', o.ratio);
      r.style.setProperty('--vp-watermark-size', o.watermarkSize);
      this.glow = el('canvas', 'vp-glow', r);
      this.glow.width = 32;
      this.glow.height = 18;
      this.stage = el('div', 'vp-stage', r);
      const v = this.video = el('video', 'vp-video', this.stage);
      v.playsInline = true;
      v.preload = o.preload;
      v.loop = o.loop;
      v.style.objectFit = o.fit;
      if (o.crossOrigin !== null)
        v.crossOrigin = o.crossOrigin;
      v.setAttribute('x-webkit-airplay', 'allow');
      this.poster = el('div', 'vp-poster', this.stage);
      el('div', 'vp-shade', this.stage);
      this.titleEl = el('div', 'vp-title', this.stage);
      if (o.watermark)
        el('img', 'vp-watermark', this.stage).src = o.watermark;
      this.cues = el('div', 'vp-cues', this.stage);
      this.center = this.button('play', this.stage, () => this.toggle(), 'vp-center');
      this.toastEl = el('div', 'vp-toast', this.stage);
      this.statsEl = el('div', 'vp-stats', this.stage);
      this.skipBtn = el('button', 'vp-pill vp-skip', this.stage);
      this.overlay = el('div', 'vp-overlay', this.stage);
      this.closeBtn = this.button('close', this.stage, () => this.closeMini(), 'vp-close');
      [this.toastEl, this.statsEl, this.skipBtn, this.overlay, this.closeBtn].forEach(n => n.hidden = true);
      this.bar = el('div', 'vp-bar', this.stage);
      this.buildSeek();
      this.buildControls();
      this.menu = el('div', 'vp-menu', this.stage);
      this.menu.hidden = true;
    }

    button(id, parent, action, cls = '') {
      const b = el('button', `vp-btn ${cls}`, parent);
      b.type = 'button';
      b.dataset.id = id;
      this.setIcon(b, id, this.labels[id]);
      b.addEventListener('click', action);
      return b;
    }

    setIcon(btn, icon, label) {
      if (btn.dataset.icon === icon)
        return;
      btn.dataset.icon = icon;
      btn.innerHTML = (this.icons[icon] || '').replace('{step}', this.opts.seekStep);
      btn.title = label;
      btn.setAttribute('aria-label', label);
    }

    buildSeek() {
      const s = this.seekEl = el('div', 'vp-seek', this.bar);
      s.tabIndex = 0;
      s.setAttribute('role', 'slider');
      s.setAttribute('aria-label', this.labels.seek);
      const track = el('div', 'vp-track', s);
      this.bufferEl = el('div', 'vp-buffer', track);
      this.loopEl = el('div', 'vp-loopzone', track);
      this.progressEl = el('div', 'vp-progress', track);
      this.marksEl = el('div', '', track);
      this.tip = el('div', 'vp-tip', s);
      this.tip.hidden = true;
      this.spriteEl = el('div', 'vp-thumb', this.tip);
      this.previewVideo = el('video', 'vp-thumb', this.tip);
      this.previewVideo.muted = true;
      this.previewVideo.preload = 'metadata';
      this.tipText = el('span', '', this.tip);
    }

    buildControls() {
      const row = el('div', 'vp-row', this.bar);
      const actions = {
        play: () => this.toggle(),
        prev: () => this.prev(),
        next: () => this.next(),
        back: () => this.seekBy(-this.opts.seekStep),
        forward: () => this.seekBy(this.opts.seekStep),
        captions: () => this.toggleCaptions(),
        settings: () => this.openMenu(),
        playlist: () => this.openMenu('playlist'),
        screenshot: () => this.screenshot(),
        download: () => this.download(),
        airplay: () => this.video.webkitShowPlaybackTargetPicker(),
        pip: () => this.pip(),
        theater: () => this.theater(),
        fullscreen: () => this.fullscreen()
      };
      const playback = ['prev', 'back', 'play', 'forward', 'next'];
      let group, grouped = false;
      this.btn = {};
      this.opts.controls.forEach(id => {
        const transport = !grouped && playback.includes(id);
        grouped ||= !!group && !transport;
        if (id === 'spacer')
          el('div', 'vp-spacer', row);
        else if (id === 'time')
          this.timeEl = el('span', 'vp-time', row);
        else if (id === 'volume') {
          const wrap = el('div', 'vp-volume', row);
          this.btn.volume = this.button('volume', wrap, () => this.mute());
          this.volumeEl = this.range(wrap, 0, 1, 0.01, 1, x => this.setVolume(x), this.labels.volume);
        }
        else if (actions[id])
          this.btn[id] = this.button(id, transport ? group ||= el('div', 'vp-transport', row) : row, actions[id]);
        else {
          const custom = this.opts.buttons.find(b => b.id === id);
          if (!custom)
            return;
          const b = this.btn[id] = el('button', 'vp-btn', row);
          b.type = 'button';
          b.innerHTML = custom.icon || custom.label || id;
          b.title = custom.label || id;
          b.setAttribute('aria-label', b.title);
          b.addEventListener('click', () => custom.onClick?.(this));
        }
      });
      if (this.btn.airplay)
        this.btn.airplay.hidden = !window.WebKitPlaybackTargetAvailabilityEvent;
      if (this.btn.pip)
        this.btn.pip.hidden = !document.pictureInPictureEnabled;
    }

    range(parent, min, max, step, value, onInput, label) {
      const input = el('input', 'vp-range', parent);
      Object.assign(input, {
        type: 'range',
        min,
        max,
        step,
        value
      });
      input.setAttribute('aria-label', label);
      input.addEventListener('input', () => onInput(+input.value));
      return input;
    }

    listen(target, type, fn, extra) {
      target.addEventListener(type, fn, { signal: this.abort.signal, ...extra });
    }

    bind() {
      const v = this.video, r = this.root;
      const media = {
        play: () => {
          this.poster.hidden = true;
          this.updatePlay();
          this.wake();
          this.loop();
        },
        pause: () => {
          this.updatePlay();
          this.wake();
          this.savePosition();
        },
        ended: () => this.ended(),
        timeupdate: () => this.update(),
        durationchange: () => {
          this.drawMarks();
          this.update();
        },
        progress: () => this.update(),
        loadstart: () => this.updatePlay(),
        suspend: () => this.updatePlay(),
        loadedmetadata: () => {
          this.restore();
          this.updatePlay();
          this.lockOrientation();
        },
        waiting: () => this.updatePlay(),
        playing: () => {
          this.root.classList.remove('vp-unstarted');
          this.updatePlay();
        },
        canplay: () => this.updatePlay(),
        seeked: () => this.drawGlow(),
        volumechange: () => {
          this.updateVolume();
          this.save();
        },
        ratechange: () => {
          if (!this.holding) {
            this.rate = v.playbackRate;
            this.save();
          }
        },
        error: () => this.fail()
      };
      Object.entries(media).forEach(([type, fn]) => this.listen(v, type, e => {
        fn();
        this.emit(type, e);
      }));
      this.listen(v.textTracks, 'addtrack', () => this.syncCaptions());
      ['pointermove', 'pointerup'].forEach(type => this.listen(r, type, e => {
        if (e.pointerType === 'mouse' || e.target !== v)
          this.wake();
      }));
      this.listen(r, 'focusin', e => {
        if (e.target.matches(':focus-visible'))
          this.wake();
      });
      this.listen(r, 'keydown', e => this.key(e));
      this.listen(document, 'pointerdown', e => {
        if (!this.menu.contains(e.target) && !e.target.closest('[data-id=settings],[data-id=playlist]'))
          this.menu.hidden = true;
      });
      this.listen(document, 'fullscreenchange', () => {
        this.lockOrientation();
        if (this.btn.fullscreen)
          this.setIcon(this.btn.fullscreen, document.fullscreenElement === r ? 'exitFullscreen' : 'fullscreen', this.labels.fullscreen);
      });
      this.listen(window, 'pagehide', () => this.savePosition());
      this.listen(this.skipBtn, 'click', () => {
        v.currentTime = this.skipTarget;
        this.emit('skip');
      });
      this.bindSeek();
      this.bindStage();
      this.listen(r, 'contextmenu', e => {
        if (this.touch || this.opts.contextMenu)
          e.preventDefault();
        if (!this.touch && this.opts.contextMenu)
          this.openMenu('context');
      });
      if (this.opts.miniPlayer) {
        let seen = false;
        this.observer = new IntersectionObserver(([entry]) => {
          seen ||= entry.isIntersecting;
          this.setMini(seen && !entry.isIntersecting && !v.paused && !document.fullscreenElement);
        }, { threshold: 0.25 });
        this.observer.observe(this.host);
      }
    }

    bindSeek() {
      const s = this.seekEl;
      let dragging = false;
      const ratio = e => {
        const box = s.getBoundingClientRect();
        return clamp((e.clientX - box.left) / box.width, 0, 1);
      };
      this.listen(s, 'pointerdown', e => {
        dragging = true;
        s.setPointerCapture(e.pointerId);
        this.seek(ratio(e) * this.duration());
      });
      this.listen(s, 'pointermove', e => {
        const p = ratio(e);
        if (dragging)
          this.seek(p * this.duration());
        this.showTip(p);
      });
      ['pointerup', 'pointercancel'].forEach(type => this.listen(s, type, () => {
        dragging = false;
        this.tip.hidden = true;
      }));
      this.listen(s, 'pointerleave', () => this.tip.hidden = true);
    }

    showTip(p) {
      const t = p * this.duration(), item = this.item, sprite = item.sprite;
      if (!this.duration())
        return;
      const chapter = [...(item.chapters || [])].reverse().find(c => t >= c.time);
      const marker = (item.markers || []).find(m => Math.abs(m.time - t) < this.duration() / 100);
      this.tip.hidden = false;
      this.tipText.textContent = [marker?.label || chapter?.title, format(t)].filter(Boolean).join('  ');
      this.spriteEl.hidden = !sprite;
      this.previewVideo.hidden = !!sprite || !this.previewVideo.src;
      if (sprite) {
        const n = Math.floor(t / sprite.interval);
        Object.assign(this.spriteEl.style, {
          width: `${sprite.width}px`,
          height: `${sprite.height}px`,
          backgroundImage: `url("${sprite.url}")`,
          backgroundPosition: `-${(n % sprite.columns) * sprite.width}px -${Math.floor(n / sprite.columns) * sprite.height}px`
        });
      }
      else if (this.previewVideo.src && !this.previewVideo.seeking)
        this.previewVideo.currentTime = t;
      const width = this.seekEl.clientWidth, half = this.tip.offsetWidth / 2;
      this.tip.style.left = `${clamp(p * width, half, Math.max(half, width - half))}px`;
    }

    bindStage() {
      const v = this.video, r = this.root;
      let last = 0, hold, drag;
      const surface = e => e.target === v;
      const release = () => {
        clearTimeout(hold);
        if (!this.holding)
          return;
        v.playbackRate = this.rate;
        this.toastEl.hidden = true;
        setTimeout(() => this.holding = false);
      };
      this.listen(this.stage, 'pointerdown', e => {
        if (!surface(e) || e.button)
          return;
        this.held = false;
        this.touch = e.pointerType !== 'mouse';
        if (r.classList.contains('vp-mini')) {
          const box = r.getBoundingClientRect(), page = document.documentElement;
          drag = {
            x: e.clientX,
            y: e.clientY,
            right: page.clientWidth - box.right,
            bottom: page.clientHeight - box.bottom,
            maxRight: page.clientWidth - box.width,
            maxBottom: page.clientHeight - box.height
          };
          v.setPointerCapture(e.pointerId);
        }
        hold = setTimeout(() => {
          if (v.paused)
            return;
          this.holding = this.held = true;
          v.playbackRate = this.opts.holdSpeed;
          this.toast(`${this.opts.holdSpeed}×`);
        }, 500);
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => this.listen(this.stage, type, release));
      this.listen(this.stage, 'pointermove', e => {
        if (!drag)
          return;
        const x = e.clientX - drag.x, y = e.clientY - drag.y;
        if (!this.held && Math.hypot(x, y) < 6)
          return;
        release();
        this.held = true;
        r.style.setProperty('--vp-mini-right', `${clamp(drag.right - x, 0, drag.maxRight)}px`);
        r.style.setProperty('--vp-mini-bottom', `${clamp(drag.bottom - y, 0, drag.maxBottom)}px`);
      });
      ['pointerup', 'pointercancel'].forEach(type => this.listen(this.stage, type, () => drag = null));
      this.listen(this.stage, 'pointerup', e => {
        if (!surface(e) || e.button || this.held)
          return;
        const touch = this.touch, shown = !r.classList.contains('vp-idle'), now = Date.now(), double = now - last < 300;
        last = now;
        this.menu.hidden = true;
        clearTimeout(this.timers.tap);
        if (double) {
          const box = v.getBoundingClientRect(), x = (e.clientX - box.left) / box.width;
          if (touch && x < 0.35)
            this.seekBy(-this.opts.seekStep);
          else if (touch && x > 0.65)
            this.seekBy(this.opts.seekStep);
          else
            this.fullscreen();
        }
        else
          this.timers.tap = setTimeout(() => {
            if (!touch)
              this.toggle();
            else if (shown)
              this.idle(true);
            else
              this.wake();
          }, 250);
      });
    }

    key(e) {
      if (e.ctrlKey || e.metaKey || e.altKey)
        return;
      if (e.key === 'Escape') {
        if (this.menu.hidden && this.root.classList.contains('vp-theater'))
          this.theater();
        this.menu.hidden = true;
        return;
      }
      if (e.target.matches('input') || (e.target.matches('button') && (e.key === ' ' || e.key === 'Enter')))
        return;
      const step = this.opts.seekStep;
      const actions = {
        toggle: () => this.toggle(),
        back: () => this.seekBy(-step),
        forward: () => this.seekBy(step),
        volumeUp: () => this.setVolume(this.video.volume + 0.05),
        volumeDown: () => this.setVolume(this.video.volume - 0.05),
        mute: () => this.mute(),
        fullscreen: () => this.fullscreen(),
        theater: () => this.theater(),
        pip: () => this.pip(),
        captions: () => this.toggleCaptions(),
        next: () => this.next(),
        prev: () => this.prev(),
        faster: () => this.stepSpeed(1),
        slower: () => this.stepSpeed(-1),
        frameBack: () => {
          this.video.pause();
          this.seekBy(-1 / 30, true);
        },
        frameForward: () => {
          this.video.pause();
          this.seekBy(1 / 30, true);
        }
      };
      const binding = this.opts.shortcuts[e.key];
      if (typeof binding === 'function')
        binding(this);
      else if (actions[binding])
        actions[binding]();
      else if (/^[0-9]$/.test(e.key))
        this.seek(this.duration() * e.key / 10);
      else
        return;
      e.preventDefault();
      this.wake();
    }

    on(name, fn) {
      (this.events[name] ||= new Set()).add(fn);
      return this;
    }

    off(name, fn) {
      this.events[name]?.delete(fn);
      return this;
    }

    emit(name, data) {
      this.events[name]?.forEach(fn => fn(data, this));
    }

    load(index, play = false) {
      if (!this.list[index])
        return;
      this.savePosition();
      this.index = index;
      const item = this.item = this.list[index];
      this.cancelNext();
      this.ab = {};
      this.resumed = false;
      this.pending = this.lastTime = undefined;
      this.skipBtn.hidden = this.menu.hidden = true;
      this.titleEl.textContent = item.title || '';
      this.root.classList.add('vp-unstarted');
      this.poster.hidden = !item.poster;
      this.poster.style.backgroundImage = item.poster ? `url("${item.poster}")` : '';
      this.cues.textContent = '';
      this.video.querySelectorAll('track').forEach(t => t.remove());
      (item.tracks || []).forEach(t => {
        const track = el('track', '', this.video);
        Object.assign(track, {
          kind: t.kind || 'subtitles',
          label: t.label || '',
          srclang: t.srclang || '',
          src: t.src,
          default: !!t.default
        });
      });
      this.quality = item.sources?.[0];
      this.setSource(this.quality?.src || item.src, item.type);
      if (this.btn.prev)
        this.btn.prev.hidden = this.list.length < 2;
      if (this.btn.next)
        this.btn.next.hidden = this.list.length < 2;
      if (this.btn.playlist)
        this.btn.playlist.hidden = this.list.length < 2;
      this.syncCaptions();
      this.updateVolume();
      this.drawMarks();
      this.update();
      this.emit('source', item);
      if (play)
        this.play();
    }

    setSource(src, type) {
      const v = this.video, Hls = this.opts.Hls || window.Hls;
      this.hls?.destroy();
      this.hls = null;
      const isHls = type === 'application/x-mpegURL' || /\.m3u8($|\?)/i.test(src);
      this.previewVideo.removeAttribute('src');
      if (isHls && Hls?.isSupported()) {
        this.hls = new Hls(this.opts.hlsConfig);
        this.hls.loadSource(src);
        this.hls.attachMedia(v);
        this.hls.on(Hls.Events.ERROR, (name, data) => {
          if (data.fatal)
            this.fail();
        });
      }
      else {
        v.src = src;
        if (this.opts.preview && !isHls)
          this.previewVideo.src = src;
      }
      v.defaultPlaybackRate = v.playbackRate = this.rate;
      this.failed = false;
      this.overlay.hidden = true;
      this.updatePlay();
    }

    setQuality(source, playing = !this.video.paused) {
      this.quality = source;
      this.pending = this.lastTime;
      this.setSource(source.src, source.type);
      if (playing)
        this.play();
    }

    restore() {
      const v = this.video;
      if (this.pending !== undefined) {
        v.currentTime = this.pending;
        this.pending = undefined;
      }
      else if (!this.resumed) {
        const saved = this.opts.resume && store.get(this.positionKey());
        const linked = Number(new URLSearchParams(location.search).get('t'));
        const start = linked || saved || this.item.startTime || 0;
        if (start)
          v.currentTime = start;
      }
      this.resumed = true;
      this.drawMarks();
    }

    positionKey() {
      return `${this.opts.storageKey}:${this.host.id}:${this.item.sources?.[0]?.src || this.item.src}`;
    }

    savePosition() {
      if (!this.opts.resume || !this.item || !this.resumed)
        return;
      const t = this.video.currentTime, d = this.duration();
      if (d)
        store.set(this.positionKey(), t > 5 && t < d - 10 ? t : 0);
    }

    save() {
      store.set(this.opts.storageKey, { volume: this.video.volume, muted: this.video.muted, rate: this.rate });
    }

    duration() {
      return Number.isFinite(this.video.duration) ? this.video.duration : 0;
    }

    play() {
      if (this.failed)
        return;
      return this.video.play()?.catch(() => this.updatePlay());
    }

    pause() {
      this.video.pause();
    }

    toggle() {
      return this.video.paused ? this.play() : this.pause();
    }

    seek(t) {
      if (this.duration())
        this.video.currentTime = clamp(t, 0, this.duration());
    }

    next() {
      this.load(this.index + 1, true);
    }

    prev() {
      this.load(this.index - 1, true);
    }

    mute() {
      this.video.muted = !this.video.muted;
    }

    seekBy(n, silent) {
      this.seek(this.video.currentTime + n);
      if (!silent)
        this.toast(`${n > 0 ? '+' : ''}${n}s`);
    }

    setVolume(x) {
      this.video.volume = clamp(x, 0, 1);
      this.video.muted = x <= 0;
    }

    setSpeed(x) {
      this.video.playbackRate = x;
      this.toast(`${x}×`);
    }

    stepSpeed(dir) {
      const s = this.opts.speeds;
      const i = s.indexOf(this.video.playbackRate);
      this.setSpeed(s[clamp((i < 0 ? s.indexOf(1) : i) + dir, 0, s.length - 1)]);
    }

    captionTracks() {
      return [...this.video.textTracks].filter(t => t.kind === 'subtitles' || t.kind === 'captions');
    }

    syncCaptions() {
      const tracks = this.captionTracks();
      const own = this.item?.tracks?.find(t => t.default);
      tracks.forEach(t => {
        t.oncuechange = () => this.renderCues();
        t.mode = t === this.track || (own && t.label === own.label) ? 'hidden' : 'disabled';
      });
      this.track = tracks.find(t => t.mode === 'hidden') || null;
      if (this.btn.captions) {
        this.btn.captions.hidden = !tracks.length;
        this.btn.captions.setAttribute('aria-pressed', !!this.track);
      }
    }

    setCaptions(track) {
      this.captionTracks().forEach(t => t.mode = t === track ? 'hidden' : 'disabled');
      this.track = track;
      this.btn.captions?.setAttribute('aria-pressed', !!track);
      this.renderCues();
      this.emit('captions', track);
    }

    toggleCaptions() {
      this.setCaptions(this.track ? null : this.captionTracks()[0] || null);
    }

    renderCues() {
      this.cues.textContent = '';
      const text = [...(this.track?.activeCues || [])].map(c => c.text.replace(/<[^>]*>/g, '')).join('\n');
      if (text)
        el('span', '', this.cues, text);
    }

    update() {
      if (this.pending !== undefined)
        return;
      const v = this.video, d = this.duration(), t = v.currentTime;
      const percent = x => `${d ? clamp(x / d, 0, 1) * 100 : 0}%`;
      if (this.ab.b !== undefined && t >= this.ab.b)
        v.currentTime = this.ab.a;
      this.progressEl.style.width = percent(t);
      this.bufferEl.style.width = percent(v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0);
      this.loopEl.style.left = percent(this.ab.a || 0);
      this.loopEl.style.width = this.ab.b === undefined ? '0' : percent(this.ab.b - this.ab.a);
      if (this.timeEl)
        this.timeEl.textContent = v.duration === Infinity ? this.labels.live : `${format(t)} / ${format(d)}`;
      this.seekEl.setAttribute('aria-valuemax', Math.floor(d));
      this.seekEl.setAttribute('aria-valuenow', Math.floor(t));
      this.seekEl.setAttribute('aria-valuetext', format(t));
      if (v.readyState)
        this.lastTime = t;
      const skip = (this.item?.skips || []).find(s => t >= s.start && t < s.end);
      this.skipBtn.hidden = !skip;
      if (skip) {
        this.skipTarget = skip.end;
        this.skipBtn.textContent = skip.label || this.labels.skip;
      }
      if (Math.abs(t - (this.savedAt || 0)) > 5) {
        this.savedAt = t;
        this.savePosition();
      }
    }

    drawMarks() {
      if (this.pending !== undefined)
        return;
      this.marksEl.textContent = '';
      const d = this.duration();
      if (!d || !this.item)
        return;
      const add = (time, color) => {
        if (time <= 0 || time >= d)
          return;
        const mark = el('i', 'vp-mark', this.marksEl);
        mark.style.left = `${time / d * 100}%`;
        if (color)
          mark.style.background = color;
      };
      (this.item.chapters || []).forEach(c => add(c.time));
      (this.item.markers || []).forEach(m => add(m.time, m.color || '#ffd54a'));
    }

    updatePlay() {
      const v = this.video;
      const loading = !this.failed && (v.paused ? !v.readyState && v.networkState === v.NETWORK_LOADING : v.readyState < 3);
      const icon = loading ? 'loading' : this.failed || (v.paused && !v.ended) ? 'play' : v.ended ? 'replay' : 'pause';
      [this.btn.play, this.center].filter(Boolean).forEach(button => {
        this.setIcon(button, icon, this.labels[icon]);
        button.disabled = this.failed;
      });
      this.center.hidden = this.failed || !(v.paused || loading);
    }

    updateVolume() {
      const v = this.video, level = v.muted ? 0 : v.volume;
      if (this.btn.volume)
        this.setIcon(this.btn.volume, level ? 'volume' : 'muted', this.labels.mute);
      if (this.volumeEl)
        this.volumeEl.value = level;
    }

    wake() {
      this.root.classList.remove('vp-idle');
      clearTimeout(this.timers.idle);
      this.timers.idle = setTimeout(() => this.idle(), this.opts.hideDelay);
    }

    idle(tapped) {
      if ((this.video.paused && !tapped) || this.root.classList.contains('vp-unstarted') || !this.menu.hidden || this.bar.querySelector(':focus-visible'))
        return;
      this.root.classList.add('vp-idle');
    }

    toast(text) {
      this.toastEl.textContent = text;
      this.toastEl.hidden = false;
      clearTimeout(this.timers.toast);
      if (!this.holding)
        this.timers.toast = setTimeout(() => this.toastEl.hidden = true, 900);
    }

    loop() {
      cancelAnimationFrame(this.frame);
      let last = 0;
      const tick = now => {
        if (now - last > 120) {
          last = now;
          this.drawGlow();
          this.drawStats();
        }
        if (!this.video.paused)
          this.frame = requestAnimationFrame(tick);
      };
      this.frame = requestAnimationFrame(tick);
    }

    drawGlow() {
      this.glow.hidden = !this.ambient;
      if (this.ambient && this.video.readyState > 1)
        this.glow.getContext('2d').drawImage(this.video, 0, 0, 32, 18);
    }

    drawStats() {
      this.statsEl.hidden = !this.showStats;
      if (!this.showStats)
        return;
      const v = this.video, q = v.getVideoPlaybackQuality?.();
      const ahead = v.buffered.length ? v.buffered.end(v.buffered.length - 1) - v.currentTime : 0;
      this.statsEl.textContent = [
        `Resolution ${v.videoWidth}×${v.videoHeight}`,
        `Viewport   ${v.clientWidth}×${v.clientHeight}`,
        `Buffer     ${Math.max(0, ahead).toFixed(1)}s`,
        `Dropped    ${q ? `${q.droppedVideoFrames} / ${q.totalVideoFrames}` : '-'}`,
        `Speed      ${v.playbackRate}×`
      ].join('\n');
    }

    setBoost(x) {
      this.boostLevel = x;
      if (!this.gain) {
        this.audio = new (window.AudioContext || window.webkitAudioContext)();
        this.gain = this.audio.createGain();
        this.audio.createMediaElementSource(this.video).connect(this.gain).connect(this.audio.destination);
      }
      this.audio.resume();
      this.gain.gain.value = x;
    }

    setFilter(name, value) {
      this.filters[name] = value;
      this.video.style.filter = Object.entries(this.filters).map(([k, x]) => `${k}(${x}%)`).join(' ');
    }

    setSleep(minutes) {
      this.sleep = minutes;
      clearTimeout(this.timers.sleep);
      if (minutes)
        this.timers.sleep = setTimeout(() => {
          this.sleep = 0;
          this.pause();
        }, minutes * 60000);
    }

    menuEntries() {
      const L = this.labels, v = this.video;
      const choice = (values, current, apply, name = x => x) => values.map(x => ({ label: name(x), checked: x === current, run: () => apply(x) }));
      const toggle = (current, apply) => choice([true, false], current, apply, x => x ? L.on : L.off);
      const slider = (key, label) => ({ label, slider: [50, 150, 5, this.filters[key]], input: x => this.setFilter(key, x) });
      const entry = (label, value, options) => ({ label, value, options });
      const hls = this.hls, sources = this.item.sources || [], tracks = this.captionTracks();
      const all = {
        speed: () => entry(L.speed, `${v.playbackRate}×`, choice(this.opts.speeds, v.playbackRate, x => this.setSpeed(x), x => `${x}×`)),
        quality: () => {
          if (hls?.levels.length > 1) {
            const name = i => i < 0 ? L.auto : `${hls.levels[i].height}p`;
            const current = hls.autoLevelEnabled ? -1 : hls.currentLevel;
            return entry(L.quality, name(current), choice([-1, ...hls.levels.keys()], current, i => hls.currentLevel = i, name));
          }
          return sources.length > 1 && entry(L.quality, this.quality.label, choice(sources, this.quality, s => this.setQuality(s), s => s.label));
        },
        audio: () => hls?.audioTracks.length > 1 && entry(L.audio, hls.audioTracks[hls.audioTrack]?.name, choice([...hls.audioTracks.keys()], hls.audioTrack, i => hls.audioTrack = i, i => hls.audioTracks[i].name)),
        captions: () => tracks.length && entry(L.captions, this.track?.label || L.off, choice([null, ...tracks], this.track, t => this.setCaptions(t), t => t ? t.label || t.language : L.off)),
        captionSize: () => tracks.length && entry(L.captionSize, `${this.captionSize}px`, choice([14, 18, 24, 32], this.captionSize, x => {
          this.captionSize = x;
          this.root.style.setProperty('--vp-caption', `${x}px`);
        }, x => `${x}px`)),
        fit: () => entry(L.fit, v.style.objectFit, choice(['contain', 'cover', 'fill'], v.style.objectFit, x => v.style.objectFit = x)),
        loop: () => entry(L.loop, v.loop ? L.on : L.off, toggle(v.loop, x => v.loop = x)),
        ab: () => entry(L.ab, this.ab.b !== undefined ? L.on : L.off, [
          {
            label: L.setA,
            value: this.ab.a !== undefined ? format(this.ab.a) : '',
            run: () => this.ab = { a: v.currentTime }
          },
          {
            label: L.setB,
            run: () => {
              if (v.currentTime > this.ab.a)
                this.ab.b = v.currentTime;
            }
          },
          {
            label: L.off,
            run: () => {
              this.ab = {};
              this.update();
            }
          }
        ]),
        sleep: () => entry(L.sleep, this.sleep ? `${this.sleep}m` : L.off, choice([0, 15, 30, 60], this.sleep || 0, x => this.setSleep(x), x => x ? `${x}m` : L.off)),
        brightness: () => slider('brightness', L.brightness),
        contrast: () => slider('contrast', L.contrast),
        saturate: () => slider('saturate', L.saturate),
        boost: () => this.opts.boost && entry(L.boost, `${this.boostLevel * 100}%`, choice([1, 1.5, 2, 3], this.boostLevel, x => this.setBoost(x), x => `${x * 100}%`)),
        ambient: () => entry(L.ambient, this.ambient ? L.on : L.off, toggle(this.ambient, x => {
          this.ambient = x;
          this.drawGlow();
        })),
        stats: () => entry(L.stats, this.showStats ? L.on : L.off, toggle(this.showStats, x => {
          this.showStats = x;
          this.drawStats();
        }))
      };
      const sections = new Map();
      this.opts.settings.forEach(key => {
        const found = all[key]?.();
        if (!found)
          return;
        const section = Object.keys(SECTIONS).find(name => SECTIONS[name].includes(key));
        if (!sections.has(section))
          sections.set(section, { label: L[section], options: [] });
        sections.get(section).options.push(found);
      });
      const groups = [...sections.values()];
      return groups.length === 1 ? groups[0].options : groups;
    }

    openMenu(kind = 'settings') {
      if (!this.menu.hidden && this.menuKind === kind && kind !== 'context') {
        this.menu.hidden = true;
        return;
      }
      this.menuKind = kind;
      this.showMenu();
      this.wake();
    }

    menuView() {
      const views = {
        settings: () => this.menuEntries(),
        playlist: () => this.list.map((item, i) => ({
          label: item.title || `${i + 1}`,
          image: item.poster,
          checked: i === this.index,
          run: () => this.load(i, true)
        })),
        context: () => [
          {
            label: this.video.paused ? this.labels.play : this.labels.pause,
            run: () => this.toggle()
          },
          {
            label: this.labels.copy,
            run: () => {
              const url = new URL(location.href);
              url.searchParams.set('t', Math.floor(this.video.currentTime));
              navigator.clipboard?.writeText(url.href).then(() => this.toast(this.labels.copied));
            }
          },
          ...this.menuEntries()
        ]
      };
      return views[this.menuKind]();
    }

    showMenu(path = []) {
      let entries = this.menuView(), title;
      path.forEach(index => {
        title = entries[index].label;
        entries = entries[index].options;
      });
      this.menu.textContent = '';
      const item = (label, value, run, image) => {
        const b = el('button', 'vp-item', this.menu);
        b.type = 'button';
        if (image)
          el('img', '', b).src = image;
        el('span', '', b, label);
        if (value !== undefined)
          el('small', '', b, value);
        b.addEventListener('click', e => {
          e.stopPropagation();
          run();
        });
        return b;
      };
      if (path.length)
        item(`‹ ${title}`, undefined, () => this.showMenu(path.slice(0, -1)));
      entries.forEach((x, index) => {
        if (x.slider) {
          const row = el('label', 'vp-item', this.menu);
          el('span', '', row, x.label);
          this.range(row, ...x.slider, x.input, x.label);
        }
        else if (x.options)
          item(x.label, x.value, () => this.showMenu([...path, index])).setAttribute('aria-haspopup', 'menu');
        else {
          const b = item(x.label, x.value, () => {
            this.menu.hidden = true;
            x.run();
          }, x.image);
          if (x.checked !== undefined) {
            b.setAttribute('role', 'menuitemradio');
            b.setAttribute('aria-checked', x.checked);
          }
        }
      });
      this.menu.scrollTop = 0;
      this.menu.hidden = false;
    }

    fullscreen() {
      if (document.fullscreenElement)
        return document.exitFullscreen();
      if (this.root.classList.contains('vp-theater'))
        this.theater();
      this.setMini(false);
      if (this.root.requestFullscreen)
        return this.root.requestFullscreen();
      this.video.webkitEnterFullscreen?.();
    }

    lockOrientation() {
      const v = this.video;
      if (document.fullscreenElement === this.root && v.videoWidth)
        screen.orientation?.lock?.(v.videoWidth < v.videoHeight ? 'portrait' : 'landscape').catch(() => {});
    }
    theater() {
      const on = !this.root.classList.contains('vp-theater');
      if (on)
        this.setMini(false);
      this.host.style.minHeight = on ? `${this.host.offsetHeight}px` : '';
      this.root.classList.toggle('vp-theater', on);
      if (on) {
        this.root.popover = 'manual';
        this.root.showPopover?.();
      }
      else
        this.root.removeAttribute('popover');
      this.btn.theater?.setAttribute('aria-pressed', on);
      this.emit('theater', on);
    }

    setMini(mini) {
      if (this.root.classList.contains('vp-theater'))
        return;
      if (mini && !this.root.classList.contains('vp-mini'))
        this.host.style.minHeight = `${this.host.offsetHeight}px`;
      if (!mini)
        this.host.style.minHeight = '';
      this.root.classList.toggle('vp-mini', mini);
      this.closeBtn.hidden = !mini;
      this.stage.style.touchAction = mini ? 'none' : '';
      this.stage.style.cursor = mini ? 'move' : '';
    }

    closeMini() {
      this.pause();
      this.setMini(false);
    }

    pip() {
      if (document.pictureInPictureElement === this.video)
        return document.exitPictureInPicture();
      return this.video.requestPictureInPicture?.().catch(() => { });
    }

    screenshot() {
      const v = this.video, canvas = el('canvas');
      canvas.width = v.videoWidth;
      canvas.height = v.videoHeight;
      if (!canvas.width)
        return;
      canvas.getContext('2d').drawImage(v, 0, 0);
      try {
        this.saveFile(canvas.toDataURL('image/png'), `frame-${Math.floor(v.currentTime)}.png`);
      }
      catch (e) {
        this.toast(this.labels.blocked);
      }
    }

    download() {
      this.saveFile(this.quality?.src || this.item.src, this.item.title || 'video');
    }

    saveFile(href, name) {
      const a = el('a');
      Object.assign(a, {
        href,
        download: name,
        target: '_blank',
        rel: 'noopener'
      });
      a.click();
    }

    ended() {
      this.updatePlay();
      this.wake();
      if (this.opts.resume)
        store.set(this.positionKey(), 0);
      if (this.index >= this.list.length - 1 || this.opts.autoNext === false)
        return;
      let left = this.opts.autoNext;
      const step = () => {
        if (left <= 0)
          return this.next();
        this.overlay.textContent = '';
        el('div', '', this.overlay, `${this.labels.upNext} ${left--}s`);
        el('strong', '', this.overlay, this.list[this.index + 1].title || '');
        el('button', 'vp-pill', this.overlay, this.labels.cancel).onclick = () => this.cancelNext();
        this.overlay.hidden = false;
        this.timers.next = setTimeout(step, 1000);
      };
      step();
    }

    cancelNext() {
      clearTimeout(this.timers.next);
      this.overlay.hidden = true;
    }

    fail() {
      this.failed = true;
      this.video.pause();
      this.root.classList.remove('vp-unstarted');
      this.updatePlay();
      this.overlay.textContent = '';
      el('div', '', this.overlay, this.labels.error);
      el('button', 'vp-pill', this.overlay, this.labels.retry).onclick = () => this.setQuality(this.quality || this.item, true);
      this.overlay.hidden = false;
      this.emit('fail');
    }

    destroy() {
      this.savePosition();
      this.abort.abort();
      this.observer?.disconnect();
      this.hls?.destroy();
      this.audio?.close();
      cancelAnimationFrame(this.frame);
      Object.values(this.timers).forEach(clearTimeout);
      this.video.pause();
      this.video.removeAttribute('src');
      this.video.load();
      this.root.remove();
      this.host.classList.remove('vp-host');
      this.host.style.minHeight = '';
      this.events = {};
    }
  }
  return VPlayer;
});
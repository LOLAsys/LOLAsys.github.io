(function initLolaOverlay() {
  const style = document.createElement("style");
  style.textContent = `
    .overlay-layer { position: fixed; inset: 0; pointer-events: none; z-index: 80; }
    .vine { position: absolute; width: 136px; height: 136px; pointer-events: auto; cursor: pointer; transition: filter 0.15s steps(2); }
    .vine:hover { filter: brightness(1.3); }
    .vine--tl { top: 50px; left: 0; }
    .vine--tr { top: 50px; right: 0; transform: scaleX(-1); }
    .vine--bl { bottom: 0; left: 0; transform: scaleY(-1); }

    /* Top-Bar Perched Buddies */
    .perch-dock { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); display: flex; gap: 16px; z-index: 95; pointer-events: none; }
    .buddy { width: 30px; height: 30px; pointer-events: auto; cursor: pointer; position: relative; transition: transform 0.12s steps(2); }
    .buddy:hover { transform: translateY(-4px); }
    .buddy.is-hopping { animation: hop 0.35s steps(3); }
    @keyframes hop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-11px) rotate(6deg); } }
    .buddy__quip {
      position: absolute; top: 36px; left: 50%; transform: translateX(-50%);
      background: #0a0e0d; color: #f4a261; border: 2px solid #52b788;
      padding: 2px 8px; font-size: 0.72rem; white-space: nowrap; box-shadow: 3px 3px 0 #000; pointer-events: none;
    }

    /* Bottom-Left Tunable Analog FM Radio Deck */
    .radio-deck {
      position: fixed; bottom: 14px; left: 14px; width: 255px;
      background: #070a09; border: 3px solid #2d6a4f; box-shadow: 5px 5px 0 #000;
      padding: 8px 10px; z-index: 92; pointer-events: auto;
      font-family: 'Courier New', monospace; font-size: 0.72rem; color: #f1faee;
    }
    .radio-deck__top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .radio-deck__freq { color: #f4a261; font-weight: bold; font-size: 0.85rem; }
    .radio-deck__station { color: #52b788; font-weight: bold; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 6px; font-size: 0.72rem; }
    
    .tuner-scale { position: relative; margin: 6px 0 8px; }
    .tuner-slider {
      -webkit-appearance: none; appearance: none; width: 100%; height: 14px;
      background: repeating-linear-gradient(90deg, #17211e, #17211e 4px, #263832 4px, #263832 6px);
      border: 1px solid #2d6a4f; outline: none; cursor: pointer;
    }
    .tuner-slider::-webkit-slider-thumb {
      -webkit-appearance: none; appearance: none; width: 8px; height: 18px;
      background: #e63946; border: 1px solid #ff8fa3; cursor: pointer;
    }
    .tuner-slider::-moz-range-thumb {
      width: 8px; height: 18px; background: #e63946; border: 1px solid #ff8fa3; border-radius: 0; cursor: pointer;
    }
    .tuner-ticks { display: flex; justify-content: space-between; font-size: 0.62rem; color: #8fa39c; margin-top: 2px; }

    .radio-deck__controls { display: flex; gap: 4px; }
    .radio-deck__btn {
      flex: 1; background: #17211e; color: #f1faee; border: 1px solid #2d6a4f;
      padding: 4px 6px; font-family: inherit; font-size: 0.72rem; font-weight: bold; cursor: pointer;
    }
    .radio-deck__btn:hover { background: #2d6a4f; color: #fff; }
    .radio-deck__btn.is-live { background: #e63946; border-color: #ff8fa3; color: #fff; }

    /* Bottom-Right MiniDV Corner Widget */
    .minidv-card {
      position: fixed; bottom: 14px; right: 14px; width: 200px; height: 128px;
      background: #070a09; border: 3px solid #2d6a4f; box-shadow: 5px 5px 0 #000;
      padding: 6px; z-index: 90; pointer-events: auto; display: flex; flex-direction: column;
      justify-content: space-between; font-size: 0.68rem;
    }
    .minidv-card__screen {
      flex: 1; border: 1px dashed #263832; margin: 4px 0; display: flex;
      align-items: center; justify-content: center; text-align: center; color: #8fa39c;
    }

    @media (max-width: 540px) {
      .radio-deck { width: 185px; font-size: 0.65rem; }
      .minidv-card { width: 145px; height: 105px; }
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.className = "overlay-layer";

  // 1. Creeping Corner Vines
  const makeVineSVG = (stage) => `
    <svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges">
      <path fill="#1b4332" d="M0 0h13v2H9v2H6v3H4v4H2v4H0z"/>
      <path fill="#2d6a4f" d="M0 0h10v1H7v2H5v3H3v3H1v4H0z"/>
      <path fill="#52b788" d="M2 1h2v1H2zm4 1h2v1H6zM4 4h2v2H4zM1 7h2v2H1z"/>
      ${stage >= 1 ? '<path fill="#e63946" d="M8 2h2v2H8zM2 9h2v2H2z"/>' : ''}
      ${stage >= 2 ? '<path fill="#2d6a4f" d="M12 0h4v2h-4zM0 12h2v4H0z"/><path fill="#f4a261" d="M14 1h1v1h-1zM1 14h1v1H1z"/>' : ''}
    </svg>`;

  ["vine--tl", "vine--tr", "vine--bl"].forEach(cls => {
    const el = document.createElement("div");
    el.className = `vine ${cls}`;
    el.dataset.stage = "0";
    el.title = "Click to grow vines";
    el.innerHTML = makeVineSVG(0);
    el.onclick = () => {
      const next = (+el.dataset.stage + 1) % 3;
      el.dataset.stage = next;
      el.innerHTML = makeVineSVG(next);
    };
    root.appendChild(el);
  });

  // 2. Top-Bar Perched Buddies
  const dock = document.createElement("div");
  dock.className = "perch-dock";
  [
    { quip: "☀ Praise the build!", svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#f4a261" d="M5 0h2v2H5zM5 10h2v2H5zM0 5h2v2H0zM10 5h2v2h-2zM2 2h1v1H2zm7 0h1v1H9zM2 9h1v1H2zm7 0h1v1H9z"/><path fill="#ffd166" d="M3 3h6v6H3z"/><path fill="#0a0e0d" d="M4 5h1v1H4zm3 0h1v1H7zM4 7h4v1H4z"/></svg>' },
    { quip: "🌱 Vines growing...", svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#52b788" d="M5 0h2v2H5zM3 1h2v1H3zm4 0h2v1H7z"/><path fill="#f1faee" d="M3 3h6v6H3zM4 2h4v1H4zM4 9h4v1H4z"/><path fill="#e63946" d="M3 4h6v1H3z"/><path fill="#0a0e0d" d="M4 6h1v1H4zm3 0h1v1H7z"/></svg>' }
  ].forEach(b => {
    const item = document.createElement("div");
    item.className = "buddy";
    item.innerHTML = b.svg;
    item.onclick = () => {
      item.classList.remove("is-hopping");
      void item.offsetWidth;
      item.classList.add("is-hopping");
      const old = item.querySelector(".buddy__quip");
      if (old) old.remove();
      const q = document.createElement("div");
      q.className = "buddy__quip";
      q.textContent = b.quip;
      item.appendChild(q);
      setTimeout(() => q.remove(), 1600);
    };
    dock.appendChild(item);
  });

  // 3. Tunable FM Radio Dial (88.1 MHz – 107.9 MHz)
  const dialStations = [
    { freq: 90.3, name: "KEXP 90.3 FM (PNW INDIE)", url: "https://streamguys1.com" },
    { freq: 94.7, name: "BOOT LIQUOR (AMERICANA)", url: "https://somafm.com" },
    { freq: 98.5, name: "GROOVE SALAD (AMBIENT)", url: "https://somafm.com" },
    { freq: 102.7, name: "OUTLAW FM 102.7 (CAMAS)", url: "https://securenetsystems.net" },
    { freq: 106.5, name: "DEF CON RADIO (SYNTH)", url: "https://somafm.com" }
  ];

  let currentFreq = parseFloat(localStorage.getItem("lolasys_freq") || "102.7");
  let isPowered = false;
  let activeUrl = "";

  const audio = document.createElement("audio");
  audio.preload = "none";

  // Web Audio FM Static Generator (Plays softly when between stations)
  let staticCtx = null, staticGain = null;
  function setStaticVolume(vol) {
    if (!isPowered) vol = 0;
    if (vol > 0 && !staticCtx) {
      staticCtx = new (window.AudioContext || window.webkitAudioContext)();
      const bufferSize = staticCtx.sampleRate * 2;
      const buffer = staticCtx.createBuffer(1, bufferSize, staticCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = staticCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const filter = staticCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1400;
      staticGain = staticCtx.createGain();
      staticGain.gain.value = 0;
      noise.connect(filter);
      filter.connect(staticGain);
      staticGain.connect(staticCtx.destination);
      noise.start();
    }
    if (staticCtx && staticGain) {
      if (staticCtx.state === "suspended" && vol > 0) staticCtx.resume();
      staticGain.gain.setTargetAtTime(vol, staticCtx.currentTime, 0.04);
    }
  }

  const radio = document.createElement("aside");
  radio.className = "radio-deck";
  radio.innerHTML = `
    <div class="radio-deck__top">
      <span id="ovFreq" class="radio-deck__freq">102.7 MHz</span>
      <span id="ovSignal" style="color:#8fa39c;">● OFF</span>
    </div>
    <div id="ovStation" class="radio-deck__station">OUTLAW FM 102.7 (CAMAS)</div>
    <div class="tuner-scale">
      <input type="range" id="ovDial" class="tuner-slider" min="88.1" max="107.9" step="0.2" value="${currentFreq}">
      <div class="tuner-ticks"><span>88</span><span>94</span><span>98</span><span>102.7</span><span>108</span></div>
    </div>
    <div class="radio-deck__controls">
      <button class="radio-deck__btn" id="ovStepDown" title="Tune Down 0.2 MHz">◀</button>
      <button class="radio-deck__btn" id="ovPower">▶ POWER</button>
      <button class="radio-deck__btn" id="ovSeek" title="Seek Next Station">SEEK</button>
      <button class="radio-deck__btn" id="ovStepUp" title="Tune Up 0.2 MHz">▶</button>
    </div>
  `;

  const freqEl = radio.querySelector("#ovFreq");
  const sigEl = radio.querySelector("#ovSignal");
  const stEl = radio.querySelector("#ovStation");
  const dialEl = radio.querySelector("#ovDial");
  const pwrBtn = radio.querySelector("#ovPower");

  function tuneTo(freq) {
    currentFreq = Math.round(Math.max(88.1, Math.min(107.9, freq)) * 10) / 10;
    dialEl.value = currentFreq.toFixed(1);
    freqEl.textContent = `${currentFreq.toFixed(1)} MHz`;

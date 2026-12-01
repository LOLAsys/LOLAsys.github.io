(function initLolaOverlay() {
  const style = document.createElement("style");
  style.textContent = `
    .overlay-layer { position: fixed; inset: 0; pointer-events: none; z-index: 80; }
    .vine { position: absolute; width: 136px; height: 136px; pointer-events: auto; cursor: pointer; transition: filter 0.15s steps(2); }
    .vine:hover { filter: brightness(1.3); }
    .vine--tl { top: 50px; left: 0; }
    .vine--tr { top: 50px; right: 0; transform: scaleX(-1); }
    .vine--bl { bottom: 0; left: 0; transform: scaleY(-1); }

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
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.className = "overlay-layer";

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

  const dv = document.createElement("aside");
  dv.className = "minidv-card";
  dv.innerHTML = `
    <div style="display:flex;justify-content:space-between;"><span style="color:#ff3b30;font-weight:bold;">● STBY</span><span>LOLA_DV</span></div>
    <div class="minidv-card__screen">[MINIDV SLOT]<br>assets/lola.mp4</div>
    <div style="text-align:right;color:#8fa39c;">TRUST ANCHOR</div>`;

  root.append(dock, dv);
  document.body.appendChild(root);
})();

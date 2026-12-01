(function initLolaOverlay() {
  const style = document.createElement("style");
  style.textContent = `
    .overlay-layer { position: fixed; inset: 0; pointer-events: none; z-index: 110; }
    .vine { position: absolute; width: 148px; height: 148px; pointer-events: auto; cursor: pointer; transition: filter 0.15s steps(2); }
    .vine:hover { filter: brightness(1.3); }
    .vine--tl { top: 52px; left: 0; }
    .vine--tr { top: 52px; right: 0; transform: scaleX(-1); }
    .vine--bl { bottom: 0; left: 0; transform: scaleY(-1); }
    .vine--br { bottom: 0; right: 0; transform: scale(-1, -1); }

    /* Bottom-Left 8-Bit Pixel Meadow Diorama */
    .meadow-box {
      position: fixed;
      bottom: 14px;
      left: 14px;
      width: 240px;
      height: 128px;
      background: #0d1b1e;
      border: 3px solid #2d6a4f;
      box-shadow: 5px 5px 0 #000;
      z-index: 105;
      pointer-events: auto;
      overflow: hidden;
    }
    .meadow-label {
      position: absolute;
      top: 4px;
      left: 6px;
      font-family: 'Courier New', monospace;
      font-size: 0.65rem;
      font-weight: bold;
      color: #b7e4c7;
      z-index: 3;
      text-shadow: 1px 1px 0 #000;
      pointer-events: none;
    }

    /* Dynamic Roaming Critters (2 Dogs + 1 Cat) */
    .pet-sprite {
      position: fixed;
      bottom: 30px;
      width: 28px;
      height: 28px;
      pointer-events: auto;
      cursor: pointer;
      z-index: 120;
      transition: transform 0.15s steps(2);
    }
    .pet-sprite:hover { filter: brightness(1.25); }
    .pet-sprite.is-hopping { animation: petHop 0.35s steps(3); }
    @keyframes petHop {
      0%, 100% { margin-bottom: 0; }
      50% { margin-bottom: 14px; }
    }
    .pet-quip {
      position: absolute;
      bottom: 32px;
      left: 50%;
      transform: translateX(-50%);
      background: #0a0e0d;
      color: #f4a261;
      border: 2px solid #52b788;
      padding: 2px 7px;
      font-family: 'Courier New', monospace;
      font-size: 0.68rem;
      white-space: nowrap;
      box-shadow: 3px 3px 0 #000;
      pointer-events: none;
    }

    /* Bottom-Right MiniDV Corner Widget */
    .minidv-card {
      position: fixed; bottom: 14px; right: 14px; width: 200px; height: 128px;
      background: #070a09; border: 3px solid #2d6a4f; box-shadow: 5px 5px 0 #000;
      padding: 6px; z-index: 105; pointer-events: auto; display: flex; flex-direction: column;
      justify-content: space-between; font-size: 0.68rem;
    }
    .minidv-card__screen {
      flex: 1; border: 1px dashed #263832; margin: 4px 0; display: flex;
      align-items: center; justify-content: center; text-align: center; color: #8fa39c;
    }
    @media (max-width: 520px) {
      .meadow-box { width: 175px; height: 105px; }
      .minidv-card { width: 150px; height: 105px; }
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.className = "overlay-layer";

  // 1. Synchronized 4-Corner Creeping Vines
  let vineStage = 0;
  const vineEls = [];

  const makeVineSVG = (st) => `
    <svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges">
      <path fill="#1b4332" d="M0 0h12v2H8v2H5v3H3v4H2v4H0z"/>
      <path fill="#2d6a4f" d="M0 0h9v1H6v2H4v3H2v3H1v4H0z"/>
      <path fill="#52b788" d="M2 1h2v1H2zm4 1h2v1H6zM4 4h2v2H4zM1 7h2v2H1z"/>
      ${st >= 1 ? '<path fill="#2d6a4f" d="M11 0h5v2h-5zM0 11h2v5H0z"/><path fill="#52b788" d="M13 1h2v1h-2zM1 13h1v2H1z"/>' : ''}
      ${st >= 2 ? '<path fill="#e63946" d="M8 2h2v2H8zM2 9h2v2H2zM11 3h1v1h-1z"/>' : ''}
      ${st >= 3 ? '<path fill="#f4a261" d="M14 1h2v2h-2zM1 14h2v2H1zM5 6h2v2H5z"/><path fill="#52b788" d="M9 5h2v1H9zM6 9h1v2H6z"/>' : ''}
    </svg>`;

  function growAllVines() {
    vineStage = (vineStage + 1) % 4;
    vineEls.forEach(el => { el.innerHTML = makeVineSVG(vineStage); });
  }

  ["vine--tl", "vine--tr", "vine--bl", "vine--br"].forEach(cls => {
    const el = document.createElement("div");
    el.className = `vine ${cls}`;
    el.title = "Click to grow all vines!";
    el.innerHTML = makeVineSVG(0);
    el.onclick = growAllVines;
    vineEls.push(el);
    root.appendChild(el);
  });

  // 2. Built-In 8-Bit Pixel Meadow Diorama (Sun + Tree + Grass)
  const meadow = document.createElement("aside");
  meadow.className = "meadow-box";
  meadow.title = "Click the meadow or pets!";
  meadow.onclick = growAllVines;
  meadow.innerHTML = `
    <div class="meadow-label">PDX MEADOW // PACK</div>
    <svg viewBox="0 0 60 32" width="100%" height="100%" preserveAspectRatio="none" shape-rendering="crispEdges">
      <!-- Night-Twilight Sky -->
      <rect width="60" height="25" fill="#102027"/>
      <!-- Glowing 8-Bit Sun -->
      <rect x="46" y="4" width="6" height="6" fill="#ffd166"/>
      <rect x="48" y="2" width="2" height="1" fill="#f4a261"/>
      <rect x="48" y="11" width="2" height="1" fill="#f4a261"/>
      <rect x="44" y="6" width="1" height="2" fill="#f4a261"/>
      <rect x="53" y="6" width="1" height="2" fill="#f4a261"/>
      <!-- Pixel Oak/Pine Tree -->
      <rect x="11" y="16" width="3" height="9" fill="#6f4e37"/>
      <rect x="7" y="11" width="11" height="5" fill="#1b4332"/>
      <rect x="8" y="7" width="9" height="4" fill="#2d6a4f"/>
      <rect x="10" y="4" width="5" height="3" fill="#52b788"/>
      <!-- Meadow Grass & Wildflowers -->
      <rect y="25" width="60" height="7" fill="#1b4332"/>
      <rect y="25" width="60" height="2" fill="#40916c"/>
      <rect x="6" y="24" width="1" height="1" fill="#e63946"/>
      <rect x="24" y="24" width="1" height="1" fill="#ffd166"/>
      <rect x="38" y="24" width="1" height="1" fill="#f1faee"/>
      <rect x="52" y="24" width="1" height="1" fill="#e63946"/>
    </svg>
  `;
  root.appendChild(meadow);

  // 3. Dynamic 2 Dogs + 1 Cat Roaming the Meadow & Screen
  const pets = [
    {
      name: "LOLA",
      quip: "🐾 Woof! (Vines +1)",
      x: 42,
      dir: 1,
      speed: 0.55,
      roamingWide: false,
      svg: `<svg viewBox="0 0 12 12" shape-rendering="crispEdges">
        <path fill="#181a1f" d="M2 2h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM2 6h8v3H2z"/>
        <path fill="#e63946" d="M3 8h6v1H3z"/>
        <path fill="#f1faee" d="M4 5h1v1H4zm3 0h1v1H7zM3 10h2v2H3zm4 0h2v2H7z"/>
        <path fill="#52b788" d="M5 6h2v1H5z"/>
      </svg>`
    },
    {
      name: "PACK PUP",
      quip: "🐶 Bork! (Vines +1)",
      x: 115,
      dir: -1,
      speed: 0.45,
      roamingWide: false,
      svg: `<svg viewBox="0 0 12 12" shape-rendering="crispEdges">
        <path fill="#b07d48" d="M2 3h2v3H2zm6 0h2v3h-2z"/>
        <path fill="#f4a261" d="M3 2h6v7H3zM3 9h2v3H3zm4 0h2v3H7z"/>
        <path fill="#0a0e0d" d="M4 5h1v1H4zm3 0h1v1H7zM5 7h2v1H5z"/>
        <path fill="#e63946" d="M5 8h2v1H5z"/>
      </svg>`
    },
    {
      name: "KITTY",
      quip: "🐱 Mrrp! (Vines +1)",
      x: 175,
      dir: 1,
      speed: 0.65,
      roamingWide: false,
      svg: `<svg viewBox="0 0 12 12" shape-rendering="crispEdges">
        <path fill="#e76f51" d="M2 1h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM3 9h2v3H3zm4 0h2v3H7zM10 6h2v3h-2z"/>
        <path fill="#ffd166" d="M4 5h1v1H4zm3 0h1v1H7z"/>
        <path fill="#ff8fa3" d="M5 7h2v1H5z"/>
      </svg>`
    }
  ];

  pets.forEach(p => {
    const el = document.createElement("div");
    el.className = "pet-sprite";
    el.title = `Click ${p.name}!`;
    el.innerHTML = p.svg;

    el.onclick = (e) => {
      e.stopPropagation();
      el.classList.remove("is-hopping");
      void el.offsetWidth;
      el.classList.add("is-hopping");
      growAllVines();

      const old = el.querySelector(".pet-quip");
      if (old) old.remove();
      const q = document.createElement("div");
      q.className = "pet-quip";
      q.textContent = p.quip;
      el.appendChild(q);
      setTimeout(() => q.remove(), 1500);
    };

    root.appendChild(el);
    p.el = el;
  });

  // Animation loop: pets trot in the meadow & occasionally explore across the screen
  function animatePets() {
    const meadowLeft = 24;
    const meadowRight = window.innerWidth < 520 ? 155 : 215;
    const screenRight = Math.max(260, window.innerWidth - 245);

    pets.forEach(p => {
      // Small random chance to switch between hanging out in meadow vs exploring screen
      if (Math.random() < 0.003) p.roamingWide = !p.roamingWide;
      // Small random chance to pause or turn around
      if (Math.random() < 0.008) p.dir *= -1;

      const minX = meadowLeft;
      const maxX = p.roamingWide ? screenRight : meadowRight;

      p.x += p.dir * p.speed;
      if (p.x <= minX) { p.x = minX; p.dir = 1; }
      if (p.x >= maxX) { p.x = maxX; p.dir = -1; }

      p.el.style.left = `${p.x}px`;
      p.el.style.transform = `scaleX(${p.dir})`;
    });

    requestAnimationFrame(animatePets);
  }
  requestAnimationFrame(animatePets);

  // 4. Persistent MiniDV Corner Widget
  const dv = document.createElement("aside");
  dv.className = "minidv-card";
  dv.innerHTML = `
    <div style="display:flex;justify-content:space-between;"><span style="color:#ff3b30;font-weight:bold;">● STBY</span><span>LOLA_DV</span></div>
    <div class="minidv-card__screen">[MINIDV SLOT]<br>assets/lola.mp4</div>
    <div style="text-align:right;color:#8fa39c;">TRUST ANCHOR</div>`;

  root.appendChild(dv);
  document.body.appendChild(root);
})();

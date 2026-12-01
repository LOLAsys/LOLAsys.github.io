
/* LOLASYS overlay: corner vines, perched buddies, YouTube mini-player, MiniDV widget */
(function initLolaOverlay() {
  // CHANGE THIS to your YouTube video ID
  const YOUTUBE_VIDEO_ID = "jNQXAC9IVRw";

  // Prevent duplicate overlays
  if (document.querySelector(".overlay-layer")) return;

  // =========================================
  // CORNER VINES
  // =========================================
  const root = document.createElement("div");
  root.className = "overlay-layer";

  const makeVineSVG = (stage) => `
    <svg viewBox="0 0 16 16" width="100%" height="100%"
      shape-rendering="crispEdges" aria-hidden="true">
      <path fill="#1b4332" d="M0 0h13v2H9v2H6v3H4v4H2v4H0z"/>
      <path fill="#2d6a4f" d="M0 0h10v1H7v2H5v3H3v3H1v4H0z"/>
      <path fill="#52b788" d="M2 1h2v1H2zm4 1h2v1H6zM4 4h2v2H4zM1 7h2v2H1z"/>
      ${stage >= 1 ? '<path fill="#e63946" d="M8 2h2v2H8zM2 9h2v2H2z"/>' : ""}
      ${stage >= 2 ? '<path fill="#2d6a4f" d="M12 0h4v2h-4zM0 12h2v4H0z"/><path fill="#f4a261" d="M14 1h1v1h-1zM1 14h1v1H1z"/>' : ""}
    </svg>`;

  ["vine--tl", "vine--tr", "vine--bl"].forEach((cls) => {
    const el = document.createElement("div");
    el.className = `vine ${cls}`;
    el.dataset.stage = "0";
    el.title = "Click to grow vines";
    el.innerHTML = makeVineSVG(0);

    el.addEventListener("click", () => {
      const next = (Number(el.dataset.stage) + 1) % 3;
      el.dataset.stage = String(next);
      el.innerHTML = makeVineSVG(next);
    });

    root.appendChild(el);
  });

  document.body.appendChild(root);

  // =========================================
  // PERCHED BUDDIES
  // =========================================
  const dock = document.createElement("div");
  dock.className = "perch-dock";

  const buddies = [
    {
      quip: "☀ Praise the build!",
      svg: `<svg viewBox="0 0 12 12" shape-rendering="crispEdges">
        <path fill="#f4a261" d="M5 0h2v2H5zM5 10h2v2H5zM0 5h2v2H0zM10 5h2v2h-2zM2 2h1v1H2zm7 0h1v1H9zM2 9h1v1H2zm7 0h1v1H9z"/>
        <path fill="#ffd166" d="M3 3h6v6H3z"/>
        <path fill="#0a0e0d" d="M4 5h1v1H4zm3 0h1v1H7zM4 7h4v1H4z"/>
      </svg>`
    },
    {
      quip: "🌱 Vines growing...",
      svg: `<svg viewBox="0 0 12 12" shape-rendering="crispEdges">
        <path fill="#52b788" d="M5 0h2v2H5zM3 1h2v1H3zm4 0h2v1H7z"/>
        <path fill="#f1faee" d="M3 3h6v6H3zM4 2h4v1H4zM4 9h4v1H4z"/>
        <path fill="#e63946" d="M3 4h6v1H3z"/>
        <path fill="#0a0e0d" d="M4 6h1v1H4zm3 0h1v1H7z"/>
      </svg>`
    }
  ];

  buddies.forEach((b) => {
    const item = document.createElement("div");
    item.className = "buddy";
    item.innerHTML = b.svg;
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", "Click for a buddy message");

    const activate = () => {
      item.classList.remove("is-hopping");
      void item.offsetWidth;
      item.classList.add("is-hopping");

      item.querySelector(".buddy__quip")?.remove();

      const q = document.createElement("div");
      q.className = "buddy__quip";
      q.textContent = b.quip;
      item.appendChild(q);

      window.setTimeout(() => q.remove(), 1600);
    };

    item.addEventListener("click", activate);

    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });

    dock.appendChild(item);
  });

  document.body.appendChild(dock);

  // =========================================
  // MINI YOUTUBE PLAYER
  // =========================================
  const player = document.createElement("aside");
  player.className = "youtube-mini";
  player.setAttribute("aria-label", "LOLAsys mini YouTube player");

  const videoSrc = YOUTUBE_VIDEO_ID === "VIDEO_ID"
    ? ""
    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(YOUTUBE_VIDEO_ID)}?rel=0`;

  player.innerHTML = `
    <div class="youtube-mini__header">
      <span class="youtube-mini__label">▶ LOLASYS VIDEO FEED</span>
      <button type="button" class="yt-minimize"
        title="Minimize player" aria-label="Minimize player">_</button>
      <button type="button" class="yt-close"
        title="Close player" aria-label="Close player">×</button>
    </div>

    <div class="youtube-mini__screen">
      ${
        videoSrc
          ? `<iframe
              src="${videoSrc}"
              title="LOLAsys YouTube Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
              loading="lazy"></iframe>`
          : `<div class="youtube-mini__placeholder">
              SET VIDEO ID IN<br>js/overlay.js
            </div>`
      }
    </div>

    <div class="youtube-mini__footer">
      <span>MINIDV // MEDIA PLAYER</span>
      <span class="youtube-mini__led">● LIVE</span>
    </div>
  `;

  const minimizeBtn = player.querySelector(".yt-minimize");
  const closeBtn = player.querySelector(".yt-close");

  // Minimize / expand
  minimizeBtn.addEventListener("click", () => {
    const isMinimized = player.classList.toggle("is-minimized");

    minimizeBtn.textContent = isMinimized ? "+" : "_";
    minimizeBtn.title = isMinimized ? "Expand player" : "Minimize player";
    minimizeBtn.setAttribute("aria-label", minimizeBtn.title);

    // Pause video when minimized
    const iframe = player.querySelector("iframe");

    if (iframe) {
      const originalSrc = iframe.dataset.src || iframe.src;

      if (isMinimized) {
        iframe.dataset.src = originalSrc;
        iframe.src = "about:blank";
      } else {
        iframe.src = originalSrc;
      }
    }
  });

  // Close player
  closeBtn.addEventListener("click", () => {
    player.remove();
  });

  document.body.appendChild(player);

  // =========================================
  // MINIDV ARCHIVE WIDGET
  // =========================================
  const minidv = document.createElement("aside");
  minidv.className = "minidv-card";

  minidv.innerHTML = `
    <div class="minidv-card__top">
      <span>MINIDV ARCHIVE</span>
      <span>●</span>
    </div>

    <div class="minidv-card__screen">
      PERSONAL FOOTAGE<br>/ VIDEO VAULT
    </div>

    <div class="minidv-card__bottom">
      <span>DV // 01</span>
      <a href="videos.html">OPEN VAULT ↗</a>
    </div>
  `;

  document.body.appendChild(minidv);

})();

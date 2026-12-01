(function () {
  const s = document.createElement("style");
  s.textContent = `
    .overlay-layer{position:fixed;inset:0;pointer-events:none;z-index:110}
    .vine{position:absolute;width:156px;height:156px;pointer-events:auto;cursor:pointer;transition:filter .15s steps(2),transform .2s steps(2)}
    .vine:hover{filter:brightness(1.35)}
    .vine--tl{top:52px;left:0}.vine--tr{top:52px;right:0;transform:scaleX(-1)}
    .vine--br{bottom:0;right:0;transform:scale(-1,-1)}.vine--bl{bottom:0;left:0;transform:scaleY(-1)}
    .quest-toast{position:fixed;top:64px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#ffd166;border:2px solid #52b788;padding:4px 12px;font-family:'Courier New',monospace;font-size:.74rem;font-weight:bold;box-shadow:4px 4px 0 #000;z-index:130;pointer-events:none;white-space:nowrap}
    .float-win{position:fixed;background:#070a09;border:3px solid #2d6a4f;box-shadow:5px 5px 0 #000;z-index:115;pointer-events:auto;font-family:'Courier New',monospace;color:#f1faee;user-select:none;resize:both;overflow:hidden;min-width:190px;min-height:130px}
    .win-bar{display:flex;justify-content:space-between;align-items:center;background:#111816;border-bottom:2px solid #2d6a4f;padding:3px 7px;font-size:.68rem;font-weight:bold;cursor:grab}
    .win-bar:active{cursor:grabbing}
    .win-btn{background:#2d6a4f;color:#fff;border:1px solid #52b788;padding:1px 5px;font-family:inherit;font-size:.62rem;font-weight:bold;cursor:pointer}
    .win-btn.is-on{background:#e63946;border-color:#ff8fa3}
    .meadow-win{width:250px;height:150px;display:flex;flex-direction:column}
    .meadow-stage{position:relative;flex:1;overflow:hidden;background:#102027;cursor:pointer}
    .meadow-hud{position:absolute;bottom:2px;left:5px;right:5px;font-size:.62rem;color:#f1faee;text-shadow:1px 1px 0 #000;display:flex;justify-content:space-between;pointer-events:none;z-index:4}
    .pet-sprite{position:absolute;width:26px;height:26px;cursor:pointer;z-index:3}
    .pet-sprite.is-hopping{animation:pHop .35s steps(3)}
    @keyframes pHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
    .pet-quip{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);background:#0a0e0d;color:#f4a261;border:1px solid #52b788;padding:1px 5px;font-size:.6rem;white-space:nowrap;pointer-events:none}
    .minidv-win{width:224px;height:156px;display:flex;flex-direction:column}
    .minidv-body{flex:1;padding:5px;display:flex;flex-direction:column;justify-content:space-between;font-size:.66rem;overflow:hidden}
    .minidv-screen{flex:1;border:1px dashed #263832;display:flex;align-items:center;justify-content:center;text-align:center;color:#8fa39c;overflow:hidden;background:#000}
    .yt-bar{display:flex;gap:3px;margin-top:4px}
    .yt-in{flex:1;background:#111816;border:1px solid #2d6a4f;color:#f1faee;font-family:inherit;font-size:.62rem;padding:2px 4px;min-width:0}
  `;
  document.head.appendChild(s);

  const root = document.createElement("div");
  root.className = "overlay-layer";

  // Clockwise corner states: [0: TL, 1: TR, 2: BR, 3: BL] -> 0=dormant bud, 1=sprout, 2=creeping runner, 3=berries, 4=full flower
  let vArr = JSON.parse(localStorage.getItem("lolasys_v_arr") || "[1,0,0,0]");
  let vClicks = parseInt(localStorage.getItem("lolasys_v_clicks") || "0", 10);
  let meadowUnlocked = localStorage.getItem("lolasys_m_unlock") === "1";

  function toast(msg) {
    const old = root.querySelector(".quest-toast"); if (old) old.remove();
    const t = document.createElement("div"); t.className = "quest-toast"; t.textContent = msg;
    root.appendChild(t); setTimeout(() => t.remove(), 2200);
  }

  const vSVG = (st) => {
    if (st === 0) return `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges"><path fill="#1b4332" d="M0 0h3v3H0z"/><path fill="#52b788" d="M1 1h1v1H1z"/></svg>`;
    return `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges">
      <path fill="#1b4332" d="M0 0h8v2H5v2H3v3H2v3H0z"/>
      <path fill="#2d6a4f" d="M0 0h6v1H4v2H2v3H1v3H0z"/>
      <path fill="#52b788" d="M2 1h2v1H2zM1 4h2v2H1z"/>
      ${st>=2?'<path fill="#1b4332" d="M8 0h8v2H8zM0 8h2v8H0z"/><path fill="#2d6a4f" d="M8 0h8v1H8zM0 8h1v8H0z"/><path fill="#52b788" d="M10 1h2v1h-2zm4 0h2v1h-2zM1 10h1v2H1zm0 4h1v2H1z"/>':''}
      ${st>=3?'<path fill="#e63946" d="M6 2h2v2H6zM2 6h2v2H2zM12 2h1v1h-1zM2 12h1v1H2z"/>':''}
      ${st>=4?'<path fill="#f4a261" d="M13 1h3v3h-3zM1 13h3v3H1zM4 4h2v2H4z"/><path fill="#ffd166" d="M14 2h1v1h-1zM2 14h1v1H2z"/>':''}
    </svg>`;
  };
  const corners = ["vine--tl", "vine--tr", "vine--br", "vine--bl"];
  const vEls = corners.map((c, idx) => {
    const e = document.createElement("div");
    e.className = `vine ${c}`;
    e.title = "Tend the vine...";
    e.innerHTML = vSVG(vArr[idx]);
    e.onclick = () => {
      if (vArr[idx] < 4) vArr[idx]++;
      else vArr[idx] = 1;
      const next = (idx + 1) % 4;
      if (vArr[next] === 0) vArr[next] = 1;
      vClicks++;
      localStorage.setItem("lolasys_v_arr", JSON.stringify(vArr));
      localStorage.setItem("lolasys_v_clicks", String(vClicks));
      vEls.forEach((el, i) => { el.innerHTML = vSVG(vArr[i]); });

      if (!meadowUnlocked) {
        if (vClicks >= 6) {
          meadowUnlocked = true;
          localStorage.setItem("lolasys_m_unlock", "1");
          toast("✨ SECRET UNLOCKED: PDX MEADOW!");
          spawnMeadow();
        } else {
          toast(`🌱 Overgrowth: ${vClicks}/6 — keep tending...`);
        }
      }
    };
    root.appendChild(e);
    return e;
  });

  function makeDrag(win, bar, key, def) {
    const p = JSON.parse(localStorage.getItem(key) || "null") || def;
    win.style.left = `${Math.max(4, Math.min(window.innerWidth - 230, p.x))}px`;
    win.style.top = `${Math.max(4, Math.min(window.innerHeight - 160, p.y))}px`;
    if (p.w) win.style.width = `${p.w}px`;
    if (p.h) win.style.height = `${p.h}px`;
    const save = () => localStorage.setItem(key, JSON.stringify({ x: win.offsetLeft, y: win.offsetTop, w: win.offsetWidth, h: win.offsetHeight }));
    let drag = false, ox = 0, oy = 0;
    bar.onpointerdown = (e) => {
      if (e.target.tagName === "BUTTON") return;
      drag = true; ox = e.clientX - win.offsetLeft; oy = e.clientY - win.offsetTop;
      bar.setPointerCapture(e.pointerId);
    };
    bar.onpointermove = (e) => {
      if (!drag) return;
      win.style.left = `${Math.max(4, Math.min(window.innerWidth - win.offsetWidth - 4, e.clientX - ox))}px`;
      win.style.top = `${Math.max(4, Math.min(window.innerHeight - win.offsetHeight - 4, e.clientY - oy))}px`;
    };
    bar.onpointerup = (e) => {
      if (!drag) return;
      drag = false; bar.releasePointerCapture(e.pointerId);
      save();
    };
    win.onpointerup = save;
  }

  function spawnMeadow() {
    if (root.querySelector(".meadow-win")) return;
    const mWin = document.createElement("aside");
    mWin.className = "float-win meadow-win";
    mWin.innerHTML = `<div class="win-bar" id="mBar"><span style="color:#52b788">✥ PDX MEADOW</span><button class="win-btn" id="wBtn">▶ WALK</button></div><div class="meadow-stage" id="mStg"><svg viewBox="0 0 60 32" width="100%" height="100%" preserveAspectRatio="none" shape-rendering="crispEdges"><rect width="60" height="24" fill="#102027"/><rect x="46" y="4" width="6" height="6" fill="#ffd166"/><rect x="11" y="15" width="3" height="9" fill="#6f4e37"/><rect x="7" y="10" width="11" height="5" fill="#1b4332"/><rect x="8" y="6" width="9" height="4" fill="#2d6a4f"/><rect x="10" y="3" width="5" height="3" fill="#52b788"/><rect y="24" width="60" height="8" fill="#1b4332"/><rect y="24" width="60" height="2" fill="#40916c"/></svg><div class="meadow-hud"><span id="mMsg">Click pets or drag bar</span><span id="mMod">AUTO</span></div></div>`;

    const stg = mWin.querySelector("#mStg"), wBtn = mWin.querySelector("#wBtn"), mMsg = mWin.querySelector("#mMsg"), mMod = mWin.querySelector("#mMod");
    let walk = false, lead = 0;
    const pets = [
      { n: "LOLA", q: "🐾 Woof!", rx: 0.16, ry: 0.78, d: 1, sp: 0.0022, svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#181a1f" d="M2 2h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM2 6h8v3H2z"/><path fill="#e63946" d="M3 8h6v1H3z"/><path fill="#f1faee" d="M4 5h1v1H4zm3 0h1v1H7zM3 10h2v2H3zm4 0h2v2H7z"/></svg>' },
      { n: "SHARK", q: "🐶 Bork!", rx: 0.48, ry: 0.81, d: -1, sp: 0.0017, svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#b07d48" d="M2 3h2v3H2zm6 0h2v3h-2z"/><path fill="#f4a261" d="M3 2h6v7H3zM3 9h2v3H3zm4 0h2v3H7z"/><path fill="#0a0e0d" d="M4 5h1v1H4zm3 0h1v1H7z"/></svg>' },
      { n: "KITTY", q: "🐱 Mrrp!", rx: 0.76, ry: 0.76, d: 1, sp: 0.0025, svg: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#e76f51" d="M2 1h2v3H2zm6 0h2v3h-2zM3 3h6v6H3zM3 9h2v3H3zm4 0h2v3H7zM10 6h2v3h-2z"/><path fill="#ffd166" d="M4 5h1v1H4zm3 0h1v1H7z"/></svg>' }
    ];

    pets.forEach((p, i) => {
      const el = document.createElement("div");
      el.className = "pet-sprite"; el.innerHTML = p.svg;
      el.onclick = (e) => {
        e.stopPropagation(); lead = i;
        el.classList.remove("is-hopping"); void el.offsetWidth; el.classList.add("is-hopping");
        mMsg.textContent = walk ? `Lead: ${p.n}` : `${p.n} says hi!`;
        const old = el.querySelector(".pet-quip"); if (old) old.remove();
        const q = document.createElement("div"); q.className = "pet-quip"; q.textContent = p.q;
        el.appendChild(q); setTimeout(() => q.remove(), 1400);
      };
      stg.appendChild(el); p.el = el;
    });

    wBtn.onclick = () => {
      walk = !walk; wBtn.textContent = walk ? "■ AUTO" : "▶ WALK"; wBtn.classList.toggle("is-on", walk);
      mMod.textContent = walk ? "WASD" : "AUTO"; mMsg.textContent = walk ? `Walking ${pets[lead].n}` : "Click pets or drag bar";
    };

    window.addEventListener("keydown", (e) => {
      if (!walk || !["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","W","A","S","D"].includes(e.key)) return;
      e.preventDefault();
      const L = pets[lead], prx = L.rx, pry = L.ry;
      if (["ArrowLeft","a","A"].includes(e.key)) { L.rx -= 0.045; L.d = -1; }
      if (["ArrowRight","d","D"].includes(e.key)) { L.rx += 0.045; L.d = 1; }
      if (["ArrowUp","w","W"].includes(e.key)) L.ry -= 0.045;
      if (["ArrowDown","s","S"].includes(e.key)) L.ry += 0.045;
      L.rx = Math.max(0.03, Math.min(0.88, L.rx));
      L.ry = Math.max(0.68, Math.min(0.84, L.ry));
      const f1 = pets[(lead+1)%3], f2 = pets[(lead+2)%3];
      f2.rx = f1.rx; f2.ry = f1.ry; f1.rx = prx; f1.ry = pry;
    });

    stg.onclick = (e) => {
      if (!walk) return;
      const r = stg.getBoundingClientRect(), L = pets[lead], f1 = pets[(lead+1)%3], f2 = pets[(lead+2)%3];
      f2.rx = f1.rx; f2.ry = f1.ry; f1.rx = L.rx; f1.ry = L.ry;
      const nrx = Math.max(0.03, Math.min(0.88, (e.clientX - r.left - 13) / r.width));
      L.d = nrx >= L.rx ? 1 : -1;
      L.rx = nrx;
      L.ry = Math.max(0.68, Math.min(0.84, (e.clientY - r.top - 13) / r.height));
    };

    (function loop() {
      const w = stg.clientWidth || 244, h = stg.clientHeight || 120;
      pets.forEach(p => {
        if (!walk) {
          if (Math.random() < 0.01) p.d *= -1;
          p.rx += p.d * p.sp;
          if (p.rx <= 0.03) { p.rx = 0.03; p.d = 1; }
          if (p.rx >= 0.88) { p.rx = 0.88; p.d = -1; }
        }
        p.el.style.left = `${Math.round(p.rx * w)}px`;
        p.el.style.top = `${Math.round(p.ry * h - 14)}px`;
        p.el.style.transform = `scaleX(${p.d})`;
      });
      requestAnimationFrame(loop);
    })();

    root.appendChild(mWin);
    makeDrag(mWin, mWin.querySelector("#mBar"), "lolasys_pos_m", { x: 14, y: Math.max(80, window.innerHeight - 164) });
  }

  const dvWin = document.createElement("aside");
  dvWin.className = "float-win minidv-win";
  dvWin.innerHTML = `<div class="win-bar" id="dvBar"><span style="color:#ff3b30">● LOLA_DV</span><button class="win-btn" id="ytTab">▶ YT</button></div><div class="minidv-body" id="dvBody"></div>`;

  const dvBody = dvWin.querySelector("#dvBody"), ytTab = dvWin.querySelector("#ytTab");
  let ytMode = localStorage.getItem("lolasys_yt_mode") === "1";
  let ytId = localStorage.getItem("lolasys_yt") || "jfKfPfyJRdk";

  function parseYT(val) {
    const m = val.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m.pop() : (val.trim().length === 11 ? val.trim() : ytId);
  }

  function renderDV() {
    ytTab.textContent = ytMode ? "◀ DV" : "▶ YT";
    ytTab.classList.toggle("is-on", ytMode);
    if (!ytMode) {
      dvBody.innerHTML = `<div class="minidv-screen">[MINIDV SLOT]<br>assets/lola.mp4</div><div style="text-align:right;color:#8fa39c;margin-top:3px">TRUST ANCHOR</div>`;
    } else {
      const host = "www." + "youtube" + ".com";
      const ytUrl = "https://" + host + "/embed/" + ytId + "?autoplay=1&rel=0";
      dvBody.innerHTML = `<div class="minidv-screen"><iframe width="100%" height="100%" src="${ytUrl}" frameborder="0" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe></div><div class="yt-bar"><input class="yt-in" id="ytIn" placeholder="Paste YT URL/ID"><button class="win-btn" id="ytGo">GO</button></div>`;
      dvBody.querySelector("#ytGo").onclick = () => {
        ytId = parseYT(dvBody.querySelector("#ytIn").value);
        localStorage.setItem("lolasys_yt", ytId);
        renderDV();
      };
    }
  }

  ytTab.onclick = () => {
    ytMode = !ytMode;
    localStorage.setItem("lolasys_yt_mode", ytMode ? "1" : "0");
    renderDV();
  };
  renderDV();

  root.appendChild(dvWin);
  if (meadowUnlocked) spawnMeadow();
  document.body.appendChild(root);

  makeDrag(dvWin, dvWin.querySelector("#dvBar"), "lolasys_pos_dv", { x: Math.max(14, window.innerWidth - 238), y: Math.max(80, window.innerHeight - 170) });

  // Seamless SPA page swap so YouTube audio/video & Meadow never interrupt when changing tabs
  document.addEventListener("click", async (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) return;

    const curMain = document.querySelector("main.page-wrap");
    if (!curMain) return;
    e.preventDefault();

    try {
      const res = await fetch(href);
      if (!res.ok) { window.location.href = href; return; }
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const nextMain = doc.querySelector("main.page-wrap");
      if (!nextMain) { window.location.href = href; return; }

      curMain.replaceWith(nextMain);
      document.title = doc.title;
      history.pushState(null, "", href);

      // Update active nav highlight
      document.querySelectorAll(".nav__link").forEach(a => {
        a.classList.toggle("is-active", a.getAttribute("href") === href);
      });

      // Re-run any inline page scripts (e.g., videos.html tape deck)
      doc.querySelectorAll("script:not([src])").forEach(sc => {
        const s = document.createElement("script");
        s.textContent = sc.textContent;
        document.body.appendChild(s);
      });
      window.scrollTo(0, 0);
    } catch {
      window.location.href = href;
    }
  });
})();

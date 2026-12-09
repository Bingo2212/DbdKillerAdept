(function () {
  const XMAS = {
    title: "Merry Christmas!",

    image: "images/misc/eventMain.png",
    imageAlt: "",
    text: `
      <b>BHVR is blessing us again!</b>
      If you <i>log-in and claim the log-in reward every day</i>, you can get:
     ${BP()} - 2,150,000 Bloodpoints
     ${RF()} - 600 Rift Fragments
     ${IS()} - 1,900k Iridescent Shards
     ${Event_FT()} - 900 Frosty Trinkets (starting 9th of December)
    `,
  };

  /* ------------------------------- currencies ------------------------------- */

  function eventIcon(src, label) {
    return `<img class="inline-icon" src="${src}" alt="${label}" draggable="false">`;
  }

  function AC() {
    return eventIcon("images/currencies/auricCells.png", "Auric Cells");
  }
  function BP() {
    return eventIcon("images/currencies/bloodPoints.png", "Bloodpoints");
  }
  function IS() {
    return eventIcon(
      "images/currencies/iridescentShards.png",
      "Iridescent Shards",
    );
  }
  function RF() {
    return eventIcon("images/currencies/riftFragments.png", "Rift Fragments");
  }
  function Event_FT() {
    return eventIcon("images/currencies/frostyTrinkets.png", "Frosty Trinkets");
  }

  /* ------------------------------- snowflake ------------------------------ */

  const ARM =
    "M12 12V2.5M12 6.6l-2.7-2.5M12 6.6l2.7-2.5M12 9.7l-1.8-1.6M12 9.7l1.8-1.6";
  const SNOWFLAKE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${[
    0, 60, 120, 180, 240, 300,
  ]
    .map((angle) => `<path d="${ARM}" transform="rotate(${angle} 12 12)"/>`)
    .join("")}</svg>`;

  /* --------------------------------- snow --------------------------------- */

  // Snow is drawn on a <canvas> (one element) instead of dozens of animated
  // elements, which keeps hovering and scrolling cheap.
  //
  // createSnow(canvas, { count, size: [min, max], speed: [min, max],
  //                      width, height, fullscreen })  ->  { start(), stop() }

  function createSnow(canvas, options) {
    const FPS = 30;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const flakes = [];

    let width = 0;
    let height = 0;
    let frameId = 0;
    let last = 0;
    let time = 0;

    const rand = (min, max) => min + Math.random() * (max - min);

    // one soft white dot, drawn once and stamped for every flake
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const spriteCtx = sprite.getContext("2d");
    const glow = spriteCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, "rgba(255,255,255,1)");
    glow.addColorStop(0.35, "rgba(255,255,255,0.85)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    spriteCtx.fillStyle = glow;
    spriteCtx.fillRect(0, 0, 32, 32);

    function setSize() {
      const ratio = options.fullscreen
        ? 1
        : Math.min(window.devicePixelRatio || 1, 2);
      width = options.fullscreen ? window.innerWidth : options.width;
      height = options.fullscreen ? window.innerHeight : options.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function spawn(flake, anywhere) {
      flake.size = rand(options.size[0], options.size[1]);
      flake.x = Math.random() * width;
      flake.y = anywhere ? Math.random() * height : -flake.size * 3;
      flake.speed = rand(options.speed[0], options.speed[1]);
      flake.amp = rand(4, 16);
      flake.freq = rand(0.6, 1.6);
      flake.phase = Math.random() * Math.PI * 2;
      flake.alpha = rand(0.55, 1);
    }

    function frame(now) {
      frameId = requestAnimationFrame(frame);
      if (now - last < 1000 / FPS) return;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      time += dt;

      ctx.clearRect(0, 0, width, height);
      const fade = height * 0.15;
      for (const flake of flakes) {
        flake.y += flake.speed * dt;
        if (flake.y > height + flake.size * 3) spawn(flake, false);
        const edge = Math.min(flake.y / fade, (height - flake.y) / fade, 1);
        if (edge <= 0) continue;
        const x =
          flake.x + Math.sin(time * flake.freq + flake.phase) * flake.amp;
        const d = flake.size * 2.8;
        ctx.globalAlpha = flake.alpha * edge;
        ctx.drawImage(sprite, x - d / 2, flake.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
    }

    return {
      start() {
        if (frameId || reduceMotion.matches) return;
        setSize();
        if (!flakes.length) {
          for (let i = 0; i < options.count; i++) {
            const flake = {};
            spawn(flake, true);
            flakes.push(flake);
          }
        }
        if (options.fullscreen) window.addEventListener("resize", setSize);
        last = performance.now();
        frameId = requestAnimationFrame(frame);
      },
      stop() {
        cancelAnimationFrame(frameId);
        frameId = 0;
        window.removeEventListener("resize", setSize);
        ctx.clearRect(0, 0, width, height);
      },
    };
  }

  /* -------------------------------- button -------------------------------- */

  const wrap = document.createElement("div");
  wrap.className = "xmas-wrap";
  wrap.innerHTML = `
    <canvas class="xmas-snow back" aria-hidden="true"></canvas>
    <button type="button" class="xmas-btn" aria-label="Open Christmas page">${SNOWFLAKE}</button>
    <canvas class="xmas-snow front" aria-hidden="true"></canvas>
  `;
  document.body.appendChild(wrap);

  const buttonSnow = [
    createSnow(wrap.querySelector(".xmas-snow.back"), {
      count: 9,
      size: [1.2, 3],
      speed: [24, 50],
      width: 132,
      height: 190,
    }),
    createSnow(wrap.querySelector(".xmas-snow.front"), {
      count: 6,
      size: [1.2, 3],
      speed: [24, 50],
      width: 132,
      height: 190,
    }),
  ];
  buttonSnow.forEach((snow) => snow.start());

  /* --------------------------------- page --------------------------------- */

  const modal = document.createElement("div");
  modal.className = "xmas-modal";
  modal.innerHTML = `
    <canvas class="xmas-modal-snow" aria-hidden="true"></canvas>
    <div class="xmas-panel" role="dialog" aria-modal="true" aria-label="Christmas">
      <button class="xmas-close" type="button" aria-label="Close">&times;</button>
      <h2 class="xmas-title"></h2>
      <div class="xmas-picture"><img class="xmas-img" decoding="async" /></div>
      <div class="xmas-text"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const modalSnow = createSnow(modal.querySelector(".xmas-modal-snow"), {
    count: 38,
    size: [1.5, 4],
    speed: [50, 120],
    fullscreen: true,
  });

  modal.querySelector(".xmas-title").textContent = XMAS.title;
  modal.querySelector(".xmas-text").innerHTML = XMAS.text.trim();

  const picture = modal.querySelector(".xmas-picture");
  const image = modal.querySelector(".xmas-img");
  if (XMAS.image) {
    image.alt = XMAS.imageAlt;
    image.src = XMAS.image;
    image.addEventListener("error", () =>
      console.warn(`Christmas page: couldn't load the image "${XMAS.image}"`),
    );
  } else {
    picture.hidden = true;
  }

  /* ------------------------------ open / close ---------------------------- */

  const closeButton = modal.querySelector(".xmas-close");
  let lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    modal.classList.add("open");
    document.body.classList.add("info-open");
    modalSnow.start();
    closeButton.focus();
  }

  function close() {
    modal.classList.remove("open");
    document.body.classList.remove("info-open");
    modalSnow.stop();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  wrap.querySelector(".xmas-btn").addEventListener("click", open);
  closeButton.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) close();
  });
})();

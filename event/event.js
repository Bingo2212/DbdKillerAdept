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

  function addSnow(layer, count) {
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "xmas-flake";
      flake.style.left = (Math.random() * 100).toFixed(1) + "%";
      flake.style.setProperty(
        "--size",
        (2 + Math.random() * 4).toFixed(1) + "px",
      );
      flake.style.setProperty(
        "--dur",
        (5 + Math.random() * 6).toFixed(1) + "s",
      );
      flake.style.setProperty(
        "--delay",
        (-Math.random() * 11).toFixed(1) + "s",
      );
      flake.style.setProperty(
        "--sway",
        (Math.random() * 36 - 18).toFixed(0) + "px",
      );
      flake.style.setProperty("--op", (0.55 + Math.random() * 0.45).toFixed(2));
      layer.appendChild(flake);
    }
  }

  /* -------------------------------- button -------------------------------- */

  const wrap = document.createElement("div");
  wrap.className = "xmas-wrap";
  wrap.innerHTML = `
    <div class="xmas-snow back" aria-hidden="true"></div>
    <button type="button" class="xmas-btn" aria-label="Open Christmas page">${SNOWFLAKE}</button>
    <div class="xmas-snow front" aria-hidden="true"></div>
  `;
  document.body.appendChild(wrap);
  addSnow(wrap.querySelector(".xmas-snow.back"), 9);
  addSnow(wrap.querySelector(".xmas-snow.front"), 6);

  /* --------------------------------- page --------------------------------- */

  const modal = document.createElement("div");
  modal.className = "xmas-modal";
  modal.innerHTML = `
    <div class="xmas-modal-snow" aria-hidden="true"></div>
    <div class="xmas-panel" role="dialog" aria-modal="true" aria-label="Christmas">
      <button class="xmas-close" type="button" aria-label="Close">&times;</button>
      <h2 class="xmas-title"></h2>
      <div class="xmas-picture"><img class="xmas-img" decoding="async" /></div>
      <div class="xmas-text"></div>
    </div>
  `;
  document.body.appendChild(modal);
  addSnow(modal.querySelector(".xmas-modal-snow"), 38);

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
    closeButton.focus();
  }

  function close() {
    modal.classList.remove("open");
    document.body.classList.remove("info-open");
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

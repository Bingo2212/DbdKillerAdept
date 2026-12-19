(function () {
  const STORAGE_KEY = "perkDescMode";
  let mode = localStorage.getItem(STORAGE_KEY) === "wiki" ? "wiki" : "ingame";

  window.pickPerkDescription = function (perkName, ingameHtml) {
    if (mode !== "wiki" || typeof wikiPerks === "undefined") return ingameHtml;
    const wiki = wikiPerks[perkName];
    return wiki && wiki.trim() ? wiki : ingameHtml;
  };

  const box = document.createElement("div");
  box.className = "desc-switch";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Perk descriptions");
  box.innerHTML = `
    <span class="desc-switch-label">Perk descriptions</span>
    <div class="desc-switch-options">
      <button type="button" data-mode="ingame">Ingame</button>
      <button type="button" data-mode="wiki">Wiki</button>
    </div>
  `;
  document.body.appendChild(box);

  const buttons = box.querySelectorAll("button");

  function render() {
    buttons.forEach((button) => {
      const on = button.dataset.mode === mode;
      button.classList.toggle("active", on);
      button.setAttribute("aria-pressed", String(on));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.mode === mode) return;
      mode = button.dataset.mode;
      localStorage.setItem(STORAGE_KEY, mode);
      render();
      window.dispatchEvent(new Event("perkdescmodechange"));
    });
  });

  render();
})();

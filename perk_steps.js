(function () {
  const HOSTS = ".icon, .perk-card, .info-modal";
  const STEPS = 3;
  const STEP_MS = 1000;

  let host = null;
  let timer = 0;

  function stop() {
    clearInterval(timer);
    timer = 0;
    if (host) delete host.dataset.perkStep;
    host = null;
  }

  function start(element) {
    host = element;
    let step = 0;
    host.dataset.perkStep = step;
    timer = setInterval(() => {
      if (
        !host ||
        !host.isConnected ||
        host.matches(".info-modal:not(.open)")
      ) {
        stop();
        return;
      }
      step = (step + 1) % STEPS;
      host.dataset.perkStep = step;
    }, STEP_MS);
  }

  document.addEventListener("pointerover", (event) => {
    const next = event.target.closest ? event.target.closest(HOSTS) : null;
    if (next === host) return;
    stop();
    if (next) start(next);
  });

  document.documentElement.addEventListener("pointerleave", stop);
})();

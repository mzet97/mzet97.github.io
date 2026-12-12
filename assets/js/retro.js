(function () {
  "use strict";
  const clock = document.getElementById("clock");
  const time = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit"
  });
  function tick() {
    clock.textContent = time.format(new Date());
  }
  tick();
  setInterval(tick, 10000);
  document.getElementById("year").textContent = String(new Date().getFullYear());

  const copy = document.querySelector(".copy");
  if (navigator.clipboard?.writeText) {
    const address = document.getElementById("address");
    const feedback = document.querySelector(".feedback");
    let clearMessage;
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      clearTimeout(clearMessage);
      try {
        await navigator.clipboard.writeText(address.textContent);
        feedback.textContent = "E-mail copiado.";
      } catch {
        window.getSelection()?.selectAllChildren(address);
        feedback.textContent = "Copie o endereço selecionado.";
      }
      clearMessage = setTimeout(() => { feedback.textContent = ""; }, 3500);
    });
  }

  const sections = { F1: "sobre", F2: "experiencia", F3: "skills", F4: "projeto", F5: "formacao", F6: "contato" };
  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (event.key === "F9") {
      event.preventDefault();
      document.querySelector(".cv").click();
      return;
    }
    const target = document.getElementById(sections[event.key]);
    if (target) {
      event.preventDefault();
      target.scrollIntoView();
    }
  });
})();

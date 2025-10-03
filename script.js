document.addEventListener("DOMContentLoaded", () => {
const screens = document.querySelectorAll(".screen");
let current = 0;

function showNext() {
screens[current].classList.add("hidden");
current++;
if (current < screens.length) {
screens[current].classList.remove("hidden");

  // Animación agradecimientos
  if (screens[current].id === "agradecimientos") {
    const mensajes = document.querySelectorAll("#mensajes p");
    mensajes.forEach((msg, i) => {
      msg.style.animationDelay = `${i * 3}s`; // Más tiempo para leer
    });
  }

  // Animación galería
  if (screens[current].id === "galeria") {
    const cards = document.querySelectorAll(".card");
    cards.forEach((card, i) => {
      setTimeout(() => card.classList.add("show"), i * 800);
    });
  }

  setTimeout(showNext, 15000); // 15s por sección
}


}

setTimeout(showNext, 10000); // Intro dura 13s
});
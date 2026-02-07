function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  if (!noButton || !yesButton) return;

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  if (!Number.isFinite(currentSize)) return;

  const nextSize = currentSize * 1.5;
  yesButton.style.fontSize = `${nextSize}px`;
  yesButton.style.padding = `${nextSize * 0.5}px ${nextSize}px`;
  yesButton.style.zIndex = "9999";
  yesButton.style.position = "fixed";
  yesButton.style.left = "50%";
  yesButton.style.top = "50%";
  yesButton.style.transform = "translate(-50%, -50%)";
}

function handleYesClick(e) {
  if (e?.preventDefault) e.preventDefault();
  window.location.href = "yes.html";
}

function initNo3Page() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  if (!noButton || !yesButton) return;

  noButton.addEventListener("click", handleNoClick);
  yesButton.addEventListener("click", handleYesClick);
}

function createFirework(x, y) {
  const colors = [
    "#ff6b6b",
    "#feca57",
    "#48dbfb",
    "#ff9ff3",
    "#54a0ff",
    "#00d2d3",
  ];
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const firework = document.createElement("div");
    firework.className = "firework";
    firework.style.left = x + "px";
    firework.style.top = y + "px";
    firework.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    const angle = (Math.PI * 2 * i) / particleCount;
    const velocity = 50 + Math.random() * 100;
    const xVel = Math.cos(angle) * velocity;
    const yVel = Math.sin(angle) * velocity;

    firework.style.setProperty("--x", xVel + "px");
    firework.style.setProperty("--y", yVel + "px");

    document.body.appendChild(firework);

    setTimeout(() => firework.remove(), 1000);
  }
}

function initFireworks() {
  if (!document.body.classList.contains("page-yes")) return;

  setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    createFirework(x, y);
  }, 800);
}

document.addEventListener("DOMContentLoaded", () => {
  initNo3Page();
  initFireworks();
});


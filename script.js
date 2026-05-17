const heartLayer = document.querySelector("#heartLayer");
const startButton = document.querySelector("#startButton");
const heartButton = document.querySelector("#heartButton");

function createHeart(originX, originY) {
  const heart = document.createElement("span");
  const angle = Math.random() * Math.PI * 2;
  const distance = 120 + Math.random() * 220;
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance - 140;

  heart.className = "flying-heart";
  heart.style.left = `${originX}px`;
  heart.style.top = `${originY}px`;
  heart.style.setProperty("--x", `${x}px`);
  heart.style.setProperty("--y", `${y}px`);
  heart.style.background = Math.random() > 0.5 ? "#ff4f87" : "#ffd36a";

  heartLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function burstHearts(target, count = 26) {
  const rect = target.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let index = 0; index < count; index += 1) {
    window.setTimeout(() => createHeart(originX, originY), index * 22);
  }
}

startButton.addEventListener("click", () => {
  burstHearts(startButton, 34);
  document.querySelector("#letter").scrollIntoView({ behavior: "smooth" });
});

heartButton.addEventListener("click", () => {
  burstHearts(heartButton, 46);
});

const screens = [...document.querySelectorAll(".screen")];
const showScreen = id => {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
};
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

let candlesOut = 0;
document.querySelectorAll(".flame").forEach(flame => {
  flame.addEventListener("click", () => {
    if (flame.classList.contains("out")) return;
    flame.classList.add("out");
    candlesOut++;
    document.getElementById("wishHint").textContent =
      candlesOut === 3 ? "Your wish is on its way to the universe ✨" : `${3 - candlesOut} candle${3-candlesOut === 1 ? "" : "s"} left…`;
    if (candlesOut === 3) {
      document.getElementById("cakeNext").classList.remove("hidden");
      confettiBurst(90);
    }
  });
});

function confettiBurst(amount = 65) {
  const layer = document.getElementById("confetti");
  const colors = ["#f3a8c8", "#c7b5ff", "#f6d99b", "#ffffff", "#a7e8d4"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 1.4}s`;
    piece.style.animationDuration = `${2.4 + Math.random() * 2}s`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}
document.getElementById("celebrate").addEventListener("click", () => confettiBurst(150));
document.getElementById("restart").addEventListener("click", () => {
  candlesOut = 0;
  document.querySelectorAll(".flame").forEach(flame => flame.classList.remove("out"));
  document.getElementById("cakeNext").classList.add("hidden");
  document.getElementById("wishHint").textContent = "Three wishes. No limits. ✨";
  showScreen("welcome");
});

// PERSONALIZE: change these two values to their name and your signature.
const recipientName = "Chikuuuuuuu";
const senderName = "Someone who cares about you";
document.querySelectorAll(".recipient").forEach(el => el.textContent = recipientName);
document.querySelectorAll(".sender").forEach(el => el.textContent = senderName);

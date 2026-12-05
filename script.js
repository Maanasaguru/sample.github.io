const surpriseLines = [
  "Plot twist: you're doing amazing.",
  "A tiny frog believes in you.",
  "This is your sign to drink some water.",
  "Your next idea is going to be delightfully weird.",
  "The vibes have been reviewed and approved."
];

const fortunes = [
  "Something good is quietly making its way to you.",
  "Say yes to the silly idea.",
  "You are allowed to start before you feel ready.",
  "Today's forecast: 80% chance of snacks.",
  "A little chaos might be exactly what you need."
];

const surpriseButton = document.querySelector("#surpriseButton");
const surpriseText = document.querySelector("#surpriseText");
const fortune = document.querySelector("#fortune");
const counter = document.querySelector("#counter");
const toast = document.querySelector("#toast");
let clicks = 0;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

surpriseButton.addEventListener("click", () => {
  surpriseText.textContent = randomItem(surpriseLines);
  document.body.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(1deg)" }, { transform: "rotate(0deg)" }],
    { duration: 280 }
  );
});

document.querySelector("#fortuneButton").addEventListener("click", () => {
  fortune.textContent = randomItem(fortunes);
});

document.querySelector("#counterButton").addEventListener("click", () => {
  clicks += 1;
  counter.textContent = clicks;
  if (clicks % 10 === 0) showToast(`${clicks} clicks. You are unstoppable.`);
});

document.querySelector("#thoughtButton").addEventListener("click", () => {
  const input = document.querySelector("#thoughtInput");
  const thought = input.value.trim();
  if (!thought) {
    showToast("The wall needs a thought first 👀");
    input.focus();
    return;
  }
  const item = document.createElement("li");
  item.textContent = thought;
  document.querySelector("#thoughtList").prepend(item);
  input.value = "";
});

document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("alt-theme");
  showToast("New vibe unlocked ✨");
});

document.querySelector("#confettiButton").addEventListener("click", () => {
  const emojis = ["✨", "🎉", "💖", "🪩", "🌈", "⭐"];
  for (let i = 0; i < 18; i++) {
    const bit = document.createElement("span");
    bit.textContent = randomItem(emojis);
    bit.style.position = "fixed";
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.top = "-30px";
    bit.style.fontSize = `${18 + Math.random() * 22}px`;
    bit.style.pointerEvents = "none";
    bit.style.zIndex = "10";
    document.body.appendChild(bit);
    const drift = (Math.random() - 0.5) * 220;
    bit.animate(
      [{ transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
       { transform: `translate(${drift}px, 110vh) rotate(${Math.random() * 600}deg)`, opacity: 0 }],
      { duration: 1600 + Math.random() * 900, easing: "ease-in" }
    ).onfinish = () => bit.remove();
  }
});

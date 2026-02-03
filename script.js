const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const music = document.getElementById("music");

let noCount = 0;

function nextScreen() {
  document.getElementById("screen1").classList.add("hidden");
  document.getElementById("screen2").classList.remove("hidden");
}

// YES BUTTON
yesBtn.addEventListener("click", () => {
  document.getElementById("screen2").classList.add("hidden");
  document.getElementById("screen3").classList.remove("hidden");
  music.play();
});

// NO BUTTON (runs away + messages + shrink)
noBtn.addEventListener("mouseover", () => {
  noCount++;

  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px) scale(${1 - noCount * 0.05})`;

  const messages = [
    "Are you sure? 🥺",
    "Faridah please 😭",
    "Don’t break my heart 💔",
    "I know you want to say yes 😌",
    "Okay now you’re just playing 😂"
  ];

  message.innerHTML = messages[Math.min(noCount - 1, messages.length - 1)];
});

// FLOATING HEARTS
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 300);
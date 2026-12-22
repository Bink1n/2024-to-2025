
window.addEventListener('load', () => {
  const iframes = document.querySelectorAll('.message-box iframe');
  iframes.forEach(iframe => {
    iframe.style.display = 'block';
  });
});


const startDate = new Date("November 1, 2024 00:00:00").getTime();
const timeElapsed = document.getElementById("timeElapsed");
const monthsElapsed = document.getElementById("monthsElapsed");
setInterval(() => {
  const now = new Date().getTime();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const years = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30);
  timeElapsed.textContent = `${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds 💖`;
  monthsElapsed.textContent = `That's ${years} year(s) and ${months} month(s) together 💜`;
}, 1000);

const gallery = document.getElementById("gallery");
const items = gallery.querySelectorAll(".gallery-item");
const messageBox = document.getElementById("messageBox");
const messageText = document.getElementById("messageText");
const spotifyPlayerContainer = document.getElementById("spotifyPlayerContainer");
const angle = 360 / items.length;
const radius = 550;
items.forEach((item, i) => {
  item.style.transform = `rotateY(${i * angle}deg) translateZ(var(--radius))`;
  const img = item.querySelector("img");
  img.addEventListener("click", () => {
    gallery.style.animationPlayState = "paused";
    messageText.textContent = img.getAttribute("data-message");
    const spotifyUrl = img.getAttribute("data-spotify");
    spotifyPlayerContainer.innerHTML = `
      <iframe style="border-radius:12px" src="${spotifyUrl}" width="300" height="80" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
    `;
    messageBox.classList.add("active");
  });
});

function closeMessage() {
  messageBox.classList.remove("active");
  gallery.style.animationPlayState = "running";
  spotifyPlayerContainer.innerHTML = "";
}

const flipCards = document.querySelectorAll('.flip-card-inner');
flipCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

gallery.style.animationPlayState = "running";


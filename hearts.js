const container = document.getElementById("heartParticles");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤";

  // position de départ aléatoire
  heart.style.left = Math.random() * 100 + "vw";

  // taille aléatoire
  heart.style.fontSize = 12 + Math.random() * 18 + "px";

  // durée de chute variable
  const duration = 4000 + Math.random() * 4000;
  heart.style.animationDuration = duration + "ms";

  // mouvement horizontal léger
  const xMove = (Math.random() - 0.5) * 80 + "px";
  heart.style.setProperty("--x-move", xMove);

  container.appendChild(heart);

  // suppression après animation
  setTimeout(() => {
    heart.remove();
  }, duration + 500);
}

// crée un cœur toutes les 150-300 ms
setInterval(createHeart, 180);

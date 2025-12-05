

// Declaration functionality
const readBtn = document.getElementById('readBtn');
const declaration = document.getElementById('declaration');
const closeDecl = document.getElementById('closeDecl');

readBtn.addEventListener('click', () => {
  declaration.classList.remove('hidden');
  declaration.setAttribute('aria-hidden', 'false');
});

closeDecl.addEventListener('click', () => {
  declaration.classList.add('hidden');
  declaration.setAttribute('aria-hidden', 'true');
});

// Love button functionality
const loveBtn = document.getElementById('loveBtn');
const surprise = document.getElementById('surprise');
const closeSurprise = document.getElementById('closeSurprise');

loveBtn.addEventListener('click', () => {
  surprise.classList.remove('hidden');
  setTimeout(() => {
    surprise.classList.add('hidden');
  }, 5000); // Hide after 5 seconds

  // Create floating hearts
  createFloatingHearts();
});

function createFloatingHearts() {
  const container = document.body;
  const buttonRect = loveBtn.getBoundingClientRect();

  // Create bursting hearts from the button
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-particle burst';
    heart.textContent = '❤️';
    heart.style.left = (buttonRect.left + buttonRect.width / 2) + 'px';
    heart.style.top = (buttonRect.top + buttonRect.height / 2) + 'px';
    heart.style.setProperty('--angle', (i * 24) + 'deg'); // 360/15 = 24 degrees apart
    heart.style.setProperty('--distance', (Math.random() * 200 + 100) + 'px');

    container.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, 4000);
  }

  // Create flowing hearts across the site
  setTimeout(() => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-particle flow';
        heart.textContent = '💖';
        heart.style.left = (Math.random() * window.innerWidth) + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.setProperty('--flow-x', (Math.random() - 0.5) * 200 + 'px');
        heart.style.setProperty('--flow-y', (-Math.random() * 300 - 200) + 'px');

        container.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
          if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
          }
        }, 6000);
      }, i * 200); // Stagger the hearts
    }
  }, 1000);
}

closeSurprise.addEventListener('click', () => {
  surprise.classList.add('hidden');
});

// Close modals when clicking outside
declaration.addEventListener('click', (e) => {
  if (e.target === declaration) {
    declaration.classList.add('hidden');
    declaration.setAttribute('aria-hidden', 'true');
  }
});

surprise.addEventListener('click', (e) => {
  if (e.target === surprise) {
    surprise.classList.add('hidden');
  }
});

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    declaration.classList.add('hidden');
    declaration.setAttribute('aria-hidden', 'true');
    surprise.classList.add('hidden');
  }
});

// Smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Add some interactive effects
const headline = document.getElementById('headline');
headline.addEventListener('mouseenter', () => {
  headline.style.transform = 'scale(1.02)';
});

headline.addEventListener('mouseleave', () => {
  headline.style.transform = 'scale(1)';
});

// Prevent form submission if any forms are added later
document.addEventListener('submit', (e) => {
  e.preventDefault();
});

// Music functionality
const audio = document.getElementById("bg-music");
const toggle = document.getElementById("music-toggle");
let playing = false;

// Démarrage automatique au premier touch/clic
function startMusic() {
    audio.volume = 0.7;
    audio.play().catch(() => {
        console.log("Lecture bloquée par le navigateur. Essayer d'interagir.");
    });
    playing = true;
    toggle.textContent = "🔊"; // icône change
}

// Événements pour déclencher musique automatiquement
document.addEventListener("touchstart", startMusic, { once: true });
document.addEventListener("click", startMusic, { once: true });

// Bouton pour mettre en pause ou relancer
toggle.addEventListener("click", () => {
    if (playing) {
        audio.pause();
        toggle.textContent = "🎵";
        playing = false;
    } else {
        audio.play();
        toggle.textContent = "🔊";
        playing = true;
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
  // Hide loading screen
  const loading = document.getElementById('loading');
  setTimeout(() => {
    loading.classList.add('hidden');
  }, 1000); // Show loading for at least 1 second

  console.log('Page loaded successfully');
});

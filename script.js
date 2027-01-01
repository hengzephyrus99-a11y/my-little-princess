"use strict";

document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // 1. ELEMENTS AND SETTINGS
  // ==========================================

  const screens = Array.from(document.querySelectorAll(".screen"));

  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  const backgroundMusic = document.getElementById("backgroundMusic");
  const fireworksSound = document.getElementById("fireworksSound");
  const musicButton = document.getElementById("musicButton");

  let currentScreen = 0;
  let musicEnabled = true;
  let wishIndex = 0;
  let treasureIndex = 0;
  let treasureOpened = false;

  const wishes = [
    "May this year bring you a thousand reasons to smile. 🌷",
    "May your heart always find peace, even on difficult days. 🩷",
    "May your dreams slowly become beautiful reality. ✨",
    "May you meet kind people and experience wonderful moments. 🌸",
    "May you always believe in yourself and your own strength. 💗",
    "May happiness find you in the smallest and simplest things. 🦋",
    "May your efforts bring you success and proud moments. 🌟",
    "May you have more laughter, more adventures, and more lovely memories. 💕",
    "May you always remember that you deserve kindness and care. 🌹",
    "May this new year be gentler and brighter than the last. 💖"
  ];

  const treasures = [
    "A reminder: you are capable of more than you sometimes realise. 🌟",
    "A wish: may your days be full of little reasons to smile. 🌷",
    "A promise: never give up on the dreams that matter to you. 💗",
    "A little reminder: rest is important too. Be kind to yourself. 🩷",
    "A final treasure: you deserve a year filled with beautiful surprises. ✨"
  ];

  const screenLabels = [
    "Your magical journey",
    "A world of wonders",
    "A little letter",
    "Sweet words",
    "A little magic",
    "Dreams above the clouds",
    "Make a wish",
    "A treasure of words",
    "Letters across the stars",
    "A royal celebration",
    "Our little universe",
    "A secret from the heart",
    "One last surprise",
    "Your grand celebration"
  ];

  function getElement(id) {
    return document.getElementById(id);
  }

  // ==========================================
  // 2. BACKGROUND MUSIC
  // ==========================================

  function startMusic() {
    if (!backgroundMusic || !musicEnabled) {
      return;
    }

    if (!backgroundMusic.paused) {
      return;
    }

    backgroundMusic.volume = 0.45;

    const playPromise = backgroundMusic.play();

    if (playPromise !== undefined) {
      playPromise.catch(function () {
        console.log("Tap the page to start the music.");
      });
    }
  }

  function updateMusicButton() {
    if (!musicButton) {
      return;
    }

    if (musicEnabled) {
      musicButton.textContent = "🎵 Music on";
    } else {
      musicButton.textContent = "🔇 Music off";
    }
  }

  document.addEventListener("pointerdown", function () {
    startMusic();
  }, { once: true });

  if (musicButton) {
    musicButton.addEventListener("click", function () {

      musicEnabled = !musicEnabled;

      if (musicEnabled) {
        startMusic();
      } else if (backgroundMusic) {
        backgroundMusic.pause();
      }

      updateMusicButton();
    });
  }

  // ==========================================
  // 3. SCREEN NAVIGATION
  // ==========================================

  function showScreen(index) {

    if (index < 0 || index >= screens.length) {
      return;
    }

    currentScreen = index;

    screens.forEach(function (screen, i) {
      if (i === index) {
        screen.classList.add("active");
      } else {
        screen.classList.remove("active");
      }
    });

    const progress = ((index + 1) / screens.length) * 100;

    if (progressFill) {
      progressFill.style.width = progress + "%";
    }

    if (progressText) {
      progressText.textContent =
        screenLabels[index] || "Your magical journey";
    }
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  document.querySelectorAll("[data-next]").forEach(function (button) {

    button.addEventListener("click", function () {
      startMusic();
      showScreen(currentScreen + 1);
    });

  });

  // ==========================================
  // 4. ENVELOPE SURPRISE
  // ==========================================

  const envelope = getElement("envelope");
  const openEnvelope = getElement("openEnvelope");
  const letterHint = getElement("letterHint");
  const letterContinue = getElement("letterContinue");

  if (openEnvelope) {

    openEnvelope.addEventListener("click", function () {

      startMusic();

      if (envelope) {
        envelope.classList.add("open");
      }

      if (letterHint) {
        letterHint.textContent =
          "A little reminder: you are worthy of beautiful days, kind words, and endless happiness. 🩷";
      }

      openEnvelope.classList.add("hidden");

      if (letterContinue) {
        letterContinue.classList.remove("hidden");
      }

    });

  }

  // ==========================================
  // 5. FLOWER GARDEN
  // ==========================================

  document.querySelectorAll(".flower").forEach(function (flower) {

    flower.addEventListener("click", function () {

      startMusic();

      const message = flower.getAttribute("data-message");
      const box = getElement("flowerMessage");

      if (!box || !message) {
        return;
      }

      const icon = document.createElement("span");
      icon.textContent = "💗";

      const paragraph = document.createElement("p");
      paragraph.textContent = message;

      box.replaceChildren(icon, paragraph);

      box.classList.remove("pop");
      void box.offsetWidth;
      box.classList.add("pop");

      flower.classList.add("picked");

    });

  });

  // ==========================================
  // 6. SNOW GLOBE
  // ==========================================

  const snowGlobe = getElement("snowGlobe");
  const globeMessage = getElement("globeMessage");
  const shakeGlobe = getElement("shakeGlobe");
  const globeContinue = getElement("globeContinue");

  function shakeSnowGlobe() {

    startMusic();

    if (snowGlobe) {
      snowGlobe.classList.remove("shaking");
      void snowGlobe.offsetWidth;
      snowGlobe.classList.add("shaking");
    }

    if (globeMessage) {
      globeMessage.textContent =
        "May every little dream in your heart find a beautiful place to bloom. ✨";
    }

    if (shakeGlobe) {
      shakeGlobe.classList.add("hidden");
    }

    if (globeContinue) {
      globeContinue.classList.remove("hidden");
    }

    createFloatingBurst("✦");
  }

  if (snowGlobe) {
    snowGlobe.addEventListener("click", shakeSnowGlobe);
  }

  if (shakeGlobe) {
    shakeGlobe.addEventListener("click", shakeSnowGlobe);
  }

  // ==========================================
  // 7. WISHING WELL
  // ==========================================

  const wishButton = getElement("wishButton");
  const wishMessage = getElement("wishMessage");
  const wishContinue = getElement("wishContinue");

  if (wishButton) {

    wishButton.addEventListener("click", function () {

      startMusic();

      const wish = wishes[wishIndex % wishes.length];

      wishIndex++;

      if (wishMessage) {
        wishMessage.textContent = wish;

        wishMessage.classList.remove("pop");
        void wishMessage.offsetWidth;
        wishMessage.classList.add("pop");
      }

      if (wishIndex >= 3 && wishContinue) {
        wishContinue.classList.remove("hidden");
      }

      if (wishIndex >= wishes.length) {
        wishButton.textContent = "Read another wish 💗";
      }

    });

  }

  // ==========================================
  // 8. TREASURE CHEST
  // ==========================================

  const treasureButton = getElement("treasureButton");
  const treasureMessage = getElement("treasureMessage");
  const treasureContinue = getElement("treasureContinue");
  const treasure = getElement("treasure");
  if (treasureButton) {

    treasureButton.addEventListener("click", function () {

      startMusic();

      if (!treasureOpened) {

        treasureOpened = true;
        treasureIndex = 0;

        if (treasureMessage) {
          treasureMessage.textContent = treasures[treasureIndex];
        }

        treasureButton.textContent =
          "Discover another treasure ✨";

        if (treasureContinue) {
          treasureContinue.classList.remove("hidden");
        }

        if (treasure) {
          treasure.classList.add("opened");
        }

        return;
      }

      treasureIndex =
        (treasureIndex + 1) % treasures.length;

      if (treasureMessage) {
        treasureMessage.textContent = treasures[treasureIndex];
      }

    });

  }

  // ==========================================
  // 9. MINI LETTERS
  // ==========================================

  document.querySelectorAll(".mini-envelope").forEach(function (letter) {

    letter.addEventListener("click", function () {

      startMusic();

      const box = getElement("littleLetter");
      const message = letter.getAttribute("data-letter");

      if (!box || !message) {
        return;
      }

      box.textContent = message;

      box.classList.remove("pop");
      void box.offsetWidth;
      box.classList.add("pop");

    });

  });

  // ==========================================
  // 10. SECRET LETTER
  // ==========================================

  const secretButton = getElement("secretButton");
  const secretLetter = getElement("secretLetter");
  const secretContinue = getElement("secretContinue");
  const secretHint = getElement("secretHint");

  if (secretButton) {

    secretButton.addEventListener("click", function () {

      startMusic();

      if (secretLetter) {
        secretLetter.classList.remove("hidden");
      }

      if (secretContinue) {
        secretContinue.classList.remove("hidden");
      }

      secretButton.classList.add("hidden");

      if (secretHint) {
        secretHint.textContent =
          "A message I wanted you to discover at just the right moment. 🩷";
      }

      createFloatingBurst("♡");

    });

  }

  // ==========================================
  // 11. BIG HEART REVEAL
  // ==========================================

  const heartButton = getElement("heartButton");
  const finalHeart = getElement("finalHeart");
  const finalHeartText = getElement("finalHeartText");
  const heartContinue = getElement("heartContinue");

  if (heartButton) {

    heartButton.addEventListener("click", function () {

      startMusic();

      if (finalHeart) {
        finalHeart.classList.add("revealed");
        finalHeart.textContent = "♥️";
      }

      if (finalHeartText) {
        finalHeartText.textContent =
          "I love you forever and ever 💖";
      }

      heartButton.classList.add("hidden");

      if (heartContinue) {
        heartContinue.classList.remove("hidden");
      }

      createFloatingBurst("💗");

    });

  }

  // ==========================================
  // 12. FLOATING HEARTS AND SPARKLES
  // ==========================================

  const floatingBackground = getElement("floatingBackground");

  function createFloatingItem(symbol) {

    if (!floatingBackground) {
      return;
    }

    const item = document.createElement("span");

    item.className = "float-item";
    item.textContent = symbol;

    item.style.left = (Math.random() * 100) + "%";
    item.style.fontSize = (12 + Math.random() * 20) + "px";
    item.style.animationDuration = (7 + Math.random() * 9) + "s";

    floatingBackground.appendChild(item);

    setTimeout(function () {
      item.remove();
    }, 17000);

  }

  function createFloatingBurst(symbol) {

    for (let i = 0; i < 12; i++) {

      setTimeout(function () {
        createFloatingItem(symbol);
      }, i * 90);

    }

  }

  const floatingSymbols = [
    "♡", "✦", "🌸", "✨", "💗", "🦋"
  ];

  setInterval(function () {

    const randomIndex =
      Math.floor(Math.random() * floatingSymbols.length);
      createFloatingItem(floatingSymbols[randomIndex]);

  }, 850);

  // ==========================================
  // 13. FIREWORKS CANVAS
  // ==========================================

  const canvas = getElement("fireworks");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let particles = [];
  let animationRunning = false;
  let animationFrame = null;
  let fireworksTimer = null;

  function resizeCanvas() {

    if (!canvas || !ctx) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  }

  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();

  function createFirework(x, y) {

    const colors = [
      "#ff7eb6",
      "#ffd166",
      "#c8a2ff",
      "#ff9fba",
      "#ffffff",
      "#ff5caa",
      "#9edbff"
    ];

    const color =
      colors[Math.floor(Math.random() * colors.length)];

    const count = 65;

    for (let i = 0; i < count; i++) {

      const angle = (Math.PI * 2 * i) / count;
      const speed = 1.5 + Math.random() * 4;

      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 70 + Math.random() * 25,
        maxLife: 95,
        color: color,
        size: 1.5 + Math.random() * 2.5
      });

    }

  }

  function animateFireworks() {

    if (!canvas || !ctx) {
      return;
    }

    ctx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    particles = particles.filter(function (particle) {
      return particle.life > 0;
    });

    particles.forEach(function (particle) {

      particle.x += particle.vx;
      particle.y += particle.vy;

      particle.vy += 0.025;
      particle.vx *= 0.99;
      particle.vy *= 0.99;

      particle.life--;

      ctx.globalAlpha =
        Math.max(0, particle.life / particle.maxLife);

      ctx.fillStyle = particle.color;

      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );

      ctx.fill();

    });

    ctx.globalAlpha = 1;

    if (animationRunning || particles.length > 0) {

      animationFrame = requestAnimationFrame(animateFireworks);

    } else {

      animationFrame = null;

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      );

    }

  }

  function launchGrandFireworks() {

    startMusic();

    if (!canvas || !ctx) {
      console.log("Fireworks canvas is missing.");
      return;
    }

    if (fireworksTimer !== null) {
      clearInterval(fireworksTimer);
      fireworksTimer = null;
    }

    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    particles = [];
    animationRunning = true;

    if (fireworksSound) {

      fireworksSound.pause();
      fireworksSound.currentTime = 0;
      fireworksSound.volume = 0.8;

      fireworksSound.play().catch(function () {
        console.log("Fireworks sound could not start.");
      });

    }

    createFirework(
      window.innerWidth * 0.5,
      window.innerHeight * 0.35
    );

    animateFireworks();

    let burstCount = 0;

    fireworksTimer = setInterval(function () {

      const x =
        window.innerWidth * (0.15 + Math.random() * 0.7);

      const y =
        window.innerHeight * (0.12 + Math.random() * 0.45);

      createFirework(x, y);

      burstCount++;

      if (burstCount >= 12) {

        clearInterval(fireworksTimer);

        fireworksTimer = null;
        animationRunning = false;

      }

    }, 480);

  }

  const fireworkButton = getElement("fireworkButton");

  if (fireworkButton) {
    fireworkButton.addEventListener("click", launchGrandFireworks);
  }

  // ==========================================
  // 14. REPLAY EVERYTHING
  // ==========================================

  const replayButton = getElement("replayButton");

  if (replayButton) {

    replayButton.addEventListener("click", function () {

      if (fireworksTimer !== null) {
        clearInterval(fireworksTimer);
        fireworksTimer = null;
      }

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      animationRunning = false;
      particles = [];

      if (ctx && canvas) {
        ctx.clearRect(
          0,
          0,
          window.innerWidth,
          window.innerHeight
        );
      }

      if (fireworksSound) {
        fireworksSound.pause();
        fireworksSound.currentTime = 0;
      }

      showScreen(0);

    });

  }

  // ==========================================
  // 15. INITIALIZE WEBSITE
  // ==========================================

  updateMusicButton();

  if (screens.length > 0) {
    showScreen(0);
  } else {
    console.error("No elements with class 'screen' were found.");
  }

  console.log("My Little Princess — Grand Edition is ready 💗");

});
const sections = document.querySelectorAll(".fixed-screen");

const timelineItems = document.querySelectorAll(".timeline-item");

const timelineProgress = document.querySelector(".timeline-progress");

let currentSection = 0;

let isAnimating = false;

/* =========================
   TIMELINE
========================= */

function updateTimeline(index) {
  let progress = 0;
  let timelineIndex = 0;

  if (index === 0) {
    progress = 0;
    timelineIndex = 0;
  } else {
    timelineIndex = index - 1;

    progress = ((timelineIndex + 1) / timelineItems.length) * 100;
  }

  timelineItems.forEach((item, i) => {
    item.classList.toggle("active", i === timelineIndex);
  });

  anime({
    targets: timelineProgress,

    width: `${progress}%`,

    duration: 700,

    easing: "easeOutExpo",
  });

  const activeItem = timelineItems[timelineIndex];

  if (activeItem) {
    activeItem.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }
}

/* =========================
   SHOW SECTION
========================= */

function showSection(index) {
  if (isAnimating) return;

  if (index < 0 || index >= sections.length) return;

  isAnimating = true;

  const current = sections[currentSection];

  const next = sections[index];

  anime({
    targets: current.querySelectorAll(
      "h1, h2, p, img, blockquote, .subtitle, .highlight, .credits-box",
    ),

    opacity: [1, 0],
    translateY: [0, -50],
    scale: [1, 0.96],

    duration: 500,

    easing: "easeInExpo",
  });

  anime({
    targets: current,

    opacity: [1, 0],

    duration: 700,

    easing: "easeInOutExpo",

    complete: () => {
      current.classList.remove("active");

      next.classList.add("active");

      anime({
        targets: next,

        opacity: [0, 1],

        duration: 700,

        easing: "easeOutExpo",
      });

      anime({
        targets: next.querySelectorAll(
          "h1, h2, p, img, blockquote, .subtitle, .highlight, .credits-box",
        ),

        opacity: [0, 1],
        translateY: [70, 0],
        scale: [0.96, 1],

        delay: anime.stagger(100),

        duration: 1300,

        easing: "easeOutExpo",

        complete: () => {
          isAnimating = false;
        },
      });
    },
  });

  currentSection = index;

  updateTimeline(index);
}

/* =========================
   SCROLL DESKTOP
========================= */

let wheelLocked = false;

window.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();

    if (wheelLocked || isAnimating) return;

    wheelLocked = true;

    if (e.deltaY > 0) {
      showSection(currentSection + 1);
    } else {
      showSection(currentSection - 1);
    }

    setTimeout(() => {
      wheelLocked = false;
    }, 900);
  },
  { passive: false },
);

/* =========================
   TOUCH MOBILE
========================= */

let touchStartY = 0;

window.addEventListener("touchstart", (e) => {
  touchStartY = e.touches[0].clientY;
});

window.addEventListener("touchend", (e) => {
  const touchEndY = e.changedTouches[0].clientY;

  const diff = touchStartY - touchEndY;

  if (Math.abs(diff) < 50) return;

  if (diff > 0) {
    showSection(currentSection + 1);
  } else {
    showSection(currentSection - 1);
  }
});

/* =========================
   KEYBOARD
========================= */

window.addEventListener("keydown", (e) => {
  if (isAnimating) return;

  if (e.key === "ArrowDown") {
    showSection(currentSection + 1);
  }

  if (e.key === "ArrowUp") {
    showSection(currentSection - 1);
  }
});

/* =========================
   HERO ENTRADA
========================= */

anime({
  targets: ".hero-content > *",

  opacity: [0, 1],
  translateY: [100, 0],

  delay: anime.stagger(220),

  duration: 1600,

  easing: "easeOutExpo",
});

/* =========================
   TIMELINE ENTRADA
========================= */

anime({
  targets: ".timeline-wrapper",

  translateY: [-40, 0],
  opacity: [0, 1],

  duration: 1400,

  easing: "easeOutExpo",
});

/* =========================
   START
========================= */

sections[0].classList.add("active");

updateTimeline(0);

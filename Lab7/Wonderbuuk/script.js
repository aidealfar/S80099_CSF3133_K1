/* =========================================================
   Lab7_Project – script.js
   Slideshow (auto + manual), progress bar, accordion, form
   ========================================================= */

/* ---------- 4. Automatic Slideshow ---------- */
const slides = document.getElementsByClassName("my-slide");
const dotsWrap = document.getElementById("slide-dots");
const slideshowBox = document.getElementById("slideshow");
let currentSlide = 0;
let slideTimer = null;
const SLIDE_DELAY = 3000;

// Build one dot per slide
for (let i = 0; i < slides.length; i++) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "slide-dot";
  dot.setAttribute("aria-label", "Go to slide " + (i + 1));
  dot.addEventListener("click", function () {
    goToSlide(i);
    restartTimer();
  });
  dotsWrap.appendChild(dot);
}

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active-slide");
    dotsWrap.children[i].classList.remove("active-dot");
  }
  slides[currentSlide].classList.add("active-slide");
  dotsWrap.children[currentSlide].classList.add("active-dot");
}

function goToSlide(index) {
  showSlide(index);
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function restartTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, SLIDE_DELAY);
}

document.getElementById("slide-next").addEventListener("click", function () {
  nextSlide();
  restartTimer();
});
document.getElementById("slide-prev").addEventListener("click", function () {
  prevSlide();
  restartTimer();
});

// Pause the automatic slideshow while the user is hovering it
slideshowBox.addEventListener("mouseenter", function () {
  clearInterval(slideTimer);
});
slideshowBox.addEventListener("mouseleave", restartTimer);

showSlide(0);
restartTimer();

/* ---------- 6. Progress Bar ---------- */
let progressValue = 0;
const barInner = document.getElementById("bar-inner");
const percentText = document.getElementById("percent-text");
const goalBar = document.getElementById("goal-bar");
const stampBtn = document.getElementById("add-stamp-btn");

function updateProgress() {
  barInner.style.width = progressValue + "%";
  percentText.textContent = progressValue + "%";
  goalBar.setAttribute("aria-valuenow", progressValue);
}

stampBtn.addEventListener("click", function () {
  progressValue += 20;
  if (progressValue > 100) {
    progressValue = 20;
  }
  updateProgress();
});

// Animate from 0% to 60% once the section scrolls into view
function animateStartProgress() {
  const target = 60;
  const step = () => {
    progressValue = Math.min(target, progressValue + 2);
    updateProgress();
    if (progressValue < target) requestAnimationFrame(step);
  };
  step();
}

if ("IntersectionObserver" in window) {
  const seen = { done: false };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !seen.done) {
        seen.done = true;
        animateStartProgress();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });
  observer.observe(goalBar);
} else {
  progressValue = 60;
  updateProgress();
}

/* ---------- 7. Collapsible Section (smooth accordion) ---------- */
const accButtons = document.getElementsByClassName("accordion-btn");

for (let i = 0; i < accButtons.length; i++) {
  accButtons[i].addEventListener("click", function () {
    const panel = this.nextElementSibling;
    const isOpen = panel.style.maxHeight && panel.style.maxHeight !== "0px";

    // Close every panel first (one-open-at-a-time behaviour)
    for (let j = 0; j < accButtons.length; j++) {
      accButtons[j].classList.remove("open-btn");
      accButtons[j].setAttribute("aria-expanded", "false");
      accButtons[j].querySelector(".acc-icon").textContent = "+";
      accButtons[j].nextElementSibling.style.maxHeight = "0px";
    }

    if (!isOpen) {
      this.classList.add("open-btn");
      this.setAttribute("aria-expanded", "true");
      this.querySelector(".acc-icon").textContent = "−";
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

/* ---------- 2. Form on Image (with validation) ---------- */
const signupForm = document.getElementById("signup-form");
const statusMsg = document.getElementById("status-msg");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameVal = document.getElementById("user-name").value.trim();
  const emailVal = document.getElementById("user-email").value.trim();
  const passVal = document.getElementById("user-pass").value;

  if (nameVal.length < 2) {
    statusMsg.textContent = "Please enter a gamer tag with at least 2 characters.";
    statusMsg.classList.add("error");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    statusMsg.textContent = "Please enter a valid email address.";
    statusMsg.classList.add("error");
    return;
  }
  if (passVal.length < 6) {
    statusMsg.textContent = "Password must be at least 6 characters long.";
    statusMsg.classList.add("error");
    return;
  }

  statusMsg.classList.remove("error");
  statusMsg.textContent = "Welcome to @aidielfar's squad, " + nameVal + "!";
  signupForm.reset();
});
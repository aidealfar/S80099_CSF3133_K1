// Automatic slideshow logic
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) {
        return;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar, completion state, and reset logic
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMessage = document.getElementById("status-message");

function updateProgressUI() {
    bar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    if (progress >= 100) {
        progress = 100;
        bar.style.width = "100%";
        progressText.textContent = "100%";
        statusMessage.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        statusMessage.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgressUI();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgressUI();
});

// Independent FAQ accordion toggle logic
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;
        if (!panel) {
            return;
        }

        const isOpen = window.getComputedStyle(panel).display === "block";
        panel.style.display = isOpen ? "none" : "block";
    });
});
/* Progress bar driven by the form fields */
// The four required form fields
const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const bar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const readyMsg = document.getElementById("readyMsg");

// Each filled field is worth 25% (4 fields x 25 = 100%)
function updateProgress() {
    let filled = 0;

    // Count how many fields currently have a value
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });

    const percent = filled * 25;

    // Update the bar and the percentage text
    bar.style.width = percent + "%";
    progressText.textContent = percent + "%";

    // Show the message at 100%
    if (percent === 100) {
        readyMsg.classList.remove("hidden");
    } else {
        readyMsg.classList.add("hidden");
    }
}

// Recalculate on every input/keystroke so the bar also
// DECREASES when a field is cleared
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
});

// First draw (0%)
updateProgress();

/* Sign-up form submit handler */
document.getElementById("signupForm").addEventListener("submit", function (e) {
    // HTML "required" already validates the fields; this just confirms
    e.preventDefault();
    alert("Thank you for joining KampusFit, " + fields[0].value + "!");
});
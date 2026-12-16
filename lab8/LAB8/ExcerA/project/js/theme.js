// 1. Update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Validate form and show alert
const form = document.getElementById("bookingForm");
const successBox = document.getElementById("formSuccess");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!form.checkValidity()) {
    event.stopPropagation();
    successBox.classList.add("d-none");
  } else {
    successBox.classList.remove("d-none");
  }
  form.classList.add("was-validated");
});
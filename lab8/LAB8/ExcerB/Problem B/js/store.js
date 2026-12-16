let count = 0;
let total = 0;

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toastEl = document.getElementById("cartToast");
const toastMsg = document.getElementById("toastMsg");
const toast = new bootstrap.Toast(toastEl);

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const name = btn.getAttribute("data-name");
    const price = Number(btn.getAttribute("data-price"));

    if (count === 0) {
      cartItems.innerHTML = "";
    }

    count = count + 1;
    total = total + price;

    cartCount.textContent = count;
    cartTotal.textContent = total;
    cartItems.innerHTML += `<li class="list-group-item">${name} - RM ${price}</li>`;

    toastMsg.textContent = `${name} added to cart!`;
    toast.show();
  });
});
const buyButtons = document.querySelectorAll(".buy");

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    alert("Your order has been placed!");
  });
});


const button = document.getElementById("start-btn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "You're all set — start building!";
});

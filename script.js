//your JS code here. If required.
const modalToggle = document.getElementById("modal-toggle");
const modal = document.getElementById("modal");

if (modal && modalToggle) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.classList.contains("modal-backdrop")) {
      modalToggle.checked = false;
    }
  });
}
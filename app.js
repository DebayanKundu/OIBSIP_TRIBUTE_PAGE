// Small animation effect
document.addEventListener("DOMContentLoaded", () => {
  const heroText = document.querySelector(".hero .overlay");
  heroText.style.opacity = 0;
  setTimeout(() => {
    heroText.style.transition = "opacity 2s ease-in-out";
    heroText.style.opacity = 1;
  }, 500);
});

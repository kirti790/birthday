const slides = [...document.querySelectorAll(".gallery-card")];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const isActive = i === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
}

document.getElementById("previousSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});
document.getElementById("nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

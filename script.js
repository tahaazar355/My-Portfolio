document.addEventListener("DOMContentLoaded", () => {

  const fadeIns = document.querySelectorAll(".fade-in");
  fadeIns.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.2}s`;
  });

  const slider = document.getElementById("slider");
  if (slider) {
    const slides = slider.querySelectorAll(".slide");
    const totalSlides = slides.length;
    let currentIndex = 0;

    window.moveSlide = function (direction) {
      currentIndex = (currentIndex + direction + totalSlides) % totalSlides;
      slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    };
  }

  const navLinks = document.getElementById("navLinks");
  window.toggleMenu = function () {
    navLinks.classList.toggle("active");
  };

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");

      
      if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌞";
      } else {
        themeToggle.textContent = "🌙";
      }
    });
  }

});

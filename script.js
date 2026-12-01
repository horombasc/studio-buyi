document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Booking button confirmation
  const bookingButtons = document.querySelectorAll(".booking-btn");

  bookingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      console.log("Studio Buyi booking selected.");
    });
  });

  // WhatsApp booking links
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

  whatsappLinks.forEach((link) => {
    link.addEventListener("click", () => {
      console.log("Opening Studio Buyi WhatsApp booking.");
    });
  });

  // Mobile menu
  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
  }
});
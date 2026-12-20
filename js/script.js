// Main JavaScript - Personal Portfolio

// ==============================
// CONTACT FORM - WHATSAPP
// ==============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please complete all fields.");
      return;
    }

    const phoneNumber = "62895401090920";

    const whatsappMessage =
      `Hello, my name is ${name}.%0A` +
      `My email: ${email}%0A%0A` +
      `Message: ${message}`;

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        whatsappMessage.replace(/%0A/g, "\n")
      )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    contactForm.reset();
  });
}

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  });

  // Close menu after clicking a navigation link
  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute(
        "aria-label",
        "Buka menu navigasi"
      );
    });
  });
}

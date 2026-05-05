// SIDEBAR TOGGLE
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const closeBtn = document.querySelector(".sidebar-close");

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
  closeBtn.classList.toggle("active");
}

// MENU BUTTON
document.getElementById("menuToggle").addEventListener("click", toggleSidebar);

// CLOSE WHEN LINK CLICKED
document.querySelectorAll(".sidebar-menu a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("sidebarOverlay").classList.remove("active");
    document.querySelector(".sidebar-close").classList.remove("active");
  });
});

// SCROLL REVEAL
function revealSections() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(section => {
    const windowHeight = window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// ADVANCED 3-SECOND LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 2000);
});

// SCROLL REVEAL FOR ABOUT PAGE
function revealSections() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(section => {
    const windowHeight = window.innerHeight;
    const top = section.getBoundingClientRect().top;

    if (top < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

/* =========================
   FOOTER SCROLL REVEAL
========================= */

const footer = document.querySelector(".reveal-footer");

function revealFooterOnScroll() {
  if (!footer) return;

  const windowHeight = window.innerHeight;
  const footerTop = footer.getBoundingClientRect().top;

  if (footerTop < windowHeight - 100) {
    footer.classList.add("active");
  }
}

/* Run on Scroll */
window.addEventListener("scroll", revealFooterOnScroll);

/* Run on Page Load */
window.addEventListener("load", revealFooterOnScroll);

// ===============================
// STACKLY SERVICES SCROLL REVEAL
// Add to Script.js
// ===============================

const reveals = document.querySelectorAll(".reveal");

function scrollReveal() {
  const windowHeight = window.innerHeight;

  reveals.forEach((element) => {
    const top = element.getBoundingClientRect().top;
    const visiblePoint = 120;

    if (top < windowHeight - visiblePoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", scrollReveal);
window.addEventListener("load", scrollReveal);
// script.js
// Handles the responsive navigation menu and dynamic year in the footer

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  // Toggle navigation for mobile
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close the mobile menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
      }
    });
  });

  // Insert current year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    const now = new Date();
    yearSpan.textContent = now.getFullYear();
  }
});
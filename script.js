// Initialize AOS animation
AOS.init({
  duration: 1000,
  once: true,
  offset: 100
});

// Typing Animation
const words = ["Frontend Developer", "Web Designer", "IT Professional", "React Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing");

function type() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typingEl.textContent = currentWord.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, 300);
    } else setTimeout(type, 60);
  } else {
    typingEl.textContent = currentWord.substring(0, charIndex++);
    if (charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(type, 1500);
    } else setTimeout(type, 120);
  }
}
type();

// Navbar scroll effect
const nav = document.querySelector(".custom-nav");
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");

  if (window.scrollY > 300) topBtn.classList.add("show");
  else topBtn.classList.remove("show");
});

// Top button click
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute("id");
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});

// Close mobile menu on link click
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) {
      new bootstrap.Collapse(menu).hide();
    }
  });
});

// Contact form submit
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("✅ Thank you! Your message has been sent successfully.");
  e.target.reset();
});
/**
 * Al Ajzl Group — Scroll Reveal Animations
 */
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll(
    '.fade-up, .fade-left, .fade-right, .fade-in, .scale-up, .stagger-children'
  );

  if (animatedElements.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.15, // Trigger when 15% of element is in viewport
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element fully reaches viewport bottom
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Reveal animation occurs only once
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
});

/**
 * Al Ajzl Group — Counter Animation Logic
 */
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // 2 seconds animation time
    const stepTime = Math.max(Math.floor(duration / target), 15);
    let current = 0;

    const timer = setInterval(() => {
      // Calculate increment
      const increment = Math.ceil(target / (duration / stepTime));
      current += increment;

      if (current >= target) {
        counter.textContent = target + '+';
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, stepTime);
  };

  // IntersectionObserver to launch counter animation when visible
  const observerOptions = {
    root: null,
    threshold: 0.1, // Trigger when 10% of element is visible
    restore: false
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // Run animation only once
      }
    });
  }, observerOptions);

  counters.forEach(counter => observer.observe(counter));
});

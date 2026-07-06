/**
 * Al Ajzl Group — Main Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
  // Dismiss Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 500); // Small delay to appreciate the smooth loading bar animation
    });
    
    // Fallback: dismiss preloader if load event already fired or takes too long
    if (document.readyState === 'complete') {
      preloader.classList.add('hidden');
    } else {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 3000);
    }
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

/**
 * Al Ajzl Group — Scroll Mechanics & UI Interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar & Back to Top button visibility
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  const handleScrollEffects = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Progress update
    if (scrollProgress && docHeight > 0) {
      const scrollPercent = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Back to top button update
    if (backToTop) {
      if (scrollTop > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', handleScrollEffects);
  handleScrollEffects(); // run initially

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 2. FAQ Accordion Toggle
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other FAQ items first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const icon = item.querySelector('.faq-question i');
        if (icon) {
          icon.className = 'fas fa-plus';
        }
      });

      // Toggle current item
      if (!isActive) {
        faqItem.classList.add('active');
        const icon = question.querySelector('i');
        if (icon) {
          icon.className = 'fas fa-times'; // Change to close/times icon when open
        }
      }
    });
  });
});

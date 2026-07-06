/**
 * Al Ajzl Group — Sticky & Responsive Navbar Logic
 */
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navbarToggle = document.getElementById('navbar-toggle');
  const navbarNav = document.getElementById('navbar-nav');
  const navOverlay = document.getElementById('nav-overlay');
  
  if (!navbar) return;

  // 1. Scroll Effect
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.remove('transparent');
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.add('transparent');
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once initially in case page is loaded scrolled down

  // 2. Mobile Menu Toggle
  if (navbarToggle && navbarNav && navOverlay) {
    const toggleMenu = () => {
      navbarToggle.classList.toggle('active');
      navbarNav.classList.toggle('open');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navbarNav.classList.contains('open') ? 'hidden' : '';
    };

    navbarToggle.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', toggleMenu);

    // Close menu when clicking links (especially anchor links on same page)
    navbarNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        // Only close if it's not a dropdown toggle toggle click
        if (link.classList.contains('nav-dropdown-toggle') && window.innerWidth <= 1024) {
          e.preventDefault();
          const dropdown = link.parentElement;
          dropdown.classList.toggle('active');
        } else {
          navbarToggle.classList.remove('active');
          navbarNav.classList.remove('open');
          navOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
  }
});

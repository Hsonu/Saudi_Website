/**
 * Al Ajzl Group — Testimonial Slider / Carousel Logic
 */
document.addEventListener('DOMContentLoaded', () => {
  const quoteElem = document.getElementById('testimonial-quote');
  const avatarElem = document.getElementById('testimonial-avatar');
  const nameElem = document.getElementById('testimonial-name');
  const roleElem = document.getElementById('testimonial-role');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  
  if (!quoteElem || !nameElem || !roleElem) return;

  const testimonials = [
    {
      quote: "Al Ajzl Group designed and executed our campus network structure and CCTV safety framework. Their technical expertise and adherence to HCIS standards ensured full regulatory approval without delay.",
      name: "Hamad Rashid",
      role: "Infrastructure Director, Riyad Financial",
      avatar: "HR"
    },
    {
      quote: "The cybersecurity threat integration delivered by Al Ajzl Group significantly fortified our enterprise systems. Their 24/7 support response center has been exceptionally reliable.",
      name: "Eng. Khalid Al-Dosari",
      role: "Project Manager, SABIC",
      avatar: "KD"
    },
    {
      quote: "Superb execution on our smart office automation systems. From fingerprint access entry to smart temperature networks, the system operates seamlessly.",
      name: "Dr. Mazen Al-Harbi",
      role: "IT Director, King Saud University",
      avatar: "MH"
    }
  ];

  let currentIndex = 0;
  let autoplayInterval;

  const updateTestimonial = (index) => {
    // Fade out
    quoteElem.style.opacity = 0;
    avatarElem.style.opacity = 0;
    nameElem.style.opacity = 0;
    roleElem.style.opacity = 0;

    setTimeout(() => {
      const data = testimonials[index];
      quoteElem.textContent = `"${data.quote}"`;
      avatarElem.textContent = data.avatar;
      nameElem.textContent = data.name;
      roleElem.textContent = data.role;

      // Fade in
      quoteElem.style.opacity = 1;
      avatarElem.style.opacity = 1;
      nameElem.style.opacity = 1;
      roleElem.style.opacity = 1;
    }, 300);
  };

  // Transition style setup
  [quoteElem, avatarElem, nameElem, roleElem].forEach(el => {
    el.style.transition = 'opacity 0.3s ease-in-out';
  });

  const nextTestimonial = () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateTestimonial(currentIndex);
  };

  const prevTestimonial = () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial(currentIndex);
  };

  const startAutoplay = () => {
    autoplayInterval = setInterval(nextTestimonial, 8000);
  };

  const stopAutoplay = () => {
    clearInterval(autoplayInterval);
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      stopAutoplay();
      nextTestimonial();
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      stopAutoplay();
      prevTestimonial();
      startAutoplay();
    });
  }

  // Hover pauses autoplay
  const container = document.getElementById('testimonial-container');
  if (container) {
    container.addEventListener('mouseenter', stopAutoplay);
    container.addEventListener('mouseleave', startAutoplay);
  }

  startAutoplay();
});

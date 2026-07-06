/**
 * Al Ajzl Group — Contact Form & Newsletter Validation and AJAX Submission
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Reset message display
      formMessage.style.display = 'none';
      formMessage.className = 'form-status';
      formMessage.textContent = '';

      // Get values
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const company = document.getElementById('contact-company').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      // Simple Validation
      if (!name || !email || !subject || !message) {
        showStatus('Name, Email, Subject, and Message are required.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showStatus('Please enter a valid email address.', 'error');
        return;
      }

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, phone, company, subject, message })
        });

        const data = await response.json();

        if (data.success) {
          showStatus(data.message, 'success');
          contactForm.reset();
        } else {
          showStatus(data.error || 'Failed to send message. Please try again.', 'error');
        }
      } catch (err) {
        showStatus('Connection error. Please check your network and try again.', 'error');
      }
    });

    const showStatus = (text, type) => {
      formMessage.textContent = text;
      formMessage.classList.add(type);
      formMessage.style.display = 'flex';
      
      // Auto-scroll to message
      formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
  }

  // 2. Newsletter Form Handler
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const email = emailInput.value.trim();

      if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      try {
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email })
        });

        const data = await response.json();

        if (data.success) {
          alert(data.message);
          newsletterForm.reset();
        } else {
          alert(data.error || 'Subscription failed.');
        }
      } catch (err) {
        alert('Network connection error.');
      }
    });
  }

  // Helper: email validate regex
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // === MOBILE MENU INTERACTION ===
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (hamburger && navLinks) {
    // Open/Close Mobile Menu
    hamburger.addEventListener('click', () => {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !isExpanded);
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close Menu on Link Selection
    navItems.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // === DYNAMIC MOUSE RADIAL GLOW FOR GLASS CARDS ===
  const glassCards = document.querySelectorAll('.glass-panel');
  
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element
      const y = e.clientY - rect.top;  // y position within the element
      
      // Update variables on the card itself
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // === CONTACT FORM SIMULATION & VALIDATION ===
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.querySelector('.form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic fields retrieval
      const nameVal = document.getElementById('name').value.trim();
      const emailVal = document.getElementById('email').value.trim();
      const messageVal = document.getElementById('message').value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      // Reset status window
      formStatus.className = 'form-status';
      formStatus.style.display = 'none';

      // Validation
      if (!nameVal || !emailVal || !messageVal) {
        showFeedback('Please fill out all required fields.', 'error');
        return;
      }

      if (!validateEmail(emailVal)) {
        showFeedback('Please provide a valid email address.', 'error');
        return;
      }

      // Simulate API submit call
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="spinner" style="animation: spin 1s linear infinite; margin-right: 8px;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M4 12a8 8 0 018-8v8H4z" fill="currentColor"></path>
        </svg>
        Sending...
      `;

      setTimeout(() => {
        // Success feedback
        showFeedback(`Thank you, ${nameVal}! Your message has been received. We will get back to you shortly.`, 'success');
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Reset floating labels
        const activeLabels = contactForm.querySelectorAll('.form-label');
        activeLabels.forEach(label => {
          label.style.top = '1rem';
          label.style.fontSize = '1rem';
          label.style.color = 'var(--text-muted)';
        });
      }, 1800);
    });
  }

  // === HELPERS ===
  function showFeedback(message, type) {
    formStatus.textContent = message;
    formStatus.classList.add(type);
    formStatus.style.display = 'block';
    
    // Smooth scroll to status if mobile view
    if (window.innerWidth < 768) {
      formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
});

// Inline CSS for the submission loading spinner
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

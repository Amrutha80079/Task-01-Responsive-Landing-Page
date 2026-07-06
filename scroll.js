document.addEventListener('DOMContentLoaded', () => {
  // === HEADER SCROLL MANAGEMENT ===
  const header = document.querySelector('header');
  const scrollThreshold = 50;

  const handleHeaderScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Add scroll listener and run once initially
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  // === INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ===
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once element is revealed, we stop tracking it to improve performance
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null, // viewport
      threshold: 0.15, // trigger when 15% of element is visible
      rootMargin: '0px 0px -50px 0px' // adjust bottom margin trigger offset
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }

  // === SMOOTH NAVIGATOR WITH HEADER HEIGHT OFFSET ===
  const localLinks = document.querySelectorAll('a[href^="#"]');
  
  localLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Calculate offset (adjust based on header height, typically 80px)
        const headerHeight = header.offsetHeight || 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = targetPosition - headerHeight + 10; // extra spacing

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});

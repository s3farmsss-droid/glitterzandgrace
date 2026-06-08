document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scrolled Effect ---
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger initially in case page is refreshed down

  // --- Mobile Navigation Menu ---
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const body = document.body;

  const toggleMenu = () => {
    navMenu.classList.toggle('active');
    body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    // Change menu icon between bars and times
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  };

  mobileToggle.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // --- Scroll-Triggered Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated in
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Portfolio Filter Functionality ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // --- Testimonials Carousel ---
  const track = document.querySelector('.testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.querySelector('.testimonials-dots');
  let activeIndex = 0;
  let autoplayInterval;

  // Create indicator dots dynamically
  slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('carousel-dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.carousel-dot');

  const goToSlide = (index) => {
    activeIndex = index;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    
    // Update dots state
    dots.forEach((dot, idx) => {
      if (idx === activeIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    let nextIdx = activeIndex + 1;
    if (nextIdx >= slides.length) {
      nextIdx = 0;
    }
    goToSlide(nextIdx);
  };

  const startAutoplay = () => {
    autoplayInterval = setInterval(nextSlide, 6000);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayInterval);
    startAutoplay();
  };

  // Start rotation
  startAutoplay();

  // Pause on hover
  const carouselWrapper = document.querySelector('.testimonials-carousel-wrapper');
  carouselWrapper.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  carouselWrapper.addEventListener('mouseleave', startAutoplay);

  // --- Luxury Contact Form Submission & Modal Handling ---
  const contactForm = document.getElementById('luxury-contact-form');
  const modalOverlay = document.getElementById('success-modal-overlay');
  const closeModalBtn = document.getElementById('close-modal-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Form validation (basic HTML5 handles most, checking additional validity here)
      if (contactForm.checkValidity()) {
        // Collect form data (just for simulation)
        const formData = new FormData(contactForm);
        console.log('Project Enquiry Received:', Object.fromEntries(formData.entries()));

        // Display beautiful luxury success modal
        modalOverlay.classList.add('active');
        body.style.overflow = 'hidden';

        // Clear fields
        contactForm.reset();
        
        // Retrigger label positions reset (placeholder-shown triggers css float labels reset)
        const inputs = contactForm.querySelectorAll('.form-input');
        inputs.forEach(input => {
          // Trigger style recalculation for labels
          input.dispatchEvent(new Event('input'));
        });
      }
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      body.style.overflow = '';
    });
  }

  // Close modal when clicking on overlay background
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }

  // --- Smooth Hero Down Scroll Icon ---
  const scrollIndicator = document.getElementById('hero-scroll-trigger');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const nextSection = document.getElementById('about');
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});

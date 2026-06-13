document.addEventListener('DOMContentLoaded', () => {

  // 1. Sticky Navbar & Active Section Tracker (Scrollspy)
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Add scrolled class to navbar
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scrollspy logic
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when nav link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 3. Program Tab Switcher
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active states
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));

      // Set active to clicked button and tab panel
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      
      const tabId = btn.getAttribute('data-tab');
      const activePanel = document.getElementById(tabId);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });

  // 4. Smooth Counter Animations (Intersection Observer)
  const statsSection = document.querySelector('.stats-grid');
  const statNumbers = document.querySelectorAll('.stat-number');
  let counterStarted = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);

        // Add '+' to the visual text for large values, except centers
        if (target >= 100) {
          stat.textContent = currentValue.toLocaleString() + '+';
        } else {
          stat.textContent = currentValue;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          // Keep precise end value
          stat.textContent = target >= 100 ? target.toLocaleString() + '+' : target;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
          counterStarted = true;
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  } else {
    // Fallback if IntersectionObserver is not supported
    animateCounters();
  }

  // 5. Impact Calculator
  const donationSlider = document.getElementById('donation-slider');
  const hoursSlider = document.getElementById('hours-slider');
  const donationVal = document.getElementById('donation-val');
  const hoursVal = document.getElementById('hours-val');
  const calcStudents = document.getElementById('calc-students');
  const calcMentoring = document.getElementById('calc-mentoring');

  const updateCalculator = () => {
    const donation = parseInt(donationSlider.value, 10);
    const hours = parseInt(hoursSlider.value, 10);

    // Update labels
    donationVal.textContent = `$${donation}`;
    hoursVal.textContent = `${hours} Hour${hours !== 1 ? 's' : ''}`;

    // Calculation logic
    // $25/month funds 1 student annually
    // 1 hour/week of volunteering mentors 52 hours/year. Assuming 1 mentee needs 52 hours of support.
    // Total mentoring is linear to weekly hours (e.g. 52 * hours total, or simply matching ratio)
    const fundedStudents = Math.floor(donation / 25);
    const menteesMentored = hours * 52; 

    calcStudents.textContent = fundedStudents;
    calcMentoring.textContent = menteesMentored;
  };

  if (donationSlider && hoursSlider) {
    donationSlider.addEventListener('input', updateCalculator);
    hoursSlider.addEventListener('input', updateCalculator);
    // Initialize calculator results
    updateCalculator();
  }

  // 6. Scroll Triggered Fade-in Animations (Intersection Observer)
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          fadeObserver.unobserve(entry.target); // Trigger once
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(el => fadeObserver.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    animateElements.forEach(el => el.classList.add('animated'));
  }

  // 7. Modal Control
  const modal = document.getElementById('volunteer-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtn = document.getElementById('modal-close-btn');
  const volunteerForm = document.getElementById('volunteer-form');
  const successOverlay = document.getElementById('success-overlay');
  const successCloseBtn = document.getElementById('success-close-btn');

  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop page scrolling
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Resume scrolling
    // Wait for animation, then reset success state
    setTimeout(() => {
      successOverlay.classList.remove('active');
      if (volunteerForm) volunteerForm.reset();
    }, 400);
  };

  openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (successCloseBtn) successCloseBtn.addEventListener('click', closeModal);

  // Close modal when clicking outside contents
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // 8. Volunteer Form Submission
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Simulate network request before showing success page
      const submitBtn = volunteerForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        successOverlay.classList.add('active');
      }, 1000);
    });
  }
});

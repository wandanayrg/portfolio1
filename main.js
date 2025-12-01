// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Function to set theme
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  updateThemeIcon(theme);
}

// Function to update theme icon
function updateThemeIcon(theme) {
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');
  
  if (theme === 'light') {
    sunIcon.style.opacity = '1';
    sunIcon.style.transform = 'rotate(0)';
    moonIcon.style.opacity = '0';
    moonIcon.style.transform = 'rotate(-90deg)';
  } else {
    sunIcon.style.opacity = '0';
    sunIcon.style.transform = 'rotate(90deg)';
    moonIcon.style.opacity = '1';
    moonIcon.style.transform = 'rotate(0)';
  }
}

// Initialize theme from localStorage or system preference
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (prefersDarkScheme.matches) {
    setTheme('dark');
  } else {
    setTheme('light');
  }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  
  // Add animation class for smooth transition
  document.body.classList.add('theme-changing');
  setTimeout(() => {
    document.body.classList.remove('theme-changing');
  }, 500);
});

// Listen for system theme changes
prefersDarkScheme.addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    const newTheme = e.matches ? 'dark' : 'light';
    setTheme(newTheme);
  }
});

// Existing code from your original main.js
const navLinks = document.getElementById("nav-links");

// Toggle mobile menu
menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute(
    "class",
    isOpen ? "ri-close-line" : "ri-menu-3-line"
  );
  e.stopPropagation();
});

// Close menu when clicking on links
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-3-line");
    
    // Smooth scroll to section
    const targetId = e.target.getAttribute('href');
    if (targetId && targetId !== '#') {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Calculate offset based on screen size
        const offset = window.innerWidth <= 768 ? 60 : 80;
        const targetPosition = targetElement.offsetTop - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  }
});

// Close menu when clicking outside (for mobile)
document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target) && !menuBtn.contains(e.target) && navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-3-line");
  }
});

// Close menu on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-3-line");
  }
});

// Active link highlighting
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');
  
  let current = '';
  const scrollPosition = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href && href.substring(1) === current) {
      link.classList.add('active');
    }
  });
}

// Initialize active link on page load
window.addEventListener('load', updateActiveLink);
window.addEventListener('scroll', updateActiveLink);

// ScrollReveal animations
if (typeof ScrollReveal !== 'undefined') {
  const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
    reset: true, // Changed to true to trigger on scroll
    delay: 100
  };

  // Header container
  ScrollReveal().reveal(".header__content h1", {
    ...scrollRevealOption,
  });

  ScrollReveal().reveal(".header__content .section__description", {
    ...scrollRevealOption,
    delay: 500,
  });

  ScrollReveal().reveal(".header__content .header__btn", {
    ...scrollRevealOption,
    delay: 1000,
  });

  // About container
  ScrollReveal().reveal(".about__content .section__header", {
    ...scrollRevealOption,
  });

  ScrollReveal().reveal(".about__content .section__description", {
    ...scrollRevealOption,
    delay: 500,
  });

  ScrollReveal().reveal(".about__content .about__btn", {
    ...scrollRevealOption,
    delay: 1000,
  });

  // Service cards
  ScrollReveal().reveal(".service__card", {
    ...scrollRevealOption,
    interval: 200, // Faster interval for better UX
  });

  // Skills categories
  ScrollReveal().reveal(".skill-category", {
    ...scrollRevealOption,
    interval: 300,
  });

  // More section cards
  ScrollReveal().reveal(".more__card", {
    ...scrollRevealOption,
    interval: 300,
  });

  // Contact section elements
  ScrollReveal().reveal(".contact-title", {
    ...scrollRevealOption,
  });

  ScrollReveal().reveal(".contact-description", {
    ...scrollRevealOption,
    delay: 300,
  });

  ScrollReveal().reveal(".contact-email", {
    ...scrollRevealOption,
    delay: 600,
  });

  ScrollReveal().reveal(".contact-phone", {
    ...scrollRevealOption,
    delay: 800,
  });

  ScrollReveal().reveal(".social-media", {
    ...scrollRevealOption,
    delay: 1000,
  });
} else {
  // Fallback animation if ScrollReveal is not available
  console.log("ScrollReveal not loaded. Using fallback animations.");
  
  // Add CSS for fade-in animation
  const fallbackStyle = document.createElement('style');
  fallbackStyle.textContent = `
    .fade-in {
      opacity: 0;
      transform: translateY(20px);
      animation: fadeInUp 0.8s ease forwards;
    }
    
    @keyframes fadeInUp {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(fallbackStyle);
  
  // Add fade-in class to elements
  document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = [
      '.header__content h1',
      '.header__content .section__description',
      '.header__content .header__btn',
      '.about__content .section__header',
      '.about__content .section__description',
      '.about__content .about__btn',
      '.service__card',
      '.skill-category',
      '.more__card',
      '.contact-title',
      '.contact-description',
      '.contact-email',
      '.contact-phone',
      '.social-media'
    ];
    
    elementsToAnimate.forEach((selector, index) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        element.classList.add('fade-in');
        element.style.animationDelay = `${index * 0.1}s`;
      });
    });
  });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      
      // Calculate offset based on screen size
      const offset = window.innerWidth <= 768 ? 60 : 80;
      const targetPosition = targetElement.offsetTop - offset;
      
      // Close mobile menu if open
      if (window.innerWidth <= 768 && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuBtnIcon.setAttribute("class", "ri-menu-3-line");
      }
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Add touch-friendly interactions for mobile
if ('ontouchstart' in window || navigator.maxTouchPoints) {
  document.querySelectorAll('.service__card, .more__card, .skill-category').forEach(card => {
    card.addEventListener('touchstart', function() {
      this.style.transition = 'transform 0.2s ease';
      this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('touchend', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

// Handle window resize
let resizeTimeout;
window.addEventListener('resize', function() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(function() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuBtnIcon.setAttribute("class", "ri-menu-3-line");
    }
    
    // Update active link
    updateActiveLink();
  }, 250);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Initialize theme
  initTheme();
  
  // Set initial active link
  updateActiveLink();
  
  // Add loaded class to body for CSS transitions
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
  
  // Scroll to top on page refresh (but not on back/forward navigation)
  if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
    window.scrollTo(0, 0);
  }
});
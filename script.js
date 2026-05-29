// ==========================================
// MOBILE NAVIGATION TOGGLER
// ==========================================
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileToggle && navMenu) {
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });

  // Close menu when clicking nav links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('open');
      navMenu.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });
}

// ==========================================
// STICKY HEADER & SCROLL BEHAVIOR
// ==========================================
const header = document.querySelector('.header');

const handleScroll = () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // Initial check

// ==========================================
// SCROLL SPY - ACTIVE NAVIGATION LINK
// ==========================================
const sections = document.querySelectorAll('section, footer');

const scrollSpy = () => {
  let currentSectionId = '';
  const scrollPosition = window.scrollY + 200; // Offset for header trigger

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      if (sectionId) {
        currentSectionId = sectionId;
      }
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentSectionId}` || (currentSectionId === 'footer' && href === '#parking')) {
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', scrollSpy);
scrollSpy(); // Initial check

// ==========================================
// SCROLL-DRIVEN ENTRANCE ANIMATIONS
// ==========================================
// Add simple styling for animations dynamically to keep CSS clean
const style = document.createElement('style');
style.textContent = `
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .animate-on-scroll.appear {
    opacity: 1;
    transform: translateY(0);
  }
  @media (prefers-reduced-motion: reduce) {
    .animate-on-scroll {
      transition: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;
document.head.appendChild(style);

const animatedElements = document.querySelectorAll('.animate-fade');

// Set up elements with animation class
animatedElements.forEach(el => {
  el.classList.add('animate-on-scroll');
});

const animationObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      observer.unobserve(entry.target); // Trigger once
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

animatedElements.forEach(el => {
  animationObserver.observe(el);
});

// Landing Pro JavaScript

document.addEventListener('DOMContentLoaded', function() {
  console.log('Landing Pro loaded');

  // Smooth scroll for anchor links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        const target = document.querySelector(href);
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Duplicate slider items for seamless loop
  const sliderTrack = document.querySelector('.slider-track-v3');
  if (sliderTrack) {
    const items = sliderTrack.querySelectorAll('.slider-item-v3');
    const itemCount = items.length;
    
    // Duplicate items
    items.forEach(item => {
      const clone = item.cloneNode(true);
      sliderTrack.appendChild(clone);
    });

    // Calculate animation timing based on number of items
    const itemWidth = 150; // flex: 0 0 150px
    const gap = 30;
    const totalWidth = (itemWidth + gap) * itemCount;
    const animationDuration = (totalWidth / 100) * 1; // Adjust speed here
    
    sliderTrack.style.animationDuration = animationDuration + 's';
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(
    '.service-item-v3, .pricing-card-v3, .step, .feature-card'
  );
  
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Stagger animation for multiple elements
  animateElements.forEach((el, index) => {
    el.style.transitionDelay = (index * 0.1) + 's';
  });

  // Add hover animation to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(10, 14, 39, 0.95)';
    } else {
      navbar.style.background = 'rgba(10, 14, 39, 0.8)';
    }
  });
});

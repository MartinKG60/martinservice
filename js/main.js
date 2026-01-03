// Main JavaScript file for Martin Service website

document.addEventListener('DOMContentLoaded', function() {
  console.log('Website loaded');

  // Auto-looping slider
  const sliderTrack = document.querySelector('.slider-track');
  if (sliderTrack) {
    const items = document.querySelectorAll('.slider-item');
    const itemCount = items.length;
    
    // Duplicate items for seamless infinite loop
    items.forEach(item => {
      const clone = item.cloneNode(true);
      sliderTrack.appendChild(clone);
    });

    // Calculate item width + gap
    const itemWidth = 140; // flex: 0 0 140px
    const gap = 20;
    const totalWidth = (itemWidth + gap) * itemCount;
    
    let currentPosition = 0;
    const animationSpeed = 0.08; // pixels per millisecond (slower)
    let lastTime = Date.now();

    function animate() {
      const now = Date.now();
      const deltaTime = now - lastTime;
      lastTime = now;

      currentPosition += animationSpeed * deltaTime;

      // Use modulo to seamlessly loop without jumping
      const displayPosition = currentPosition % totalWidth;

      sliderTrack.style.transform = `translateX(-${displayPosition}px)`;
      requestAnimationFrame(animate);
    }

    animate();
  }
});

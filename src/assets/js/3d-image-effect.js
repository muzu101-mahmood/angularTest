// Advanced 3D Image Effect with Parallax and Dynamic Lighting
document.addEventListener('DOMContentLoaded', function() {
  // Apply to both container images and standalone images
  const containerImages = document.querySelectorAll('.image-container .image');
  const standaloneImages = document.querySelectorAll('.hero-content > .image');
  const allImages = [...containerImages, ...standaloneImages];
  
  // Create dynamic lighting effect for each image
  allImages.forEach(image => {
    // Create a light reflection overlay
    const parent = image.parentElement;
    const lightOverlay = document.createElement('div');
    lightOverlay.className = 'light-overlay';
    
    // Insert light overlay after the image
    if (image.nextSibling) {
      parent.insertBefore(lightOverlay, image.nextSibling);
    } else {
      parent.appendChild(lightOverlay);
    }
    
    // Create a container if the image is standalone
    let container = parent.classList.contains('image-container') ? 
                   parent : 
                   wrapImageInContainer(image);
    
    // Add parallax effect on mouse move
    parent.addEventListener('mousemove', function(e) {
      const { left, top, width, height } = container.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      
      // Calculate rotation with enhanced depth
      const rotateY = x * 25; // -12.5 to 12.5 degrees
      const rotateX = -y * 15; // -7.5 to 7.5 degrees
      const translateZ = 50 + (Math.abs(x) + Math.abs(y)) * 30; // Dynamic depth
      
      // Apply transform with easing
      image.style.transition = 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)';
      image.style.transform = `
        perspective(1000px)
        rotateY(${rotateY}deg)
        rotateX(${rotateX}deg)
        translateZ(${translateZ / 10}px)
        scale3d(1.1, 1.1, 1.1)
      `;
      
      // Update light reflection
      const lightX = e.clientX - left;
      const lightY = e.clientY - top;
      lightOverlay.style.background = `radial-gradient(
        circle at ${lightX}px ${lightY}px,
        rgba(255, 255, 255, 0.3) 0%,
        rgba(255, 255, 255, 0) 50%
      )`;
    });
    
    // Smooth reset on mouse leave
    parent.addEventListener('mouseleave', function() {
      image.style.transition = 'transform 1s cubic-bezier(0.23, 1, 0.32, 1)';
      image.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0) scale3d(1, 1, 1)';
      lightOverlay.style.background = 'none';
    });
    
    // Add floating animation when not interacting
    if (!container.classList.contains('animated')) {
      container.classList.add('animated');
      
      // Initial animation
      setTimeout(() => {
        image.style.transition = 'transform 1.5s cubic-bezier(0.23, 1, 0.32, 1)';
        image.style.transform = 'perspective(1000px) rotateY(5deg) rotateX(5deg) translateZ(10px) scale3d(1.05, 1.05, 1.05)';
      }, 500);
      
      // Continuous subtle floating animation
      let phase = 0;
      setInterval(() => {
        if (!parent.matches(':hover')) {
          phase += 0.02;
          const floatY = Math.sin(phase) * 10;
          const floatX = Math.cos(phase * 0.8) * 5;
          const rotateZ = Math.sin(phase * 0.5) * 2;
          
          image.style.transition = 'transform 3s cubic-bezier(0.23, 1, 0.32, 1)';
          image.style.transform = `
            perspective(1000px)
            rotateY(${5 + floatX/2}deg)
            rotateX(${5 + floatY/3}deg)
            rotateZ(${rotateZ}deg)
            translateY(${floatY/2}px)
            translateX(${floatX/2}px)
            translateZ(${10 + Math.abs(floatY)/2}px)
            scale3d(1.05, 1.05, 1.05)
          `;
        }
      }, 100);
    }
  });
  
  // Helper function to wrap standalone images in a container
  function wrapImageInContainer(img) {
    const parent = img.parentNode;
    const wrapper = document.createElement('div');
    wrapper.className = 'image-container';
    parent.insertBefore(wrapper, img);
    wrapper.appendChild(img);
    return wrapper;
  }
});

// Simple anime.js alternative using Web Animations API
export const animateIn = {
  // Fade in animation
  fadeIn: (targets: string | Element | NodeList | Element[], delay = 0) => {
    const elements = typeof targets === 'string' ? document.querySelectorAll(targets) : 
                     targets instanceof Element ? [targets] : Array.from(targets);
    
    elements.forEach((el, index) => {
      const element = el as HTMLElement;
      element.animate([
        { opacity: '0', transform: 'translateY(20px)' },
        { opacity: '1', transform: 'translateY(0)' }
      ], {
        duration: 600,
        delay: delay + (index * 100),
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'forwards'
      });
    });
  },

  // Stagger animation for multiple elements
  stagger: (targets: Element[] | NodeList, staggerDelay = 100) => {
    const elements = Array.from(targets);
    
    elements.forEach((el, index) => {
      const element = el as HTMLElement;
      element.animate([
        { opacity: '0', transform: 'translateY(30px)' },
        { opacity: '1', transform: 'translateY(0)' }
      ], {
        duration: 600,
        delay: index * staggerDelay,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'forwards'
      });
    });
  }
};

export const animateHover = {
  // Scale on hover
  scale: (target: Element) => {
    (target as HTMLElement).animate([
      { transform: 'scale(1.05)' }
    ], {
      duration: 200,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      fill: 'forwards'
    });
  },

  // Reset scale
  scaleReset: (target: Element) => {
    (target as HTMLElement).animate([
      { transform: 'scale(1)' }
    ], {
      duration: 200,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      fill: 'forwards'
    });
  }
};
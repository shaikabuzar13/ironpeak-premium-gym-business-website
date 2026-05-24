import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Attracts an element toward the user's cursor when hovered to create a premium magnetic effect.
 * @param {number} strength - Attraction strength factor (default 0.35)
 */
export const useMagnetic = (strength = 0.35) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Detect if hover is using mouse (disable on touch screens to protect mobile UX)
    let isTouch = false;
    const handleTouchStart = () => {
      isTouch = true;
    };
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    const handleMouseMove = (e) => {
      if (isTouch) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = el.getBoundingClientRect();
      
      // Calculate mouse displacement relative to center of element
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const displaceX = clientX - centerX;
      const displaceY = clientY - centerY;

      // Animate smoothly to coordinate with power easing
      gsap.to(el, {
        x: displaceX * strength,
        y: displaceY * strength,
        duration: 0.35,
        ease: 'power3.out',
      });
    };

    const handleMouseLeave = () => {
      // Elastic spring back to home coordinate
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return ref;
};

export default useMagnetic;

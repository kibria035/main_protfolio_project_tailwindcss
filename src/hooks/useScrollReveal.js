
import { useEffect, useState, useRef } from 'react';

// Custom Hook: Reveal elements when scrolling
export const useScrollReveal = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px',
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // Create Intersection Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          // Stop observing after element becomes visible
          observer.unobserve(element);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    // Start observing element
    observer.observe(element);

    // Cleanup observer
    return () => {
      observer.unobserve(element);
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return {
    ref,
    isVisible,
  };
};






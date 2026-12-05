
import { useEffect, useState } from "react";

// Custom Hook: Detect active section while scrolling
export const useScrollSpy = (sectionIds, offset = 100) => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      // Find the current active section
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);

        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    // Run once when component mounts
    handleScroll();

    // Listen for scroll events
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    // Cleanup event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, [sectionIds, offset]);

  return activeSection;
};


// Smooth scroll to a section
export const scrollToSection = (sectionId, offset = 80) => {
  const section = document.getElementById(sectionId);

  if (section) {
    const top =
      section.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top,
      behavior: 'smooth',
    });
  }
};

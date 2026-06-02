import { useState, useEffect } from 'react';

/**
 * A hook that tracks scroll position and determines which section is currently active.
 * 
 * @param sectionIds - Array of section IDs to track.
 * @param offset - Offset from the top to consider a section active.
 * @returns The ID of the currently active section.
 */
export const useScrollSpy = (sectionIds: string[], offset: number = 80): string => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeoutId: number | null = null;

    const handleScroll = () => {
      if (timeoutId) {
        cancelAnimationFrame(timeoutId);
      }

      timeoutId = requestAnimationFrame(() => {
        let currentActiveSection = '';
        const scrollPosition = window.scrollY + offset + 10; // +10 for a slight buffer

        for (const id of sectionIds) {
          const element = document.getElementById(id);
          if (element) {
            const top = element.offsetTop;
            const height = element.offsetHeight;

            if (scrollPosition >= top && scrollPosition < top + height) {
              currentActiveSection = id;
            }
          }
        }

        if (currentActiveSection && currentActiveSection !== activeSection) {
          setActiveSection(currentActiveSection);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount to set initial state
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) {
        cancelAnimationFrame(timeoutId);
      }
    };
  }, [sectionIds, offset, activeSection]);

  return activeSection;
};

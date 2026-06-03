import { useState, useEffect } from 'react';

/**
 * A hook that tracks scroll position and determines which section is currently active.
 * Uses IntersectionObserver to avoid layout thrashing on scroll.
 * 
 * @param sectionIds - Array of section IDs to track.
 * @param offset - Offset from the top to consider a section active.
 * @returns The ID of the currently active section.
 */
export const useScrollSpy = (sectionIds: string[], offset: number = 80): string => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // Adjust the root margin so intersection triggers when the section crosses the offset line
        rootMargin: `-${offset}px 0px -50% 0px`,
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [sectionIds, offset]);

  return activeSection;
};

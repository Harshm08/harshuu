import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
}

/**
 * A hook that detects when an element enters the viewport.
 * 
 * @param ref - React ref object attached to the target element.
 * @param options - IntersectionObserver options including triggerOnce.
 * @returns boolean indicating if the element is visible.
 */
export const useIntersectionObserver = (
  ref: RefObject<Element | null>,
  { threshold = 0, rootMargin = '0px', triggerOnce = false }: UseIntersectionObserverOptions = {}
): boolean => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // SSR Check
    if (typeof window === 'undefined' || !window.IntersectionObserver) {
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;
        
        setIsVisible(isIntersecting);

        if (isIntersecting && triggerOnce) {
          observer.unobserve(element);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
      observer.disconnect();
    };
  }, [ref, threshold, rootMargin, triggerOnce]);

  return isVisible;
};

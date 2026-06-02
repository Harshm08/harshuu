import { useState, useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { useIntersectionObserver } from './useIntersectionObserver';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  start?: number;
}

/**
 * A hook that animates a number counting up when the element enters the viewport.
 * 
 * @param options - { end, duration, start }
 * @returns [count, ref] - The current count and the ref to attach to the target element.
 */
export const useCountUp = ({
  end,
  duration = 2000,
  start = 0,
}: UseCountUpOptions): [number, RefObject<HTMLElement | null>] => {
  const [count, setCount] = useState(start);
  const ref = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(ref, { triggerOnce: true });
  const hasTriggered = useRef(false);

  // Ease-out cubic function
  const easeOutCubic = (t: number): number => {
    return 1 - Math.pow(1 - t, 3);
  };

  useEffect(() => {
    if (!isVisible || hasTriggered.current) return;

    hasTriggered.current = true;
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      const easedProgress = easeOutCubic(progressRatio);

      const currentCount = Math.floor(easedProgress * (end - start) + start);
      setCount(currentCount);

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end); // Ensure it ends exactly at the target
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, end, duration, start]);

  return [count, ref];
};

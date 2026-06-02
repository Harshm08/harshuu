import { useState, useEffect } from 'react';

interface UseTypewriterOptions {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

/**
 * A hook that creates a typewriter effect cycling through an array of words.
 * 
 * @param options - { words, typeSpeed, deleteSpeed, pauseDuration }
 * @returns { displayText, isDeleting } - The current text being typed and whether it's deleting.
 */
export const useTypewriter = ({
  words,
  typeSpeed = 100,
  deleteSpeed = 50,
  pauseDuration = 1500,
}: UseTypewriterOptions) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || words.length === 0) return;

    let timeout: ReturnType<typeof setTimeout>;
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      if (displayText !== currentWord) {
        // Typing
        timeout = setTimeout(() => {
          setDisplayText(currentWord.substring(0, displayText.length + 1));
        }, typeSpeed);
      } else {
        // Pause before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayText !== '') {
        // Deleting
        timeout = setTimeout(() => {
          setDisplayText(currentWord.substring(0, displayText.length - 1));
        }, deleteSpeed);
      } else {
        // Switch word
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseDuration]);

  return { displayText, isDeleting };
};

import {useEffect, useState} from 'react';

interface UseTypewriterResult {
  displayed: string;
  done: boolean;
}

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useTypewriter(
  text: string,
  speed = 38,
  startDelay = 600,
): UseTypewriterResult {
  const [displayed, setDisplayed] = useState(() =>
    prefersReducedMotion() ? text : '',
  );
  const [done, setDone] = useState(() =>
    !text || prefersReducedMotion(),
  );

  useEffect(() => {
    if (!text || prefersReducedMotion()) {
      setDisplayed(text);
      setDone(true);
      return;
    }

    setDisplayed('');
    setDone(false);

    let intervalId: number | undefined;
    let index = 0;

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));

        if (index >= text.length) {
          setDone(true);
          if (intervalId !== undefined) {
            window.clearInterval(intervalId);
          }
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay]);

  return {displayed, done};
}

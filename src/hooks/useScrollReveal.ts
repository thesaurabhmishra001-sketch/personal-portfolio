import { useEffect, useState } from 'react';

export const useScrollReveal = (threshold = 0.18) => {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    const target = document.querySelector('.reveal-on-scroll');
    if (target) observer.observe(target);

    return () => observer.disconnect();
  }, [threshold]);

  return isRevealed;
};

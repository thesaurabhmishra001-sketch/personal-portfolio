import { useEffect, useState } from 'react';

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const position = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? position / height : 0);
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-white/5">
      <div className="h-full bg-gradient-to-r from-sky-400 via-violet-500 to-pink-400 transition-all duration-200" style={{ width: `${progress * 100}%` }} />
    </div>
  );
};

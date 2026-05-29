import { useEffect, useState } from 'react';

export const CursorEffect = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const enter = () => setIsActive(true);
    const leave = () => setIsActive(false);

    window.addEventListener('mousemove', move);
    document.querySelectorAll('a, button, input, textarea').forEach((element) => {
      element.addEventListener('mouseenter', enter);
      element.addEventListener('mouseleave', leave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      document.querySelectorAll('a, button, input, textarea').forEach((element) => {
        element.removeEventListener('mouseenter', enter);
        element.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <>
      <div
        className="cursor-dot"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
      <div
        className="cursor-ring"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${isActive ? 1.35 : 1})`,
          opacity: isActive ? 0.95 : 0.55
        }}
      />
    </>
  );
};

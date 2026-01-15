import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BackgroundDoodles = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const doodles = containerRef.current.querySelectorAll('.doodle');
    doodles.forEach((doodle) => {
      gsap.to(doodle, {
        x: 'random(-20, 20)',
        y: 'random(-20, 20)',
        rotation: 'random(-5, 5)',
        duration: 'random(3, 5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
      {/* Simple hand-drawn style SVG doodles */}
      <svg className="doodle absolute top-10 left-10 w-24 h-24" viewBox="0 0 100 100" stroke="white" strokeWidth="2" fill="none">
        <path d="M10,50 Q30,10 50,50 T90,50" />
      </svg>
      <svg className="doodle absolute top-1/4 right-20 w-32 h-32" viewBox="0 0 100 100" stroke="white" strokeWidth="1.5" fill="none">
        <circle cx="50" cy="50" r="40" strokeDasharray="5,5" />
      </svg>
      <svg className="doodle absolute bottom-20 left-1/4 w-28 h-28" viewBox="0 0 100 100" stroke="white" strokeWidth="2" fill="none">
        <rect x="20" y="20" width="60" height="60" rx="10" transform="rotate(15 50 50)" />
      </svg>
      <svg className="doodle absolute top-1/2 left-1/2 w-40 h-40" viewBox="0 0 100 100" stroke="white" strokeWidth="1" fill="none">
        <path d="M20,20 L80,80 M80,20 L20,80" />
      </svg>
      <svg className="doodle absolute bottom-1/3 right-1/4 w-20 h-20" viewBox="0 0 100 100" stroke="white" strokeWidth="2" fill="none">
        <path d="M50,10 L90,90 L10,90 Z" />
      </svg>
    </div>
  );
};

export default BackgroundDoodles;

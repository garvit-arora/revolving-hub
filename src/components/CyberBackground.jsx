import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CyberBackground = () => {
    const containerRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        const grid = gridRef.current;

        // Animation for the digital grid
        gsap.to(grid, {
            backgroundPosition: '0 40px',
            duration: 2,
            repeat: -1,
            ease: 'none'
        });

        // Floating light orbs
        const orbs = containerRef.current.querySelectorAll('.orb');
        orbs.forEach((orb, i) => {
            gsap.to(orb, {
                x: `random(-100, 100)%`,
                y: `random(-100, 100)%`,
                duration: `random(10, 20)`,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[-1] overflow-hidden bg-[#000205]">
            {/* Moving Grid */}
            <div
                ref={gridRef}
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: `linear-gradient(var(--acc-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--acc-cyan) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    perspective: '1000px',
                    transform: 'rotateX(60deg) scale(2)',
                    transformOrigin: 'top'
                }}
            />

            {/* Ambient Orbs */}
            <div className="orb absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="orb absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
            <div className="orb absolute top-3/4 left-1/2 w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-[100px]" />

            {/* Vignette */}
            <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
        </div>
    );
};

export default CyberBackground;

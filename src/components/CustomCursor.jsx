import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        const onMouseMove = (e) => {
            const { clientX, clientY } = e;

            gsap.to(cursor, {
                x: clientX,
                y: clientY,
                duration: 0.1,
            });

            gsap.to(follower, {
                x: clientX,
                y: clientY,
                duration: 0.6,
                ease: 'power3.out'
            });
        };

        const onMouseDown = () => {
            gsap.to(follower, { scale: 1.5, borderColor: 'var(--acc-cyan)', duration: 0.3 });
            gsap.to(cursor, { scale: 0.5, duration: 0.3 });
        };

        const onMouseUp = () => {
            gsap.to(follower, { scale: 1, borderColor: 'rgba(34, 211, 238, 0.5)', duration: 0.3 });
            gsap.to(cursor, { scale: 1, duration: 0.3 });
        };

        const onMouseEnterLink = () => {
            gsap.to(follower, {
                width: 80,
                height: 80,
                backgroundColor: 'rgba(34, 211, 238, 0.1)',
                duration: 0.4
            });
        };

        const onMouseLeaveLink = () => {
            gsap.to(follower, {
                width: 40,
                height: 40,
                backgroundColor: 'transparent',
                duration: 0.4
            });
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        const links = document.querySelectorAll('a, button, [role="button"]');
        links.forEach(link => {
            link.addEventListener('mouseenter', onMouseEnterLink);
            link.addEventListener('mouseleave', onMouseLeaveLink);
        });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            links.forEach(link => {
                link.removeEventListener('mouseenter', onMouseEnterLink);
                link.removeEventListener('mouseleave', onMouseLeaveLink);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-[var(--acc-cyan)] rounded-full pointer-events-none z-[100] shadow-[0_0_10px_var(--acc-cyan)]"
                style={{ transform: 'translate(-50%, -50%)' }}
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-10 h-10 border border-[var(--acc-cyan)]/50 rounded-full pointer-events-none z-[99]"
                style={{ transform: 'translate(-50%, -50%)' }}
            />
        </>
    );
};

export default CustomCursor;
